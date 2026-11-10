import sys
from pathlib import Path

# Add backend to path
sys.path.insert(0, str(Path(__file__).resolve().parent / "backend"))

from fastapi.testclient import TestClient
from app.main import app

def run_integration_check():
    print("Testing system integration...")
    with TestClient(app) as client:
        # 1. Health check
        res = client.get("/health")
        assert res.status_code == 200, f"Health check failed: {res.text}"
        print("✓ Health Check:", res.json())

        # 2. Candidate Profiles
        res = client.get("/api/candidates")
        assert res.status_code == 200
        candidates = res.json()
        print(f"✓ Candidates seeded: {len(candidates)} profiles found")
        assert len(candidates) >= 4, "Expected at least 4 seeded candidates"

        # 3. Trigger Discovery
        res = client.post("/api/jobs/discover/trigger")
        assert res.status_code == 200
        print("✓ Job Discovery Triggered:", res.json()["message"])

        # 4. Check Discovered Jobs
        res = client.get("/api/jobs")
        assert res.status_code == 200
        jobs = res.json()
        print(f"✓ Discovered Jobs: {len(jobs)} jobs in database")

        # 5. Check Evaluated Matches
        res = client.get("/api/matches")
        assert res.status_code == 200
        matches = res.json()
        print(f"✓ Evaluated Matches: {len(matches)} match pairs")

        # 6. Generate Draft for top match
        eligible_matches_with_email = [m for m in matches if m["is_eligible"] and m["job"]["recruiter_email"]]
        if eligible_matches_with_email:
            top = eligible_matches_with_email[0]
            res = client.post(f"/api/emails/generate-for-match/{top['id']}")
            assert res.status_code == 200
            draft = res.json()
            print(f"✓ Draft Generated: Subject '{draft['subject']}' to {draft['recipient_email']}")

            # 7. Approve Draft
            res = client.post(f"/api/emails/drafts/{draft['id']}/approve")
            assert res.status_code == 200
            print("✓ Draft Approved successfully")

            # 8. Send Draft
            res = client.post(f"/api/emails/drafts/{draft['id']}/send")
            assert res.status_code == 200
            sent_app = res.json()
            print(f"✓ Application Dispatched: Status={sent_app['status']}, MsgID={sent_app['gmail_message_id']}")

            # 9. Verify Duplicate Prevention
            res = client.post(f"/api/emails/drafts/{draft['id']}/send")
            assert res.status_code == 400
            print("✓ Anti-Duplicate Constraint confirmed: blocked second application to same job/candidate")

        # 10. Check Overview Stats
        res = client.get("/api/stats/overview")
        assert res.status_code == 200
        overview = res.json()
        print("✓ Dashboard Overview Stats:", overview)

    print("\n🎉 ALL SYSTEM INTEGRATION CHECKS PASSED SUCCESSFULLY!\n")

if __name__ == "__main__":
    run_integration_check()

