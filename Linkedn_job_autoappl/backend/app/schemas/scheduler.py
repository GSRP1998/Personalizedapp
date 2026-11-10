from datetime import datetime
from typing import Optional, List
from pydantic import BaseModel, ConfigDict

class SchedulerStatusResponse(BaseModel):
    is_running: bool
    interval_minutes: int
    next_run_time: Optional[datetime] = None
    last_run_time: Optional[datetime] = None
    job_count: int

class SchedulerLogResponse(BaseModel):
    id: int
    execution_time: datetime
    status: str
    jobs_discovered_count: int
    matches_found_count: int
    emails_drafted_count: int
    duration_seconds: float
    error_details: Optional[str] = None
    model_config = ConfigDict(from_attributes=True)

