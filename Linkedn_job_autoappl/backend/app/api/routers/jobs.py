from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session, joinedload

from app.core.database import get_db
from app.models.job import JobPost
from app.models.email import SentApplication
from app.schemas.job import JobPostResponse, JobPostCreate
from app.services.job_discovery import JobDiscoveryService
from app.services.matching_engine import MatchingEngine

router = APIRouter(prefix="/jobs", tags=["Job Opportunities"])

@router.get("", response_model=List[JobPostResponse])
def get_jobs(
    module: Optional[str] = Query(None, description="Filter by SAP module"),
    location: Optional[str] = Query(None, description="Filter by location"),
    has_email: Optional[bool] = Query(None, description="Filter jobs with recruiter email available"),
    work_mode: Optional[str] = Query(None, description="Filter by work mode (Remote/Hybrid/Onsite)"),
    exclude_applied: bool = Query(False, description="Exclude jobs that already have sent applications"),
    candidate_id: Optional[int] = Query(None, description="Filter applied status by candidate"),
    skip: int = 0,
    limit: int = 10000,
    db: Session = Depends(get_db)
):
    query = db.query(JobPost).options(
        joinedload(JobPost.sent_applications)
    ).filter(JobPost.is_active == True)

    if exclude_applied:
        sent_query = db.query(SentApplication.job_id).filter(SentApplication.status == "Sent")
        if isinstance(candidate_id, int):
            sent_query = sent_query.filter(SentApplication.candidate_id == candidate_id)
        applied_ids = [r[0] for r in sent_query.all()]
        if applied_ids:
            query = query.filter(JobPost.id.notin_(applied_ids))

    if module and isinstance(module, str):
        query = query.filter(JobPost.required_sap_module.ilike(f"%{module}%"))
    if location and isinstance(location, str):
        query = query.filter(JobPost.location.ilike(f"%{location}%"))
    if has_email is True:
        query = query.filter(JobPost.recruiter_email.isnot(None), JobPost.recruiter_email != "")
    elif has_email is False:
        query = query.filter((JobPost.recruiter_email.is_(None)) | (JobPost.recruiter_email == ""))
    if work_mode and isinstance(work_mode, str):
        query = query.filter(JobPost.work_mode.ilike(f"%{work_mode}%"))

    return query.order_by(JobPost.id.desc()).offset(skip).limit(limit).all()

@router.post("", response_model=JobPostResponse, status_code=status.HTTP_201_CREATED)
def create_job(job_in: JobPostCreate, db: Session = Depends(get_db)):
    # Check if job_url exists
    existing = db.query(JobPost).filter(JobPost.job_url == job_in.job_url).first()
    if existing:
        raise HTTPException(status_code=400, detail="A job with this URL already exists.")

    job_data = job_in.model_dump()
    raw_meta = job_data.pop("raw_metadata", {})

    job = JobPost(**job_data)
    job.raw_metadata = raw_meta or {}

    db.add(job)
    db.commit()
    db.refresh(job)

    # Immediately evaluate matches for the new job
    MatchingEngine.run_all_matches(db)

    return job

@router.get("/{job_id}", response_model=JobPostResponse)
def get_job(job_id: int, db: Session = Depends(get_db)):
    job = db.query(JobPost).filter(JobPost.id == job_id).first()
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    return job

@router.post("/discover/trigger", status_code=status.HTTP_200_OK)
def trigger_job_discovery(db: Session = Depends(get_db)):
    """Triggers an immediate job discovery and re-evaluates matches."""
    new_jobs = JobDiscoveryService.discover_jobs(db)
    MatchingEngine.run_all_matches(db)
    return {
        "status": "success",
        "new_jobs_discovered": len(new_jobs),
        "message": f"Successfully discovered {len(new_jobs)} new opportunities and updated match scores."
    }

