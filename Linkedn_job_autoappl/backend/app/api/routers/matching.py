from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session, joinedload

from app.core.database import get_db
from app.models.match import JobMatch
from app.models.job import JobPost
from app.models.email import SentApplication
from app.schemas.match import JobMatchResponse
from app.services.matching_engine import MatchingEngine

router = APIRouter(prefix="/matches", tags=["Job Matching"])

@router.get("", response_model=List[JobMatchResponse])
def get_matches(
    candidate_id: Optional[int] = Query(None, description="Filter by candidate ID"),
    classification: Optional[str] = Query(None, description="Excellent Match, Good Match, etc."),
    is_eligible: Optional[bool] = Query(None, description="Filter by experience eligibility"),
    min_score: Optional[float] = Query(None, description="Minimum match score threshold"),
    exclude_applied: bool = Query(False, description="Exclude matches for already applied jobs"),
    skip: int = 0,
    limit: int = 15000,
    db: Session = Depends(get_db)
):
    query = db.query(JobMatch).options(
        joinedload(JobMatch.candidate),
        joinedload(JobMatch.job).joinedload(JobPost.sent_applications)
    )

    if exclude_applied:
        sent_query = db.query(SentApplication.job_id).filter(SentApplication.status == "Sent")
        if isinstance(candidate_id, int):
            sent_query = sent_query.filter(SentApplication.candidate_id == candidate_id)
        applied_ids = [r[0] for r in sent_query.all()]
        if applied_ids:
            query = query.filter(JobMatch.job_id.notin_(applied_ids))

    if candidate_id and isinstance(candidate_id, int):
        query = query.filter(JobMatch.candidate_id == candidate_id)
    if classification and isinstance(classification, str):
        query = query.filter(JobMatch.match_classification == classification)
    if isinstance(is_eligible, bool):
        query = query.filter(JobMatch.is_eligible == is_eligible)
    if min_score is not None and isinstance(min_score, (int, float)):
        query = query.filter(JobMatch.match_score >= min_score)

    return query.order_by(JobMatch.match_score.desc()).offset(skip).limit(limit).all()

@router.get("/{match_id}", response_model=JobMatchResponse)
def get_match(match_id: int, db: Session = Depends(get_db)):
    match = db.query(JobMatch).options(
        joinedload(JobMatch.candidate),
        joinedload(JobMatch.job)
    ).filter(JobMatch.id == match_id).first()
    if not match:
        raise HTTPException(status_code=404, detail="Match not found")
    return match

@router.post("/evaluate", status_code=status.HTTP_200_OK)
def trigger_matching(db: Session = Depends(get_db)):
    """Runs the matching engine across all active candidates and jobs."""
    matches = MatchingEngine.run_all_matches(db)
    return {
        "status": "success",
        "matches_evaluated": len(matches),
        "message": f"Successfully evaluated {len(matches)} candidate-job combinations."
    }

