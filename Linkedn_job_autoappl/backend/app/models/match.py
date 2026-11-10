import json
from datetime import datetime
from typing import List
from sqlalchemy import Column, Integer, String, Float, Boolean, DateTime, Text, ForeignKey, UniqueConstraint
from sqlalchemy.orm import relationship
from app.core.database import Base

class JobMatch(Base):
    __tablename__ = "job_matches"

    id = Column(Integer, primary_key=True, index=True)
    job_id = Column(Integer, ForeignKey("job_posts.id", ondelete="CASCADE"), nullable=False, index=True)
    candidate_id = Column(Integer, ForeignKey("candidates.id", ondelete="CASCADE"), nullable=False, index=True)
    
    # Scores
    match_score = Column(Float, nullable=False, index=True)  # Overall 0-100
    sap_module_score = Column(Float, default=0.0)             # max 35
    experience_score = Column(Float, default=0.0)             # max 25
    skills_score = Column(Float, default=0.0)                 # max 20
    location_score = Column(Float, default=0.0)               # max 10
    title_score = Column(Float, default=0.0)                  # max 10
    
    # Classification & Eligibility
    match_classification = Column(String(50), nullable=False) # Excellent Match, Good Match, Moderate Match, Not Recommended
    is_eligible = Column(Boolean, default=True, nullable=False)
    eligibility_reason = Column(Text, nullable=True)
    matched_skills_json = Column(Text, default="[]", nullable=False)
    
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    job = relationship("JobPost", back_populates="matches")
    candidate = relationship("Candidate", back_populates="matches")
    email_drafts = relationship("EmailDraft", back_populates="match", cascade="all, delete-orphan")

    @property
    def is_applied(self) -> bool:
        if self.job and getattr(self.job, 'sent_applications', None):
            return any(
                app.status == "Sent" and app.candidate_id == self.candidate_id 
                for app in self.job.sent_applications
            )
        return False

    __table_args__ = (
        UniqueConstraint('job_id', 'candidate_id', name='uq_job_candidate_match'),
    )

    @property
    def matched_skills(self) -> List[str]:
        try:
            return json.loads(self.matched_skills_json or "[]")
        except Exception:
            return []

    @matched_skills.setter
    def matched_skills(self, val: List[str]):
        self.matched_skills_json = json.dumps(val or [])

