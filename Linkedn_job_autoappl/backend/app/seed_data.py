import os
from pathlib import Path
from sqlalchemy.orm import Session
from app.core.config import settings
from app.models.candidate import Candidate, CandidateSkill, Resume
from app.models.setting import SystemSetting
from app.services.resume_parser import ResumeParser

SAMPLE_CANDIDATES = [
    {
        "full_name": "Rahul Sharma",
        "email": "rahul.sharma.sap@example.com",
        "phone": "+91 98765 43210",
        "current_location": "Hyderabad",
        "preferred_locations": ["Hyderabad", "Bengaluru"],
        "notice_period_days": 30,
        "current_ctc": "14 LPA",
        "expected_ctc": "19 LPA",
        "primary_sap_module": "SAP FICO",
        "secondary_sap_modules": ["S/4HANA Finance", "SAP CO-PA", "Asset Accounting"],
        "total_experience_years": 5.0,
        "relevant_sap_experience_years": 4.0,
        "min_target_experience": 3.5,
        "max_target_experience": 6.5,
        "preferred_work_modes": ["Remote", "Hybrid"],
        "search_keywords": ["SAP FICO Consultant", "S/4HANA Finance", "General Ledger", "Asset Accounting", "AP/AR"],
        "skills": [
            {"skill_name": "GL Accounting", "category": "Core SAP", "proficiency_level": "Expert", "years_of_experience": 4.0},
            {"skill_name": "Accounts Payable", "category": "Core SAP", "proficiency_level": "Advanced", "years_of_experience": 4.0},
            {"skill_name": "Accounts Receivable", "category": "Core SAP", "proficiency_level": "Advanced", "years_of_experience": 4.0},
            {"skill_name": "Asset Accounting", "category": "Core SAP", "proficiency_level": "Intermediate", "years_of_experience": 3.0},
            {"skill_name": "S/4HANA Finance", "category": "Core SAP", "proficiency_level": "Intermediate", "years_of_experience": 2.5},
            {"skill_name": "Cost Center Accounting", "category": "Functional", "proficiency_level": "Advanced", "years_of_experience": 3.5}
        ],
        "resume_text": """Rahul Sharma
Hyderabad, India | rahul.sharma.sap@example.com | +91 98765 43210
SAP FICO Consultant - 4 Years of Relevant Experience (Total 5 Years)

PROFESSIONAL SUMMARY
Dedicated SAP FICO Consultant with 4 years of hands-on experience in configuration, implementation, and support of SAP ERP & S/4HANA Finance. Expertise in GL Accounting, Accounts Payable (AP), Accounts Receivable (AR), Asset Accounting (AA), and Cost Center Accounting.

CORE COMPETENCIES & SAP SKILLS
- SAP FICO, S/4HANA Finance, New GL, Document Splitting
- AP, AR, Asset Accounting, Bank Accounting, Automatic Payment Program (APP)
- COPA, Cost Center Accounting, Internal Orders, Profit Center Accounting
- Integration with SAP MM (P2P) and SAP SD (O2C)
- LSMW, BAPI, IDOC processing, Data Migration

EXPERIENCE
SAP FICO Consultant | TechGlobal Solutions (2022 - Present)
- Led end-to-end configuration of General Ledger and Bank Accounting in S/4HANA.
- Configured Automatic Payment Program (F110) for 4 company codes.
- Resolved over 120+ critical support tickets in AP, AR, and Asset Accounting.

Associate SAP Consultant | Infowave Systems (2021 - 2022)
- Supported SAP ECC 6.0 to S/4HANA migration.
- Performed reconciliation of General Ledger and vendor accounts.

EDUCATION & CERTIFICATIONS
- B.Tech in Computer Science
- SAP Certified Application Associate - SAP S/4HANA for Financial Accounting
"""
    },
    {
        "full_name": "Priya Patel",
        "email": "priya.patel.sapmm@example.com",
        "phone": "+91 98765 11223",
        "current_location": "Pune",
        "preferred_locations": ["Hyderabad", "Pune", "Mumbai"],
        "notice_period_days": 15,
        "current_ctc": "11 LPA",
        "expected_ctc": "16 LPA",
        "primary_sap_module": "SAP MM",
        "secondary_sap_modules": ["SAP P2P", "SAP S/4HANA Sourcing", "Inventory Management"],
        "total_experience_years": 4.0,
        "relevant_sap_experience_years": 3.0,
        "min_target_experience": 2.5,
        "max_target_experience": 5.5,
        "preferred_work_modes": ["Hybrid", "Onsite", "Remote"],
        "search_keywords": ["SAP MM Consultant", "Procure to Pay", "P2P", "Inventory Management", "Release Strategy"],
        "skills": [
            {"skill_name": "Materials Management", "category": "Core SAP", "proficiency_level": "Expert", "years_of_experience": 3.0},
            {"skill_name": "Procure to Pay", "category": "Functional", "proficiency_level": "Expert", "years_of_experience": 3.0},
            {"skill_name": "Inventory Management", "category": "Core SAP", "proficiency_level": "Advanced", "years_of_experience": 3.0},
            {"skill_name": "Purchasing & Release Strategy", "category": "Core SAP", "proficiency_level": "Advanced", "years_of_experience": 2.5},
            {"skill_name": "Material Valuation & Split Valuation", "category": "Functional", "proficiency_level": "Intermediate", "years_of_experience": 2.0}
        ],
        "resume_text": """Priya Patel
Pune, India | priya.patel.sapmm@example.com | +91 98765 11223
SAP MM / P2P Consultant - 3 Years of Dedicated SAP Experience

PROFESSIONAL SUMMARY
Results-driven SAP MM Consultant with 3 years of experience specializing in Procure-to-Pay (P2P), Inventory Management, Purchasing, and Master Data Management. Experience in S/4HANA Sourcing and Procurement.

KEY SKILLS
- SAP MM, Materials Management, Procure to Pay (P2P)
- Purchase Requisition (PR), Purchase Order (PO), Goods Receipt (GR), Invoice Verification (MIRO)
- Release Strategy configuration for PO and PR
- Inventory Management (Movement types, Physical Inventory, Stock Transfer)
- Integration with SAP FICO and SAP SD

EXPERIENCE
SAP MM Consultant | Apex Enterprise Services (2023 - Present)
- Configured Release Strategy for Purchasing documents with classification.
- Implemented automatic PO generation and vendor evaluation workflows.
- Managed integration issues between SAP MM and FICO (Automatic Account Determination OBYC).

Junior SAP MM Consultant | CoreLogix Tech (2022 - 2023)
- Maintained Material Master, Vendor Master, and Info Records.
- Provided L2/L3 production support for supply chain operations.
"""
    },
    {
        "full_name": "Vikram Reddy",
        "email": "vikram.reddy.abap@example.com",
        "phone": "+91 98765 88990",
        "current_location": "Bengaluru",
        "preferred_locations": ["Bengaluru", "Chennai", "Remote"],
        "notice_period_days": 45,
        "current_ctc": "18 LPA",
        "expected_ctc": "25 LPA",
        "primary_sap_module": "SAP ABAP",
        "secondary_sap_modules": ["ABAP on HANA", "OData Services", "CDS Views", "RAP"],
        "total_experience_years": 7.0,
        "relevant_sap_experience_years": 6.0,
        "min_target_experience": 5.0,
        "max_target_experience": 9.0,
        "preferred_work_modes": ["Remote", "Hybrid"],
        "search_keywords": ["SAP ABAP Lead", "ABAP on HANA Developer", "CDS Views", "AMDP", "OData API"],
        "skills": [
            {"skill_name": "ABAP on HANA", "category": "Technical", "proficiency_level": "Expert", "years_of_experience": 6.0},
            {"skill_name": "CDS Views", "category": "Technical", "proficiency_level": "Expert", "years_of_experience": 5.0},
            {"skill_name": "AMDP", "category": "Technical", "proficiency_level": "Advanced", "years_of_experience": 4.0},
            {"skill_name": "OData Services", "category": "Integration", "proficiency_level": "Expert", "years_of_experience": 5.0},
            {"skill_name": "BADI & User Exits", "category": "Technical", "proficiency_level": "Expert", "years_of_experience": 6.0},
            {"skill_name": "RAP / CAP Model", "category": "Technical", "proficiency_level": "Intermediate", "years_of_experience": 2.5}
        ],
        "resume_text": """Vikram Reddy
Bengaluru, India | vikram.reddy.abap@example.com | +91 98765 88990
Senior SAP ABAP / HANA Developer - 6 Years Relevant Experience

PROFESSIONAL SUMMARY
Senior SAP ABAP Developer with 6 years of solid development experience in ABAP on HANA, Core Data Services (CDS Views), AMDP, OData API development, and SAP RESTful Application Programming (RAP).

TECHNICAL CAPABILITIES
- ABAP on HANA, CDS Views, AMDP, Table Functions, SQLScript
- OData Services (SEGW), REST API integration, RFC, IDOC, BAPI
- Enhancement Framework, BADI, User Exits, implicit/explicit enhancements
- SmartForms, Adobe Forms, ALV Grid Reports (OO ALV)
- Performance tuning using SAT, SQLM, and Code Inspector

EXPERIENCE
Senior ABAP Consultant | Zenith Cloud IT (2021 - Present)
- Architected complex CDS views with associations and annotations for SAP Fiori consumption.
- Developed custom OData APIs integrating third-party logistics platforms.
- Migrated 400+ custom legacy ABAP programs for S/4HANA compatibility.
"""
    },
    {
        "full_name": "Ananya Deshmukh",
        "email": "ananya.deshmukh.sd@example.com",
        "phone": "+91 98765 77665",
        "current_location": "Bengaluru",
        "preferred_locations": ["Bengaluru", "Hyderabad", "Pune"],
        "notice_period_days": 30,
        "current_ctc": "15 LPA",
        "expected_ctc": "21 LPA",
        "primary_sap_module": "SAP SD",
        "secondary_sap_modules": ["Order to Cash", "SAP S/4HANA Sales", "Billing & Pricing"],
        "total_experience_years": 5.5,
        "relevant_sap_experience_years": 5.0,
        "min_target_experience": 4.0,
        "max_target_experience": 7.0,
        "preferred_work_modes": ["Remote", "Hybrid", "Onsite"],
        "search_keywords": ["SAP SD Consultant", "Order to Cash", "Pricing Procedure", "Billing", "Shipping & Delivery"],
        "skills": [
            {"skill_name": "Sales and Distribution", "category": "Core SAP", "proficiency_level": "Expert", "years_of_experience": 5.0},
            {"skill_name": "Order to Cash", "category": "Functional", "proficiency_level": "Expert", "years_of_experience": 5.0},
            {"skill_name": "Pricing Procedure", "category": "Core SAP", "proficiency_level": "Expert", "years_of_experience": 4.5},
            {"skill_name": "Billing & Invoicing", "category": "Core SAP", "proficiency_level": "Advanced", "years_of_experience": 4.0},
            {"skill_name": "Credit Management", "category": "Functional", "proficiency_level": "Intermediate", "years_of_experience": 3.0}
        ],
        "resume_text": """Ananya Deshmukh
Bengaluru, India | ananya.deshmukh.sd@example.com | +91 98765 77665
SAP SD Consultant - 5 Years Dedicated Experience in Order-to-Cash (O2C)

PROFESSIONAL SUMMARY
Seasoned SAP SD Consultant with 5 years of experience in configuration and implementation of Sales and Distribution, Pricing Procedures, Credit Management, and billing modules in ECC 6.0 and S/4HANA Sales.

CORE HIGHLIGHTS
- Comprehensive configuration of Sales Orders, Delivery, Billing documents, and Item Categories.
- Complex Condition Technique: 16-step Pricing Procedure with custom condition types and access sequences.
- Integration: SD-MM (Third-party sales, STO), SD-FI (Revenue account determination VKOA).
- Master Data: Customer master, Customer-Material Info Record, Material Determination.
"""
    }
]

