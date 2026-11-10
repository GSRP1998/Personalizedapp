# SAP Job Hunter – AI-Powered LinkedIn Job Monitoring & Email Application System

A production-ready autonomous application that continuously discovers SAP-related job opportunities, matches them against multiple candidate profiles, validates strict experience constraints, extracts publicly available recruiter contacts, and prepares personalized job application emails with resume attachments for approval and dispatch via the Gmail API.

---

## 🏛️ System Architecture

```mermaid
flowchart TD
    subgraph UI["React + TypeScript + Tailwind CSS Dashboard"]
        D1["Overview & Metrics"]
        D2["Candidate Profile Manager (4+ SAP Profiles)"]
        D3["Job Opportunities Table"]
        D4["Email Center (Preview, Edit, Approve, Send)"]
        D5["Automation & Scheduler Settings"]
        D6["Application History & Audit Log"]
    end

    subgraph Backend["FastAPI Backend (Python 3.12+)"]
        API["REST API Routers (/api/*)"]
        SCH["APScheduler (60-Min Hourly Automation)"]
        JDS["Job Discovery Engine"]
        ME["AI Matching Engine (35% Mod, 25% Exp, 20% Skills, 10% Loc, 10% Title)"]
        EE["Recruiter Contact Extractor (Zero-Hallucination)"]
        AIE["AI Email Generator (Gemini LLM / Heuristic Context)"]
        GMS["Gmail API Service (OAuth 2.0 + MIME + Attachments)"]
    end

    subgraph Storage["Persistence Layer"]
        DB[("SQLite / PostgreSQL Database")]
        UPL[("Resume Storage (PDF / DOCX)")]
    end

    UI <-->|HTTP / REST| API
    SCH --> JDS
    JDS --> ME
    ME --> EE
    EE --> AIE
    AIE --> GMS
    GMS -->|Drafts & Dispatches| GMAIL[("Gmail API OAuth 2.0")]

    API --> DB
    API --> UPL
```

---

## 🌟 Key Capabilities & Features

### 1. Multi-Candidate Profile Management (4 SAP Specializations)
Pre-seeded out-of-the-box with 4 industry-accurate SAP profiles:
- **Candidate 1: Rahul Sharma** – SAP FICO Consultant (4 yrs relevant SAP, 5 yrs total, S/4HANA Finance, Hyderabad/Bengaluru).
- **Candidate 2: Priya Patel** – SAP MM / P2P Consultant (3 yrs relevant SAP, 4 yrs total, Inventory & Release Strategy, Pune/Hyderabad).
- **Candidate 3: Vikram Reddy** – Senior SAP ABAP on HANA Lead (6 yrs relevant SAP, 7 yrs total, CDS Views, AMDP, RAP, Bengaluru/Remote).
- **Candidate 4: Ananya Deshmukh** – SAP SD Consultant (5 yrs relevant SAP, 5.5 yrs total, Order-to-Cash, Pricing Procedures, Bengaluru/Pune).

*Features include individual resume upload (PDF/DOCX), automatic keyword & experience extraction, skills management with proficiency levels, notice period, and CTC preferences.*

### 2. Job Discovery Engine (Compliant & Continuous)
- Discovers jobs matching SAP modules, titles, experience, location, and keywords.
- Strict compliance: never scrapes behind logins, bypasses CAPTCHAs, or violates platform terms.
- Captures title, company, description, module, min/max experience, location, work mode, posting date, recruiter name, recruiter email, and job URL.
- Automatic URL deduplication ensures no duplicate job posts are created.

### 3. AI-Based Job Matching & Strict Experience Validation
- Computes comprehensive match score from 0 to 100%:
  - **SAP Module Match**: 35%
  - **Relevant Experience**: 25%
  - **Technical Skills Overlap**: 20%
  - **Location & Work Mode Preference**: 10%
  - **Job Title Relevance**: 10%
- **Experience Eligibility Gate**: Experience is strictly enforced as an eligibility condition. Jobs requiring experience exceeding the candidate's target maximum or below their minimum are flagged as `Ineligible` and demoted.
- Match Classifications:
  - **85–100%**: Excellent Match
  - **70–84%**: Good Match
  - **50–69%**: Moderate Match
  - **< 50%**: Not Recommended

### 4. Recruiter Email Extraction (Strict Non-Guessing Policy)
- Scans job descriptions and publicly listed contact details using categorized regex algorithms.
- Prioritizes recruiter, talent acquisition, HR, and company hiring contacts.
- **Never guesses domains or synthesizes email addresses**.
- If no public recruiter email is listed, marks the posting as `"Email Not Available"`, displays the direct job application URL, and prevents unintended email dispatches.

### 5. AI-Powered Personalized Email Generator
- Generates individualized subject lines (e.g. `Application for SAP FICO Consultant – 4 Years Experience – Rahul Sharma`).
- Professional, concise, tailored cover email referencing the recruiter's name, candidate's actual qualifications, and resume attachment.
- **Zero Fabrication**: Uses strictly verified profile data and resume content.
- Supports Google Gemini API (`gemini-1.5-flash`) with an expert contextual heuristic template engine fallback.

