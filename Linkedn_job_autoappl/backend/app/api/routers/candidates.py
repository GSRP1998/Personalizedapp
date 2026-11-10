import os
import shutil
import uuid
import logging
from typing import List, Optional
from pathlib import Path
from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, status, Query
from fastapi.responses import FileResponse
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.config import settings
from app.models.candidate import Candidate, CandidateSkill, Resume
from app.schemas.candidate import (
    CandidateCreate,
    CandidateUpdate,
    CandidateResponse,
    CandidateSkillCreate,
    CandidateSkillResponse,
    ResumeResponse,
    SMTPTestRequest,
    SMTPTestResponse
)
from app.services.resume_parser import ResumeParser
from app.services.matching_engine import MatchingEngine
from app.services.gmail_service import GmailService

logger = logging.getLogger("candidates_router")
router = APIRouter(prefix="/candidates", tags=["Candidates"])

@router.get("", response_model=List[CandidateResponse])
def get_candidates(
    module: Optional[str] = Query(None, description="Filter by SAP module"),
    active_only: bool = Query(True, description="Filter active only"),
    db: Session = Depends(get_db)
):
    query = db.query(Candidate)
    if active_only:
        query = query.filter(Candidate.is_active == True)
    if module:
        query = query.filter(Candidate.primary_sap_module.ilike(f"%{module}%"))
    return query.order_by(Candidate.id.asc()).all()

@router.post("", response_model=CandidateResponse, status_code=status.HTTP_201_CREATED)
def create_candidate(candidate_in: CandidateCreate, db: Session = Depends(get_db)):
    # Check if email already exists
    existing = db.query(Candidate).filter(Candidate.email == candidate_in.email).first()
    if existing:
        raise HTTPException(status_code=400, detail="A candidate with this email already exists.")

    candidate_data = candidate_in.model_dump(exclude={"skills"})
    candidate = Candidate(
        full_name=candidate_data["full_name"],
        email=candidate_data["email"],
        phone=candidate_data.get("phone"),
        current_location=candidate_data["current_location"],
        notice_period_days=candidate_data.get("notice_period_days", 30),
        current_ctc=candidate_data.get("current_ctc"),
        expected_ctc=candidate_data.get("expected_ctc"),
        primary_sap_module=candidate_data["primary_sap_module"],
        total_experience_years=candidate_data["total_experience_years"],
        relevant_sap_experience_years=candidate_data["relevant_sap_experience_years"],
        min_target_experience=candidate_data["min_target_experience"],
        max_target_experience=candidate_data["max_target_experience"],
        is_active=candidate_data.get("is_active", True),
        sender_email=candidate_data.get("sender_email") or candidate_data["email"],
        gmail_app_password=candidate_data.get("gmail_app_password")
    )
    candidate.preferred_locations = candidate_data.get("preferred_locations", [])
    candidate.secondary_sap_modules = candidate_data.get("secondary_sap_modules", [])
    candidate.preferred_work_modes = candidate_data.get("preferred_work_modes", ["Remote", "Hybrid", "Onsite"])
    candidate.search_keywords = candidate_data.get("search_keywords", [])

    db.add(candidate)
    db.commit()
    db.refresh(candidate)

    # Add initial skills if provided
    if candidate_in.skills:
        for skill_in in candidate_in.skills:
            skill = CandidateSkill(
                candidate_id=candidate.id,
                skill_name=skill_in.skill_name,
                category=skill_in.category,
                proficiency_level=skill_in.proficiency_level,
                years_of_experience=skill_in.years_of_experience
            )
            db.add(skill)
        db.commit()
        db.refresh(candidate)

    # Automatically re-evaluate matching scores for the new candidate
    try:
        MatchingEngine.run_all_matches(db)
    except Exception as e:
        logger.warning(f"Error evaluating matches for new candidate: {e}")

    return candidate

@router.get("/{candidate_id}", response_model=CandidateResponse)
def get_candidate(candidate_id: int, db: Session = Depends(get_db)):
    candidate = db.query(Candidate).filter(Candidate.id == candidate_id).first()
    if not candidate:
        raise HTTPException(status_code=404, detail="Candidate not found")
    return candidate

@router.put("/{candidate_id}", response_model=CandidateResponse)
def update_candidate(
    candidate_id: int,
    candidate_update: CandidateUpdate,
    db: Session = Depends(get_db)
):
    candidate = db.query(Candidate).filter(Candidate.id == candidate_id).first()
    if not candidate:
        raise HTTPException(status_code=404, detail="Candidate not found")

    update_data = candidate_update.model_dump(exclude_unset=True)

    # Check email uniqueness if changing email
    if "email" in update_data and update_data["email"] != candidate.email:
        conflict = db.query(Candidate).filter(Candidate.email == update_data["email"]).first()
        if conflict:
            raise HTTPException(status_code=400, detail="Email already taken by another candidate.")

    for field, value in update_data.items():
        if field == "preferred_locations":
            candidate.preferred_locations = value
        elif field == "secondary_sap_modules":
            candidate.secondary_sap_modules = value
        elif field == "preferred_work_modes":
            candidate.preferred_work_modes = value
        elif field == "search_keywords":
            candidate.search_keywords = value
        else:
            setattr(candidate, field, value)

    db.commit()
    db.refresh(candidate)

    # Re-evaluate matches
    try:
        MatchingEngine.run_all_matches(db)
    except Exception as e:
        logger.warning(f"Error updating matches: {e}")

    return candidate

