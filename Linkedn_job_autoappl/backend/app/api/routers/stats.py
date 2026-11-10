from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.models.candidate import Candidate
from app.models.job import JobPost
from app.models.match import JobMatch
from app.models.email import EmailDraft, SentApplication
from app.services.scheduler_service import scheduler_service

router = APIRouter(prefix="/stats", tags=["Overview & Statistics"])

@router.get("/overview")
def get_dashboard_overview(db: Session = Depends(get_db)):
    total_jobs = db.query(JobPost).count()
    total_candidates = db.query(Candidate).filter(Candidate.is_active == True).count()
    
    applied_job_ids = [r[0] for r in db.query(SentApplication.job_id).filter(SentApplication.status == "Sent").all()]

    unapplied_jobs_count = db.query(JobPost).filter(
        JobPost.is_active == True,
        JobPost.id.notin_(applied_job_ids) if applied_job_ids else True
    ).count()
    
    excellent_matches = db.query(JobMatch).filter(
        JobMatch.match_classification == "Excellent Match",
        JobMatch.is_eligible == True,
        JobMatch.job_id.notin_(applied_job_ids) if applied_job_ids else True
    ).count()
    
    good_matches = db.query(JobMatch).filter(
        JobMatch.match_classification == "Good Match",
        JobMatch.is_eligible == True,
        JobMatch.job_id.notin_(applied_job_ids) if applied_job_ids else True
    ).count()
    
    emails_awaiting_approval = db.query(EmailDraft).filter(
        EmailDraft.status == "Pending Approval"
    ).count()
    
    emails_sent = db.query(SentApplication).filter(
        SentApplication.status == "Sent"
    ).count()
    
    jobs_rejected = db.query(JobMatch).filter(
        (JobMatch.is_eligible == False) | (JobMatch.match_classification == "Not Recommended")
    ).count()

    sched_status = scheduler_service.get_status()

    return {
        "total_jobs_discovered": total_jobs,
        "unapplied_jobs_count": unapplied_jobs_count,
        "total_candidates": total_candidates,
        "excellent_matches": excellent_matches,
        "good_matches": good_matches,
        "emails_awaiting_approval": emails_awaiting_approval,
        "emails_sent": emails_sent,
        "jobs_rejected_by_matching_rules": jobs_rejected,
        "scheduler_is_running": sched_status["is_running"],
        "scheduler_interval_minutes": sched_status["interval_minutes"],
        "next_run_time": sched_status["next_run_time"]
    }

