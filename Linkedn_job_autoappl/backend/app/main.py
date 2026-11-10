import os
import logging
from pathlib import Path
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse

from app.core.config import settings
from app.core.database import Base, engine, SessionLocal
from app.seed_data import seed_database
from app.api.routers import candidates, jobs, matching, emails, scheduler, settings as app_settings, stats, reports
from app.services.scheduler_service import scheduler_service

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(name)s: %(message)s"
)
logger = logging.getLogger("sap_job_hunter")

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup: Create tables and seed data
    logger.info("Initializing database tables...")
    Base.metadata.create_all(bind=engine)

    # Safe SQLite column migration for candidate Gmail credentials
    try:
        from sqlalchemy import text
        with engine.connect() as conn:
            res = conn.execute(text("PRAGMA table_info(candidates)"))
            cols = [row[1] for row in res.fetchall()]
            if "sender_email" not in cols:
                conn.execute(text("ALTER TABLE candidates ADD COLUMN sender_email VARCHAR(150)"))
                conn.commit()
            if "gmail_app_password" not in cols:
                conn.execute(text("ALTER TABLE candidates ADD COLUMN gmail_app_password VARCHAR(100)"))
                conn.commit()
    except Exception as me:
        logger.warning(f"Column migration check: {me}")

    db = SessionLocal()
    try:
        seed_database(db)
        logger.info("Database check & seeding complete.")
    except Exception as e:
        logger.error(f"Error seeding database: {e}")
    finally:
        db.close()

    # Start the automation scheduler
    try:
        scheduler_service.start(interval_minutes=settings.SCHEDULER_INTERVAL_MINUTES)
        logger.info("Scheduler service initialized.")
    except Exception as e:
        logger.error(f"Failed to start scheduler service: {e}")

    yield

    # Shutdown
    logger.info("Application shutting down...")
    try:
        scheduler_service.stop()
    except Exception:
        pass

app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    description="SAP Job Hunter - AI-Powered Job Monitoring & Email Application System",
    lifespan=lifespan
)

# CORS setup
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register All API Routers
app.include_router(candidates.router, prefix=settings.API_V1_STR)
app.include_router(jobs.router, prefix=settings.API_V1_STR)
app.include_router(matching.router, prefix=settings.API_V1_STR)
app.include_router(emails.router, prefix=settings.API_V1_STR)
app.include_router(scheduler.router, prefix=settings.API_V1_STR)
app.include_router(app_settings.router, prefix=settings.API_V1_STR)
app.include_router(stats.router, prefix=settings.API_V1_STR)
app.include_router(reports.router, prefix=settings.API_V1_STR)

@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "app": settings.PROJECT_NAME,
        "version": settings.VERSION
    }

@app.get("/api/info")
def system_info():
    return {
        "name": settings.PROJECT_NAME,
        "version": settings.VERSION,
        "ai_provider": settings.AI_PROVIDER,
        "scheduler_interval_minutes": settings.SCHEDULER_INTERVAL_MINUTES,
        "auto_send_enabled": settings.AUTO_SEND_ENABLED
    }

# Static file serving for React frontend production build if available
FRONTEND_DIST = settings.BASE_DIR.parent / "frontend" / "dist"
if FRONTEND_DIST.exists():
    app.mount("/assets", StaticFiles(directory=str(FRONTEND_DIST / "assets")), name="assets")

    @app.get("/{full_path:path}")
    async def serve_frontend(full_path: str):
        file_path = FRONTEND_DIST / full_path
        if file_path.is_file():
            return FileResponse(file_path)
        return FileResponse(FRONTEND_DIST / "index.html")
