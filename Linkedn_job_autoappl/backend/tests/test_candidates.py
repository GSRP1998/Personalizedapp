import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app.core.database import Base, get_db
from app.main import app
from app.models.candidate import Candidate, CandidateSkill, Resume
from app.seed_data import seed_database

# In-memory SQLite for testing
SQLALCHEMY_DATABASE_URL = "sqlite:///:memory:"

engine = create_engine(
    SQLALCHEMY_DATABASE_URL,
    connect_args={"check_same_thread": False},
    poolclass=StaticPool,
)
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

def override_get_db():
    db = TestingSessionLocal()
    try:
        yield db
    finally:
        db.close()

app.dependency_overrides[get_db] = override_get_db

@pytest.fixture(scope="module", autouse=True)
def setup_test_db():
    Base.metadata.create_all(bind=engine)
    db = TestingSessionLocal()
    seed_database(db)
    db.close()
    yield
    Base.metadata.drop_all(bind=engine)

client = TestClient(app)

def test_health_check():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json()["status"] == "healthy"

def test_get_seeded_candidates():
    response = client.get("/api/candidates")
    assert response.status_code == 200
    data = response.json()
    assert len(data) >= 4
    # Check that modules include FICO, MM, ABAP, SD
    modules = [c["primary_sap_module"] for c in data]
    assert "SAP FICO" in modules
    assert "SAP MM" in modules
    assert "SAP ABAP" in modules
    assert "SAP SD" in modules

def test_create_candidate():
    new_candidate = {
        "full_name": "Kavita Rao",
        "email": "kavita.rao.hana@example.com",
        "phone": "+91 99887 76655",
        "current_location": "Hyderabad",
        "preferred_locations": ["Hyderabad", "Bengaluru"],
        "notice_period_days": 15,
        "current_ctc": "16 LPA",
        "expected_ctc": "22 LPA",
        "primary_sap_module": "SAP HANA",
        "secondary_sap_modules": ["HANA Modeling", "SQLScript"],
        "total_experience_years": 6.0,
        "relevant_sap_experience_years": 5.0,
        "min_target_experience": 4.0,
        "max_target_experience": 8.0,
        "preferred_work_modes": ["Remote", "Hybrid"],
        "search_keywords": ["SAP HANA Consultant", "Calculation Views"],
        "is_active": True,
        "skills": [
            {
                "skill_name": "HANA Modeling",
                "category": "Core SAP",
                "proficiency_level": "Expert",
                "years_of_experience": 5.0
            }
        ]
    }
    response = client.post("/api/candidates", json=new_candidate)
    assert response.status_code == 201
    created = response.json()
    assert created["full_name"] == "Kavita Rao"
    assert created["primary_sap_module"] == "SAP HANA"
    assert len(created["skills"]) == 1
    assert created["skills"][0]["skill_name"] == "HANA Modeling"

def test_update_candidate():
    # First get a candidate
    candidates = client.get("/api/candidates").json()
    cand_id = candidates[0]["id"]

    update_payload = {
        "expected_ctc": "24 LPA",
        "notice_period_days": 20
    }
    response = client.put(f"/api/candidates/{cand_id}", json=update_payload)
    assert response.status_code == 200
    updated = response.json()
    assert updated["expected_ctc"] == "24 LPA"
    assert updated["notice_period_days"] == 20

def test_candidate_resume_upload():
    candidates = client.get("/api/candidates").json()
    cand_id = candidates[0]["id"]

    sample_resume_content = b"""
    Resume of Test Candidate
    SAP FICO Consultant with 4 years of experience.
    Skills: SAP FICO, General Ledger, Accounts Payable, Asset Accounting.
    Email: test.candidate@example.com
    """
    response = client.post(
        f"/api/candidates/{cand_id}/resume",
        files={"file": ("test_resume.txt", sample_resume_content, "text/plain")}
    )
    assert response.status_code == 200
    resume_data = response.json()
    assert resume_data["original_filename"] == "test_resume.txt"
    assert "SAP FICO" in resume_data["extracted_keywords"]

def test_candidate_gmail_credentials():
    # Update candidate with sender_email and gmail_app_password
    candidates = client.get("/api/candidates").json()
    cand_id = candidates[0]["id"]

    update_payload = {
        "sender_email": "suresh.sap.candidate@gmail.com",
        "gmail_app_password": "abcd efgh ijkl mnop"
    }
    response = client.put(f"/api/candidates/{cand_id}", json=update_payload)
    assert response.status_code == 200
    updated = response.json()
    assert updated["sender_email"] == "suresh.sap.candidate@gmail.com"
    assert updated["gmail_app_password"] == "abcd efgh ijkl mnop"

def test_smtp_test_endpoint():
    # Calling test-smtp endpoint with empty credentials returns validation error message
    response = client.post("/api/candidates/test-smtp", json={"sender_email": "", "gmail_app_password": ""})
    assert response.status_code == 200
    res = response.json()
    assert res["success"] is False
    assert "required" in res["message"].lower()

