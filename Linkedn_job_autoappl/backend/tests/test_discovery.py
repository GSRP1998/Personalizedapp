import pytest
from unittest.mock import patch
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app.core.database import Base
from app.models.job import JobPost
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
        "description": "Requires 4-7 years of SAP FICO experience. Contact recruiter: sneha@westlake.com"
    },
    {
        "job_id": "4484073580",
        "title": "MM - Senior Consultant - L3",
        "company": "NTT DATA",
        "location": "Hyderabad, Telangana, India",
        "job_url": "https://www.linkedin.com/jobs/view/4484073580",
        "description": "Requires 3-6 years of SAP MM experience. Send CV to hr@nttdata.com"
    }
]

@pytest.fixture(scope="function")
def db_session():
    Base.metadata.create_all(bind=engine)
    session = TestingSessionLocal()
    yield session
    session.close()
    Base.metadata.drop_all(bind=engine)

def test_job_discovery_creates_jobs(db_session):
    with patch.object(JobDiscoveryService, "fetch_linkedin_live_jobs", return_value=MOCK_LIVE_JOBS):
        jobs = JobDiscoveryService.discover_jobs(db_session, limit=5)
        assert len(jobs) > 0
        assert jobs[0].required_sap_module != ""
        assert "linkedin.com" in jobs[0].job_url
        assert jobs[0].location != ""

def test_job_discovery_deduplication(db_session):
    with patch.object(JobDiscoveryService, "fetch_linkedin_live_jobs", return_value=MOCK_LIVE_JOBS):
        jobs_first = JobDiscoveryService.discover_jobs(db_session, limit=20)
        count_first = db_session.query(JobPost).count()
        assert count_first > 0

        # Running discovery again should discover 0 new jobs because all are already in database
        jobs_second = JobDiscoveryService.discover_jobs(db_session, limit=20)
        count_second = db_session.query(JobPost).count()

        assert len(jobs_second) == 0
        assert count_first == count_second

def test_experience_range_extraction():
    min_exp, max_exp = JobDiscoveryService.extract_experience_from_text("Requires 4-7 years of SAP FICO experience")
    assert min_exp == 4.0
    assert max_exp == 7.0

    min_exp2, max_exp2 = JobDiscoveryService.extract_experience_from_text("Candidate should have 5+ years experience in ABAP")
    assert min_exp2 == 5.0
    assert max_exp2 >= 5.0
