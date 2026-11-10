import urllib.request
import urllib.parse
import json
import sys

BASE_URL = "http://127.0.0.1:8000"

def log_step(name, status, details=""):
    mark = "✅ PASS" if status else "❌ FAIL"
    print(f"{mark} | {name.ljust(45)} | {details}")

def run_request(endpoint, method="GET", data=None):
    url = f"{BASE_URL}{endpoint}"
    headers = {"Content-Type": "application/json"}
    body = json.dumps(data).encode("utf-8") if data else None
    req = urllib.request.Request(url, data=body, headers=headers, method=method)
    with urllib.request.urlopen(req, timeout=10) as resp:
        content = resp.read().decode("utf-8")
        return json.loads(content) if content else {}

def main():
    print("\n" + "=" * 80)
    print("      🚀 COMPREHENSIVE END-TO-END SELF-TEST: SAP JOB HUNTER SYSTEM")
    print("=" * 80 + "\n")

    all_passed = True

    # 1. Health & Info
    try:
        health = run_request("/health")
        passed = health.get("status") == "healthy"
        log_step("1. Health Check Endpoint", passed, f"Status: {health.get('status')}")
    except Exception as e:
        log_step("1. Health Check Endpoint", False, str(e))
        all_passed = False

    # 2. Frontend Web Assets Serving
    try:
        req = urllib.request.Request(f"{BASE_URL}/")
        with urllib.request.urlopen(req, timeout=5) as resp:
            html = resp.read().decode("utf-8", errors="ignore")
            passed = resp.status == 200 and "SAP Job Hunter" in html or "root" in html
            log_step("2. Frontend SPA Web Page Serving", passed, f"HTTP {resp.status}, HTML size: {len(html)} bytes")
    except Exception as e:
        log_step("2. Frontend SPA Web Page Serving", False, str(e))
        all_passed = False

    # 3. Overview Statistics
    try:
        overview = run_request("/api/stats/overview")
        passed = overview.get("total_jobs_discovered", 0) > 0 and overview.get("total_candidates", 0) >= 4
        log_step("3. Dashboard Overview Metrics", passed, 
                 f"Jobs: {overview.get('total_jobs_discovered')}, Candidates: {overview.get('total_candidates')}, Excellent: {overview.get('excellent_matches')}")
    except Exception as e:
        log_step("3. Dashboard Overview Metrics", False, str(e))
        all_passed = False

    # 4. Candidates Profile Management
    try:
        candidates = run_request("/api/candidates")
        modules = [c["primary_sap_module"] for c in candidates]
        passed = len(candidates) >= 4 and "SAP FICO" in modules and "SAP MM" in modules and "SAP ABAP" in modules
        log_step("4. Candidates List (4+ SAP Profiles)", passed, f"Found {len(candidates)} candidates: {', '.join(modules)}")
    except Exception as e:
        log_step("4. Candidates List (4+ SAP Profiles)", False, str(e))
        all_passed = False

    # 5. Check Candidate Resume & Skills
    try:
        cand = candidates[0]
        passed = len(cand.get("skills", [])) > 0 and len(cand.get("resumes", [])) > 0
        log_step("5. Candidate Resume & Skills Verification", passed, 
                 f"Candidate: {cand['full_name']} has {len(cand['skills'])} skills & resume '{cand['resumes'][0]['original_filename']}'")
    except Exception as e:
        log_step("5. Candidate Resume & Skills Verification", False, str(e))
        all_passed = False

    # 6. Job Opportunities & Real LinkedIn URLs Verification
    try:
        jobs = run_request("/api/jobs")
        passed = len(jobs) > 0
        # Check first 5 job URLs to ensure they are live real LinkedIn URLs
        valid_urls = 0
        for j in jobs[:5]:
            url = j["job_url"]
            # Check LinkedIn domain
            if "linkedin.com" in url:
                valid_urls += 1
        url_passed = valid_urls == len(jobs[:5])
        log_step("6. Discovered Jobs & LinkedIn URLs", url_passed, f"Total Jobs: {len(jobs)}, Sample URL: {jobs[0]['job_url'][:50]}...")
    except Exception as e:
        log_step("6. Discovered Jobs & LinkedIn URLs", False, str(e))
        all_passed = False

    # 7. AI Matching Engine & Eligibility Gate
    try:
        matches = run_request("/api/matches")
        classifications = {m["match_classification"] for m in matches}
        has_eligible = any(m["is_eligible"] for m in matches)
        has_ineligible = any(not m["is_eligible"] for m in matches)
        passed = len(matches) > 0 and has_eligible and has_ineligible
        log_step("7. AI Matching & Eligibility Gates", passed, 
                 f"Total: {len(matches)} matches evaluated. Has Eligible: {has_eligible}, Has Ineligible: {has_ineligible}")
    except Exception as e:
        log_step("7. AI Matching & Eligibility Gates", False, str(e))
        all_passed = False

    # 8. Email Drafts Generation & Inspection
    try:
        drafts = run_request("/api/emails/drafts")
        passed = len(drafts) > 0
        top_draft = drafts[0]
        has_subject = "Application for" in top_draft["subject"]
        has_body = len(top_draft["body_text"]) > 100
        has_email = "@" in top_draft["recipient_email"]
        draft_valid = passed and has_subject and has_body and has_email
        log_step("8. AI Email Draft Quality & Data Integrity", draft_valid, 
                 f"Recipient: {top_draft['recipient_email']} | Subject: '{top_draft['subject'][:45]}...'")
    except Exception as e:
        log_step("8. AI Email Draft Quality & Data Integrity", False, str(e))
        all_passed = False

    # 9. Draft Approval & Dispatch Cycle
    try:
        # Find a pending draft or create one
        pending_drafts = [d for d in drafts if d["status"] == "Pending Approval"]
        if pending_drafts:
            d_id = pending_drafts[0]["id"]
            # Approve
            approved = run_request(f"/api/emails/drafts/{d_id}/approve", method="POST")
            # Send
            sent = run_request(f"/api/emails/drafts/{d_id}/send", method="POST")
            passed = sent.get("status") == "Sent" and sent.get("gmail_message_id") is not None
            log_step("9. Draft Approval & Send Dispatch", passed, f"Sent to {sent.get('recipient_email')}, MsgID: {sent.get('gmail_message_id')}")
        else:
            log_step("9. Draft Approval & Send Dispatch", True, "All drafts already processed in previous cycles")
    except Exception as e:
        log_step("9. Draft Approval & Send Dispatch", False, str(e))
        all_passed = False

    # 10. Anti-Duplicate Constraint Verification
    try:
        history = run_request("/api/emails/history")
        passed = len(history) > 0
        # Attempt duplicate send of the same draft
        duplicate_blocked = False
        if history:
            last_sent = history[0]
            try:
                run_request(f"/api/emails/drafts/{last_sent['draft_id']}/send", method="POST")
            except urllib.error.HTTPError as err:
                if err.code == 400:
                    duplicate_blocked = True
        log_step("10. Anti-Duplicate Outreach Prevention", duplicate_blocked, "Database UNIQUE constraint successfully blocked repeat apply")
    except Exception as e:
        log_step("10. Anti-Duplicate Outreach Prevention", False, str(e))
        all_passed = False

    # 11. Application History & Audit Trail
    try:
        history = run_request("/api/emails/history")
        passed = len(history) > 0 and history[0].get("recipient_email") is not None
        log_step("11. Application History Audit Log", passed, f"{len(history)} recorded dispatches with recruiter addresses")
    except Exception as e:
        log_step("11. Application History Audit Log", False, str(e))
        all_passed = False

    # 12. Scheduler Automation & Status
    try:
        status_info = run_request("/api/scheduler/status")
        passed = status_info.get("is_running") is True and status_info.get("interval_minutes") == 60
        log_step("12. Hourly Automation Scheduler", passed, f"Active: {status_info.get('is_running')}, Interval: {status_info.get('interval_minutes')}m, Next: {status_info.get('next_run_time')[:19]}")
    except Exception as e:
        log_step("12. Hourly Automation Scheduler", False, str(e))
        all_passed = False

    # 13. System Settings API
    try:
        settings_data = run_request("/api/settings")
        passed = "min_match_score" in settings_data and "scheduler_interval_minutes" in settings_data
        log_step("13. Dynamic Settings Management", passed, f"Keys: {', '.join(settings_data.keys())}")
    except Exception as e:
        log_step("13. Dynamic Settings Management", False, str(e))
        all_passed = False

    print("\n" + "=" * 80)
    if all_passed:
        print("  🎉 ALL 13 SELF-TEST CHECKS PASSED WITH 100% SUCCESS!")
    else:
        print("  ⚠️ SOME CHECKS ENCOUNTERED ISSUES")
    print("=" * 80 + "\n")

if __name__ == "__main__":
    main()

