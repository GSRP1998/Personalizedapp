import pytest
from unittest.mock import patch
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app.core.database import Base
from app.models.candidate import Candidate
from app.models.job import JobPost
from app.models.email import EmailDraft, SentApplication
from app.seed_data import seed_database
from app.services.job_discovery import JobDiscoveryService
from app.services.matching_engine import MatchingEngine
from app.services.ai_email_generator import AIEmailGenerator
from app.services.gmail_service import GmailService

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
        JobDiscoveryService.discover_jobs(session, limit=5)
    MatchingEngine.run_all_matches(session)
    yield session
    session.close()
    Base.metadata.drop_all(bind=engine)

def test_ai_email_content_generation(db_session):
    cand = db_session.query(Candidate).first()
    job = db_session.query(JobPost).first()

    content = AIEmailGenerator.generate_email_content(
        candidate=cand,
        job=job,
        matched_skills=["General Ledger", "Accounts Payable"]
    )

    assert "Application for" in content["subject"]
    assert cand.full_name in content["subject"]
    assert cand.full_name in content["body_text"]
    assert cand.primary_sap_module in content["body_text"]
    assert "resume" in content["body_text"].lower()

def test_gmail_mime_composition():
    mime = GmailService.create_mime_message(
        sender="me",
        to="recruiter@example.com",
        subject="Application for SAP Consultant",
        body_text="Dear Recruiter,\nPlease find attached my resume.\nRegards,\nRahul",
        body_html="<p>Dear Recruiter,</p>"
    )
    assert "raw" in mime
    assert len(mime["raw"]) > 50

def test_anti_duplicate_application_prevention(db_session):
    cand = db_session.query(Candidate).first()
    job = db_session.query(JobPost).first()

    first_app = SentApplication(
        candidate_id=cand.id,
        job_id=job.id,
        recipient_email="recruiter@example.com",
        subject="Application for SAP Consultant",
        status="Sent"
    )
    db_session.add(first_app)
    db_session.commit()

    with pytest.raises(Exception):
        duplicate_app = SentApplication(
            candidate_id=cand.id,
            job_id=job.id,
            recipient_email="recruiter@example.com",
            subject="Application for SAP Consultant",
            status="Sent"
        )
        db_session.add(duplicate_app)
        db_session.commit()
    db_session.rollback()
