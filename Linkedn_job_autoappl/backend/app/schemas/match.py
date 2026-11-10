from datetime import datetime
from typing import List, Optional
from pydantic import BaseModel, ConfigDict
from app.schemas.candidate import CandidateResponse
from app.schemas.job import JobPostResponse

class JobMatchBase(BaseModel):
    job_id: int
    candidate_id: int
    match_score: float
    sap_module_score: float
    experience_score: float
    skills_score: float
    location_score: float
    title_score: float
    match_classification: str
    is_eligible: bool
    eligibility_reason: Optional[str] = None
    matched_skills: List[str] = []

class JobMatchResponse(JobMatchBase):
    id: int
    is_applied: bool = False
    created_at: datetime
    updated_at: datetime
    candidate: Optional[CandidateResponse] = None
    job: Optional[JobPostResponse] = None
    model_config = ConfigDict(from_attributes=True)

