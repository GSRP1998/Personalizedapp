import pytest
from app.services.email_extractor import RecruiterContactExtractor

def test_extract_recruiter_email_success():
    desc = """
    We have an urgent opening for SAP FICO Consultant in Hyderabad.
    Candidates can reach out to sneha.kapoor.recruiter@deloitte.com with their updated profile.
    """
    email = RecruiterContactExtractor.extract_email(desc)
    assert email == "sneha.kapoor.recruiter@deloitte.com"

def test_extract_talent_acquisition_priority():
    desc = """
    Apply on careers@techcorp.com or contact our recruiter at ta.lead@techcorp.com for details.
    """
    email = RecruiterContactExtractor.extract_email(desc)
    # ta.lead should take priority over generic careers
    assert email == "ta.lead@techcorp.com"

def test_no_email_returns_none_never_guesses():
    desc = """
    We are hiring SAP MM Consultant in Pune. Please visit our portal to apply. No direct contact provided.
    """
    email = RecruiterContactExtractor.extract_email(desc)
    assert email is None  # Never guess or fabricate!

def test_extract_recruiter_name():
    desc = """
    Contact person: Sandeep Sharma. Please submit your profile for SAP SD role.
    """
    name = RecruiterContactExtractor.extract_recruiter_name(desc)
    assert name == "Sandeep Sharma"
