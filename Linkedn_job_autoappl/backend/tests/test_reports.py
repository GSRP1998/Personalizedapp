import io
import pytest
import openpyxl
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app.core.database import Base
from app.services.report_service import ReportService
from app.models.job import JobPost
from app.models.candidate import Candidate
from app.models.email import SentApplication

SQLALCHEMY_DATABASE_URL = "sqlite:///:memory:"

engine = create_engine(
    SQLALCHEMY_DATABASE_URL,
    connect_args={"check_same_thread": False},
    poolclass=StaticPool,
)
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

@pytest.fixture(scope="function")
def db_session():
    Base.metadata.create_all(bind=engine)
    session = TestingSessionLocal()
    yield session
    session.close()
    Base.metadata.drop_all(bind=engine)

def test_daily_excel_report_generation(db_session):
    # Ensure sample job and candidate exist in db_session
    job = JobPost(
        title="SAP SD Lead Consultant",
        company_name="PwC India",
        description="SAP SD implementation consulting",
        required_sap_module="SAP SD",
        required_min_exp=4.0,
        required_max_exp=8.0,
        location="Hyderabad",
        work_mode="Hybrid",
        job_url="https://www.linkedin.com/jobs/view/4486184002",
        recruiter_name="Sandeep Sharma",
        recruiter_email="sandeep.sharma.ta@pwc.com",
        is_active=True
    )
    db_session.add(job)

    candidate = Candidate(
        full_name="Suresh A",
        email="suresh.sap@example.com",
        current_location="Hyderabad",
        primary_sap_module="SAP SD",
        total_experience_years=9.0,
        relevant_sap_experience_years=9.0,
        min_target_experience=6.0,
        max_target_experience=12.0,
        is_active=True
    )
    db_session.add(candidate)
    db_session.commit()
    db_session.refresh(job)
    db_session.refresh(candidate)

    sent_app = SentApplication(
        candidate_id=candidate.id,
        job_id=job.id,
        recipient_email="sandeep.sharma.ta@pwc.com",
        subject="Application for SAP SD Lead Consultant",
        status="Sent"
    )
    db_session.add(sent_app)
    db_session.commit()

    # Generate Excel buffer
    buffer = ReportService.generate_daily_excel_report(db_session)
    assert buffer is not None
    assert len(buffer.getvalue()) > 0

    # Verify openpyxl can load the content
    wb = openpyxl.load_workbook(buffer)
    assert "Discovered Jobs" in wb.sheetnames
    assert "Applications Sent" in wb.sheetnames

    # Check Discovered Jobs sheet headers and data
    ws1 = wb["Discovered Jobs"]
    headers1 = [ws1.cell(row=3, column=c).value for c in range(1, 14)]
    assert "Job Title" in headers1
    assert "Company Name" in headers1
    assert "LinkedIn Job Posting URL" in headers1

    # Verify row data in sheet 1
    assert ws1.cell(row=4, column=2).value == "SAP SD Lead Consultant"
    assert ws1.cell(row=4, column=3).value == "PwC India"
    assert ws1.cell(row=4, column=10).value == "Applied"

    # Check Applications Sent sheet headers and data
    ws2 = wb["Applications Sent"]
    headers2 = [ws2.cell(row=3, column=c).value for c in range(1, 11)]
    assert "Candidate Name" in headers2
    assert "Recruiter Email" in headers2

    # Verify row data in sheet 2
    assert ws2.cell(row=4, column=2).value == "Suresh A"
    assert ws2.cell(row=4, column=6).value == "sandeep.sharma.ta@pwc.com"
    assert ws2.cell(row=4, column=8).value == "Sent"
