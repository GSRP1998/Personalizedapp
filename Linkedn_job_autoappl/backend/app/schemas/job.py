from datetime import datetime
from typing import Optional, Dict, Any
from pydantic import BaseModel, Field, ConfigDict

class JobPostBase(BaseModel):
    title: str = Field(..., max_length=255)
    company_name: str = Field(..., max_length=255)
    description: str
    required_sap_module: str = Field(..., max_length=100)
    required_min_exp: float = Field(0.0, ge=0)
    required_max_exp: float = Field(0.0, ge=0)
    location: str = Field(..., max_length=150)
    work_mode: str = Field("Unspecified", max_length=50)
    posting_date: Optional[datetime] = None
    job_url: str = Field(..., max_length=1000)
    recruiter_name: Optional[str] = None
    recruiter_email: Optional[str] = None
    source: str = Field("Public Job Feeds", max_length=100)
    is_active: bool = True

class JobPostCreate(JobPostBase):
    external_id: Optional[str] = None
    raw_metadata: Optional[Dict[str, Any]] = None

class JobPostResponse(JobPostBase):
    id: int
    external_id: Optional[str] = None
    raw_metadata: Dict[str, Any] = {}
    is_applied: bool = False
    created_at: datetime
    updated_at: datetime
    model_config = ConfigDict(from_attributes=True)

