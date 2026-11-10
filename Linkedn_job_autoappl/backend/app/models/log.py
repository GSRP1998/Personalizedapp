from datetime import datetime
from sqlalchemy import Column, Integer, String, Float, DateTime, Text
from app.core.database import Base

class SchedulerLog(Base):
    __tablename__ = "scheduler_logs"

    id = Column(Integer, primary_key=True, index=True)
    execution_time = Column(DateTime, default=datetime.utcnow, index=True)
    status = Column(String(50), default="Success", nullable=False)  # Running, Success, Error
    jobs_discovered_count = Column(Integer, default=0)
    matches_found_count = Column(Integer, default=0)
    emails_drafted_count = Column(Integer, default=0)
    error_details = Column(Text, nullable=True)
    duration_seconds = Column(Float, default=0.0)

