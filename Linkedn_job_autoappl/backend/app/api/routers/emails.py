from datetime import datetime, timezone
from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session, joinedload

from app.core.database import get_db
from app.models.email import EmailDraft, SentApplication
from app.models.match import JobMatch
from app.schemas.email import (
    EmailDraftResponse,
    EmailDraftUpdate,
    SentApplicationResponse,
    GmailStatusResponse
)
from app.services.ai_email_generator import AIEmailGenerator
from app.services.gmail_service import GmailService

router = APIRouter(prefix="/emails", tags=["Email Center"])

@router.get("/gmail/status", response_model=GmailStatusResponse)
def get_gmail_status():
    """Returns connected Gmail sender details and authorization status."""
    return GmailService.get_sender_profile()

@router.get("/drafts", response_model=List[EmailDraftResponse])
def get_email_drafts(
    status_filter: Optional[str] = Query(None, description="Draft status: Pending Approval, Approved, Sent, Rejected"),
    candidate_id: Optional[int] = Query(None, description="Filter by candidate ID"),
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db)
):
    query = db.query(EmailDraft).options(
        joinedload(EmailDraft.candidate),
        joinedload(EmailDraft.job)
    )
    if status_filter:
        query = query.filter(EmailDraft.status == status_filter)
    if candidate_id:
        query = query.filter(EmailDraft.candidate_id == candidate_id)

    return query.order_by(EmailDraft.id.desc()).offset(skip).limit(limit).all()

@router.get("/drafts/{draft_id}", response_model=EmailDraftResponse)
def get_email_draft(draft_id: int, db: Session = Depends(get_db)):
    draft = db.query(EmailDraft).options(
        joinedload(EmailDraft.candidate),
        joinedload(EmailDraft.job)
    ).filter(EmailDraft.id == draft_id).first()
    if not draft:
        raise HTTPException(status_code=404, detail="Email draft not found")
    return draft

@router.put("/drafts/{draft_id}", response_model=EmailDraftResponse)
def update_email_draft(
    draft_id: int,
    draft_update: EmailDraftUpdate,
    db: Session = Depends(get_db)
):
    draft = db.query(EmailDraft).filter(EmailDraft.id == draft_id).first()
    if not draft:
        raise HTTPException(status_code=404, detail="Email draft not found")

    if draft_update.subject is not None:
        draft.subject = draft_update.subject
    if draft_update.body_text is not None:
        draft.body_text = draft_update.body_text
        paragraphs = "".join([f"<p>{p.strip()}</p>" for p in draft_update.body_text.split("\n\n") if p.strip()])
        draft.body_html = f"<div style=\"font-family: Arial, sans-serif; font-size: 14px; line-height: 1.6;\">{paragraphs}</div>"
    if draft_update.recipient_email is not None:
        draft.recipient_email = draft_update.recipient_email

    db.commit()
    db.refresh(draft)
    return draft

@router.post("/drafts/{draft_id}/approve", response_model=EmailDraftResponse)
def approve_email_draft(draft_id: int, db: Session = Depends(get_db)):
    draft = db.query(EmailDraft).filter(EmailDraft.id == draft_id).first()
    if not draft:
        raise HTTPException(status_code=404, detail="Email draft not found")

    draft.status = "Approved"
    db.commit()
    db.refresh(draft)
    return draft

@router.post("/drafts/{draft_id}/reject", response_model=EmailDraftResponse)
def reject_email_draft(draft_id: int, db: Session = Depends(get_db)):
    draft = db.query(EmailDraft).filter(EmailDraft.id == draft_id).first()
    if not draft:
        raise HTTPException(status_code=404, detail="Email draft not found")

    draft.status = "Rejected"
    db.commit()
    db.refresh(draft)
    return draft

