from datetime import datetime
from sqlalchemy import Column, Integer, String, DateTime, ForeignKey
from app.core.database import Base

class RecruiterContact(Base):
    __tablename__ = "recruiter_contacts"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(150), nullable=True)
    email = Column(String(200), nullable=False, unique=True, index=True)
    phone = Column(String(50), nullable=True)
    company = Column(String(200), nullable=True, index=True)
    role_or_title = Column(String(150), nullable=True)
    source_job_id = Column(Integer, ForeignKey("job_posts.id", ondelete="SET NULL"), nullable=True)
    verified_status = Column(String(50), default="Publicly Listed")  # Publicly Listed, Verified, Unverified
    created_at = Column(DateTime, default=datetime.utcnow)

