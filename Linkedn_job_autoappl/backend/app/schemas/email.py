from datetime import datetime
from typing import Optional
from pydantic import BaseModel, ConfigDict
from app.schemas.candidate import CandidateResponse
from app.schemas.job import JobPostResponse

class EmailDraftUpdate(BaseModel):
    subject: Optional[str] = None
    body_text: Optional[str] = None
    recipient_email: Optional[str] = None

class EmailDraftResponse(BaseModel):
    id: int
    match_id: int
    candidate_id: int
    job_id: int
    recipient_email: str
    recipient_name: Optional[str] = None
    subject: str
    body_text: str
    body_html: Optional[str] = None
    resume_path: Optional[str] = None
    status: str
    ai_model_used: str
    created_at: datetime
    updated_at: datetime
    candidate: Optional[CandidateResponse] = None
    job: Optional[JobPostResponse] = None
    model_config = ConfigDict(from_attributes=True)

class SentApplicationResponse(BaseModel):
    id: int
    draft_id: Optional[int] = None
    candidate_id: int
    job_id: int
    recipient_email: str
    subject: str
    gmail_message_id: Optional[str] = None
    gmail_thread_id: Optional[str] = None
    status: str
    error_message: Optional[str] = None
    sent_at: datetime
    candidate: Optional[CandidateResponse] = None
    job: Optional[JobPostResponse] = None
    draft: Optional[EmailDraftResponse] = None
    model_config = ConfigDict(from_attributes=True)

class GmailStatusResponse(BaseModel):
    connected: bool
    email_address: Optional[str] = None
    messages_total: Optional[int] = None
    status: str

