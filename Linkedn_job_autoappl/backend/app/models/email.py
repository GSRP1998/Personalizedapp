from datetime import datetime
from sqlalchemy import Column, Integer, String, DateTime, Text, ForeignKey, UniqueConstraint
from sqlalchemy.orm import relationship
from app.core.database import Base

class EmailDraft(Base):
    __tablename__ = "email_drafts"

    id = Column(Integer, primary_key=True, index=True)
    match_id = Column(Integer, ForeignKey("job_matches.id", ondelete="CASCADE"), nullable=False, index=True)
    candidate_id = Column(Integer, ForeignKey("candidates.id", ondelete="CASCADE"), nullable=False, index=True)
    job_id = Column(Integer, ForeignKey("job_posts.id", ondelete="CASCADE"), nullable=False, index=True)
    
    recipient_email = Column(String(200), nullable=False)
    recipient_name = Column(String(150), nullable=True)
    subject = Column(String(255), nullable=False)
    body_text = Column(Text, nullable=False)
    body_html = Column(Text, nullable=True)
    resume_path = Column(String(500), nullable=True)
    
    # Status: "Draft", "Pending Approval", "Approved", "Sent", "Rejected", "Failed"
    status = Column(String(50), default="Pending Approval", nullable=False, index=True)
    ai_model_used = Column(String(100), default="Gemini AI / Heuristic Engine")
    
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    match = relationship("JobMatch", back_populates="email_drafts")
    candidate = relationship("Candidate", back_populates="email_drafts")
    job = relationship("JobPost", back_populates="email_drafts")
    sent_application = relationship("SentApplication", back_populates="draft", uselist=False)


class SentApplication(Base):
    __tablename__ = "sent_applications"

    id = Column(Integer, primary_key=True, index=True)
    draft_id = Column(Integer, ForeignKey("email_drafts.id", ondelete="SET NULL"), nullable=True)
    candidate_id = Column(Integer, ForeignKey("candidates.id", ondelete="CASCADE"), nullable=False, index=True)
    job_id = Column(Integer, ForeignKey("job_posts.id", ondelete="CASCADE"), nullable=False, index=True)
    
    recipient_email = Column(String(200), nullable=False)
    subject = Column(String(255), nullable=False)
    gmail_message_id = Column(String(200), nullable=True)
    gmail_thread_id = Column(String(200), nullable=True)
    status = Column(String(50), default="Sent", nullable=False)  # Sent, Failed
    error_message = Column(Text, nullable=True)
    sent_at = Column(DateTime, default=datetime.utcnow)

    # Relationships
    draft = relationship("EmailDraft", back_populates="sent_application")
    candidate = relationship("Candidate", back_populates="sent_applications")
    job = relationship("JobPost", back_populates="sent_applications")

    # Anti-Duplicate constraint: Never apply twice to the same job for the same candidate
    __table_args__ = (
        UniqueConstraint('job_id', 'candidate_id', name='uq_job_candidate_application'),
    )