@router.post("/drafts/{draft_id}/send", response_model=SentApplicationResponse)
def send_email_draft(draft_id: int, db: Session = Depends(get_db)):
    draft = db.query(EmailDraft).filter(EmailDraft.id == draft_id).first()
    if not draft:
        raise HTTPException(status_code=404, detail="Email draft not found")

    # Anti-Duplicate Check: ensure no application already exists for this candidate & job
    existing_sent = db.query(SentApplication).filter(
        SentApplication.candidate_id == draft.candidate_id,
        SentApplication.job_id == draft.job_id
    ).first()
    if existing_sent:
        raise HTTPException(
            status_code=400,
            detail=f"Duplicate Prevention: An application has already been sent to this job for this candidate on {existing_sent.sent_at}."
        )

    # Dispatch via Candidate Gmail SMTP or Gmail API
    result = GmailService.send_email(
        to=draft.recipient_email,
        subject=draft.subject,
        body_text=draft.body_text,
        body_html=draft.body_html,
        attachment_path=draft.resume_path,
        candidate=draft.candidate
    )

    if not result.get("success"):
        draft.status = "Failed"
        db.commit()
        raise HTTPException(
            status_code=500,
            detail=f"Failed to send email via Gmail: {result.get('error', 'Unknown error')}"
        )

    # Create SentApplication record
    sent_app = SentApplication(
        draft_id=draft.id,
        candidate_id=draft.candidate_id,
        job_id=draft.job_id,
        recipient_email=draft.recipient_email,
        subject=draft.subject,
        gmail_message_id=result.get("message_id"),
        gmail_thread_id=result.get("thread_id"),
        status="Sent",
        sent_at=datetime.now(timezone.utc)
    )
    draft.status = "Sent"
    db.add(sent_app)
    db.commit()
    db.refresh(sent_app)

    return sent_app

@router.post("/generate-for-match/{match_id}", response_model=EmailDraftResponse)
def generate_draft_for_match(match_id: int, db: Session = Depends(get_db)):
    match = db.query(JobMatch).filter(JobMatch.id == match_id).first()
    if not match:
        raise HTTPException(status_code=404, detail="Match not found")

    if not match.job.recruiter_email:
        raise HTTPException(
            status_code=400,
            detail="Cannot generate application email: No recruiter email available for this job posting."
        )

    # Check if application has already been sent for this candidate and job
    existing_sent = db.query(SentApplication).filter(
        SentApplication.candidate_id == match.candidate_id,
        SentApplication.job_id == match.job_id,
        SentApplication.status == "Sent"
    ).first()
    if existing_sent:
        raise HTTPException(
            status_code=400,
            detail=f"An application has already been sent to this job for {match.candidate.full_name} on {existing_sent.sent_at}."
        )

    # Check for existing draft
    existing = db.query(EmailDraft).filter(
        EmailDraft.candidate_id == match.candidate_id,
        EmailDraft.job_id == match.job_id
    ).first()
    if existing:
        return existing

    # Find resume
    cand = match.candidate
    resume_path = cand.resumes[-1].file_path if cand.resumes else None

    content = AIEmailGenerator.generate_email_content(
        candidate=cand,
        job=match.job,
        matched_skills=match.matched_skills
    )

    draft = EmailDraft(
        match_id=match.id,
        candidate_id=cand.id,
        job_id=match.job.id,
        recipient_email=match.job.recruiter_email,
        recipient_name=match.job.recruiter_name,
        subject=content["subject"],
        body_text=content["body_text"],
        body_html=content["body_html"],
        resume_path=resume_path,
        status="Pending Approval",
        ai_model_used=content["ai_model_used"]
    )
    db.add(draft)
    db.commit()
    db.refresh(draft)

    # Save to Gmail drafts if possible
    GmailService.save_draft_to_gmail(
        to=draft.recipient_email,
        subject=draft.subject,
        body_text=draft.body_text,
        body_html=draft.body_html,
        attachment_path=draft.resume_path
    )

    return draft

@router.get("/history", response_model=List[SentApplicationResponse])
def get_sent_history(
    candidate_id: Optional[int] = Query(None, description="Filter by candidate ID"),
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db)
):
    query = db.query(SentApplication).options(
        joinedload(SentApplication.candidate),
        joinedload(SentApplication.job),
        joinedload(SentApplication.draft)
    )
    if candidate_id:
        query = query.filter(SentApplication.candidate_id == candidate_id)

    return query.order_by(SentApplication.sent_at.desc()).offset(skip).limit(limit).all()

