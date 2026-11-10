from datetime import datetime, timezone
from fastapi import APIRouter, Depends
from fastapi.responses import Response
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.services.report_service import ReportService

router = APIRouter(prefix="/reports", tags=["Reports & Analytics"])

@router.get("/daily-excel")
def download_daily_excel_report(db: Session = Depends(get_db)):
    """
    Generates and downloads a consolidated Daily Excel Report (.xlsx) containing:
    1. 'Discovered Jobs' Sheet: All monitored SAP opportunities with match status, recruiter contacts, and LinkedIn URLs.
    2. 'Applications Sent' Sheet: Complete audit trail of job applications dispatched via Gmail with timestamps and message IDs.
    """
    buffer = ReportService.generate_daily_excel_report(db)
    today_str = datetime.now(timezone.utc).strftime("%Y-%m-%d")
    filename = f"SAP_Job_Hunter_Daily_Report_{today_str}.xlsx"

    return Response(
        content=buffer.getvalue(),
        media_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        headers={
            "Content-Disposition": f'attachment; filename="{filename}"'
        }
    )

