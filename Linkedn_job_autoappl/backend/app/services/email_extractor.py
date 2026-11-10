import re
from typing import Optional, Tuple, List, Dict

# Prohibited placeholder or no-reply emails to ignore
IGNORED_PATTERNS = [
    r"example\.com", r"test\.com", r"sample\.com", r"yourcompany\.com",
    r"none@.*", r"noreply@.*", r"no-reply@.*", r"donotreply@.*", r"mailer-daemon@.*"
]

class RecruiterContactExtractor:
    """
    Extracts recruiter contacts and emails strictly from job description text.
    Never synthesizes or guesses domains.
    Prioritizes recruiter, talent acquisition, hr, and careers emails.
    """

    @classmethod
    def extract_email(cls, text: str) -> Optional[str]:
        if not text:
            return None

        # Regex for valid email addresses
        email_pattern = r'[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}'
        matches = re.findall(email_pattern, text)

        valid_emails: List[str] = []
        for email in matches:
            email_lower = email.lower()
            # Filter ignored placeholder domains
            if any(re.search(pat, email_lower) for pat in IGNORED_PATTERNS):
                continue
            # Filter file extensions mistakingly matched as domains (.png, .jpg)
            if re.search(r'\.(png|jpg|jpeg|gif|webp|svg|pdf|docx?)$', email_lower):
                continue
            valid_emails.append(email)

        if not valid_emails:
            return None

        # Categorize and prioritize:
        # 1. Recruiter / TA / HR / Hiring / Staffing
        high_priority: List[str] = []
        company_recruitment: List[str] = []
        others: List[str] = []

        for email in valid_emails:
            e_lower = email.lower()
            if any(k in e_lower for k in ["recruiter", "talent", "ta.", "hr.", "hiring", "staffing"]):
                high_priority.append(email)
            elif any(k in e_lower for k in ["careers", "jobs", "apply", "recruitment"]):
                company_recruitment.append(email)
            else:
                others.append(email)

        if high_priority:
            return high_priority[0]
        if company_recruitment:
            return company_recruitment[0]
        return others[0]

    @classmethod
    def extract_recruiter_name(cls, text: str) -> Optional[str]:
        if not text:
            return None

        patterns = [
            r'(?:recruiter|hiring manager|contact person|talent partner|point of contact|posted by|reach out to)[\s:]+([A-Z][a-z]+(?:\s+[A-Z][a-z]+){1,2})',
            r'([A-Z][a-z]+(?:\s+[A-Z][a-z]+){1,2})[\s\-–—]+(?:Lead Technical Recruiter|Senior Recruiter|Talent Acquisition Partner|HR Manager|Hiring Lead)',
            r'Feel free to connect with ([A-Z][a-z]+(?:\s+[A-Z][a-z]+){1,2})',
            r'Send your resume to ([A-Z][a-z]+(?:\s+[A-Z][a-z]+){1,2}) at'
        ]

        for pat in patterns:
            match = re.search(pat, text, re.IGNORECASE)
            if match:
                candidate_name = match.group(1).strip()
                # Ensure it's not a common job phrase or module
                if not any(sap_word in candidate_name.upper() for sap_word in ["SAP", "FICO", "ABAP", "HANA", "JAVA", "INDIA", "GLOBAL", "CORP", "INC"]):
                    return candidate_name

        return None

    @classmethod
    def extract_contacts(cls, text: str) -> Dict[str, Optional[str]]:
        email = cls.extract_email(text)
        recruiter_name = cls.extract_recruiter_name(text)
        return {
            "email": email,
            "name": recruiter_name
        }
