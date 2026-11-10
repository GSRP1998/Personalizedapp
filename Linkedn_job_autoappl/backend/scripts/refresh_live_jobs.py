import sys
from pathlib import Path

# Add backend to path
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from app.core.database import SessionLocal
from app.models.job import JobPost
from app.models.match import JobMatch
from app.models.email import EmailDraft, SentApplication
from app.services.job_discovery import JobDiscoveryService
from app.services.matching_engine import MatchingEngine
from app.services.scheduler_service import SchedulerService

def refresh_database_with_live_jobs():
    print("Clearing old placeholder jobs...")
    db = SessionLocal()
    try:
        # Delete old jobs that contain 'jobid-100' or synthetic slugs
        old_jobs = db.query(JobPost).filter(JobPost.job_url.like("%jobid-100%")).all()
        for j in old_jobs:
            db.delete(j)
        db.commit()
        print(f"Removed {len(old_jobs)} placeholder jobs.")

        # Run fresh discovery
        print("Fetching REAL live LinkedIn job postings...")
        new_jobs = JobDiscoveryService.discover_jobs(db, limit=20)
        print(f"Discovered {len(new_jobs)} live jobs:")
        for job in new_jobs:
            print(f"  • {job.title} @ {job.company_name} [{job.location}] -> {job.job_url}")

        # Run matching
        print("\nRe-evaluating matches for all candidates...")
        matches = MatchingEngine.run_all_matches(db)
        print(f"Evaluated {len(matches)} match pairs.")

        # Trigger scheduler cycle to create fresh drafts
        print("\nGenerating fresh drafts...")
        SchedulerService.execute_hourly_cycle()
        print("✓ Database refreshed with REAL active LinkedIn opportunities!")

    finally:
        db.close()

if __name__ == "__main__":
    refresh_database_with_live_jobs()

