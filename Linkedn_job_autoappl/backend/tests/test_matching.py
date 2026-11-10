import pytest
from unittest.mock import patch
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app.core.database import Base
from app.models.candidate import Candidate
from app.models.job import JobPost
from app.models.match import JobMatch
from app.seed_data import seed_database
from app.services.matching_engine import MatchingEngine
from app.services.job_discovery import JobDiscoveryService

SQLALCHEMY_DATABASE_URL = "sqlite:///:memory:"

engine = create_engine(
    SQLALCHEMY_DATABASE_URL,
    connect_args={"check_same_thread": False},
    poolclass=StaticPool,
)
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

MOCK_LIVE_JOBS = [
    {
        "job_id": "4448582205",
        "title": "Analyst Sr.- Functional SAP FI-CO",
        "company": "Westlake Epoxy",
        "location": "Bengaluru, Karnataka, India",
        "job_url": "https://www.linkedin.com/jobs/view/4448582205",
        "description": "Requires 4-7 years of SAP FICO experience. Contact: recruiter@westlake.com"
    }
]

@pytest.fixture(scope="function")
def db_session():
    Base.metadata.create_all(bind=engine)
    session = TestingSessionLocal()
    seed_database(session)
    with patch.object(JobDiscoveryService, "fetch_linkedin_live_jobs", return_value=MOCK_LIVE_JOBS):
        JobDiscoveryService.discover_jobs(session, limit=10)
    yield session
    session.close()
    Base.metadata.drop_all(bind=engine)

def test_module_matching(db_session):
    cand_fico = db_session.query(Candidate).filter(Candidate.primary_sap_module == "SAP FICO").first()
    job_fico = db_session.query(JobPost).filter(JobPost.required_sap_module == "SAP FICO").first()
    
    score = MatchingEngine.evaluate_sap_module(cand_fico, job_fico)
    assert score >= 32.0

def test_experience_eligibility_flagging(db_session):
    # Candidate with max_target_experience = 6.5
    cand_fico = db_session.query(Candidate).filter(Candidate.primary_sap_module == "SAP FICO").first()
    
    # Create high-experience job (e.g. 10-14 years)
    senior_job = JobPost(
        title="SAP FICO Enterprise Architect",
        company_name="MegaCorp",
        description="Requires minimum 10+ years of SAP FICO experience",
        required_sap_module="SAP FICO",
        required_min_exp=10.0,
        required_max_exp=14.0,
        location="Hyderabad",
        job_url="https://linkedin.com/jobs/view/arch-123"
    )
    db_session.add(senior_job)
    db_session.commit()

    score, is_eligible, reason = MatchingEngine.evaluate_experience(cand_fico, senior_job)
    assert is_eligible is False
    assert "Ineligible" in reason

def test_run_all_matches(db_session):
    matches = MatchingEngine.run_all_matches(db_session)
    assert len(matches) > 0
    classifications = {m.match_classification for m in matches}
    assert "Excellent Match" in classifications or "Good Match" in classifications
