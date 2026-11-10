import os
import base64
import logging
from pathlib import Path
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
from email.mime.base import MIMEBase
from email import encoders
from typing import Dict, Any, Optional

from google.auth.transport.requests import Request
from google.oauth2.credentials import Credentials
from google_auth_oauthlib.flow import InstalledAppFlow
from googleapiclient.discovery import build

from app.core.config import settings

logger = logging.getLogger("gmail_service")

# Gmail API Scopes
SCOPES = [
    'https://www.googleapis.com/auth/gmail.send',
    'https://www.googleapis.com/auth/gmail.compose',
    'https://www.googleapis.com/auth/gmail.readonly'
]

class GmailService:
    """
    Manages Gmail API OAuth 2.0 connection, drafting, MIME composition with resume attachments,
    and verified email dispatch.
    """

    @classmethod
    def get_credentials(cls) -> Optional[Credentials]:
        """Loads and refreshes OAuth 2.0 credentials from disk if present."""
        token_path = settings.GMAIL_TOKEN_FILE
        creds = None

        if token_path.exists():
            try:
                creds = Credentials.from_authorized_user_file(str(token_path), SCOPES)
            except Exception as e:
                logger.error(f"Error loading credentials from {token_path}: {e}")

        if creds and creds.expired and creds.refresh_token:
            try:
                creds.refresh(Request())
                with open(token_path, "w") as token:
                    token.write(creds.to_json())
            except Exception as e:
                logger.error(f"Error refreshing token: {e}")
                creds = None

        return creds

    @classmethod
    def is_connected(cls) -> bool:
        creds = cls.get_credentials()
        return creds is not None and creds.valid

    @classmethod
    def get_sender_profile(cls) -> Dict[str, Any]:
        """Returns the connected Gmail account profile or connection instructions."""
        creds = cls.get_credentials()
        if not creds or not creds.valid:
            return {
                "connected": False,
                "email_address": None,
                "status": "Gmail account not connected. Place client_secret.json in credentials/ or authorize via OAuth."
            }

        try:
            service = build('gmail', 'v1', credentials=creds)
            profile = service.users().getProfile(userId='me').execute()
            return {
                "connected": True,
                "email_address": profile.get('emailAddress'),
                "messages_total": profile.get('messagesTotal'),
                "status": "Connected & Authorized"
            }
        except Exception as e:
            logger.error(f"Error fetching Gmail profile: {e}")
            return {
                "connected": False,
                "email_address": None,
                "status": f"Error communicating with Gmail API: {str(e)}"
            }

    @classmethod
    def create_mime_message(
        cls,
        sender: str,
        to: str,
        subject: str,
        body_text: str,
        body_html: Optional[str] = None,
        attachment_path: Optional[str] = None
    ) -> Dict[str, str]:
        """
        Builds a MIME multipart email with text, HTML, and candidate resume attachment.
        """
        import mimetypes
        from email.utils import formatdate, make_msgid

        message = MIMEMultipart("mixed")
        message["to"] = to
        message["from"] = sender
        message["subject"] = subject
        message["date"] = formatdate(localtime=True)
        message["message-id"] = make_msgid(domain="gmail.com")

        # Alternative body (plain text + html)
        alt_part = MIMEMultipart("alternative")
        alt_part.attach(MIMEText(body_text, "plain", "utf-8"))
        if body_html:
            alt_part.attach(MIMEText(body_html, "html", "utf-8"))
        message.attach(alt_part)

        # Attach resume if provided and exists
        if attachment_path and os.path.exists(attachment_path):
            file_path = Path(attachment_path)
            try:
                ctype, encoding = mimetypes.guess_type(str(file_path))
                if ctype is None or encoding is not None:
                    ctype = "application/octet-stream"
                maintype, subtype = ctype.split("/", 1)

                with open(file_path, "rb") as f:
                    part = MIMEBase(maintype, subtype)
                    part.set_payload(f.read())
                encoders.encode_base64(part)
                part.add_header(
                    "Content-Disposition",
                    f'attachment; filename="{file_path.name}"'
                )
                message.attach(part)
                logger.info(f"Attached resume file: {file_path.name} ({ctype})")
            except Exception as e:
                logger.error(f"Failed to attach resume {attachment_path}: {e}")

        raw = base64.urlsafe_b64encode(message.as_bytes()).decode("utf-8")
        return {"raw": raw}

    @classmethod
    def save_draft_to_gmail(
        cls,
        to: str,
        subject: str,
        body_text: str,
        body_html: Optional[str] = None,
        attachment_path: Optional[str] = None
    ) -> Dict[str, Any]:
        """
        Saves email as draft in Gmail. If OAuth credentials are not connected,
        stores system draft and logs dev confirmation.
        """
        creds = cls.get_credentials()
        sender = settings.GMAIL_SENDER_EMAIL or "me"

        if not creds or not creds.valid:
            logger.info("Gmail OAuth not configured; draft saved in system database.")
            return {
                "saved_in_gmail": False,
                "message_id": f"sys-draft-{base64.b32encode(os.urandom(5)).decode().lower()}",
                "status": "Saved locally in system drafts"
            }

        try:
            service = build('gmail', 'v1', credentials=creds)
            mime_msg = cls.create_mime_message(
                sender=sender,
                to=to,
                subject=subject,
                body_text=body_text,
                body_html=body_html,
                attachment_path=attachment_path
            )
            draft = service.users().drafts().create(
                userId='me',
                body={'message': mime_msg}
            ).execute()
            return {
                "saved_in_gmail": True,
                "draft_id": draft.get('id'),
                "message_id": draft.get('message', {}).get('id'),
                "status": "Saved in Gmail Drafts"
            }
        except Exception as e:
            logger.error(f"Error saving draft in Gmail: {e}")
            return {
                "saved_in_gmail": False,
                "error": str(e),
                "status": "Error saving to Gmail, retained in system"
            }

    @classmethod
    def _create_gmail_smtp_session(cls, clean_email: str, clean_pass: str, timeout: int = 10):
        """
        Connects and authenticates with Google SMTP with dual-port fallback:
        1. Tries port 587 (STARTTLS) - Google's recommended standard
        2. Tries port 465 (SSL)
        Catches Google's abrupt disconnection (WinError 10054) on invalid passwords and explains the requirement.
        """
        import smtplib
        import ssl

        context = ssl.create_default_context()

        # 1. Try Port 587 with STARTTLS
        try:
            server = smtplib.SMTP("smtp.gmail.com", 587, timeout=timeout)
            server.ehlo()
            server.starttls(context=context)
            server.ehlo()
            server.login(clean_email, clean_pass)
            return server
        except smtplib.SMTPAuthenticationError as auth_err:
            raise auth_err
        except (smtplib.SMTPServerDisconnected, ConnectionResetError, OSError):
            pass

        # 2. Try Port 465 with direct SSL
        try:
            server = smtplib.SMTP_SSL("smtp.gmail.com", 465, context=context, timeout=timeout)
            server.login(clean_email, clean_pass)
            return server
        except smtplib.SMTPAuthenticationError as auth_err:
            raise auth_err
        except (smtplib.SMTPServerDisconnected, ConnectionResetError, OSError):
            # Google abruptly drops the TCP connection (WinError 10054) when:
            # 1. Normal account password was used instead of a 16-character Google App Password
            # 2. 2-Step Verification is not enabled on the Google Account
            # 3. Password was revoked or invalid
            raise smtplib.SMTPAuthenticationError(
                535,
                b"Google forcibly closed the connection (WinError 10054). Google blocks normal account passwords for SMTP. You MUST generate a 16-character Google App Password with 2-Step Verification enabled at https://myaccount.google.com/apppasswords"
            )

    @classmethod
    def test_smtp_credentials(cls, email_address: str, app_password: str) -> Dict[str, Any]:
        """
        Validates Gmail SMTP credentials using dual-port connection to smtp.gmail.com.
        """
        import smtplib
        clean_email = (email_address or "").strip()
        clean_pass = (app_password or "").strip().replace(" ", "")

        if not clean_email or not clean_pass:
            return {
                "success": False,
                "message": "Both Gmail address and 16-character App Password are required."
            }

        try:
            server = cls._create_gmail_smtp_session(clean_email, clean_pass, timeout=10)
            server.quit()
            return {
                "success": True,
                "message": f"Successfully authenticated as {clean_email} via Gmail SMTP!"
            }
        except smtplib.SMTPAuthenticationError as auth_err:
            err_msg = str(auth_err)
            if "WinError 10054" in err_msg or "Google forcibly closed" in err_msg:
                return {
                    "success": False,
                    "message": "Google closed the connection (WinError 10054). Google rejected this login because you likely entered your regular Gmail password. Google requires a 16-character App Password generated at https://myaccount.google.com/apppasswords with 2-Step Verification active."
                }
            return {
                "success": False,
                "message": f"Authentication failed: Invalid Gmail credentials. Make sure 2FA is active and use a 16-character Google App Password (from https://myaccount.google.com/apppasswords)."
            }
        except Exception as e:
            err_text = str(e)
            if "10054" in err_text or "unexpectedly closed" in err_text:
                return {
                    "success": False,
                    "message": "Google closed the connection (WinError 10054). Google requires a 16-character Google App Password (created at https://myaccount.google.com/apppasswords), NOT your normal Google login password."
                }
            return {
                "success": False,
                "message": f"SMTP Connection error: {err_text}"
            }

    @classmethod
    def send_via_candidate_smtp(
        cls,
        sender_email: str,
        sender_name: str,
        app_password: str,
        to: str,
        subject: str,
        body_text: str,
        body_html: Optional[str] = None,
        attachment_path: Optional[str] = None
    ) -> Dict[str, Any]:
        """
        Sends email directly through the candidate's personal Gmail account via SMTP.
        Uses full RFC 2822 headers and correct MIME types for maximum inbox deliverability.
        """
        import mimetypes
        from email.utils import formatdate, make_msgid

        clean_email = sender_email.strip()
        clean_pass = app_password.strip().replace(" ", "")

        message = MIMEMultipart("mixed")
        message["To"] = to
        message["From"] = f"{sender_name} <{clean_email}>" if sender_name else clean_email
        message["Reply-To"] = clean_email
        message["Subject"] = subject
        message["Date"] = formatdate(localtime=True)
        message["Message-ID"] = make_msgid(domain="gmail.com")
        message["X-Mailer"] = "SAP-Job-Hunter-MailEngine"

        alt_part = MIMEMultipart("alternative")
        alt_part.attach(MIMEText(body_text, "plain", "utf-8"))
        if body_html:
            alt_part.attach(MIMEText(body_html, "html", "utf-8"))
        message.attach(alt_part)

        if attachment_path and os.path.exists(attachment_path):
            file_path = Path(attachment_path)
            try:
                ctype, encoding = mimetypes.guess_type(str(file_path))
                if ctype is None or encoding is not None:
                    ctype = "application/octet-stream"
                maintype, subtype = ctype.split("/", 1)

                with open(file_path, "rb") as f:
                    part = MIMEBase(maintype, subtype)
                    part.set_payload(f.read())
                encoders.encode_base64(part)
                part.add_header(
                    "Content-Disposition",
                    f'attachment; filename="{file_path.name}"'
                )
                message.attach(part)
                logger.info(f"Attached resume {file_path.name} with MIME {ctype} to SMTP message.")
            except Exception as e:
                logger.error(f"Error attaching resume {attachment_path}: {e}")

        try:
            server = cls._create_gmail_smtp_session(clean_email, clean_pass, timeout=15)
            server.send_message(message)
            server.quit()

            message_id = f"gmail-smtp-{clean_email.split('@')[0]}-{base64.b32encode(os.urandom(6)).decode().lower()}"
            logger.info(f"Successfully sent live email via Gmail SMTP from {clean_email} to {to}")
            return {
                "success": True,
                "message_id": message_id,
                "thread_id": f"thread-{message_id}",
                "mode": f"Live Candidate Gmail ({clean_email})"
            }
        except Exception as e:
            logger.error(f"Failed to send email via SMTP ({clean_email}): {e}")
            err_text = str(e)
            if "10054" in err_text or "unexpectedly closed" in err_text:
                err_text = "Google closed the connection (WinError 10054). Please ensure you are using a 16-character Google App Password from https://myaccount.google.com/apppasswords."
            return {
                "success": False,
                "error": err_text,
                "mode": f"Candidate Gmail SMTP ({clean_email})"
            }

    @classmethod
    def send_email(
        cls,
        to: str,
        subject: str,
        body_text: str,
        body_html: Optional[str] = None,
        attachment_path: Optional[str] = None,
        candidate: Optional[Any] = None
    ) -> Dict[str, Any]:
        """
        Sends the email using:
        1. Candidate's own configured Gmail & App Password (if provided)
        2. Global Gmail API OAuth credentials (if configured)
        3. Simulated dev dispatch (if neither is set)
        """
        # 1. Candidate's personal Gmail credentials
        if candidate and getattr(candidate, "gmail_app_password", None):
            sender_email = candidate.sender_email or candidate.email
            sender_name = candidate.full_name
            return cls.send_via_candidate_smtp(
                sender_email=sender_email,
                sender_name=sender_name,
                app_password=candidate.gmail_app_password,
                to=to,
                subject=subject,
                body_text=body_text,
                body_html=body_html,
                attachment_path=attachment_path
            )

        # 2. Global Gmail API OAuth
        creds = cls.get_credentials()
        sender = settings.GMAIL_SENDER_EMAIL or "me"

        if not creds or not creds.valid:
            # Dev / simulation dispatch
            simulated_id = f"gmail-mock-{base64.b32encode(os.urandom(6)).decode().lower()}"
            logger.info(f"Simulated email send to {to} [Subject: {subject}] (Message ID: {simulated_id})")
            return {
                "success": True,
                "message_id": simulated_id,
                "thread_id": f"thread-{simulated_id}",
                "mode": "Simulation / Dev Mode"
            }

        try:
            service = build('gmail', 'v1', credentials=creds)
            mime_msg = cls.create_mime_message(
                sender=sender,
                to=to,
                subject=subject,
                body_text=body_text,
                body_html=body_html,
                attachment_path=attachment_path
            )
            sent_msg = service.users().messages().send(userId='me', body=mime_msg).execute()
            return {
                "success": True,
                "message_id": sent_msg.get('id'),
                "thread_id": sent_msg.get('threadId'),
                "mode": "Live Gmail API"
            }
        except Exception as e:
            logger.error(f"Failed to send email via Gmail API: {e}")
            return {
                "success": False,
                "error": str(e),
                "mode": "Live Gmail API"
            }