### 6. Gmail Integration (OAuth 2.0 & MIME Attachments)
- Connects securely via Google OAuth 2.0.
- Composes RFC 2822 MIME multipart messages with plain text, HTML, and base64-encoded PDF/DOCX resume attachments.
- **Default Manual Approval**: Drafts are staged in the Email Center for user review, editing, and approval before sending.
- **Anti-Duplicate Constraint**: Database unique constraints (`uq_job_candidate_application`) guarantee no job receives multiple applications for the same candidate.

### 7. Hourly Automation Scheduler
- Powered by APScheduler running every 60 minutes (configurable via UI).
- Runs discovery, evaluates matching across all candidate profiles, generates drafts, and logs execution details.
- Real-time Start/Stop controls on the dashboard.

---

## 🚀 Quick Start Guide

### Prerequisites
- **Python 3.12+**
- **Node.js 18+** and **npm**

### Step 1: Clone and Set Up Virtual Environment

```bash
# In the project root directory
python -m venv venv

# On Windows (PowerShell):
.\venv\Scripts\Activate.ps1
# On Linux / macOS:
# source venv/bin/activate

# Install backend dependencies
pip install -r backend/requirements.txt
```

### Step 2: Install Frontend Dependencies & Build

```bash
cd frontend
npm install
npm run build
cd ..
```

### Step 3: Run the Application (Unified Single-Command)

```bash
python run.py
```

Open your browser at:
- **Web Dashboard**: [http://localhost:8000](http://localhost:8000)
- **Interactive API Docs (Swagger)**: [http://localhost:8000/docs](http://localhost:8000/docs)
- **Health Check**: [http://localhost:8000/health](http://localhost:8000/health)

*(Optional: For live frontend hot-reloading during development, run `npm run dev` in `frontend/` and access [http://localhost:5173](http://localhost:5173).)*

---

## 📧 Gmail API OAuth 2.0 Setup

To send or draft emails directly into your real Gmail account:

1. Visit the [Google Cloud Console](https://console.cloud.google.com/).
2. Create a new project (e.g. `SAP-Job-Hunter`).
3. Enable the **Gmail API** under *APIs & Services > Library*.
4. Go to *APIs & Services > Credentials* and click **Create Credentials > OAuth client ID**.
   - Application type: **Desktop app**.
   - Name: `SAP Job Hunter CLI`.
5. Download the JSON credential file and save it as:
   ```
   backend/credentials/client_secret.json
   ```
6. The application will authenticate and store the user token in `backend/credentials/token.json`.
7. *Note: If no Google credentials are provided, the application runs seamlessly in **Dev / Simulation Mode**, allowing you to preview, test, edit, and track email dispatches without an active Gmail token.*

---

## 🧪 Running Automated Tests

A comprehensive pytest test suite is included in `backend/tests/`:

```bash
# Run all tests
.\venv\Scripts\pytest backend/tests/ -v

# Run system end-to-end integration verification
.\venv\Scripts\python test_system_integration.py
```

### Test Coverage Highlights:
- `test_candidates.py`: Candidate CRUD, resume upload, keyword extraction, and skill management.
- `test_discovery.py`: Feed discovery, experience range extraction, and deduplication.
- `test_email_extraction.py`: Recruiter email detection, talent acquisition priority, and non-guessing rules.
- `test_matching.py`: Module weighting, experience eligibility flagging, and 0–100 scoring.
- `test_email_generation.py`: Subject line structure, MIME composition, resume attachments, and anti-duplicate constraints.

---

## 📊 Database Schema Summary

| Table | Description |
| :--- | :--- |
| `candidates` | Candidate profiles, SAP modules, experience metrics, CTC, locations |
| `candidate_skills` | Specific SAP skills, categories, proficiencies, years of experience |
| `resumes` | Stored resume files (PDF/DOCX), parsed text, extracted keywords |
| `job_posts` | Discovered SAP opportunities, required modules, experience, location, URL |
| `job_matches` | Multi-factor match scores (0–100), eligibility flags, matched skills |
| `recruiter_contacts`| Extracted recruiter names, verified emails, company association |
| `email_drafts` | AI-generated application emails staged for manual review/editing |
| `sent_applications` | Dispatched applications with Gmail message IDs and anti-duplicate constraints |
| `scheduler_logs` | Audit trail of all hourly automated cycles and performance metrics |
| `system_settings` | Dynamic runtime settings (interval, match threshold, auto-send mode) |

---

## 🔒 Security & Reliability

- **Manual Approval Default**: No emails are sent automatically unless explicitly enabled in Automation Settings.
- **Anti-Duplicate Guard**: Enforces `UNIQUE(job_id, candidate_id)` on applications to prevent duplicate recruiter outreach.
- **Credentials Protection**: API keys and tokens are stored in `.env` and `credentials/` (excluded from version control).
- **Graceful Fault Tolerance**: Handled network retries, logging, and crash-resilient scheduling recovery.

