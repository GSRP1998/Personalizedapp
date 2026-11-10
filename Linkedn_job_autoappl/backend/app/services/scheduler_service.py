import time
import logging
from datetime import datetime, timezone
from typing import Dict, Any, Optional
from apscheduler.schedulers.background import BackgroundScheduler
from apscheduler.triggers.interval import IntervalTrigger

from app.core.config import settings
from app.core.database import SessionLocal
from app.models.log import SchedulerLog
from app.models.match import JobMatch
from app.models.email import EmailDraft, SentApplication
from app.models.setting import SystemSetting
from app.services.job_discovery import JobDiscoveryService
from app.services.matching_engine import MatchingEngine
from app.services.ai_email_generator import AIEmailGenerator
from app.services.gmail_service import GmailService

logger = logging.getLogger("scheduler_service")

class SchedulerService:
    _instance: Optional['SchedulerService'] = None
    scheduler: BackgroundScheduler
    interval_minutes: int
    is_running: bool
    last_run_time: Optional[datetime] = None

    def __new__(cls):
        if cls._instance is None:
            cls._instance = super(SchedulerService, cls).__new__(cls)
            cls._instance.scheduler = BackgroundScheduler()
            cls._instance.interval_minutes = settings.SCHEDULER_INTERVAL_MINUTES
            cls._instance.is_running = False
            cls._instance.last_run_time = None
        return cls._instance

    @classmethod
    def execute_hourly_cycle(cls):
        """
        Full automated pipeline:
        1. Discover newly available jobs
        2. Match jobs against all active candidate profiles
        3. Extract publicly listed recruiter contacts
        4. Generate customized email drafts for eligible matches >= min_match_score
        5. Check auto-send rules if enabled
        6. Record scheduler log
        """
        logger.info("Starting automated hourly job hunter cycle...")
        start_time = time.time()
        db = SessionLocal()

        log_entry = SchedulerLog(
            execution_time=datetime.now(timezone.utc),
            status="Running",
            jobs_discovered_count=0,
            matches_found_count=0,
            emails_drafted_count=0
        )
        db.add(log_entry)
        db.commit()
        db.refresh(log_entry)

        try:
            # 1. Discover jobs
            new_jobs = JobDiscoveryService.discover_jobs(db)
            jobs_count = len(new_jobs)

            # 2. Run matching engine
            matches = MatchingEngine.run_all_matches(db)
            matches_count = len(matches)

            # 3. Read threshold from settings
            min_score_setting = db.query(SystemSetting).filter(SystemSetting.key == "min_match_score").first()
            min_score = float(min_score_setting.value) if min_score_setting else 70.0

            auto_send_setting = db.query(SystemSetting).filter(SystemSetting.key == "auto_send_enabled").first()
            auto_send = auto_send_setting.value.lower() == "true" if auto_send_setting else False

            # 4. Generate email drafts for eligible high-score matches with public recruiter emails
            drafts_count = 0
            eligible_high_matches = [
                m for m in matches
                if m.is_eligible and m.match_score >= min_score and m.job.recruiter_email
            ]

            for match in eligible_high_matches:
                cand = match.candidate
                job = match.job

                # Ensure no existing draft or sent application for this candidate & job
                existing_sent = db.query(SentApplication).filter(
                    SentApplication.candidate_id == cand.id,
                    SentApplication.job_id == job.id
                ).first()
                if existing_sent:
                    continue

                existing_draft = db.query(EmailDraft).filter(
                    EmailDraft.candidate_id == cand.id,
                    EmailDraft.job_id == job.id
                ).first()
                if existing_draft:
                    continue

                # Locate candidate resume
                resume_path = None
                if cand.resumes:
                    resume_path = cand.resumes[-1].file_path

                # Generate customized email
                email_content = AIEmailGenerator.generate_email_content(
                    candidate=cand,
                    job=job,
                    matched_skills=match.matched_skills
                )

                draft = EmailDraft(
                    match_id=match.id,
                    candidate_id=cand.id,
                    job_id=job.id,
                    recipient_email=job.recruiter_email,
                    recipient_name=job.recruiter_name,
                    subject=email_content["subject"],
                    body_text=email_content["body_text"],
                    body_html=email_content["body_html"],
                    resume_path=resume_path,
                    status="Pending Approval",
                    ai_model_used=email_content["ai_model_used"]
                )
                db.add(draft)
                db.commit()
                db.refresh(draft)
                drafts_count += 1

                # Save draft in Gmail API if available
                GmailService.save_draft_to_gmail(
                    to=draft.recipient_email,
                    subject=draft.subject,
                    body_text=draft.body_text,
                    body_html=draft.body_html,
                    attachment_path=draft.resume_path
                )

                # Optional automatic send if explicitly configured
                if auto_send:
                    send_res = GmailService.send_email(
                        to=draft.recipient_email,
                        subject=draft.subject,
                        body_text=draft.body_text,
                        body_html=draft.body_html,
                        attachment_path=draft.resume_path,
                        candidate=cand
                    )
                    if send_res.get("success"):
                        sent_app = SentApplication(
                            draft_id=draft.id,
                            candidate_id=cand.id,
                            job_id=job.id,
                            recipient_email=draft.recipient_email,
                            subject=draft.subject,
                            gmail_message_id=send_res.get("message_id"),
                            gmail_thread_id=send_res.get("thread_id"),
                            status="Sent"
                        )
                        draft.status = "Sent"
                        db.add(sent_app)
                        db.commit()

            duration = round(time.time() - start_time, 2)
            log_entry.status = "Success"
            log_entry.jobs_discovered_count = jobs_count
            log_entry.matches_found_count = matches_count
            log_entry.emails_drafted_count = drafts_count
            log_entry.duration_seconds = duration
            db.commit()

            cls.last_run_time = datetime.now(timezone.utc)
            logger.info(f"Automation cycle finished successfully in {duration}s. New Jobs: {jobs_count}, Matches: {matches_count}, Drafts: {drafts_count}")

        except Exception as e:
            logger.error(f"Error in scheduler automation cycle: {e}", exc_info=True)
            db.rollback()
            log_entry.status = "Error"
            log_entry.error_details = str(e)
            log_entry.duration_seconds = round(time.time() - start_time, 2)
            db.commit()
        finally:
            db.close()

    def start(self, interval_minutes: Optional[int] = None):
        if interval_minutes:
            self.interval_minutes = interval_minutes

        if not self.scheduler.running:
            self.scheduler.start()

        # Remove existing job if any
        if self.scheduler.get_job("hourly_sap_job_hunter"):
            self.scheduler.remove_job("hourly_sap_job_hunter")

        self.scheduler.add_job(
            self.execute_hourly_cycle,
            trigger=IntervalTrigger(minutes=self.interval_minutes),
            id="hourly_sap_job_hunter",
            name="SAP Job Discovery & Matcher",
            replace_existing=True
        )
        self.is_running = True
        logger.info(f"Scheduler started with interval of {self.interval_minutes} minutes.")

    def stop(self):
        if self.scheduler.get_job("hourly_sap_job_hunter"):
            self.scheduler.remove_job("hourly_sap_job_hunter")
        self.is_running = False
        logger.info("Scheduler stopped.")

    def get_status(self) -> Dict[str, Any]:
        job = self.scheduler.get_job("hourly_sap_job_hunter") if self.scheduler.running else None
        next_run = job.next_run_time if job else None
        return {
            "is_running": self.is_running,
            "interval_minutes": self.interval_minutes,
            "next_run_time": next_run,
            "last_run_time": self.last_run_time,
            "job_count": len(self.scheduler.get_jobs()) if self.scheduler.running else 0
        }

    def trigger_now(self):
        """Immediately executes a cycle in the background."""
        self.execute_hourly_cycle()

scheduler_service = SchedulerService()