def seed_database(db: Session):
    """Seed initial candidate profiles and system settings ONLY on fresh install."""
    # Check default system settings
    default_settings = [
        {"key": "scheduler_interval_minutes", "value": "60", "description": "Frequency in minutes for automated job discovery"},
        {"key": "min_match_score", "value": "70", "description": "Minimum match score required to generate application emails"},
        {"key": "auto_send_enabled", "value": "false", "description": "Require manual approval before sending emails (default: false)"},
        {"key": "ai_provider", "value": "heuristic_and_gemini", "description": "AI provider for email and matching generation"},
        {"key": "preferred_locations", "value": "Hyderabad, Bengaluru, Pune, Mumbai, Chennai, Remote", "description": "Default search locations"}
    ]

    for s in default_settings:
        existing_setting = db.query(SystemSetting).filter(SystemSetting.key == s["key"]).first()
        if not existing_setting:
            new_setting = SystemSetting(
                key=s["key"],
                value=s["value"],
                description=s["description"]
            )
            db.add(new_setting)

    # Check if initial candidate seeding has already run OR if candidates already exist
    seeding_done_flag = db.query(SystemSetting).filter(SystemSetting.key == "initial_candidate_seeding_done").first()
    candidate_count = db.query(Candidate).count()

    # If the user has candidates or initial seeding has completed, DO NOT re-seed deleted candidates!
    if seeding_done_flag or candidate_count > 0:
        if not seeding_done_flag:
            flag = SystemSetting(
                key="initial_candidate_seeding_done",
                value="true",
                description="Marks that initial candidate seeding has executed once"
            )
            db.add(flag)
            db.commit()
        return

    # Seed candidates ONLY on brand new empty database
    for cand_dict in SAMPLE_CANDIDATES:
        candidate = Candidate(
            full_name=cand_dict["full_name"],
            email=cand_dict["email"],
            phone=cand_dict["phone"],
            current_location=cand_dict["current_location"],
            notice_period_days=cand_dict["notice_period_days"],
            current_ctc=cand_dict["current_ctc"],
            expected_ctc=cand_dict["expected_ctc"],
            primary_sap_module=cand_dict["primary_sap_module"],
            total_experience_years=cand_dict["total_experience_years"],
            relevant_sap_experience_years=cand_dict["relevant_sap_experience_years"],
            min_target_experience=cand_dict["min_target_experience"],
            max_target_experience=cand_dict["max_target_experience"],
            is_active=True
        )
        candidate.preferred_locations = cand_dict["preferred_locations"]
        candidate.secondary_sap_modules = cand_dict["secondary_sap_modules"]
        candidate.preferred_work_modes = cand_dict["preferred_work_modes"]
        candidate.search_keywords = cand_dict["search_keywords"]

        db.add(candidate)
        db.commit()
        db.refresh(candidate)

        # Add skills
        for sk in cand_dict["skills"]:
            skill = CandidateSkill(
                candidate_id=candidate.id,
                skill_name=sk["skill_name"],
                category=sk["category"],
                proficiency_level=sk["proficiency_level"],
                years_of_experience=sk["years_of_experience"]
            )
            db.add(skill)

        # Create sample resume file
        resume_filename = f"resume_{candidate.id}_{candidate.full_name.replace(' ', '_').lower()}.txt"
        resume_file_path = settings.UPLOAD_DIR / resume_filename
        with open(resume_file_path, "w", encoding="utf-8") as rf:
            rf.write(cand_dict["resume_text"].strip())

        parse_res = ResumeParser.extract_metadata(cand_dict["resume_text"])
        resume = Resume(
            candidate_id=candidate.id,
            original_filename=f"{candidate.full_name.replace(' ', '_')}_Resume.txt",
            stored_filename=resume_filename,
            file_path=str(resume_file_path),
            file_size=resume_file_path.stat().st_size,
            mime_type="text/plain",
            parsed_text=cand_dict["resume_text"].strip()
        )
        resume.extracted_keywords = parse_res["keywords"]
        db.add(resume)
        db.commit()

    # Mark seeding complete so user deletions are permanently preserved
    flag = SystemSetting(
        key="initial_candidate_seeding_done",
        value="true",
        description="Marks that initial candidate seeding has executed once"
    )
    db.add(flag)
    db.commit()
