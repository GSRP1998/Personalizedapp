import json
from datetime import datetime
from typing import List
from sqlalchemy import Column, Integer, String, Float, Boolean, DateTime, Text, ForeignKey
from sqlalchemy.orm import relationship
from app.core.database import Base

class Candidate(Base):
    __tablename__ = "candidates"

    id = Column(Integer, primary_key=True, index=True)
    full_name = Column(String(100), nullable=False)
    email = Column(String(120), nullable=False, unique=True, index=True)
    phone = Column(String(30), nullable=True)
    current_location = Column(String(100), nullable=False)
    preferred_locations_json = Column(Text, default="[]", nullable=False)  # JSON list
    notice_period_days = Column(Integer, default=30, nullable=False)
    current_ctc = Column(String(50), nullable=True)
    expected_ctc = Column(String(50), nullable=True)
    
    # SAP Focus & Experience
    primary_sap_module = Column(String(50), nullable=False, index=True)  # e.g., "SAP FICO", "SAP MM"
    secondary_sap_modules_json = Column(Text, default="[]", nullable=False)  # JSON list
    total_experience_years = Column(Float, nullable=False)
    relevant_sap_experience_years = Column(Float, nullable=False)
    min_target_experience = Column(Float, nullable=False)
    max_target_experience = Column(Float, nullable=False)
    
    # Preferences & Search
    preferred_work_modes_json = Column(Text, default="[\"Remote\", \"Hybrid\", \"Onsite\"]", nullable=False)
    search_keywords_json = Column(Text, default="[]", nullable=False)
    is_active = Column(Boolean, default=True, nullable=False)
    
    # Dedicated Candidate Gmail Credentials for Recruiter Outreach
    sender_email = Column(String(150), nullable=True)  # Candidate's Gmail address (e.g. suresh1007sap@gmail.com)
    gmail_app_password = Column(String(100), nullable=True)  # 16-character Google App Password
    
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    skills = relationship("CandidateSkill", back_populates="candidate", cascade="all, delete-orphan")
    resumes = relationship("Resume", back_populates="candidate", cascade="all, delete-orphan")
    matches = relationship("JobMatch", back_populates="candidate", cascade="all, delete-orphan")
    email_drafts = relationship("EmailDraft", back_populates="candidate", cascade="all, delete-orphan")
    sent_applications = relationship("SentApplication", back_populates="candidate", cascade="all, delete-orphan")

    @property
    def preferred_locations(self) -> List[str]:
        try:
            return json.loads(self.preferred_locations_json or "[]")
        except Exception:
            return []

    @preferred_locations.setter
    def preferred_locations(self, val: List[str]):
        self.preferred_locations_json = json.dumps(val or [])

    @property
    def secondary_sap_modules(self) -> List[str]:
        try:
            return json.loads(self.secondary_sap_modules_json or "[]")
        except Exception:
            return []

    @secondary_sap_modules.setter
    def secondary_sap_modules(self, val: List[str]):
        self.secondary_sap_modules_json = json.dumps(val or [])

    @property
    def preferred_work_modes(self) -> List[str]:
        try:
            return json.loads(self.preferred_work_modes_json or "[]")
        except Exception:
            return []

    @preferred_work_modes.setter
    def preferred_work_modes(self, val: List[str]):
        self.preferred_work_modes_json = json.dumps(val or [])

    @property
    def search_keywords(self) -> List[str]:
        try:
            return json.loads(self.search_keywords_json or "[]")
        except Exception:
            return []

    @search_keywords.setter
    def search_keywords(self, val: List[str]):
        self.search_keywords_json = json.dumps(val or [])


class CandidateSkill(Base):
    __tablename__ = "candidate_skills"

    id = Column(Integer, primary_key=True, index=True)
    candidate_id = Column(Integer, ForeignKey("candidates.id", ondelete="CASCADE"), nullable=False, index=True)
    skill_name = Column(String(100), nullable=False)
    category = Column(String(50), default="Technical")  # Core SAP, Technical, Functional, Integration, Certification
    proficiency_level = Column(String(30), default="Intermediate")  # Beginner, Intermediate, Advanced, Expert
    years_of_experience = Column(Float, default=1.0)

    candidate = relationship("Candidate", back_populates="skills")


class Resume(Base):
    __tablename__ = "resumes"

    id = Column(Integer, primary_key=True, index=True)
    candidate_id = Column(Integer, ForeignKey("candidates.id", ondelete="CASCADE"), nullable=False, index=True)
    original_filename = Column(String(255), nullable=False)
    stored_filename = Column(String(255), nullable=False)
    file_path = Column(String(500), nullable=False)
    file_size = Column(Integer, default=0)
    mime_type = Column(String(100), nullable=False)
    parsed_text = Column(Text, nullable=True)
    extracted_keywords_json = Column(Text, default="[]", nullable=True)
    uploaded_at = Column(DateTime, default=datetime.utcnow)

    candidate = relationship("Candidate", back_populates="resumes")

    @property
    def extracted_keywords(self) -> List[str]:
        try:
            return json.loads(self.extracted_keywords_json or "[]")
        except Exception:
            return []

    @extracted_keywords.setter
    def extracted_keywords(self, val: List[str]):
        self.extracted_keywords_json = json.dumps(val or [])

