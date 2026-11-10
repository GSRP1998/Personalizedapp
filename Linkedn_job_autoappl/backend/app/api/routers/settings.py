from typing import Dict, Any, List
from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.models.setting import SystemSetting
from app.services.scheduler_service import scheduler_service

router = APIRouter(prefix="/settings", tags=["Automation Settings"])

class SettingItem(BaseModel):
    key: str
    value: str
    description: str = ""

class SettingsUpdate(BaseModel):
    settings: Dict[str, str]

@router.get("", response_model=Dict[str, Any])
def get_all_settings(db: Session = Depends(get_db)):
    rows = db.query(SystemSetting).all()
    result = {}
    for r in rows:
        result[r.key] = {
            "value": r.value,
            "description": r.description,
            "updated_at": r.updated_at
        }
    return result

@router.put("")
def update_settings(update_data: SettingsUpdate, db: Session = Depends(get_db)):
    for key, val in update_data.settings.items():
        row = db.query(SystemSetting).filter(SystemSetting.key == key).first()
        if row:
            row.value = str(val)
        else:
            row = SystemSetting(key=key, value=str(val))
            db.add(row)
        
        # If interval changed, apply to scheduler
        if key == "scheduler_interval_minutes":
            try:
                new_interval = int(val)
                if scheduler_service.is_running:
                    scheduler_service.start(interval_minutes=new_interval)
            except Exception:
                pass

    db.commit()
    return {"status": "success", "message": "Settings updated successfully."}

