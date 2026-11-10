from typing import List, Optional
from fastapi import APIRouter, Depends, Query, status
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.models.log import SchedulerLog
from app.schemas.scheduler import SchedulerStatusResponse, SchedulerLogResponse
from app.services.scheduler_service import scheduler_service

router = APIRouter(prefix="/scheduler", tags=["Hourly Automation Scheduler"])

class SchedulerStartRequest(BaseModel):
    interval_minutes: Optional[int] = 60

@router.get("/status", response_model=SchedulerStatusResponse)
def get_scheduler_status():
    return scheduler_service.get_status()

@router.post("/start", response_model=SchedulerStatusResponse)
def start_scheduler(body: SchedulerStartRequest = SchedulerStartRequest()):
    scheduler_service.start(interval_minutes=body.interval_minutes)
    return scheduler_service.get_status()

@router.post("/stop", response_model=SchedulerStatusResponse)
def stop_scheduler():
    scheduler_service.stop()
    return scheduler_service.get_status()

@router.post("/trigger", status_code=status.HTTP_200_OK)
def trigger_cycle_now():
    """Immediately triggers an automation discovery and matching cycle."""
    scheduler_service.trigger_now()
    return {
        "status": "success",
        "message": "Automation cycle triggered and completed successfully."
    }

@router.get("/logs", response_model=List[SchedulerLogResponse])
def get_scheduler_logs(
    skip: int = 0,
    limit: int = 50,
    db: Session = Depends(get_db)
):
    logs = db.query(SchedulerLog).order_by(SchedulerLog.id.desc()).offset(skip).limit(limit).all()
    return logs