@router.delete("/{candidate_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_candidate(candidate_id: int, db: Session = Depends(get_db)):
    candidate = db.query(Candidate).filter(Candidate.id == candidate_id).first()
    if not candidate:
        raise HTTPException(status_code=404, detail="Candidate not found")

    # Remove resume files if existing
    for resume in candidate.resumes:
        if resume.file_path and os.path.exists(resume.file_path):
            try:
                os.remove(resume.file_path)
            except Exception:
                pass

    db.delete(candidate)
    db.commit()
    return None

@router.post("/{candidate_id}/resume", response_model=ResumeResponse)
async def upload_resume(
    candidate_id: int,
    file: UploadFile = File(...),
    db: Session = Depends(get_db)
):
    candidate = db.query(Candidate).filter(Candidate.id == candidate_id).first()
    if not candidate:
        raise HTTPException(status_code=404, detail="Candidate not found")

    # Validate file extension
    ext = Path(file.filename or "").suffix.lower()
    if ext not in [".pdf", ".docx", ".doc", ".txt"]:
        raise HTTPException(
            status_code=400,
            detail="Unsupported file format. Please upload PDF, DOCX, or TXT."
        )

    # Save to disk with unique stored name
    unique_filename = f"cand_{candidate_id}_{uuid.uuid4().hex[:8]}{ext}"
    destination_path = settings.UPLOAD_DIR / unique_filename

    with destination_path.open("wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    file_size = destination_path.stat().st_size

    # Parse resume text and extract metadata
    parse_result = ResumeParser.parse_file(destination_path)

    # Create Resume record
    resume_record = Resume(
        candidate_id=candidate.id,
        original_filename=file.filename or "resume" + ext,
        stored_filename=unique_filename,
        file_path=str(destination_path),
        file_size=file_size,
        mime_type=file.content_type or "application/octet-stream",
        parsed_text=parse_result["parsed_text"]
    )
    resume_record.extracted_keywords = parse_result["extracted_keywords"]

    db.add(resume_record)
    db.commit()
    db.refresh(resume_record)

    # Re-evaluate matching scores with new resume data
    try:
        MatchingEngine.run_all_matches(db)
    except Exception as e:
        logger.warning(f"Error re-evaluating matches after resume upload: {e}")

    return resume_record

@router.get("/{candidate_id}/resume/download")
def download_resume(candidate_id: int, db: Session = Depends(get_db)):
    candidate = db.query(Candidate).filter(Candidate.id == candidate_id).first()
    if not candidate:
        raise HTTPException(status_code=404, detail="Candidate not found")
    
    resume = db.query(Resume).filter(Resume.candidate_id == candidate_id).order_by(Resume.id.desc()).first()
    if not resume or not os.path.exists(resume.file_path):
        raise HTTPException(status_code=404, detail="No resume file found for candidate")

    return FileResponse(
        path=resume.file_path,
        filename=resume.original_filename,
        media_type=resume.mime_type
    )

@router.post("/{candidate_id}/skills", response_model=CandidateSkillResponse, status_code=status.HTTP_201_CREATED)
def add_candidate_skill(
    candidate_id: int,
    skill_in: CandidateSkillCreate,
    db: Session = Depends(get_db)
):
    candidate = db.query(Candidate).filter(Candidate.id == candidate_id).first()
    if not candidate:
        raise HTTPException(status_code=404, detail="Candidate not found")

    skill = CandidateSkill(
        candidate_id=candidate.id,
        skill_name=skill_in.skill_name,
        category=skill_in.category,
        proficiency_level=skill_in.proficiency_level,
        years_of_experience=skill_in.years_of_experience
    )
    db.add(skill)
    db.commit()
    db.refresh(skill)

    # Re-evaluate matches
    try:
        MatchingEngine.run_all_matches(db)
    except Exception as e:
        logger.warning(f"Error re-evaluating matches: {e}")

    return skill

@router.delete("/{candidate_id}/skills/{skill_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_candidate_skill(
    candidate_id: int,
    skill_id: int,
    db: Session = Depends(get_db)
):
    skill = db.query(CandidateSkill).filter(
        CandidateSkill.id == skill_id,
        CandidateSkill.candidate_id == candidate_id
    ).first()
    if not skill:
        raise HTTPException(status_code=404, detail="Skill not found")

    db.delete(skill)
    db.commit()

    # Re-evaluate matches
    try:
        MatchingEngine.run_all_matches(db)
    except Exception as e:
        logger.warning(f"Error re-evaluating matches: {e}")

    return None

@router.post("/test-smtp", response_model=SMTPTestResponse)
def test_candidate_smtp(req: SMTPTestRequest):
    """Tests Gmail SMTP connection and credentials without saving."""
    return GmailService.test_smtp_credentials(req.sender_email, req.gmail_app_password)

@router.post("/{candidate_id}/verify-smtp", response_model=SMTPTestResponse)
def verify_candidate_smtp(candidate_id: int, db: Session = Depends(get_db)):
    """Tests the saved SMTP credentials of a specific candidate."""
    candidate = db.query(Candidate).filter(Candidate.id == candidate_id).first()
    if not candidate:
        raise HTTPException(status_code=404, detail="Candidate not found")
    
    sender_email = candidate.sender_email or candidate.email
    if not candidate.gmail_app_password:
        return {
            "success": False,
            "message": f"Candidate {candidate.full_name} does not have a Gmail App Password configured yet."
        }
    
    return GmailService.test_smtp_credentials(sender_email, candidate.gmail_app_password)

