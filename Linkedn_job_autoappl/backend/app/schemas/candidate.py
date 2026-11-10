from datetime import datetime
from typing import List, Optional
from pydantic import BaseModel, Field, ConfigDict

# Skill Schemas
class CandidateSkillBase(BaseModel):
    skill_name: str = Field(..., json_schema_extra={"example": "GL Accounting"})
    category: str = Field("Technical", json_schema_extra={"example": "Core SAP"})
    proficiency_level: str = Field("Intermediate", json_schema_extra={"example": "Expert"})
    years_of_experience: float = Field(1.0, ge=0)

class CandidateSkillCreate(CandidateSkillBase):
    pass

class CandidateSkillResponse(CandidateSkillBase):
    id: int
    candidate_id: int
    model_config = ConfigDict(from_attributes=True)


# Resume Schemas
class ResumeResponse(BaseModel):
    id: int
    candidate_id: int
    original_filename: str
    stored_filename: str
    file_size: int
    mime_type: str
    parsed_text: Optional[str] = None
    extracted_keywords: List[str] = []
    uploaded_at: datetime
    model_config = ConfigDict(from_attributes=True)


# Candidate Schemas
class CandidateBase(BaseModel):
    full_name: str = Field(..., min_length=2, max_length=100)
    email: str = Field(..., max_length=120)
    phone: Optional[str] = None
    current_location: str = Field(..., max_length=100)
    preferred_locations: List[str] = Field(default_factory=list)
    notice_period_days: int = Field(30, ge=0)
    current_ctc: Optional[str] = None
    expected_ctc: Optional[str] = None
    primary_sap_module: str = Field(..., json_schema_extra={"example": "SAP FICO"})
    secondary_sap_modules: List[str] = Field(default_factory=list)
    total_experience_years: float = Field(..., ge=0)
    relevant_sap_experience_years: float = Field(..., ge=0)
    min_target_experience: float = Field(..., ge=0)
    max_target_experience: float = Field(..., ge=0)
    preferred_work_modes: List[str] = Field(default_factory=lambda: ["Remote", "Hybrid", "Onsite"])
    search_keywords: List[str] = Field(default_factory=list)
    is_active: bool = True
    sender_email: Optional[str] = None
    gmail_app_password: Optional[str] = None

class CandidateCreate(CandidateBase):
    skills: Optional[List[CandidateSkillCreate]] = None

class CandidateUpdate(BaseModel):
    full_name: Optional[str] = None
    email: Optional[str] = None
    phone: Optional[str] = None
    current_location: Optional[str] = None
    preferred_locations: Optional[List[str]] = None
    notice_period_days: Optional[int] = None
    current_ctc: Optional[str] = None
    expected_ctc: Optional[str] = None
    primary_sap_module: Optional[str] = None
    secondary_sap_modules: Optional[List[str]] = None
    total_experience_years: Optional[float] = None
    relevant_sap_experience_years: Optional[float] = None
    min_target_experience: Optional[float] = None
    max_target_experience: Optional[float] = None
    preferred_work_modes: Optional[List[str]] = None
    search_keywords: Optional[List[str]] = None
    is_active: Optional[bool] = None
    sender_email: Optional[str] = None
    gmail_app_password: Optional[str] = None

class SMTPTestRequest(BaseModel):
    sender_email: str
    gmail_app_password: str

class SMTPTestResponse(BaseModel):
    success: bool
    message: str

class CandidateResponse(CandidateBase):
    id: int
    skills: List[CandidateSkillResponse] = []
    resumes: List[ResumeResponse] = []
    created_at: datetime
    updated_at: datetime
    model_config = ConfigDict(from_attributes=True)
