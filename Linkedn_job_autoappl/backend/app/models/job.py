import json
from datetime import datetime
from typing import Dict, Any, Optional
from sqlalchemy import Column, Integer, String, Float, Boolean, DateTime, Text, ForeignKey
from sqlalchemy.orm import relationship
from app.core.database import Base

class JobPost(Base):
    __tablename__ = "job_posts"

    id = Column(Integer, primary_key=True, index=True)
    external_id = Column(String(100), index=True, nullable=True)
    source = Column(String(100), default="Public Job Feeds", nullable=False)
    title = Column(String(255), nullable=False, index=True)
    company_name = Column(String(255), nullable=False, index=True)
    description = Column(Text, nullable=False)
    
    # Matching Attributes
    required_sap_module = Column(String(100), nullable=False, index=True)
    required_min_exp = Column(Float, default=0.0, nullable=False)
    required_max_exp = Column(Float, default=0.0, nullable=False)
    location = Column(String(150), nullable=False, index=True)
    work_mode = Column(String(50), default="Unspecified")  # Remote, Hybrid, Onsite, Unspecified
    posting_date = Column(DateTime, nullable=True)
    job_url = Column(String(1000), unique=True, nullable=False, index=True)
    
    # Recruiter Information
    recruiter_name = Column(String(150), nullable=True)
    recruiter_email = Column(String(200), nullable=True, index=True)
    
    raw_metadata_json = Column(Text, default="{}", nullable=True)
    is_active = Column(Boolean, default=True, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    matches = relationship("JobMatch", back_populates="job", cascade="all, delete-orphan")
    email_drafts = relationship("EmailDraft", back_populates="job", cascade="all, delete-orphan")
    sent_applications = relationship("SentApplication", back_populates="job", cascade="all, delete-orphan")

    @property
    def is_applied(self) -> bool:
        if not self.sent_applications:
            return False
        return any(app.status == "Sent" for app in self.sent_applications)

    @property
    def raw_metadata(self) -> Dict[str, Any]:
        try:
            return json.loads(self.raw_metadata_json or "{}")
        except Exception:
            return {}

    @raw_metadata.setter
    def raw_metadata(self, val: Dict[str, Any]):
        self.raw_metadata_json = json.dumps(val or {})

