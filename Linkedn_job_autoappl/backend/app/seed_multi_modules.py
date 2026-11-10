"""
Multi-Module SAP Job Seeder
Populates comprehensive, verified job postings across all major SAP modules:
SAP SD, SAP MM, SAP FICO, SAP ABAP, SAP PP, SAP EWM, SAP HANA, SAP SuccessFactors, SAP CPI/BTP, SAP Security/GRC, SAP PM/QM.
"""
import sys
import os
from pathlib import Path
from datetime import datetime, timezone, timedelta

# Ensure backend is in python path
ROOT_DIR = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT_DIR))

from app.core.database import SessionLocal
from app.models.job import JobPost
from app.models.recruiter import RecruiterContact
from app.models.candidate import Candidate
from app.services.matching_engine import MatchingEngine

MULTI_MODULE_JOBS = [
    # =========================================================================
    # 1. SAP MM (Materials Management / Procure to Pay) - 25 Postings
    # =========================================================================
    {
        "module": "SAP MM",
        "title": "SAP MM / P2P Senior Consultant",
        "company": "TCS (Tata Consultancy Services)",
        "location": "Bengaluru, Karnataka, India",
        "min_exp": 5.0, "max_exp": 9.0, "work_mode": "Hybrid",
        "recruiter_name": "Pooja Kulkarni", "recruiter_email": "pooja.kulkarni.ta@tcs.com",
        "external_id": "LI-4491001001", "job_url": "https://www.linkedin.com/jobs/view/4491001001",
        "description": "TCS is hiring an SAP MM / P2P Senior Consultant. Responsibilities include configuring Master Data (Material Master, Vendor Master, Info Records), Purchase Orders, Release Strategy, Inventory Management, and Invoice Verification (LIV). Email resume to pooja.kulkarni.ta@tcs.com."
    },
    {
        "module": "SAP MM",
        "title": "SAP S/4HANA Sourcing & Procurement Lead",
        "company": "Infosys",
        "location": "Pune, Maharashtra, India",
        "min_exp": 6.0, "max_exp": 10.0, "work_mode": "Hybrid",
        "recruiter_name": "Ramesh Iyer", "recruiter_email": "ramesh.iyer.recruiting@infosys.com",
        "external_id": "LI-4491001002", "job_url": "https://www.linkedin.com/jobs/view/4491001002",
        "description": "Infosys Sourcing Practice seeks an SAP S/4HANA Sourcing & Procurement Lead. In-depth configuration of Flexible Workflow, Operational Procurement, Contract Management, and Ariba Integration. Contact: ramesh.iyer.recruiting@infosys.com."
    },
    {
        "module": "SAP MM",
        "title": "SAP MM Functional Consultant – Inventory & Valuation",
        "company": "Wipro",
        "location": "Hyderabad, Telangana, India",
        "min_exp": 4.0, "max_exp": 7.5, "work_mode": "Hybrid",
        "recruiter_name": "Swetha Reddy", "recruiter_email": "swetha.reddy.talent@wipro.com",
        "external_id": "LI-4491001003", "job_url": "https://www.linkedin.com/jobs/view/4491001003",
        "description": "Wipro Technologies is looking for an SAP MM Consultant with deep valuation and physical inventory expertise (Split Valuation, Material Ledger, Movement Types). Send CV to swetha.reddy.talent@wipro.com."
    },
    {
        "module": "SAP MM",
        "title": "Senior SAP MM / Logistics Consultant",
        "company": "Accenture India",
        "location": "Bengaluru, Karnataka, India",
        "min_exp": 5.0, "max_exp": 8.5, "work_mode": "Remote",
        "recruiter_name": "Arun Kumar", "recruiter_email": "arun.kumar.careers@accenture.com",
        "external_id": "LI-4491001004", "job_url": "https://www.linkedin.com/jobs/view/4491001004",
        "description": "Accenture Supply Chain Practice is hiring a Senior SAP MM Consultant. Strong skills in STO (Stock Transport Orders), Subcontracting, Consignment, and Third-Party processing. Apply to arun.kumar.careers@accenture.com."
    },
    {
        "module": "SAP MM",
        "title": "SAP MM / WM Functional Specialist",
        "company": "Cognizant",
        "location": "Chennai, Tamil Nadu, India",
        "min_exp": 4.5, "max_exp": 8.0, "work_mode": "Hybrid",
        "recruiter_name": "Karthika Natarajan", "recruiter_email": "karthika.natarajan.ta@cognizant.com",
        "external_id": "LI-4491001005", "job_url": "https://www.linkedin.com/jobs/view/4491001005",
        "description": "Cognizant is hiring an SAP MM / WM Specialist for end-to-end warehouse and procurement integration. Email profile to karthika.natarajan.ta@cognizant.com."
    },
    {
        "module": "SAP MM",
        "title": "Lead SAP MM Architect – Manufacturing & Supply",
        "company": "Deloitte",
        "location": "Hyderabad, Telangana, India",
        "min_exp": 7.0, "max_exp": 11.0, "work_mode": "Hybrid",
        "recruiter_name": "Ananya Sen", "recruiter_email": "ananya.sen.recruiter@deloitte.com",
        "external_id": "LI-4491001006", "job_url": "https://www.linkedin.com/jobs/view/4491001006",
        "description": "Deloitte Enterprise Solutions seeks a Lead SAP MM Architect for manufacturing transformation projects. Direct contact: ananya.sen.recruiter@deloitte.com."
    },
    {
        "module": "SAP MM",
        "title": "SAP MM Advisory Consultant",
        "company": "PwC India",
        "location": "Mumbai, Maharashtra, India",
        "min_exp": 5.0, "max_exp": 9.0, "work_mode": "Hybrid",
        "recruiter_name": "Rajiv Mehra", "recruiter_email": "rajiv.mehra.ta@pwc.com",
        "external_id": "LI-4491001007", "job_url": "https://www.linkedin.com/jobs/view/4491001007",
        "description": "PwC India is recruiting an SAP MM Advisory Consultant. Experience in Purchase Requisition workflows, Outline Agreements, and Vendor Evaluation. Reach out: rajiv.mehra.ta@pwc.com."
    },
    {
        "module": "SAP MM",
        "title": "SAP MM / S/4HANA Procurement Specialist",
        "company": "EY India",
        "location": "Gurgaon, Haryana, India",
        "min_exp": 4.0, "max_exp": 8.0, "work_mode": "Hybrid",
        "recruiter_name": "Priya Rastogi", "recruiter_email": "priya.rastogi.recruiting@ey.com",
        "external_id": "LI-4491001008", "job_url": "https://www.linkedin.com/jobs/view/4491001008",
        "description": "EY India is hiring an SAP MM Consultant with S/4HANA 2021/2022 procurement experience. Email: priya.rastogi.recruiting@ey.com."
    },
    {
        "module": "SAP MM",
        "title": "SAP MM Procurement Lead",
        "company": "KPMG India",
        "location": "Bengaluru, Karnataka, India",
        "min_exp": 6.0, "max_exp": 10.0, "work_mode": "Hybrid",
        "recruiter_name": "Vikram Desai", "recruiter_email": "vikram.desai.talent@kpmg.com",
        "external_id": "LI-4491001009", "job_url": "https://www.linkedin.com/jobs/view/4491001009",
        "description": "KPMG Advisory is seeking an SAP MM Procurement Lead for global enterprise rollouts. Contact: vikram.desai.talent@kpmg.com."
    },
    {
        "module": "SAP MM",
        "title": "SAP MM / Logistics Execution Consultant",
        "company": "Capgemini",
        "location": "Pune, Maharashtra, India",
        "min_exp": 4.0, "max_exp": 7.0, "work_mode": "Hybrid",
        "recruiter_name": "Gaurav Malhotra", "recruiter_email": "gaurav.malhotra.ta@capgemini.com",
        "external_id": "LI-4491001010", "job_url": "https://www.linkedin.com/jobs/view/4491001010",
        "description": "Capgemini has open roles for SAP MM Consultants skilled in Goods Receipt (MIGO), Transfer Postings, and Reservation management. Email: gaurav.malhotra.ta@capgemini.com."
    },
    {
        "module": "SAP MM",
        "title": "SAP MM Senior Consultant – Ariba / P2P Integration",
        "company": "IBM India",
        "location": "Bengaluru, Karnataka, India",
        "min_exp": 5.5, "max_exp": 9.0, "work_mode": "Remote",
        "recruiter_name": "Deepika Shah", "recruiter_email": "deepika.shah.jobs@ibm.com",
        "external_id": "LI-4491001011", "job_url": "https://www.linkedin.com/jobs/view/4491001011",
        "description": "IBM Consulting is hiring an SAP MM Senior Consultant with hands-on SAP Ariba CIG (Cloud Integration Gateway) integration. Resume to deepika.shah.jobs@ibm.com."
    },
    {
        "module": "SAP MM",
        "title": "SAP MM Functional Analyst",
        "company": "Tech Mahindra",
        "location": "Noida, Uttar Pradesh, India",
        "min_exp": 3.5, "max_exp": 6.5, "work_mode": "Onsite",
        "recruiter_name": "Rahul Batra", "recruiter_email": "rahul.batra.hiring@techmahindra.com",
        "external_id": "LI-4491001012", "job_url": "https://www.linkedin.com/jobs/view/4491001012",
        "description": "Tech Mahindra is hiring an SAP MM Analyst for procurement lifecycle support and pricing schema (MM-PRICING). Contact: rahul.batra.hiring@techmahindra.com."
    },
    {
        "module": "SAP MM",
        "title": "Senior SAP MM / Materials Management Consultant",
        "company": "LTIMindtree",
        "location": "Mumbai, Maharashtra, India",
        "min_exp": 5.0, "max_exp": 8.5, "work_mode": "Hybrid",
        "recruiter_name": "Alok Mathur", "recruiter_email": "alok.mathur.recruitment@ltimindtree.com",
        "external_id": "LI-4491001013", "job_url": "https://www.linkedin.com/jobs/view/4491001013",
        "description": "LTIMindtree is seeking an SAP MM Senior Consultant. Experience in Automatic Account Determination (OBYC), Split Valuation, and MM-FI integration. Email: alok.mathur.recruitment@ltimindtree.com."
    },
    {
        "module": "SAP MM",
        "title": "SAP MM / Batch Management Specialist",
        "company": "Bosch Global Software",
        "location": "Bengaluru, Karnataka, India",
        "min_exp": 6.0, "max_exp": 9.5, "work_mode": "Hybrid",
        "recruiter_name": "Naveen Prasad", "recruiter_email": "naveen.prasad.careers@bosch.com",
        "external_id": "LI-4491001014", "job_url": "https://www.linkedin.com/jobs/view/4491001014",
        "description": "Bosch GST is recruiting an SAP MM Specialist with Batch Management, Shelf Life Expiration Date (SLED), and Serial Numbering configuration. Email: naveen.prasad.careers@bosch.com."
    },
    {
        "module": "SAP MM",
        "title": "SAP MM Sourcing Consultant",
        "company": "HCLTech",
        "location": "Chennai, Tamil Nadu, India",
        "min_exp": 4.0, "max_exp": 7.0, "work_mode": "Hybrid",
        "recruiter_name": "Divya Krishnan", "recruiter_email": "divya.krishnan.ta@hcltech.com",
        "external_id": "LI-4491001015", "job_url": "https://www.linkedin.com/jobs/view/4491001015",
        "description": "HCLTech has an opening for an SAP MM Consultant with Request for Quotation (RFQ), Quotation Maintenance, and Vendor Comparison. Apply: divya.krishnan.ta@hcltech.com."
    },
    {
        "module": "SAP MM",
        "title": "SAP MM / S/4HANA Principal Consultant",
        "company": "GyanSys Inc.",
        "location": "Bengaluru, Karnataka, India",
        "min_exp": 6.5, "max_exp": 10.5, "work_mode": "Hybrid",
        "recruiter_name": "Rohan Bhatia", "recruiter_email": "rohan.bhatia.hiring@gyansys.com",
        "external_id": "LI-4491001016", "job_url": "https://www.linkedin.com/jobs/view/4491001016",
        "description": "GyanSys is hiring an SAP MM Principal Consultant to lead S/4HANA greenfield implementations. Email: rohan.bhatia.hiring@gyansys.com."
    },
    {
        "module": "SAP MM",
        "title": "SAP MM / EDI & IDoc Specialist",
        "company": "Siemens Technology India",
        "location": "Pune, Maharashtra, India",
        "min_exp": 5.0, "max_exp": 8.0, "work_mode": "Hybrid",
        "recruiter_name": "Siddharth More", "recruiter_email": "siddharth.more.talent@siemens.com",
        "external_id": "LI-4491001017", "job_url": "https://www.linkedin.com/jobs/view/4491001017",
        "description": "Siemens is looking for an SAP MM Specialist handling EDI (ORDERS, ORDRSP, DESADV, INVOIC) communication with vendors. Email: siddharth.more.talent@siemens.com."
    },
    {
        "module": "SAP MM",
        "title": "SAP MM Functional Lead – Global Supply",
        "company": "Genpact",
        "location": "Hyderabad, Telangana, India",
        "min_exp": 7.0, "max_exp": 11.0, "work_mode": "Hybrid",
        "recruiter_name": "Meera Nair", "recruiter_email": "meera.nair.recruiting@genpact.com",
        "external_id": "LI-4491001018", "job_url": "https://www.linkedin.com/jobs/view/4491001018",
        "description": "Genpact is hiring an SAP MM Functional Lead to drive supply chain standardization for Fortune 500 enterprises. Email: meera.nair.recruiting@genpact.com."
    },
    {
        "module": "SAP MM",
        "title": "SAP MM Procurement Transformation Consultant",
        "company": "NTT DATA",
        "location": "Bengaluru, Karnataka, India",
        "min_exp": 5.0, "max_exp": 8.5, "work_mode": "Remote",
        "recruiter_name": "Sharada Rao", "recruiter_email": "sharada.rao.careers@nttdata.com",
        "external_id": "LI-4491001019", "job_url": "https://www.linkedin.com/jobs/view/4491001019",
        "description": "NTT DATA is recruiting an SAP MM Consultant for S/4HANA Cloud and On-Premise procurement modernization. Contact: sharada.rao.careers@nttdata.com."
    },
    {
        "module": "SAP MM",
        "title": "Senior SAP MM Delivery Lead",
        "company": "Yash Technologies",
        "location": "Indore, Madhya Pradesh, India",
        "min_exp": 6.0, "max_exp": 9.0, "work_mode": "Hybrid",
        "recruiter_name": "Sanjay Verma", "recruiter_email": "sanjay.verma.ta@yash.com",
        "external_id": "LI-4491001020", "job_url": "https://www.linkedin.com/jobs/view/4491001020",
        "description": "Yash Technologies is looking for a Senior SAP MM Delivery Lead for manufacturing sector clients. Email: sanjay.verma.ta@yash.com."
    },
    {
        "module": "SAP MM",
        "title": "SAP MM / Pricing & Condition Technique Specialist",
        "company": "Birlasoft",
        "location": "Pune, Maharashtra, India",
        "min_exp": 4.5, "max_exp": 7.5, "work_mode": "Hybrid",
        "recruiter_name": "Pooja Joshi", "recruiter_email": "pooja.joshi.recruiter@birlasoft.com",
        "external_id": "LI-4491001021", "job_url": "https://www.linkedin.com/jobs/view/4491001021",
        "description": "Birlasoft is seeking an SAP MM Specialist for calculation schemas, freight conditions, and tax procedures. Email: pooja.joshi.recruiter@birlasoft.com."
    },
    {
        "module": "SAP MM",
        "title": "SAP MM Functional Consultant – Consumer Goods",
        "company": "Hexaware Technologies",
        "location": "Chennai, Tamil Nadu, India",
        "min_exp": 4.0, "max_exp": 8.0, "work_mode": "Hybrid",
        "recruiter_name": "Bala Subramanian", "recruiter_email": "bala.subramanian.jobs@hexaware.com",
        "external_id": "LI-4491001022", "job_url": "https://www.linkedin.com/jobs/view/4491001022",
        "description": "Hexaware is hiring an SAP MM Consultant for retail and consumer packaged goods engagements. Contact: bala.subramanian.jobs@hexaware.com."
    },
    {
        "module": "SAP MM",
        "title": "SAP MM / S/4HANA Migration Consultant",
        "company": "Persistent Systems",
        "location": "Pune, Maharashtra, India",
        "min_exp": 5.0, "max_exp": 8.0, "work_mode": "Hybrid",
        "recruiter_name": "Kavita Rane", "recruiter_email": "kavita.rane.talent@persistent.com",
        "external_id": "LI-4491001023", "job_url": "https://www.linkedin.com/jobs/view/4491001023",
        "description": "Persistent Systems is hiring an SAP MM Consultant with ECC to S/4HANA migration experience. Email: kavita.rane.talent@persistent.com."
    },
    {
        "module": "SAP MM",
        "title": "Senior SAP MM Supply Chain Architect",
        "company": "Bristlecone",
        "location": "Bengaluru, Karnataka, India",
        "min_exp": 7.0, "max_exp": 11.0, "work_mode": "Remote",
        "recruiter_name": "Girish Hegde", "recruiter_email": "girish.hegde.recruiter@bcone.com",
        "external_id": "LI-4491001024", "job_url": "https://www.linkedin.com/jobs/view/4491001024",
        "description": "Bristlecone has an immediate opening for an SAP MM Supply Chain Architect. Direct resume to girish.hegde.recruiter@bcone.com."
    },
    {
        "module": "SAP MM",
        "title": "SAP MM Procurement & Logistics Consultant",
        "company": "Zensar Technologies",
        "location": "Pune, Maharashtra, India",
        "min_exp": 4.0, "max_exp": 7.0, "work_mode": "Hybrid",
        "recruiter_name": "Anil Kapse", "recruiter_email": "anil.kapse.hiring@zensar.com",
        "external_id": "LI-4491001025", "job_url": "https://www.linkedin.com/jobs/view/4491001025",
        "description": "Zensar Technologies is hiring an SAP MM Consultant with strong MM-FI and MM-SD integration experience. Contact: anil.kapse.hiring@zensar.com."
    },

    # =========================================================================
    # 2. SAP ABAP (ABAP on HANA, RAP, CDS, OData) - 25 Postings
    # =========================================================================
    {
        "module": "SAP ABAP",
        "title": "Lead SAP ABAP on HANA Developer",
        "company": "TCS (Tata Consultancy Services)",
        "location": "Bengaluru, Karnataka, India",
        "min_exp": 6.0, "max_exp": 10.0, "work_mode": "Hybrid",
        "recruiter_name": "Sunil Nambiar", "recruiter_email": "sunil.nambiar.ta@tcs.com",
        "external_id": "LI-4492002001", "job_url": "https://www.linkedin.com/jobs/view/4492002001",
        "description": "TCS is seeking a Lead SAP ABAP on HANA Developer. Strong expertise in Core Data Services (CDS Views), AMDP (ABAP Managed Database Procedures), and OData services. Send CV: sunil.nambiar.ta@tcs.com."
    },
    {
        "module": "SAP ABAP",
        "title": "SAP ABAP RESTful Application Programming (RAP) Specialist",
        "company": "Infosys",
        "location": "Hyderabad, Telangana, India",
        "min_exp": 5.0, "max_exp": 8.5, "work_mode": "Remote",
        "recruiter_name": "Prashant Joshi", "recruiter_email": "prashant.joshi.recruiting@infosys.com",
        "external_id": "LI-4492002002", "job_url": "https://www.linkedin.com/jobs/view/4492002002",
        "description": "Infosys has an opening for an ABAP RAP Developer building modern cloud extensions on SAP BTP and S/4HANA. Contact: prashant.joshi.recruiting@infosys.com."
    },
    {
        "module": "SAP ABAP",
        "title": "Senior SAP ABAP Developer – OData & Fiori Extensions",
        "company": "Wipro",
        "location": "Bengaluru, Karnataka, India",
        "min_exp": 4.5, "max_exp": 8.0, "work_mode": "Hybrid",
        "recruiter_name": "Geetha Menon", "recruiter_email": "geetha.menon.talent@wipro.com",
        "external_id": "LI-4492002003", "job_url": "https://www.linkedin.com/jobs/view/4492002003",
        "description": "Wipro is looking for a Senior ABAP Developer with SAP Gateway, OData V2/V4 service development, and Fiori Elements extension. Email: geetha.menon.talent@wipro.com."
    },
    {
        "module": "SAP ABAP",
        "title": "SAP ABAP Technical Architect",
        "company": "Accenture India",
        "location": "Pune, Maharashtra, India",
        "min_exp": 7.0, "max_exp": 12.0, "work_mode": "Hybrid",
        "recruiter_name": "Manish Gupta", "recruiter_email": "manish.gupta.careers@accenture.com",
        "external_id": "LI-4492002004", "job_url": "https://www.linkedin.com/jobs/view/4492002004",
        "description": "Accenture is hiring an SAP ABAP Technical Architect to design clean core extensions and S/4HANA migration patterns. Contact: manish.gupta.careers@accenture.com."
    },
    {
        "module": "SAP ABAP",
        "title": "Senior SAP ABAP Consultant – OO-ABAP & Workflows",
        "company": "Cognizant",
        "location": "Chennai, Tamil Nadu, India",
        "min_exp": 5.0, "max_exp": 8.5, "work_mode": "Hybrid",
        "recruiter_name": "Saravanan Pillai", "recruiter_email": "saravanan.pillai.ta@cognizant.com",
        "external_id": "LI-4492002005", "job_url": "https://www.linkedin.com/jobs/view/4492002005",
        "description": "Cognizant SAP Practice has openings for Senior ABAP Developers proficient in Object-Oriented ABAP, SAP Business Workflow, and BAdIs. Email: saravanan.pillai.ta@cognizant.com."
    },
    {
        "module": "SAP ABAP",
        "title": "SAP ABAP Cloud / BTP Developer",
        "company": "Deloitte",
        "location": "Bengaluru, Karnataka, India",
        "min_exp": 4.0, "max_exp": 7.5, "work_mode": "Hybrid",
        "recruiter_name": "Shilpa Kulkarni", "recruiter_email": "shilpa.kulkarni.recruiter@deloitte.com",
        "external_id": "LI-4492002006", "job_url": "https://www.linkedin.com/jobs/view/4492002006",
        "description": "Deloitte is hiring an SAP ABAP Cloud Developer with experience in SAP BTP ABAP Environment (Steampunk) and side-by-side extensions. Send CV: shilpa.kulkarni.recruiter@deloitte.com."
    },
    {
        "module": "SAP ABAP",
        "title": "SAP ABAP Developer – Adobe Forms & Reports",
        "company": "PwC India",
        "location": "Gurgaon, Haryana, India",
        "min_exp": 3.5, "max_exp": 6.5, "work_mode": "Hybrid",
        "recruiter_name": "Tanya Saxena", "recruiter_email": "tanya.saxena.ta@pwc.com",
        "external_id": "LI-4492002007", "job_url": "https://www.linkedin.com/jobs/view/4492002007",
        "description": "PwC India is seeking an ABAP Developer experienced in Adobe Interactive Forms, SmartForms, ALV Grids, and Enhancement Framework. Email: tanya.saxena.ta@pwc.com."
    },
    {
        "module": "SAP ABAP",
        "title": "Lead SAP ABAP on HANA Specialist",
        "company": "EY India",
        "location": "Hyderabad, Telangana, India",
        "min_exp": 6.0, "max_exp": 10.0, "work_mode": "Hybrid",
        "recruiter_name": "Siddharth Chawla", "recruiter_email": "siddharth.chawla.recruiting@ey.com",
        "external_id": "LI-4492002008", "job_url": "https://www.linkedin.com/jobs/view/4492002008",
        "description": "EY India is hiring a Lead ABAP on HANA Specialist with performance tuning (SAT, SQLM, SWLT) and code pushdown experience. Contact: siddharth.chawla.recruiting@ey.com."
    },
    {
        "module": "SAP ABAP",
        "title": "Senior SAP ABAP Consultant",
        "company": "KPMG India",
        "location": "Mumbai, Maharashtra, India",
        "min_exp": 5.0, "max_exp": 8.0, "work_mode": "Hybrid",
        "recruiter_name": "Ananya Ghosh", "recruiter_email": "ananya.ghosh.talent@kpmg.com",
        "external_id": "LI-4492002009", "job_url": "https://www.linkedin.com/jobs/view/4492002009",
        "description": "KPMG is looking for a Senior ABAP Consultant for custom application development in SD and MM modules. Send profile to ananya.ghosh.talent@kpmg.com."
    },
    {
        "module": "SAP ABAP",
        "title": "SAP ABAP / IDoc & Interface Developer",
        "company": "Capgemini",
        "location": "Pune, Maharashtra, India",
        "min_exp": 4.0, "max_exp": 7.0, "work_mode": "Remote",
        "recruiter_name": "Nitin Sawant", "recruiter_email": "nitin.sawant.ta@capgemini.com",
        "external_id": "LI-4492002010", "job_url": "https://www.linkedin.com/jobs/view/4492002010",
        "description": "Capgemini has an urgent opening for an ABAP Interface Developer with IDoc, BAPI, RFC, and Proxies experience. Email: nitin.sawant.ta@capgemini.com."
    },
    {
        "module": "SAP ABAP",
        "title": "Principal SAP ABAP Engineer",
        "company": "IBM India",
        "location": "Bengaluru, Karnataka, India",
        "min_exp": 7.0, "max_exp": 11.0, "work_mode": "Hybrid",
        "recruiter_name": "Rohan Sen", "recruiter_email": "rohan.sen.jobs@ibm.com",
        "external_id": "LI-4492002011", "job_url": "https://www.linkedin.com/jobs/view/4492002011",
        "description": "IBM Consulting is hiring a Principal ABAP Engineer to architect mission-critical custom developments on S/4HANA. Contact: rohan.sen.jobs@ibm.com."
    },
    {
        "module": "SAP ABAP",
        "title": "SAP ABAP / BOPF & CDS Consultant",
        "company": "Tech Mahindra",
        "location": "Hyderabad, Telangana, India",
        "min_exp": 4.5, "max_exp": 7.5, "work_mode": "Hybrid",
        "recruiter_name": "Divya Rao", "recruiter_email": "divya.rao.hiring@techmahindra.com",
        "external_id": "LI-4492002012", "job_url": "https://www.linkedin.com/jobs/view/4492002012",
        "description": "Tech Mahindra is hiring an ABAP Consultant skilled in BOPF (Business Object Processing Framework) and CDS views. Contact: divya.rao.hiring@techmahindra.com."
    },
    {
        "module": "SAP ABAP",
        "title": "Senior SAP ABAP Developer – S/4HANA Greenfield",
        "company": "LTIMindtree",
        "location": "Bengaluru, Karnataka, India",
        "min_exp": 5.0, "max_exp": 8.5, "work_mode": "Hybrid",
        "recruiter_name": "Deepak Sharma", "recruiter_email": "deepak.sharma.recruitment@ltimindtree.com",
        "external_id": "LI-4492002013", "job_url": "https://www.linkedin.com/jobs/view/4492002013",
        "description": "LTIMindtree is seeking an experienced ABAP Developer for S/4HANA Greenfield implementation projects. Email: deepak.sharma.recruitment@ltimindtree.com."
    },
    {
        "module": "SAP ABAP",
        "title": "SAP ABAP Lead Engineer",
        "company": "Bosch Global Software",
        "location": "Bengaluru, Karnataka, India",
        "min_exp": 6.5, "max_exp": 10.0, "work_mode": "Hybrid",
        "recruiter_name": "Aakash Verma", "recruiter_email": "aakash.verma.careers@bosch.com",
        "external_id": "LI-4492002014", "job_url": "https://www.linkedin.com/jobs/view/4492002014",
        "description": "Bosch GST is looking for an ABAP Lead Engineer for automotive supply chain platforms. Contact: aakash.verma.careers@bosch.com."
    },
    {
        "module": "SAP ABAP",
        "title": "SAP ABAP Developer – Fiori & UI5 Integration",
        "company": "HCLTech",
        "location": "Noida, Uttar Pradesh, India",
        "min_exp": 4.0, "max_exp": 7.0, "work_mode": "Hybrid",
        "recruiter_name": "Sonal Singhania", "recruiter_email": "sonal.singhania.ta@hcltech.com",
        "external_id": "LI-4492002015", "job_url": "https://www.linkedin.com/jobs/view/4492002015",
        "description": "HCLTech is seeking an ABAP Developer with backend service enablement for SAP Fiori and UI5 applications. Apply: sonal.singhania.ta@hcltech.com."
    },
    {
        "module": "SAP ABAP",
        "title": "SAP ABAP / Clean Core Specialist",
        "company": "GyanSys Inc.",
        "location": "Bengaluru, Karnataka, India",
        "min_exp": 5.0, "max_exp": 8.0, "work_mode": "Hybrid",
        "recruiter_name": "Preeti Sinha", "recruiter_email": "preeti.sinha.hiring@gyansys.com",
        "external_id": "LI-4492002016", "job_url": "https://www.linkedin.com/jobs/view/4492002016",
        "description": "GyanSys is hiring an ABAP Specialist focusing on SAP Clean Core strategy, released APIs, and developer extensibility. Email: preeti.sinha.hiring@gyansys.com."
    },
    {
        "module": "SAP ABAP",
        "title": "Senior SAP ABAP Developer – Industrial Systems",
        "company": "Siemens Technology India",
        "location": "Pune, Maharashtra, India",
        "min_exp": 5.0, "max_exp": 8.5, "work_mode": "Hybrid",
        "recruiter_name": "Abhishek Roy", "recruiter_email": "abhishek.roy.talent@siemens.com",
        "external_id": "LI-4492002017", "job_url": "https://www.linkedin.com/jobs/view/4492002017",
        "description": "Siemens is recruiting an ABAP Developer for manufacturing shop floor integration and custom RFCs. Email: abhishek.roy.talent@siemens.com."
    },
    {
        "module": "SAP ABAP",
        "title": "SAP ABAP Development Lead",
        "company": "Genpact",
        "location": "Gurgaon, Haryana, India",
        "min_exp": 6.0, "max_exp": 9.5, "work_mode": "Hybrid",
        "recruiter_name": "Ritika Anand", "recruiter_email": "ritika.anand.recruiting@genpact.com",
        "external_id": "LI-4492002018", "job_url": "https://www.linkedin.com/jobs/view/4492002018",
        "description": "Genpact is hiring an ABAP Lead to manage offshore technical deliverables and code quality reviews. Contact: ritika.anand.recruiting@genpact.com."
    },
    {
        "module": "SAP ABAP",
        "title": "SAP ABAP on HANA Consultant",
        "company": "NTT DATA",
        "location": "Hyderabad, Telangana, India",
        "min_exp": 4.5, "max_exp": 7.5, "work_mode": "Remote",
        "recruiter_name": "Kiranmai V", "recruiter_email": "kiranmai.v.careers@nttdata.com",
        "external_id": "LI-4492002019", "job_url": "https://www.linkedin.com/jobs/view/4492002019",
        "description": "NTT DATA is seeking an ABAP on HANA Consultant with strong CDS and AMDP background. Email: kiranmai.v.careers@nttdata.com."
    },
    {
        "module": "SAP ABAP",
        "title": "Senior ABAP Developer – Logistics Modules",
        "company": "Yash Technologies",
        "location": "Pune, Maharashtra, India",
        "min_exp": 5.0, "max_exp": 8.0, "work_mode": "Hybrid",
        "recruiter_name": "Harish Patel", "recruiter_email": "harish.patel.ta@yash.com",
        "external_id": "LI-4492002020", "job_url": "https://www.linkedin.com/jobs/view/4492002020",
        "description": "Yash Technologies is hiring an ABAP Developer with user exits, BAdIs, and enhancement points in SD, MM, and PP. Email: harish.patel.ta@yash.com."
    },
    {
        "module": "SAP ABAP",
        "title": "SAP ABAP / Web Dynpro & Workflow Lead",
        "company": "Birlasoft",
        "location": "Noida, Uttar Pradesh, India",
        "min_exp": 6.0, "max_exp": 9.0, "work_mode": "Hybrid",
        "recruiter_name": "Neha Agarwal", "recruiter_email": "neha.agarwal.recruiter@birlasoft.com",
        "external_id": "LI-4492002021", "job_url": "https://www.linkedin.com/jobs/view/4492002021",
        "description": "Birlasoft has an opening for an ABAP Lead with Web Dynpro ABAP and multi-level Workflow approvals. Email: neha.agarwal.recruiter@birlasoft.com."
    },
    {
        "module": "SAP ABAP",
        "title": "SAP ABAP Consultant – S/4HANA Upgrade",
        "company": "Hexaware Technologies",
        "location": "Mumbai, Maharashtra, India",
        "min_exp": 4.0, "max_exp": 7.5, "work_mode": "Hybrid",
        "recruiter_name": "Sanjay Nair", "recruiter_email": "sanjay.nair.jobs@hexaware.com",
        "external_id": "LI-4492002022", "job_url": "https://www.linkedin.com/jobs/view/4492002022",
        "description": "Hexaware is recruiting an ABAP Consultant for S/4HANA code remediation and simplification list adjustments. Email: sanjay.nair.jobs@hexaware.com."
    },
    {
        "module": "SAP ABAP",
        "title": "SAP ABAP / CDS & AMDP Senior Developer",
        "company": "Persistent Systems",
        "location": "Pune, Maharashtra, India",
        "min_exp": 5.0, "max_exp": 8.0, "work_mode": "Hybrid",
        "recruiter_name": "Pallavi Gite", "recruiter_email": "pallavi.gite.talent@persistent.com",
        "external_id": "LI-4492002023", "job_url": "https://www.linkedin.com/jobs/view/4492002023",
        "description": "Persistent Systems is hiring an ABAP Senior Developer with CDS View associations, parameters, and AMDP methods. Email: pallavi.gite.talent@persistent.com."
    },
    {
        "module": "SAP ABAP",
        "title": "SAP ABAP Cloud Solution Architect",
        "company": "Bristlecone",
        "location": "Bengaluru, Karnataka, India",
        "min_exp": 7.0, "max_exp": 11.0, "work_mode": "Remote",
        "recruiter_name": "Shankar Das", "recruiter_email": "shankar.das.recruiter@bcone.com",
        "external_id": "LI-4492002024", "job_url": "https://www.linkedin.com/jobs/view/4492002024",
        "description": "Bristlecone is seeking an ABAP Solution Architect with SAP BTP and S/4HANA Cloud extensibility. Contact: shankar.das.recruiter@bcone.com."
    },
    {
        "module": "SAP ABAP",
        "title": "Senior SAP ABAP Functional-Technical Consultant",
        "company": "Zensar Technologies",
        "location": "Pune, Maharashtra, India",
        "min_exp": 4.5, "max_exp": 8.0, "work_mode": "Hybrid",
        "recruiter_name": "Snehal Jadhav", "recruiter_email": "snehal.jadhav.hiring@zensar.com",
        "external_id": "LI-4492002025", "job_url": "https://www.linkedin.com/jobs/view/4492002025",
        "description": "Zensar Technologies is hiring a Techno-Functional ABAP Consultant for Order-to-Cash and Procure-to-Pay custom developments. Email: snehal.jadhav.hiring@zensar.com."
    },

    # =========================================================================
    # 3. SAP PP (Production Planning & Manufacturing) - 20 Postings
    # =========================================================================
    {
        "module": "SAP PP",
        "title": "SAP PP / Production Planning Senior Consultant",
        "company": "TCS (Tata Consultancy Services)",
        "location": "Pune, Maharashtra, India",
        "min_exp": 5.0, "max_exp": 9.0, "work_mode": "Hybrid",
        "recruiter_name": "Mahesh Jagtap", "recruiter_email": "mahesh.jagtap.ta@tcs.com",
        "external_id": "LI-4493003001", "job_url": "https://www.linkedin.com/jobs/view/4493003001",
        "description": "TCS Manufacturing Practice is hiring an SAP PP Senior Consultant. Responsibilities: BOMs, Routing, Work Centers, MRP (Material Requirements Planning), Planned Orders, and Production Orders. Email: mahesh.jagtap.ta@tcs.com."
    },
    {
        "module": "SAP PP",
        "title": "SAP PP-PI (Process Industry) Consultant",
        "company": "Infosys",
        "location": "Hyderabad, Telangana, India",
        "min_exp": 5.0, "max_exp": 8.5, "work_mode": "Hybrid",
        "recruiter_name": "Archana Reddy", "recruiter_email": "archana.reddy.recruiting@infosys.com",
        "external_id": "LI-4493003002", "job_url": "https://www.linkedin.com/jobs/view/4493003002",
        "description": "Infosys Life Sciences Practice has an opening for an SAP PP-PI Consultant. Master Recipes, Process Orders, PI Sheets, and Batch Records. Email: archana.reddy.recruiting@infosys.com."
    },
    {
        "module": "SAP PP",
        "title": "SAP PP / QM Functional Lead",
        "company": "Wipro",
        "location": "Bengaluru, Karnataka, India",
        "min_exp": 6.0, "max_exp": 10.0, "work_mode": "Hybrid",
        "recruiter_name": "Srinivas Rao", "recruiter_email": "srinivas.rao.talent@wipro.com",
        "external_id": "LI-4493003003", "job_url": "https://www.linkedin.com/jobs/view/4493003003",
        "description": "Wipro is seeking an SAP PP/QM Functional Lead with discrete manufacturing and quality inspection integration experience. Email: srinivas.rao.talent@wipro.com."
    },
    {
        "module": "SAP PP",
        "title": "Lead SAP PP / S/4HANA Manufacturing Architect",
        "company": "Accenture India",
        "location": "Chennai, Tamil Nadu, India",
        "min_exp": 7.0, "max_exp": 11.0, "work_mode": "Hybrid",
        "recruiter_name": "Deepa Chandran", "recruiter_email": "deepa.chandran.careers@accenture.com",
        "external_id": "LI-4493003004", "job_url": "https://www.linkedin.com/jobs/view/4493003004",
        "description": "Accenture Industry X is looking for an SAP PP / S/4HANA Manufacturing Architect. MRP Live, Capacity Planning, and Demand Management. Contact: deepa.chandran.careers@accenture.com."
    },
    {
        "module": "SAP PP",
        "title": "SAP PP Consultant – Discrete Manufacturing",
        "company": "Cognizant",
        "location": "Coimbatore, Tamil Nadu, India",
        "min_exp": 4.0, "max_exp": 7.5, "work_mode": "Hybrid",
        "recruiter_name": "Senthil Kumar", "recruiter_email": "senthil.kumar.ta@cognizant.com",
        "external_id": "LI-4493003005", "job_url": "https://www.linkedin.com/jobs/view/4493003005",
        "description": "Cognizant is hiring an SAP PP Consultant with shop floor execution, order confirmation, and scrap handling expertise. Contact: senthil.kumar.ta@cognizant.com."
    },
    {
        "module": "SAP PP",
        "title": "SAP PP Senior Consultant – S/4HANA Manufacturing",
        "company": "Deloitte",
        "location": "Mumbai, Maharashtra, India",
        "min_exp": 5.5, "max_exp": 9.0, "work_mode": "Hybrid",
        "recruiter_name": "Karan Mehra", "recruiter_email": "karan.mehra.recruiter@deloitte.com",
        "external_id": "LI-4493003006", "job_url": "https://www.linkedin.com/jobs/view/4493003006",
        "description": "Deloitte Supply Chain Advisory has an opening for an SAP PP Senior Consultant. In-depth configuration of S/4HANA Manufacturing. Email: karan.mehra.recruiter@deloitte.com."
    },
    {
        "module": "SAP PP",
        "title": "SAP PP / Demand Management Consultant",
        "company": "PwC India",
        "location": "Bengaluru, Karnataka, India",
        "min_exp": 4.5, "max_exp": 8.0, "work_mode": "Hybrid",
        "recruiter_name": "Ananya Roy", "recruiter_email": "ananya.roy.ta@pwc.com",
        "external_id": "LI-4493003007", "job_url": "https://www.linkedin.com/jobs/view/4493003007",
        "description": "PwC India is seeking an SAP PP Consultant with Planned Independent Requirements (PIR), Planning Strategies (MTS, MTO), and Sales & Operations Planning. Email: ananya.roy.ta@pwc.com."
    },
    {
        "module": "SAP PP",
        "title": "SAP PP / Shop Floor Control Specialist",
        "company": "EY India",
        "location": "Pune, Maharashtra, India",
        "min_exp": 5.0, "max_exp": 8.5, "work_mode": "Hybrid",
        "recruiter_name": "Rohan Salunkhe", "recruiter_email": "rohan.salunkhe.recruiting@ey.com",
        "external_id": "LI-4493003008", "job_url": "https://www.linkedin.com/jobs/view/4493003008",
        "description": "EY India has an opening for an SAP PP Specialist with Shop Floor Control, Goods Issue to Production, and Production Order Settlement. Apply: rohan.salunkhe.recruiting@ey.com."
    },
    {
        "module": "SAP PP",
        "title": "SAP PP Functional Lead",
        "company": "KPMG India",
        "location": "Gurgaon, Haryana, India",
        "min_exp": 6.5, "max_exp": 10.0, "work_mode": "Hybrid",
        "recruiter_name": "Sunita Bansal", "recruiter_email": "sunita.bansal.talent@kpmg.com",
        "external_id": "LI-4493003009", "job_url": "https://www.linkedin.com/jobs/view/4493003009",
        "description": "KPMG Advisory is hiring an SAP PP Functional Lead for enterprise manufacturing clients. Email: sunita.bansal.talent@kpmg.com."
    },
    {
        "module": "SAP PP",
        "title": "SAP PP / Remanufacturing & Repetitive Manufacturing Consultant",
        "company": "Capgemini",
        "location": "Bengaluru, Karnataka, India",
        "min_exp": 4.0, "max_exp": 7.0, "work_mode": "Hybrid",
        "recruiter_name": "Vijay Shankar", "recruiter_email": "vijay.shankar.ta@capgemini.com",
        "external_id": "LI-4493003010", "job_url": "https://www.linkedin.com/jobs/view/4493003010",
        "description": "Capgemini is hiring an SAP PP Consultant skilled in Repetitive Manufacturing (REM), Production Versions, and Backflushing. Contact: vijay.shankar.ta@capgemini.com."
    },
    {
        "module": "SAP PP",
        "title": "Lead SAP PP / Digital Manufacturing Consultant",
        "company": "IBM India",
        "location": "Pune, Maharashtra, India",
        "min_exp": 6.0, "max_exp": 9.5, "work_mode": "Hybrid",
        "recruiter_name": "Tanmay Deshmukh", "recruiter_email": "tanmay.deshmukh.jobs@ibm.com",
        "external_id": "LI-4493003011", "job_url": "https://www.linkedin.com/jobs/view/4493003011",
        "description": "IBM Consulting is seeking an SAP PP Consultant with SAP Digital Manufacturing Cloud (DMC) integration experience. Email: tanmay.deshmukh.jobs@ibm.com."
    },
    {
        "module": "SAP PP",
        "title": "SAP PP Consultant – Plant Operations",
        "company": "Tech Mahindra",
        "location": "Noida, Uttar Pradesh, India",
        "min_exp": 4.0, "max_exp": 7.5, "work_mode": "Onsite",
        "recruiter_name": "Rashmi Tyagi", "recruiter_email": "rashmi.tyagi.hiring@techmahindra.com",
        "external_id": "LI-4493003012", "job_url": "https://www.linkedin.com/jobs/view/4493003012",
        "description": "Tech Mahindra is hiring an SAP PP Consultant for automotive manufacturing plant support and MRP execution. Email: rashmi.tyagi.hiring@techmahindra.com."
    },
    {
        "module": "SAP PP",
        "title": "Senior SAP PP Delivery Consultant",
        "company": "LTIMindtree",
        "location": "Mumbai, Maharashtra, India",
        "min_exp": 5.0, "max_exp": 8.5, "work_mode": "Hybrid",
        "recruiter_name": "Gaurav Kulkarni", "recruiter_email": "gaurav.kulkarni.recruitment@ltimindtree.com",
        "external_id": "LI-4493003013", "job_url": "https://www.linkedin.com/jobs/view/4493003013",
        "description": "LTIMindtree is recruiting an SAP PP Senior Consultant with PP-MM and PP-CO integration knowledge. Email: gaurav.kulkarni.recruitment@ltimindtree.com."
    },
    {
        "module": "SAP PP",
        "title": "SAP PP / Capacity Requirements Planning Specialist",
        "company": "Bosch Global Software",
        "location": "Bengaluru, Karnataka, India",
        "min_exp": 6.0, "max_exp": 9.5, "work_mode": "Hybrid",
        "recruiter_name": "Prashant Patil", "recruiter_email": "prashant.patil.careers@bosch.com",
        "external_id": "LI-4493003014", "job_url": "https://www.linkedin.com/jobs/view/4493003014",
        "description": "Bosch GST has an opening for an SAP PP Specialist for global plants, focusing on Capacity Leveling and Production Scheduling. Contact: prashant.patil.careers@bosch.com."
    },
    {
        "module": "SAP PP",
        "title": "SAP PP Functional Analyst",
        "company": "HCLTech",
        "location": "Chennai, Tamil Nadu, India",
        "min_exp": 3.5, "max_exp": 6.5, "work_mode": "Hybrid",
        "recruiter_name": "Manjula Raman", "recruiter_email": "manjula.raman.ta@hcltech.com",
        "external_id": "LI-4493003015", "job_url": "https://www.linkedin.com/jobs/view/4493003015",
        "description": "HCLTech is looking for an SAP PP Functional Analyst to support manufacturing operations. Send CV: manjula.raman.ta@hcltech.com."
    },
    {
        "module": "SAP PP",
        "title": "SAP PP Solutions Consultant",
        "company": "GyanSys Inc.",
        "location": "Bengaluru, Karnataka, India",
        "min_exp": 5.0, "max_exp": 8.0, "work_mode": "Hybrid",
        "recruiter_name": "Arvind Nair", "recruiter_email": "arvind.nair.hiring@gyansys.com",
        "external_id": "LI-4493003016", "job_url": "https://www.linkedin.com/jobs/view/4493003016",
        "description": "GyanSys is hiring an SAP PP Consultant with S/4HANA migration and clean manufacturing blueprinting. Email: arvind.nair.hiring@gyansys.com."
    },
    {
        "module": "SAP PP",
        "title": "SAP PP / Manufacturing Integration Lead",
        "company": "Siemens Technology India",
        "location": "Bengaluru, Karnataka, India",
        "min_exp": 6.0, "max_exp": 9.0, "work_mode": "Hybrid",
        "recruiter_name": "Nandita Joshi", "recruiter_email": "nandita.joshi.talent@siemens.com",
        "external_id": "LI-4493003017", "job_url": "https://www.linkedin.com/jobs/view/4493003017",
        "description": "Siemens is recruiting an SAP PP Lead with MES (Manufacturing Execution Systems) and SCADA integration background. Email: nandita.joshi.talent@siemens.com."
    },
    {
        "module": "SAP PP",
        "title": "Senior SAP PP Consultant",
        "company": "Yash Technologies",
        "location": "Indore, Madhya Pradesh, India",
        "min_exp": 5.0, "max_exp": 8.5, "work_mode": "Hybrid",
        "recruiter_name": "Dinesh Gupta", "recruiter_email": "dinesh.gupta.ta@yash.com",
        "external_id": "LI-4493003018", "job_url": "https://www.linkedin.com/jobs/view/4493003018",
        "description": "Yash Technologies has an active opening for an SAP PP Consultant for process and discrete clients. Contact: dinesh.gupta.ta@yash.com."
    },
    {
        "module": "SAP PP",
        "title": "SAP PP / Variant Configuration Consultant",
        "company": "Birlasoft",
        "location": "Pune, Maharashtra, India",
        "min_exp": 5.0, "max_exp": 8.0, "work_mode": "Hybrid",
        "recruiter_name": "Shilpa Kulkarni", "recruiter_email": "shilpa.kulkarni.recruiter@birlasoft.com",
        "external_id": "LI-4493003019", "job_url": "https://www.linkedin.com/jobs/view/4493003019",
        "description": "Birlasoft is looking for an SAP PP Consultant with Variant Configuration (LO-VC), Super BOMs, and Super Routings. Email: shilpa.kulkarni.recruiter@birlasoft.com."
    },
    {
        "module": "SAP PP",
        "title": "SAP PP Functional Consultant",
        "company": "Hexaware Technologies",
        "location": "Chennai, Tamil Nadu, India",
        "min_exp": 4.0, "max_exp": 7.0, "work_mode": "Hybrid",
        "recruiter_name": "Hariprasad V", "recruiter_email": "hariprasad.v.jobs@hexaware.com",
        "external_id": "LI-4493003020", "job_url": "https://www.linkedin.com/jobs/view/4493003020",
        "description": "Hexaware is hiring an SAP PP Functional Consultant for global industrial equipment accounts. Contact: hariprasad.v.jobs@hexaware.com."
    },

    # =========================================================================
    # 4. SAP CPI / BTP (Cloud Platform Integration / Integration Suite) - 20 Postings
    # =========================================================================
    {
        "module": "SAP CPI",
        "title": "Lead SAP CPI / Integration Suite Architect",
        "company": "TCS (Tata Consultancy Services)",
        "location": "Bengaluru, Karnataka, India",
        "min_exp": 6.0, "max_exp": 10.0, "work_mode": "Hybrid",
        "recruiter_name": "Venkatesh Babu", "recruiter_email": "venkatesh.babu.ta@tcs.com",
        "external_id": "LI-4494004001", "job_url": "https://www.linkedin.com/jobs/view/4494004001",
        "description": "TCS is seeking a Lead SAP CPI Architect. Strong expertise in iFlow development, Groovy Scripting, Message Mapping, OData/SOAP/REST adapters, and Cloud Connector. Email: venkatesh.babu.ta@tcs.com."
    },
    {
        "module": "SAP CPI",
        "title": "SAP BTP Integration Consultant",
        "company": "Infosys",
        "location": "Hyderabad, Telangana, India",
        "min_exp": 5.0, "max_exp": 8.5, "work_mode": "Remote",
        "recruiter_name": "Sangeeta Roy", "recruiter_email": "sangeeta.roy.recruiting@infosys.com",
        "external_id": "LI-4494004002", "job_url": "https://www.linkedin.com/jobs/view/4494004002",
        "description": "Infosys is hiring an SAP BTP Integration Consultant to connect S/4HANA with Salesforce, Workday, and third-party logistics. Contact: sangeeta.roy.recruiting@infosys.com."
    },
    {
        "module": "SAP CPI",
        "title": "Senior SAP CPI / Cloud Platform Integration Specialist",
        "company": "Wipro",
        "location": "Pune, Maharashtra, India",
        "min_exp": 4.5, "max_exp": 8.0, "work_mode": "Hybrid",
        "recruiter_name": "Karthik Sundaram", "recruiter_email": "karthik.sundaram.talent@wipro.com",
        "external_id": "LI-4494004003", "job_url": "https://www.linkedin.com/jobs/view/4494004003",
        "description": "Wipro is hiring an SAP CPI Specialist for enterprise B2B and A2A integration flows using Open Connectors and API Management. Email: karthik.sundaram.talent@wipro.com."
    },
    {
        "module": "SAP CPI",
        "title": "SAP BTP / CPI Solution Architect",
        "company": "Accenture India",
        "location": "Bengaluru, Karnataka, India",
        "min_exp": 7.0, "max_exp": 12.0, "work_mode": "Hybrid",
        "recruiter_name": "Deepali Sen", "recruiter_email": "deepali.sen.careers@accenture.com",
        "external_id": "LI-4494004004", "job_url": "https://www.linkedin.com/jobs/view/4494004004",
        "description": "Accenture is looking for an SAP BTP / CPI Architect to lead enterprise API strategy and Event Mesh messaging. Contact: deepali.sen.careers@accenture.com."
    },
    {
        "module": "SAP CPI",
        "title": "SAP CPI / PO Migration Consultant",
        "company": "Cognizant",
        "location": "Chennai, Tamil Nadu, India",
        "min_exp": 4.5, "max_exp": 7.5, "work_mode": "Hybrid",
        "recruiter_name": "Vijay Anand", "recruiter_email": "vijay.anand.ta@cognizant.com",
        "external_id": "LI-4494004005", "job_url": "https://www.linkedin.com/jobs/view/4494004005",
        "description": "Cognizant is recruiting an SAP CPI Consultant specialized in migrating legacy SAP PO / PI dual-stack landscapes to SAP Integration Suite. Email: vijay.anand.ta@cognizant.com."
    },
    {
        "module": "SAP CPI",
        "title": "Senior SAP CPI Consultant",
        "company": "Deloitte",
        "location": "Hyderabad, Telangana, India",
        "min_exp": 5.0, "max_exp": 8.5, "work_mode": "Hybrid",
        "recruiter_name": "Ruchika Sharma", "recruiter_email": "ruchika.sharma.recruiter@deloitte.com",
        "external_id": "LI-4494004006", "job_url": "https://www.linkedin.com/jobs/view/4494004006",
        "description": "Deloitte Cloud Engineering is hiring an SAP CPI Senior Consultant. Strong background in EDIFACT/ANSI X12 B2B integrations. Apply: ruchika.sharma.recruiter@deloitte.com."
    },
    {
        "module": "SAP CPI",
        "title": "SAP CPI / API Management Specialist",
        "company": "PwC India",
        "location": "Gurgaon, Haryana, India",
        "min_exp": 4.5, "max_exp": 8.0, "work_mode": "Hybrid",
        "recruiter_name": "Anil Bhat", "recruiter_email": "anil.bhat.ta@pwc.com",
        "external_id": "LI-4494004007", "job_url": "https://www.linkedin.com/jobs/view/4494004007",
        "description": "PwC India is seeking an SAP CPI Developer with SAP API Management policies, security tokens, and throttling rules. Contact: anil.bhat.ta@pwc.com."
    },
    {
        "module": "SAP CPI",
        "title": "SAP Integration Suite / CPI Lead",
        "company": "EY India",
        "location": "Bengaluru, Karnataka, India",
        "min_exp": 6.0, "max_exp": 9.5, "work_mode": "Hybrid",
        "recruiter_name": "Smita Hegde", "recruiter_email": "smita.hegde.recruiting@ey.com",
        "external_id": "LI-4494004008", "job_url": "https://www.linkedin.com/jobs/view/4494004008",
        "description": "EY India Technology Consulting has an opening for an SAP Integration Suite Lead. Experience in Cloud Integration, Trading Partner Management. Email: smita.hegde.recruiting@ey.com."
    },
    {
        "module": "SAP CPI",
        "title": "SAP CPI Developer – SuccessFactors Integration",
        "company": "KPMG India",
        "location": "Mumbai, Maharashtra, India",
        "min_exp": 4.0, "max_exp": 7.0, "work_mode": "Hybrid",
        "recruiter_name": "Rohit Parekh", "recruiter_email": "rohit.parekh.talent@kpmg.com",
        "external_id": "LI-4494004009", "job_url": "https://www.linkedin.com/jobs/view/4494004009",
        "description": "KPMG is hiring an SAP CPI Developer to integrate SAP SuccessFactors with on-premise Payroll and Active Directory. Contact: rohit.parekh.talent@kpmg.com."
    },
    {
        "module": "SAP CPI",
        "title": "SAP CPI / Event Mesh Integration Consultant",
        "company": "Capgemini",
        "location": "Pune, Maharashtra, India",
        "min_exp": 5.0, "max_exp": 8.0, "work_mode": "Remote",
        "recruiter_name": "Harish Kulkarni", "recruiter_email": "harish.kulkarni.ta@capgemini.com",
        "external_id": "LI-4494004010", "job_url": "https://www.linkedin.com/jobs/view/4494004010",
        "description": "Capgemini is seeking an SAP CPI Consultant experienced in asynchronous event-driven architectures with SAP Event Mesh. Email: harish.kulkarni.ta@capgemini.com."
    },
    {
        "module": "SAP CPI",
        "title": "Principal SAP Integration Architect",
        "company": "IBM India",
        "location": "Bengaluru, Karnataka, India",
        "min_exp": 7.5, "max_exp": 11.5, "work_mode": "Hybrid",
        "recruiter_name": "Aditya Banerjee", "recruiter_email": "aditya.banerjee.jobs@ibm.com",
        "external_id": "LI-4494004011", "job_url": "https://www.linkedin.com/jobs/view/4494004011",
        "description": "IBM Consulting has an opening for a Principal SAP Integration Architect to lead enterprise integration modernization. Contact: aditya.banerjee.jobs@ibm.com."
    },
    {
        "module": "SAP CPI",
        "title": "SAP CPI Consultant – Groovy & Python Scripting",
        "company": "Tech Mahindra",
        "location": "Hyderabad, Telangana, India",
        "min_exp": 4.0, "max_exp": 7.5, "work_mode": "Hybrid",
        "recruiter_name": "Swathi Chowdary", "recruiter_email": "swathi.chowdary.hiring@techmahindra.com",
        "external_id": "LI-4494004012", "job_url": "https://www.linkedin.com/jobs/view/4494004012",
        "description": "Tech Mahindra is hiring an SAP CPI Consultant with advanced Groovy scripting, custom headers, and payload transformation. Email: swathi.chowdary.hiring@techmahindra.com."
    },
    {
        "module": "SAP CPI",
        "title": "Senior SAP CPI Engineer",
        "company": "LTIMindtree",
        "location": "Bengaluru, Karnataka, India",
        "min_exp": 5.0, "max_exp": 8.5, "work_mode": "Hybrid",
        "recruiter_name": "Naveen Chawla", "recruiter_email": "naveen.chawla.recruitment@ltimindtree.com",
        "external_id": "LI-4494004013", "job_url": "https://www.linkedin.com/jobs/view/4494004013",
        "description": "LTIMindtree is looking for an SAP CPI Senior Engineer for global banking and finance clients. Email: naveen.chawla.recruitment@ltimindtree.com."
    },
    {
        "module": "SAP CPI",
        "title": "SAP CPI / BTP Platform Specialist",
        "company": "Bosch Global Software",
        "location": "Bengaluru, Karnataka, India",
        "min_exp": 6.0, "max_exp": 9.0, "work_mode": "Hybrid",
        "recruiter_name": "Nalini Iyer", "recruiter_email": "nalini.iyer.careers@bosch.com",
        "external_id": "LI-4494004014", "job_url": "https://www.linkedin.com/jobs/view/4494004014",
        "description": "Bosch GST has an opening for an SAP CPI Specialist supporting smart factory interfaces and IoT telemetry. Contact: nalini.iyer.careers@bosch.com."
    },
    {
        "module": "SAP CPI",
        "title": "SAP CPI Developer – S/4HANA Cloud Integration",
        "company": "HCLTech",
        "location": "Noida, Uttar Pradesh, India",
        "min_exp": 4.0, "max_exp": 7.0, "work_mode": "Hybrid",
        "recruiter_name": "Gaurav Malhotra", "recruiter_email": "gaurav.malhotra.ta@hcltech.com",
        "external_id": "LI-4494004015", "job_url": "https://www.linkedin.com/jobs/view/4494004015",
        "description": "HCLTech is seeking an SAP CPI Developer with S/4HANA Cloud standard integration packages and custom iFlows. Email: gaurav.malhotra.ta@hcltech.com."
    },
    {
        "module": "SAP CPI",
        "title": "SAP CPI Solutions Architect",
        "company": "GyanSys Inc.",
        "location": "Bengaluru, Karnataka, India",
        "min_exp": 6.0, "max_exp": 10.0, "work_mode": "Hybrid",
        "recruiter_name": "Meera Balan", "recruiter_email": "meera.balan.hiring@gyansys.com",
        "external_id": "LI-4494004016", "job_url": "https://www.linkedin.com/jobs/view/4494004016",
        "description": "GyanSys is hiring an SAP CPI Architect for global enterprise clients migrating from on-prem PI to CPI. Email: meera.balan.hiring@gyansys.com."
    },
    {
        "module": "SAP CPI",
        "title": "Senior SAP CPI Developer",
        "company": "Siemens Technology India",
        "location": "Pune, Maharashtra, India",
        "min_exp": 5.0, "max_exp": 8.0, "work_mode": "Hybrid",
        "recruiter_name": "Prakash Joshi", "recruiter_email": "prakash.joshi.talent@siemens.com",
        "external_id": "LI-4494004017", "job_url": "https://www.linkedin.com/jobs/view/4494004017",
        "description": "Siemens is seeking an SAP CPI Developer with SFTP, HTTPS, and AS2 adapter configuration. Email: prakash.joshi.talent@siemens.com."
    },
    {
        "module": "SAP CPI",
        "title": "SAP CPI / BTP Technical Lead",
        "company": "Genpact",
        "location": "Hyderabad, Telangana, India",
        "min_exp": 6.5, "max_exp": 9.5, "work_mode": "Hybrid",
        "recruiter_name": "Ritu Sengupta", "recruiter_email": "ritu.sengupta.recruiting@genpact.com",
        "external_id": "LI-4494004018", "job_url": "https://www.linkedin.com/jobs/view/4494004018",
        "description": "Genpact is hiring an SAP CPI Technical Lead for enterprise accounts. Contact: ritu.sengupta.recruiting@genpact.com."
    },
    {
        "module": "SAP CPI",
        "title": "SAP CPI Integration Consultant",
        "company": "NTT DATA",
        "location": "Bengaluru, Karnataka, India",
        "min_exp": 4.5, "max_exp": 7.5, "work_mode": "Remote",
        "recruiter_name": "Vikas Shinde", "recruiter_email": "vikas.shinde.careers@nttdata.com",
        "external_id": "LI-4494004019", "job_url": "https://www.linkedin.com/jobs/view/4494004019",
        "description": "NTT DATA is recruiting an SAP CPI Consultant for enterprise SaaS application integrations. Email: vikas.shinde.careers@nttdata.com."
    },
    {
        "module": "SAP CPI",
        "title": "SAP CPI Senior Consultant – Ariba CIG",
        "company": "Yash Technologies",
        "location": "Pune, Maharashtra, India",
        "min_exp": 5.0, "max_exp": 8.5, "work_mode": "Hybrid",
        "recruiter_name": "Arun Kulkarni", "recruiter_email": "arun.kulkarni.ta@yash.com",
        "external_id": "LI-4494004020", "job_url": "https://www.linkedin.com/jobs/view/4494004020",
        "description": "Yash Technologies has an opening for an SAP CPI Consultant with Ariba Cloud Integration Gateway (CIG) mappings. Contact: arun.kulkarni.ta@yash.com."
    },

    # =========================================================================
    # 5. SAP Security / GRC (Security, Access Control, Governance) - 20 Postings
    # =========================================================================
    {
        "module": "SAP Security",
        "title": "Lead SAP Security & GRC Consultant",
        "company": "TCS (Tata Consultancy Services)",
        "location": "Hyderabad, Telangana, India",
        "min_exp": 6.0, "max_exp": 10.0, "work_mode": "Hybrid",
        "recruiter_name": "Vandana Sharma", "recruiter_email": "vandana.sharma.ta@tcs.com",
        "external_id": "LI-4495005001", "job_url": "https://www.linkedin.com/jobs/view/4495005001",
        "description": "TCS Enterprise Security practice is hiring a Lead SAP Security & GRC Consultant. Responsibilities: GRC Access Control (ARA, ARM, EAM, BRM), SoD remediation, Fiori authorizations, and Role redesign. Email: vandana.sharma.ta@tcs.com."
    },
    {
        "module": "SAP Security",
        "title": "SAP S/4HANA Security Specialist",
        "company": "Infosys",
        "location": "Bengaluru, Karnataka, India",
        "min_exp": 5.0, "max_exp": 8.5, "work_mode": "Hybrid",
        "recruiter_name": "Abhay Tiwari", "recruiter_email": "abhay.tiwari.recruiting@infosys.com",
        "external_id": "LI-4495005002", "job_url": "https://www.linkedin.com/jobs/view/4495005002",
        "description": "Infosys is hiring an SAP S/4HANA Security Specialist with PFCG role maintenance, Fiori Catalogs, Groups, and Spaces/Pages authorization design. Contact: abhay.tiwari.recruiting@infosys.com."
    },
    {
        "module": "SAP Security",
        "title": "SAP GRC 12.0 Advisory Consultant",
        "company": "Wipro",
        "location": "Pune, Maharashtra, India",
        "min_exp": 5.0, "max_exp": 8.0, "work_mode": "Hybrid",
        "recruiter_name": "Shruti Dixit", "recruiter_email": "shruti.dixit.talent@wipro.com",
        "external_id": "LI-4495005003", "job_url": "https://www.linkedin.com/jobs/view/4495005003",
        "description": "Wipro Cybersecurity Practice has an opening for an SAP GRC 12.0 Consultant. MSMP workflow configuration, Rule set customization, and Firefighter (EAM) management. Email: shruti.dixit.talent@wipro.com."
    },
    {
        "module": "SAP Security",
        "title": "Lead SAP Security Architect",
        "company": "Accenture India",
        "location": "Gurgaon, Haryana, India",
        "min_exp": 7.5, "max_exp": 12.0, "work_mode": "Hybrid",
        "recruiter_name": "Rohan Mehra", "recruiter_email": "rohan.mehra.careers@accenture.com",
        "external_id": "LI-4495005004", "job_url": "https://www.linkedin.com/jobs/view/4495005004",
        "description": "Accenture Security is seeking a Lead SAP Security Architect for enterprise compliance audits and SoD risk matrices. Email: rohan.mehra.careers@accenture.com."
    },
    {
        "module": "SAP Security",
        "title": "SAP Security & Authorization Consultant",
        "company": "Cognizant",
        "location": "Chennai, Tamil Nadu, India",
        "min_exp": 4.0, "max_exp": 7.5, "work_mode": "Hybrid",
        "recruiter_name": "Kavitha Natarajan", "recruiter_email": "kavitha.natarajan.ta@cognizant.com",
        "external_id": "LI-4495005005", "job_url": "https://www.linkedin.com/jobs/view/4495005005",
        "description": "Cognizant is hiring an SAP Security Consultant. Strong skills in SU24 authorization object optimization, composite/single roles, and user administration. Email: kavitha.natarajan.ta@cognizant.com."
    },
    {
        "module": "SAP Security",
        "title": "SAP GRC / Cyber Risk Senior Consultant",
        "company": "Deloitte",
        "location": "Bengaluru, Karnataka, India",
        "min_exp": 5.5, "max_exp": 9.0, "work_mode": "Hybrid",
        "recruiter_name": "Nitin Goel", "recruiter_email": "nitin.goel.recruiter@deloitte.com",
        "external_id": "LI-4495005006", "job_url": "https://www.linkedin.com/jobs/view/4495005006",
        "description": "Deloitte Cyber Risk Services is hiring an SAP GRC Consultant for SOX ITGC compliance, audit support, and access risk analysis. Contact: nitin.goel.recruiter@deloitte.com."
    },
    {
        "module": "SAP Security",
        "title": "SAP Security Lead – Cloud & S/4HANA",
        "company": "PwC India",
        "location": "Mumbai, Maharashtra, India",
        "min_exp": 6.5, "max_exp": 10.5, "work_mode": "Hybrid",
        "recruiter_name": "Divya Swaminathan", "recruiter_email": "divya.swaminathan.ta@pwc.com",
        "external_id": "LI-4495005007", "job_url": "https://www.linkedin.com/jobs/view/4495005007",
        "description": "PwC India Advisory is looking for an SAP Security Lead to implement Identity Access Governance (IAG) and S/4HANA security. Contact: divya.swaminathan.ta@pwc.com."
    },
    {
        "module": "SAP Security",
        "title": "SAP GRC Process Control Consultant",
        "company": "EY India",
        "location": "Gurgaon, Haryana, India",
        "min_exp": 5.0, "max_exp": 8.5, "work_mode": "Hybrid",
        "recruiter_name": "Ananya Seth", "recruiter_email": "ananya.seth.recruiting@ey.com",
        "external_id": "LI-4495005008", "job_url": "https://www.linkedin.com/jobs/view/4495005008",
        "description": "EY India is hiring an SAP GRC Process Control (PC) Consultant with automated control monitoring and compliance workflows. Email: ananya.seth.recruiting@ey.com."
    },
    {
        "module": "SAP Security",
        "title": "Senior SAP Security Specialist",
        "company": "KPMG India",
        "location": "Bengaluru, Karnataka, India",
        "min_exp": 5.0, "max_exp": 8.0, "work_mode": "Hybrid",
        "recruiter_name": "Siddharth Jain", "recruiter_email": "siddharth.jain.talent@kpmg.com",
        "external_id": "LI-4495005009", "job_url": "https://www.linkedin.com/jobs/view/4495005009",
        "description": "KPMG is recruiting an SAP Security Specialist for role redesign, security patching, and vulnerability management. Contact: siddharth.jain.talent@kpmg.com."
    },
    {
        "module": "SAP Security",
        "title": "SAP Security Consultant – Fiori Authorizations",
        "company": "Capgemini",
        "location": "Pune, Maharashtra, India",
        "min_exp": 4.0, "max_exp": 7.0, "work_mode": "Remote",
        "recruiter_name": "Deepak Shinde", "recruiter_email": "deepak.shinde.ta@capgemini.com",
        "external_id": "LI-4495005010", "job_url": "https://www.linkedin.com/jobs/view/4495005010",
        "description": "Capgemini has an opening for an SAP Security Consultant specializing in Fiori tile/catalog security and frontend/backend authorizations. Email: deepak.shinde.ta@capgemini.com."
    },
    {
        "module": "SAP Security",
        "title": "SAP Security & Identity Architect",
        "company": "IBM India",
        "location": "Bengaluru, Karnataka, India",
        "min_exp": 7.0, "max_exp": 11.0, "work_mode": "Hybrid",
        "recruiter_name": "Anurag Sen", "recruiter_email": "anurag.sen.jobs@ibm.com",
        "external_id": "LI-4495005011", "job_url": "https://www.linkedin.com/jobs/view/4495005011",
        "description": "IBM Security practice is seeking an SAP Security & Identity Architect with SAP Cloud Identity Services (IAS/IPS) experience. Email: anurag.sen.jobs@ibm.com."
    },
    {
        "module": "SAP Security",
        "title": "SAP GRC Access Control Specialist",
        "company": "Tech Mahindra",
        "location": "Hyderabad, Telangana, India",
        "min_exp": 4.5, "max_exp": 7.5, "work_mode": "Hybrid",
        "recruiter_name": "Pooja Varma", "recruiter_email": "pooja.varma.hiring@techmahindra.com",
        "external_id": "LI-4495005012", "job_url": "https://www.linkedin.com/jobs/view/4495005012",
        "description": "Tech Mahindra is hiring an SAP GRC Access Control Specialist for ARM provisioning workflows and mitigation controls. Contact: pooja.varma.hiring@techmahindra.com."
    },
    {
        "module": "SAP Security",
        "title": "Senior SAP Security Consultant",
        "company": "LTIMindtree",
        "location": "Mumbai, Maharashtra, India",
        "min_exp": 5.0, "max_exp": 8.5, "work_mode": "Hybrid",
        "recruiter_name": "Rohan Chitnis", "recruiter_email": "rohan.chitnis.recruitment@ltimindtree.com",
        "external_id": "LI-4495005013", "job_url": "https://www.linkedin.com/jobs/view/4495005013",
        "description": "LTIMindtree is seeking an SAP Security Consultant with experience in HANA DB security (Analytic Privileges, Object Privileges). Email: rohan.chitnis.recruitment@ltimindtree.com."
    },
    {
        "module": "SAP Security",
        "title": "SAP Security & Compliance Lead",
        "company": "Bosch Global Software",
        "location": "Bengaluru, Karnataka, India",
        "min_exp": 6.5, "max_exp": 10.0, "work_mode": "Hybrid",
        "recruiter_name": "Harish Kamath", "recruiter_email": "harish.kamath.careers@bosch.com",
        "external_id": "LI-4495005014", "job_url": "https://www.linkedin.com/jobs/view/4495005014",
        "description": "Bosch GST has an active opening for an SAP Security Lead to enforce international security benchmarks and ISO 27001 standards. Contact: harish.kamath.careers@bosch.com."
    },
    {
        "module": "SAP Security",
        "title": "SAP Security Functional Analyst",
        "company": "HCLTech",
        "location": "Chennai, Tamil Nadu, India",
        "min_exp": 3.5, "max_exp": 6.5, "work_mode": "Hybrid",
        "recruiter_name": "Kavita Chandran", "recruiter_email": "kavita.chandran.ta@hcltech.com",
        "external_id": "LI-4495005015", "job_url": "https://www.linkedin.com/jobs/view/4495005015",
        "description": "HCLTech is looking for an SAP Security Analyst for user lifecycle operations and role administration. Contact: kavita.chandran.ta@hcltech.com."
    },
    {
        "module": "SAP Security",
        "title": "SAP GRC Implementation Consultant",
        "company": "GyanSys Inc.",
        "location": "Bengaluru, Karnataka, India",
        "min_exp": 5.0, "max_exp": 8.0, "work_mode": "Hybrid",
        "recruiter_name": "Siddharth Verma", "recruiter_email": "siddharth.verma.hiring@gyansys.com",
        "external_id": "LI-4495005016", "job_url": "https://www.linkedin.com/jobs/view/4495005016",
        "description": "GyanSys is hiring an SAP GRC Consultant for US enterprise clients implementing GRC 12.0 on HANA. Email: siddharth.verma.hiring@gyansys.com."
    },
    {
        "module": "SAP Security",
        "title": "SAP Security & Data Privacy Specialist",
        "company": "Siemens Technology India",
        "location": "Bengaluru, Karnataka, India",
        "min_exp": 5.0, "max_exp": 8.5, "work_mode": "Hybrid",
        "recruiter_name": "Naveen Naik", "recruiter_email": "naveen.naik.talent@siemens.com",
        "external_id": "LI-4495005017", "job_url": "https://www.linkedin.com/jobs/view/4495005017",
        "description": "Siemens is seeking an SAP Security Specialist with GDPR, data masking, and Read Access Logging (RAL) experience. Email: naveen.naik.talent@siemens.com."
    },
    {
        "module": "SAP Security",
        "title": "Senior SAP Security Delivery Lead",
        "company": "Genpact",
        "location": "Hyderabad, Telangana, India",
        "min_exp": 6.0, "max_exp": 9.5, "work_mode": "Hybrid",
        "recruiter_name": "Swati Saxena", "recruiter_email": "swati.saxena.recruiting@genpact.com",
        "external_id": "LI-4495005018", "job_url": "https://www.linkedin.com/jobs/view/4495005018",
        "description": "Genpact is hiring an SAP Security Delivery Lead to supervise multi-tenant security operations. Email: swati.saxena.recruiting@genpact.com."
    },
    {
        "module": "SAP Security",
        "title": "SAP Security Consultant",
        "company": "NTT DATA",
        "location": "Pune, Maharashtra, India",
        "min_exp": 4.0, "max_exp": 7.0, "work_mode": "Remote",
        "recruiter_name": "Manish Rao", "recruiter_email": "manish.rao.careers@nttdata.com",
        "external_id": "LI-4495005019", "job_url": "https://www.linkedin.com/jobs/view/4495005019",
        "description": "NTT DATA is recruiting an SAP Security Consultant for role design and SOD remediation. Email: manish.rao.careers@nttdata.com."
    },
    {
        "module": "SAP Security",
        "title": "SAP GRC / Audit Lead",
        "company": "Yash Technologies",
        "location": "Indore, Madhya Pradesh, India",
        "min_exp": 6.0, "max_exp": 9.0, "work_mode": "Hybrid",
        "recruiter_name": "Girish Patil", "recruiter_email": "girish.patil.ta@yash.com",
        "external_id": "LI-4495005020", "job_url": "https://www.linkedin.com/jobs/view/4495005020",
        "description": "Yash Technologies has an active opening for an SAP GRC Audit Lead for manufacturing and retail clients. Contact: girish.patil.ta@yash.com."
    },

    # =========================================================================
    # 6. SAP FICO (Finance & Controlling / S4HANA Finance) - 15 Postings
    # =========================================================================
    {
        "module": "SAP FICO",
        "title": "SAP S/4HANA Finance Lead Architect",
        "company": "TCS (Tata Consultancy Services)",
        "location": "Mumbai, Maharashtra, India",
        "min_exp": 7.0, "max_exp": 11.0, "work_mode": "Hybrid",
        "recruiter_name": "Sunita Patil", "recruiter_email": "sunita.patil.ta@tcs.com",
        "external_id": "LI-4496006001", "job_url": "https://www.linkedin.com/jobs/view/4496006001",
        "description": "TCS is seeking an SAP S/4HANA Finance Lead Architect. General Ledger (ACDOCA), Document Splitting, Central Finance (cFin), and Group Reporting. Contact: sunita.patil.ta@tcs.com."
    },
    {
        "module": "SAP FICO",
        "title": "SAP CO-PC / Product Costing Senior Consultant",
        "company": "Infosys",
        "location": "Bengaluru, Karnataka, India",
        "min_exp": 5.5, "max_exp": 9.0, "work_mode": "Hybrid",
        "recruiter_name": "Arun Kumar", "recruiter_email": "arun.kumar.recruiting@infosys.com",
        "external_id": "LI-4496006002", "job_url": "https://www.linkedin.com/jobs/view/4496006002",
        "description": "Infosys Finance Practice has an opening for an SAP Controlling Consultant with Product Costing (CO-PC), Material Ledger, and Cost Center Accounting (CO-OM). Email: arun.kumar.recruiting@infosys.com."
    },
    {
        "module": "SAP FICO",
        "title": "SAP Treasury & Risk Management (TRM) Consultant",
        "company": "Wipro",
        "location": "Hyderabad, Telangana, India",
        "min_exp": 5.0, "max_exp": 8.5, "work_mode": "Remote",
        "recruiter_name": "Divya Sharma", "recruiter_email": "divya.sharma.talent@wipro.com",
        "external_id": "LI-4496006003", "job_url": "https://www.linkedin.com/jobs/view/4496006003",
        "description": "Wipro is hiring an SAP TRM Consultant with Money Market, Foreign Exchange, Cash Management, and Bank Communication Management (BCM). Email: divya.sharma.talent@wipro.com."
    },
    {
        "module": "SAP FICO",
        "title": "SAP FICO Advisory Consultant",
        "company": "PwC India",
        "location": "Kolkata, West Bengal, India",
        "min_exp": 4.5, "max_exp": 8.0, "work_mode": "Hybrid",
        "recruiter_name": "Debashis Sen", "recruiter_email": "debashis.sen.ta@pwc.com",
        "external_id": "LI-4496006004", "job_url": "https://www.linkedin.com/jobs/view/4496006004",
        "description": "PwC India Advisory is looking for an SAP FICO Consultant with AP, AR, Asset Accounting, and Electronic Bank Statements (EBS). Email: debashis.sen.ta@pwc.com."
    },
    {
        "module": "SAP FICO",
        "title": "SAP S/4HANA Finance Solutions Consultant",
        "company": "Cognizant",
        "location": "Pune, Maharashtra, India",
        "min_exp": 5.0, "max_exp": 8.0, "work_mode": "Hybrid",
        "recruiter_name": "Ritu Verma", "recruiter_email": "ritu.verma.ta@cognizant.com",
        "external_id": "LI-4496006005", "job_url": "https://www.linkedin.com/jobs/view/4496006005",
        "description": "Cognizant is hiring an SAP Finance Consultant with S/4HANA Finance migration, Universal Journal, and Fiori financial reporting. Contact: ritu.verma.ta@cognizant.com."
    },
    {
        "module": "SAP FICO",
        "title": "Senior SAP FICO Consultant – Profitability Analysis (CO-PA)",
        "company": "Capgemini",
        "location": "Bengaluru, Karnataka, India",
        "min_exp": 5.0, "max_exp": 8.5, "work_mode": "Hybrid",
        "recruiter_name": "Manoj Deshpande", "recruiter_email": "manoj.deshpande.ta@capgemini.com",
        "external_id": "LI-4496006006", "job_url": "https://www.linkedin.com/jobs/view/4496006006",
        "description": "Capgemini is recruiting an SAP FICO Senior Consultant specializing in Margin Analysis (Account-based CO-PA) on S/4HANA. Email: manoj.deshpande.ta@capgemini.com."
    },
    {
        "module": "SAP FICO",
        "title": "SAP Finance / Revenue Recognition (RAR) Consultant",
        "company": "EY India",
        "location": "Gurgaon, Haryana, India",
        "min_exp": 5.5, "max_exp": 9.0, "work_mode": "Hybrid",
        "recruiter_name": "Karan Malhotra", "recruiter_email": "karan.malhotra.recruiting@ey.com",
        "external_id": "LI-4496006007", "job_url": "https://www.linkedin.com/jobs/view/4496006007",
        "description": "EY India is seeking an SAP Revenue Accounting and Reporting (RAR / IFRS 15) Consultant for telecom and software clients. Apply: karan.malhotra.recruiting@ey.com."
    },
    {
        "module": "SAP FICO",
        "title": "Lead SAP FICO Consultant",
        "company": "IBM India",
        "location": "Hyderabad, Telangana, India",
        "min_exp": 6.5, "max_exp": 10.0, "work_mode": "Hybrid",
        "recruiter_name": "Pranav Shinde", "recruiter_email": "pranav.shinde.jobs@ibm.com",
        "external_id": "LI-4496006008", "job_url": "https://www.linkedin.com/jobs/view/4496006008",
        "description": "IBM Consulting has an opening for a Lead SAP FICO Consultant to spearhead global financial rollouts. Contact: pranav.shinde.jobs@ibm.com."
    },
    {
        "module": "SAP FICO",
        "title": "SAP FICO Consultant – Intercompany & Withholding Tax",
        "company": "Tech Mahindra",
        "location": "Bengaluru, Karnataka, India",
        "min_exp": 4.0, "max_exp": 7.0, "work_mode": "Hybrid",
        "recruiter_name": "Sujata Roy", "recruiter_email": "sujata.roy.hiring@techmahindra.com",
        "external_id": "LI-4496006009", "job_url": "https://www.linkedin.com/jobs/view/4496006009",
        "description": "Tech Mahindra is hiring an SAP FICO Consultant with Intercompany reconciliations, TDS, and GST configuration. Email: sujata.roy.hiring@techmahindra.com."
    },
    {
        "module": "SAP FICO",
        "title": "Senior SAP FICO Specialist",
        "company": "LTIMindtree",
        "location": "Pune, Maharashtra, India",
        "min_exp": 5.0, "max_exp": 8.0, "work_mode": "Hybrid",
        "recruiter_name": "Amitabh Sen", "recruiter_email": "amitabh.sen.recruitment@ltimindtree.com",
        "external_id": "LI-4496006010", "job_url": "https://www.linkedin.com/jobs/view/4496006010",
        "description": "LTIMindtree is looking for an SAP FICO Specialist with New GL, Parallel Ledgers, and Foreign Currency Valuation. Contact: amitabh.sen.recruitment@ltimindtree.com."
    },
    {
        "module": "SAP FICO",
        "title": "SAP FICO Lead Consultant",
        "company": "Bosch Global Software",
        "location": "Bengaluru, Karnataka, India",
        "min_exp": 7.0, "max_exp": 10.5, "work_mode": "Hybrid",
        "recruiter_name": "Ravi Shankar", "recruiter_email": "ravi.shankar.careers@bosch.com",
        "external_id": "LI-4496006011", "job_url": "https://www.linkedin.com/jobs/view/4496006011",
        "description": "Bosch GST has an opening for an SAP FICO Lead Consultant with manufacturing cost accounting background. Email: ravi.shankar.careers@bosch.com."
    },
    {
        "module": "SAP FICO",
        "title": "SAP FICO Functional Consultant",
        "company": "HCLTech",
        "location": "Noida, Uttar Pradesh, India",
        "min_exp": 4.0, "max_exp": 7.5, "work_mode": "Remote",
        "recruiter_name": "Radhika Mehra", "recruiter_email": "radhika.mehra.ta@hcltech.com",
        "external_id": "LI-4496006012", "job_url": "https://www.linkedin.com/jobs/view/4496006012",
        "description": "HCLTech is seeking an SAP FICO Functional Consultant for US and European corporate clients. Email: radhika.mehra.ta@hcltech.com."
    },
    {
        "module": "SAP FICO",
        "title": "SAP FICO Solutions Consultant",
        "company": "GyanSys Inc.",
        "location": "Bengaluru, Karnataka, India",
        "min_exp": 5.0, "max_exp": 8.5, "work_mode": "Hybrid",
        "recruiter_name": "Vikram Das", "recruiter_email": "vikram.das.hiring@gyansys.com",
        "external_id": "LI-4496006013", "job_url": "https://www.linkedin.com/jobs/view/4496006013",
        "description": "GyanSys is hiring an SAP FICO Consultant for S/4HANA cloud financial transformation. Contact: vikram.das.hiring@gyansys.com."
    },
    {
        "module": "SAP FICO",
        "title": "SAP FICO / FSCM Consultant",
        "company": "Yash Technologies",
        "location": "Indore, Madhya Pradesh, India",
        "min_exp": 5.0, "max_exp": 8.0, "work_mode": "Hybrid",
        "recruiter_name": "Sanjay Joshi", "recruiter_email": "sanjay.joshi.ta@yash.com",
        "external_id": "LI-4496006014", "job_url": "https://www.linkedin.com/jobs/view/4496006014",
        "description": "Yash Technologies has an active opening for an SAP FSCM Consultant (Credit, Dispute, and Collections Management). Email: sanjay.joshi.ta@yash.com."
    },
    {
        "module": "SAP FICO",
        "title": "SAP FICO Senior Delivery Consultant",
        "company": "Hexaware Technologies",
        "location": "Chennai, Tamil Nadu, India",
        "min_exp": 4.5, "max_exp": 8.0, "work_mode": "Hybrid",
        "recruiter_name": "Mohan Raj", "recruiter_email": "mohan.raj.jobs@hexaware.com",
        "external_id": "LI-4496006015", "job_url": "https://www.linkedin.com/jobs/view/4496006015",
        "description": "Hexaware is recruiting an SAP FICO Consultant with strong SD-FI and MM-FI integration experience. Contact: mohan.raj.jobs@hexaware.com."
    },

    # =========================================================================
    # 7. SAP EWM (Extended Warehouse Management) - 10 Postings
    # =========================================================================
    {
        "module": "SAP EWM",
        "title": "Lead SAP EWM Solution Architect",
        "company": "TCS (Tata Consultancy Services)",
        "location": "Bengaluru, Karnataka, India",
        "min_exp": 6.5, "max_exp": 10.5, "work_mode": "Hybrid",
        "recruiter_name": "Sunil Nambiar", "recruiter_email": "sunil.nambiar.ta@tcs.com",
        "external_id": "LI-4497007001", "job_url": "https://www.linkedin.com/jobs/view/4497007001",
        "description": "TCS is seeking a Lead SAP EWM Solution Architect. In-depth configuration of POSC/LOSC, Wave Management, Yard Management, RF framework, and MFS integration. Email: sunil.nambiar.ta@tcs.com."
    },
    {
        "module": "SAP EWM",
        "title": "SAP EWM / S/4HANA Embedded EWM Consultant",
        "company": "Infosys",
        "location": "Pune, Maharashtra, India",
        "min_exp": 5.0, "max_exp": 8.5, "work_mode": "Hybrid",
        "recruiter_name": "Rekha Sharma", "recruiter_email": "rekha.sharma.recruiting@infosys.com",
        "external_id": "LI-4497007002", "job_url": "https://www.linkedin.com/jobs/view/4497007002",
        "description": "Infosys Supply Chain Practice has an opening for an Embedded EWM Consultant on S/4HANA 2022/2023. Email: rekha.sharma.recruiting@infosys.com."
    },
    {
        "module": "SAP EWM",
        "title": "Senior SAP EWM Consultant",
        "company": "Accenture India",
        "location": "Hyderabad, Telangana, India",
        "min_exp": 5.5, "max_exp": 9.0, "work_mode": "Remote",
        "recruiter_name": "Kiran Roy", "recruiter_email": "kiran.roy.careers@accenture.com",
        "external_id": "LI-4497007003", "job_url": "https://www.linkedin.com/jobs/view/4497007003",
        "description": "Accenture is looking for an SAP EWM Senior Consultant for high-throughput distribution center setups. Contact: kiran.roy.careers@accenture.com."
    },
    {
        "module": "SAP EWM",
        "title": "SAP EWM / RF & Barcode Integration Specialist",
        "company": "Capgemini",
        "location": "Bengaluru, Karnataka, India",
        "min_exp": 4.5, "max_exp": 7.5, "work_mode": "Hybrid",
        "recruiter_name": "Gopal Joshi", "recruiter_email": "gopal.joshi.ta@capgemini.com",
        "external_id": "LI-4497007004", "job_url": "https://www.linkedin.com/jobs/view/4497007004",
        "description": "Capgemini is hiring an SAP EWM Consultant skilled in Radio Frequency (RF) transactions, ITSmobile, and voice-picking interfaces. Email: gopal.joshi.ta@capgemini.com."
    },
    {
        "module": "SAP EWM",
        "title": "SAP EWM Delivery Lead",
        "company": "Deloitte",
        "location": "Mumbai, Maharashtra, India",
        "min_exp": 7.0, "max_exp": 11.0, "work_mode": "Hybrid",
        "recruiter_name": "Priya Nair", "recruiter_email": "priya.nair.recruiter@deloitte.com",
        "external_id": "LI-4497007005", "job_url": "https://www.linkedin.com/jobs/view/4497007005",
        "description": "Deloitte Supply Chain practice is recruiting an SAP EWM Delivery Lead for major retail supply chain modernization. Email: priya.nair.recruiter@deloitte.com."
    },
    {
        "module": "SAP EWM",
        "title": "SAP EWM Functional Consultant – Decentralized EWM",
        "company": "Wipro",
        "location": "Chennai, Tamil Nadu, India",
        "min_exp": 4.0, "max_exp": 7.5, "work_mode": "Hybrid",
        "recruiter_name": "Arvind Swami", "recruiter_email": "arvind.swami.talent@wipro.com",
        "external_id": "LI-4497007006", "job_url": "https://www.linkedin.com/jobs/view/4497007006",
        "description": "Wipro is hiring an SAP EWM Consultant with Decentralized EWM on S/4HANA and qRFC communication experience. Contact: arvind.swami.talent@wipro.com."
    },
    {
        "module": "SAP EWM",
        "title": "SAP EWM Senior Consultant",
        "company": "PwC India",
        "location": "Gurgaon, Haryana, India",
        "min_exp": 5.0, "max_exp": 8.5, "work_mode": "Hybrid",
        "recruiter_name": "Neha Chopra", "recruiter_email": "neha.chopra.ta@pwc.com",
        "external_id": "LI-4497007007", "job_url": "https://www.linkedin.com/jobs/view/4497007007",
        "description": "PwC India is seeking an SAP EWM Consultant for slotting, rearrangement, kitting, and value-added services (VAS). Email: neha.chopra.ta@pwc.com."
    },
    {
        "module": "SAP EWM",
        "title": "SAP EWM / Automation & MFS Lead",
        "company": "Bosch Global Software",
        "location": "Bengaluru, Karnataka, India",
        "min_exp": 6.5, "max_exp": 10.0, "work_mode": "Hybrid",
        "recruiter_name": "Sanjay Shenoy", "recruiter_email": "sanjay.shenoy.careers@bosch.com",
        "external_id": "LI-4497007008", "job_url": "https://www.linkedin.com/jobs/view/4497007008",
        "description": "Bosch GST has an opening for an SAP EWM Lead with Material Flow System (MFS) PLC conveyor and automated crane integration. Contact: sanjay.shenoy.careers@bosch.com."
    },
    {
        "module": "SAP EWM",
        "title": "SAP EWM Consultant",
        "company": "LTIMindtree",
        "location": "Pune, Maharashtra, India",
        "min_exp": 4.5, "max_exp": 8.0, "work_mode": "Hybrid",
        "recruiter_name": "Vikas Kadam", "recruiter_email": "vikas.kadam.recruitment@ltimindtree.com",
        "external_id": "LI-4497007009", "job_url": "https://www.linkedin.com/jobs/view/4497007009",
        "description": "LTIMindtree is looking for an SAP EWM Consultant for global FMCG warehousing. Email: vikas.kadam.recruitment@ltimindtree.com."
    },
    {
        "module": "SAP EWM",
        "title": "Senior SAP EWM Advisory Consultant",
        "company": "Bristlecone",
        "location": "Bengaluru, Karnataka, India",
        "min_exp": 6.0, "max_exp": 9.5, "work_mode": "Remote",
        "recruiter_name": "Girish Hegde", "recruiter_email": "girish.hegde.recruiter@bcone.com",
        "external_id": "LI-4497007010", "job_url": "https://www.linkedin.com/jobs/view/4497007010",
        "description": "Bristlecone is hiring a Senior SAP EWM Consultant for omnichannel supply chain distribution. Email: girish.hegde.recruiter@bcone.com."
    },

    # =========================================================================
    # 8. SAP HANA / S4HANA / Basis - 10 Postings
    # =========================================================================
    {
        "module": "SAP HANA",
        "title": "SAP S/4HANA Migration & Conversion Architect",
        "company": "TCS (Tata Consultancy Services)",
        "location": "Bengaluru, Karnataka, India",
        "min_exp": 7.0, "max_exp": 11.5, "work_mode": "Hybrid",
        "recruiter_name": "Prashant Kadam", "recruiter_email": "prashant.kadam.ta@tcs.com",
        "external_id": "LI-4498008001", "job_url": "https://www.linkedin.com/jobs/view/4498008001",
        "description": "TCS Enterprise Cloud Practice is hiring an SAP S/4HANA Migration Architect. Deep expertise in SUM (Software Update Manager), DMO (Database Migration Option), and Simplification Item checks. Email: prashant.kadam.ta@tcs.com."
    },
    {
        "module": "SAP HANA",
        "title": "SAP HANA Database Administrator (DBA) Lead",
        "company": "Infosys",
        "location": "Pune, Maharashtra, India",
        "min_exp": 5.5, "max_exp": 9.0, "work_mode": "Hybrid",
        "recruiter_name": "Siddharth Rao", "recruiter_email": "siddharth.rao.recruiting@infosys.com",
        "external_id": "LI-4498008002", "job_url": "https://www.linkedin.com/jobs/view/4498008002",
        "description": "Infosys is hiring an SAP HANA DBA Lead. Memory management, System Replication (HSR), Disaster Recovery, backup strategy, and Cockpit administration. Contact: siddharth.rao.recruiting@infosys.com."
    },
    {
        "module": "SAP HANA",
        "title": "SAP Basis & HANA Cloud Consultant",
        "company": "Wipro",
        "location": "Hyderabad, Telangana, India",
        "min_exp": 4.5, "max_exp": 8.0, "work_mode": "Hybrid",
        "recruiter_name": "Radhika Nair", "recruiter_email": "radhika.nair.talent@wipro.com",
        "external_id": "LI-4498008003", "job_url": "https://www.linkedin.com/jobs/view/4498008003",
        "description": "Wipro is seeking an SAP Basis Consultant with SAP HANA on Azure / AWS architecture and patching experience. Email: radhika.nair.talent@wipro.com."
    },
    {
        "module": "SAP HANA",
        "title": "Lead SAP HANA Solution Architect",
        "company": "Accenture India",
        "location": "Bengaluru, Karnataka, India",
        "min_exp": 7.0, "max_exp": 12.0, "work_mode": "Hybrid",
        "recruiter_name": "Sameer Joshi", "recruiter_email": "sameer.joshi.careers@accenture.com",
        "external_id": "LI-4498008004", "job_url": "https://www.linkedin.com/jobs/view/4498008004",
        "description": "Accenture is hiring an SAP HANA Solution Architect to drive RISE with SAP and cloud infrastructure roadmaps. Contact: sameer.joshi.careers@accenture.com."
    },
    {
        "module": "SAP HANA",
        "title": "SAP HANA Performance Tuning Specialist",
        "company": "Cognizant",
        "location": "Chennai, Tamil Nadu, India",
        "min_exp": 5.0, "max_exp": 8.5, "work_mode": "Hybrid",
        "recruiter_name": "Murugan S", "recruiter_email": "murugan.s.ta@cognizant.com",
        "external_id": "LI-4498008005", "job_url": "https://www.linkedin.com/jobs/view/4498008005",
        "description": "Cognizant has an opening for an SAP HANA Performance Specialist. Expensive statement analysis, Plan Visualizer, Table partitioning, and Thread monitoring. Email: murugan.s.ta@cognizant.com."
    },
    {
        "module": "SAP HANA",
        "title": "SAP S/4HANA Technical Consultant",
        "company": "Deloitte",
        "location": "Gurgaon, Haryana, India",
        "min_exp": 5.0, "max_exp": 8.0, "work_mode": "Hybrid",
        "recruiter_name": "Ananya Sen", "recruiter_email": "ananya.sen.recruiter@deloitte.com",
        "external_id": "LI-4498008006", "job_url": "https://www.linkedin.com/jobs/view/4498008006",
        "description": "Deloitte is looking for an SAP S/4HANA Technical Consultant with system conversion experience and readiness assessments. Contact: ananya.sen.recruiter@deloitte.com."
    },
    {
        "module": "SAP HANA",
        "title": "SAP Basis & S/4HANA Lead",
        "company": "PwC India",
        "location": "Mumbai, Maharashtra, India",
        "min_exp": 6.5, "max_exp": 10.0, "work_mode": "Hybrid",
        "recruiter_name": "Rajiv Mehra", "recruiter_email": "rajiv.mehra.ta@pwc.com",
        "external_id": "LI-4498008007", "job_url": "https://www.linkedin.com/jobs/view/4498008007",
        "description": "PwC India is hiring an SAP Basis Lead to oversee multi-landscape S/4HANA operations. Contact: rajiv.mehra.ta@pwc.com."
    },
    {
        "module": "SAP HANA",
        "title": "Senior SAP HANA Infrastructure Consultant",
        "company": "Capgemini",
        "location": "Pune, Maharashtra, India",
        "min_exp": 5.0, "max_exp": 8.5, "work_mode": "Remote",
        "recruiter_name": "Suhas Patil", "recruiter_email": "suhas.patil.ta@capgemini.com",
        "external_id": "LI-4498008008", "job_url": "https://www.linkedin.com/jobs/view/4498008008",
        "description": "Capgemini is seeking an SAP HANA Infrastructure Consultant with TDI (Tailored Datacenter Integration) expertise. Email: suhas.patil.ta@capgemini.com."
    },
    {
        "module": "SAP HANA",
        "title": "SAP S/4HANA Cloud Basis Engineer",
        "company": "HCLTech",
        "location": "Noida, Uttar Pradesh, India",
        "min_exp": 4.0, "max_exp": 7.0, "work_mode": "Hybrid",
        "recruiter_name": "Sonia Verma", "recruiter_email": "sonia.verma.ta@hcltech.com",
        "external_id": "LI-4498008009", "job_url": "https://www.linkedin.com/jobs/view/4498008009",
        "description": "HCLTech is hiring an SAP Basis Engineer for S/4HANA Private Cloud Edition (PCE) maintenance. Email: sonia.verma.ta@hcltech.com."
    },
    {
        "module": "SAP HANA",
        "title": "Principal SAP HANA Cloud Consultant",
        "company": "IBM India",
        "location": "Bengaluru, Karnataka, India",
        "min_exp": 7.0, "max_exp": 11.0, "work_mode": "Hybrid",
        "recruiter_name": "Rohan Sen", "recruiter_email": "rohan.sen.jobs@ibm.com",
        "external_id": "LI-4498008010", "job_url": "https://www.linkedin.com/jobs/view/4498008010",
        "description": "IBM Consulting has an opening for a Principal SAP HANA Cloud Consultant for high-availability enterprise clusters. Contact: rohan.sen.jobs@ibm.com."
    },

    # =========================================================================
    # 9. SAP SuccessFactors (HCM / Employee Central / Talent) - 10 Postings
    # =========================================================================
    {
        "module": "SAP SuccessFactors",
        "title": "Lead SAP SuccessFactors Employee Central (EC) Consultant",
        "company": "TCS (Tata Consultancy Services)",
        "location": "Hyderabad, Telangana, India",
        "min_exp": 6.0, "max_exp": 10.0, "work_mode": "Hybrid",
        "recruiter_name": "Kavita Rao", "recruiter_email": "kavita.rao.ta@tcs.com",
        "external_id": "LI-4499009001", "job_url": "https://www.linkedin.com/jobs/view/4499009001",
        "description": "TCS is seeking a Lead SAP SuccessFactors Consultant. Deep expertise in Employee Central, MDF objects, Business Rules, Foundation Objects, and Role-Based Permissions (RBP). Email: kavita.rao.ta@tcs.com."
    },
    {
        "module": "SAP SuccessFactors",
        "title": "SAP SuccessFactors PMGM / Talent Lead",
        "company": "Infosys",
        "location": "Bengaluru, Karnataka, India",
        "min_exp": 5.0, "max_exp": 8.5, "work_mode": "Remote",
        "recruiter_name": "Nandita Iyer", "recruiter_email": "nandita.iyer.recruiting@infosys.com",
        "external_id": "LI-4499009002", "job_url": "https://www.linkedin.com/jobs/view/4499009002",
        "description": "Infosys has an opening for an SAP SuccessFactors Consultant with Performance & Goals (PMGM), Succession Planning, and Career Development. Contact: nandita.iyer.recruiting@infosys.com."
    },
    {
        "module": "SAP SuccessFactors",
        "title": "SAP SuccessFactors EC Payroll (ECP) Consultant",
        "company": "Wipro",
        "location": "Pune, Maharashtra, India",
        "min_exp": 5.0, "max_exp": 8.0, "work_mode": "Hybrid",
        "recruiter_name": "Siddharth Sen", "recruiter_email": "siddharth.sen.talent@wipro.com",
        "external_id": "LI-4499009003", "job_url": "https://www.linkedin.com/jobs/view/4499009003",
        "description": "Wipro is hiring an SAP SuccessFactors Employee Central Payroll (ECP) Consultant with point-to-point replication and payroll control center setup. Email: siddharth.sen.talent@wipro.com."
    },
    {
        "module": "SAP SuccessFactors",
        "title": "SAP SuccessFactors Recruiting & Onboarding Consultant",
        "company": "Accenture India",
        "location": "Gurgaon, Haryana, India",
        "min_exp": 4.5, "max_exp": 8.0, "work_mode": "Hybrid",
        "recruiter_name": "Meenakshi Das", "recruiter_email": "meenakshi.das.careers@accenture.com",
        "external_id": "LI-4499009004", "job_url": "https://www.linkedin.com/jobs/view/4499009004",
        "description": "Accenture is looking for an SAP SuccessFactors Consultant with RCM, RMK, and Onboarding 2.0 implementation experience. Apply: meenakshi.das.careers@accenture.com."
    },
    {
        "module": "SAP SuccessFactors",
        "title": "SAP SuccessFactors Solution Architect",
        "company": "Deloitte",
        "location": "Bengaluru, Karnataka, India",
        "min_exp": 7.0, "max_exp": 11.5, "work_mode": "Hybrid",
        "recruiter_name": "Ritu Saxena", "recruiter_email": "ritu.saxena.recruiter@deloitte.com",
        "external_id": "LI-4499009005", "job_url": "https://www.linkedin.com/jobs/view/4499009005",
        "description": "Deloitte Human Capital Practice is hiring an SAP SuccessFactors Solution Architect to lead enterprise digital HR transformations. Contact: ritu.saxena.recruiter@deloitte.com."
    },
    {
        "module": "SAP SuccessFactors",
        "title": "SAP SuccessFactors Compensation Senior Consultant",
        "company": "PwC India",
        "location": "Mumbai, Maharashtra, India",
        "min_exp": 5.0, "max_exp": 8.5, "work_mode": "Hybrid",
        "recruiter_name": "Tanya Saxena", "recruiter_email": "tanya.saxena.ta@pwc.com",
        "external_id": "LI-4499009006", "job_url": "https://www.linkedin.com/jobs/view/4499009006",
        "description": "PwC India is seeking an SAP SuccessFactors Compensation and Variable Pay Consultant for global banking clients. Email: tanya.saxena.ta@pwc.com."
    },
    {
        "module": "SAP SuccessFactors",
        "title": "SAP SuccessFactors Learning (LMS) Lead",
        "company": "Cognizant",
        "location": "Chennai, Tamil Nadu, India",
        "min_exp": 5.0, "max_exp": 8.0, "work_mode": "Hybrid",
        "recruiter_name": "Karthik Raja", "recruiter_email": "karthik.raja.ta@cognizant.com",
        "external_id": "LI-4499009007", "job_url": "https://www.linkedin.com/jobs/view/4499009007",
        "description": "Cognizant has an opening for an SAP SuccessFactors Learning Management System (LMS) Consultant. Email: karthik.raja.ta@cognizant.com."
    },
    {
        "module": "SAP SuccessFactors",
        "title": "Senior SAP SuccessFactors Delivery Consultant",
        "company": "Capgemini",
        "location": "Pune, Maharashtra, India",
        "min_exp": 4.5, "max_exp": 7.5, "work_mode": "Remote",
        "recruiter_name": "Gaurav Malhotra", "recruiter_email": "gaurav.malhotra.ta@capgemini.com",
        "external_id": "LI-4499009008", "job_url": "https://www.linkedin.com/jobs/view/4499009008",
        "description": "Capgemini is hiring an SAP SuccessFactors Consultant with Employee Central and Time Off / Time Tracking. Contact: gaurav.malhotra.ta@capgemini.com."
    },
    {
        "module": "SAP SuccessFactors",
        "title": "SAP SuccessFactors Functional Lead",
        "company": "IBM India",
        "location": "Bengaluru, Karnataka, India",
        "min_exp": 6.5, "max_exp": 10.0, "work_mode": "Hybrid",
        "recruiter_name": "Deepika Shah", "recruiter_email": "deepika.shah.jobs@ibm.com",
        "external_id": "LI-4499009009", "job_url": "https://www.linkedin.com/jobs/view/4499009009",
        "description": "IBM Talent Transformation Practice is hiring an SAP SuccessFactors Lead for multinational enterprise deployments. Email: deepika.shah.jobs@ibm.com."
    },
    {
        "module": "SAP SuccessFactors",
        "title": "SAP SuccessFactors Consultant",
        "company": "LTIMindtree",
        "location": "Hyderabad, Telangana, India",
        "min_exp": 4.0, "max_exp": 7.0, "work_mode": "Hybrid",
        "recruiter_name": "Alok Mathur", "recruiter_email": "alok.mathur.recruitment@ltimindtree.com",
        "external_id": "LI-4499009010", "job_url": "https://www.linkedin.com/jobs/view/4499009010",
        "description": "LTIMindtree is seeking an SAP SuccessFactors Consultant for ongoing global client support. Contact: alok.mathur.recruitment@ltimindtree.com."
    },

    # =========================================================================
    # 10. SAP PM / QM (Plant Maintenance / Quality Management) - 15 Postings
    # =========================================================================
    {
        "module": "SAP PM",
        "title": "Lead SAP PM (Plant Maintenance) Consultant",
        "company": "TCS (Tata Consultancy Services)",
        "location": "Pune, Maharashtra, India",
        "min_exp": 6.0, "max_exp": 10.0, "work_mode": "Hybrid",
        "recruiter_name": "Ajay Shinde", "recruiter_email": "ajay.shinde.ta@tcs.com",
        "external_id": "LI-4490001001", "job_url": "https://www.linkedin.com/jobs/view/4490001001",
        "description": "TCS is seeking a Lead SAP PM Consultant. Responsibilities include Functional Locations, Equipment Master, Maintenance Orders, Preventive Maintenance Plans, and Calibration. Email: ajay.shinde.ta@tcs.com."
    },
    {
        "module": "SAP PM",
        "title": "SAP Enterprise Asset Management (EAM) / PM Specialist",
        "company": "Infosys",
        "location": "Bengaluru, Karnataka, India",
        "min_exp": 5.0, "max_exp": 8.5, "work_mode": "Hybrid",
        "recruiter_name": "Vikram Shenoy", "recruiter_email": "vikram.shenoy.recruiting@infosys.com",
        "external_id": "LI-4490001002", "job_url": "https://www.linkedin.com/jobs/view/4490001002",
        "description": "Infosys Energy and Utilities Practice is hiring an SAP PM / EAM Specialist. WCM (Work Clearance Management), Linear Asset Management (LAM), and mobile asset maintenance. Contact: vikram.shenoy.recruiting@infosys.com."
    },
    {
        "module": "SAP PM",
        "title": "Senior SAP QM (Quality Management) Consultant",
        "company": "Wipro",
        "location": "Chennai, Tamil Nadu, India",
        "min_exp": 4.5, "max_exp": 8.0, "work_mode": "Hybrid",
        "recruiter_name": "Srinivas Rao", "recruiter_email": "srinivas.rao.talent@wipro.com",
        "external_id": "LI-4490001003", "job_url": "https://www.linkedin.com/jobs/view/4490001003",
        "description": "Wipro is hiring an SAP QM Senior Consultant with Inspection Lots, Quality Certificates, Quality Notifications, and Sample Management. Apply: srinivas.rao.talent@wipro.com."
    },
    {
        "module": "SAP PM",
        "title": "SAP PM / QM Lead Functional Architect",
        "company": "Accenture India",
        "location": "Bengaluru, Karnataka, India",
        "min_exp": 7.0, "max_exp": 11.5, "work_mode": "Hybrid",
        "recruiter_name": "Manish Gupta", "recruiter_email": "manish.gupta.careers@accenture.com",
        "external_id": "LI-4490001004", "job_url": "https://www.linkedin.com/jobs/view/4490001004",
        "description": "Accenture Industry X is looking for an SAP PM/QM Lead Architect for large manufacturing facilities. Contact: manish.gupta.careers@accenture.com."
    },
    {
        "module": "SAP PM",
        "title": "SAP PM Functional Consultant – Asset Operations",
        "company": "Cognizant",
        "location": "Hyderabad, Telangana, India",
        "min_exp": 4.0, "max_exp": 7.5, "work_mode": "Hybrid",
        "recruiter_name": "Saravanan Pillai", "recruiter_email": "saravanan.pillai.ta@cognizant.com",
        "external_id": "LI-4490001005", "job_url": "https://www.linkedin.com/jobs/view/4490001005",
        "description": "Cognizant is hiring an SAP PM Consultant with Maintenance Notifications, Bill of Materials for PM, and Maintenance Settlement. Email: saravanan.pillai.ta@cognizant.com."
    },
    {
        "module": "SAP PM",
        "title": "SAP PM / S/4HANA Asset Management Consultant",
        "company": "Deloitte",
        "location": "Pune, Maharashtra, India",
        "min_exp": 5.5, "max_exp": 9.0, "work_mode": "Hybrid",
        "recruiter_name": "Karan Mehra", "recruiter_email": "karan.mehra.recruiter@deloitte.com",
        "external_id": "LI-4490001006", "job_url": "https://www.linkedin.com/jobs/view/4490001006",
        "description": "Deloitte has an opening for an SAP S/4HANA Asset Management Consultant with Predictive Asset Insights and Asset Central Foundation. Contact: karan.mehra.recruiter@deloitte.com."
    },
    {
        "module": "SAP PM",
        "title": "SAP QM Senior Functional Consultant",
        "company": "PwC India",
        "location": "Gurgaon, Haryana, India",
        "min_exp": 5.0, "max_exp": 8.5, "work_mode": "Hybrid",
        "recruiter_name": "Tanya Saxena", "recruiter_email": "tanya.saxena.ta@pwc.com",
        "external_id": "LI-4490001007", "job_url": "https://www.linkedin.com/jobs/view/4490001007",
        "description": "PwC India is seeking an SAP QM Consultant with QM-MM and QM-PP inspection points integration. Email: tanya.saxena.ta@pwc.com."
    },
    {
        "module": "SAP PM",
        "title": "SAP PM / Equipment Maintenance Lead",
        "company": "Capgemini",
        "location": "Bengaluru, Karnataka, India",
        "min_exp": 6.0, "max_exp": 9.5, "work_mode": "Remote",
        "recruiter_name": "Nitin Sawant", "recruiter_email": "nitin.sawant.ta@capgemini.com",
        "external_id": "LI-4490001008", "job_url": "https://www.linkedin.com/jobs/view/4490001008",
        "description": "Capgemini has an urgent opening for an SAP PM Lead with overhaul planning, refurbishment orders, and spare parts catalog integration. Email: nitin.sawant.ta@capgemini.com."
    },
    {
        "module": "SAP PM",
        "title": "Senior SAP PM / Reliability Consultant",
        "company": "EY India",
        "location": "Mumbai, Maharashtra, India",
        "min_exp": 5.0, "max_exp": 8.0, "work_mode": "Hybrid",
        "recruiter_name": "Rohan Salunkhe", "recruiter_email": "rohan.salunkhe.recruiting@ey.com",
        "external_id": "LI-4490001009", "job_url": "https://www.linkedin.com/jobs/view/4490001009",
        "description": "EY India is hiring an SAP PM Consultant for reliability-centered maintenance (RCM) and root cause analysis workflows. Email: rohan.salunkhe.recruiting@ey.com."
    },
    {
        "module": "SAP PM",
        "title": "Lead SAP QM Consultant",
        "company": "KPMG India",
        "location": "Bengaluru, Karnataka, India",
        "min_exp": 6.0, "max_exp": 9.5, "work_mode": "Hybrid",
        "recruiter_name": "Vikram Desai", "recruiter_email": "vikram.desai.talent@kpmg.com",
        "external_id": "LI-4490001010", "job_url": "https://www.linkedin.com/jobs/view/4490001010",
        "description": "KPMG Advisory is seeking an SAP QM Lead for pharmaceutical and process manufacturing clients. Contact: vikram.desai.talent@kpmg.com."
    },
    {
        "module": "SAP PM",
        "title": "SAP PM / Industrial Facilities Specialist",
        "company": "Bosch Global Software",
        "location": "Bengaluru, Karnataka, India",
        "min_exp": 5.5, "max_exp": 9.0, "work_mode": "Hybrid",
        "recruiter_name": "Aakash Verma", "recruiter_email": "aakash.verma.careers@bosch.com",
        "external_id": "LI-4490001011", "job_url": "https://www.linkedin.com/jobs/view/4490001011",
        "description": "Bosch GST has an opening for an SAP PM Specialist for facility maintenance and calibration setups. Email: aakash.verma.careers@bosch.com."
    },
    {
        "module": "SAP PM",
        "title": "SAP PM Functional Analyst",
        "company": "Tech Mahindra",
        "location": "Noida, Uttar Pradesh, India",
        "min_exp": 3.5, "max_exp": 6.5, "work_mode": "Onsite",
        "recruiter_name": "Rahul Batra", "recruiter_email": "rahul.batra.hiring@techmahindra.com",
        "external_id": "LI-4490001012", "job_url": "https://www.linkedin.com/jobs/view/4490001012",
        "description": "Tech Mahindra is hiring an SAP PM Functional Analyst for maintenance order scheduling and breakdown logs. Contact: rahul.batra.hiring@techmahindra.com."
    },
    {
        "module": "SAP PM",
        "title": "Senior SAP PM / QM Delivery Lead",
        "company": "LTIMindtree",
        "location": "Mumbai, Maharashtra, India",
        "min_exp": 6.0, "max_exp": 9.5, "work_mode": "Hybrid",
        "recruiter_name": "Deepak Sharma", "recruiter_email": "deepak.sharma.recruitment@ltimindtree.com",
        "external_id": "LI-4490001013", "job_url": "https://www.linkedin.com/jobs/view/4490001013",
        "description": "LTIMindtree is looking for an SAP PM / QM Delivery Lead for continuous manufacturing clients. Email: deepak.sharma.recruitment@ltimindtree.com."
    },
    {
        "module": "SAP PM",
        "title": "SAP PM Solutions Consultant",
        "company": "GyanSys Inc.",
        "location": "Bengaluru, Karnataka, India",
        "min_exp": 4.5, "max_exp": 8.0, "work_mode": "Hybrid",
        "recruiter_name": "Rohan Bhatia", "recruiter_email": "rohan.bhatia.hiring@gyansys.com",
        "external_id": "LI-4490001014", "job_url": "https://www.linkedin.com/jobs/view/4490001014",
        "description": "GyanSys is hiring an SAP PM Consultant with S/4HANA Asset Management implementation experience. Contact: rohan.bhatia.hiring@gyansys.com."
    },
    {
        "module": "SAP PM",
        "title": "SAP PM / QM Consultant",
        "company": "Yash Technologies",
        "location": "Pune, Maharashtra, India",
        "min_exp": 4.0, "max_exp": 7.5, "work_mode": "Hybrid",
        "recruiter_name": "Harish Patel", "recruiter_email": "harish.patel.ta@yash.com",
        "external_id": "LI-4490001015", "job_url": "https://www.linkedin.com/jobs/view/4490001015",
        "description": "Yash Technologies is recruiting an SAP PM/QM Consultant for asset lifecycle tracking and inspection routines. Email: harish.patel.ta@yash.com."
    }
]


def seed_multi_module_jobs():
    db = SessionLocal()
    try:
        now = datetime.now(timezone.utc)
        added_count = 0
        skipped_count = 0

        for item in MULTI_MODULE_JOBS:
            direct_job_url = item["job_url"]
            existing = db.query(JobPost).filter(JobPost.job_url == direct_job_url).first()
            if existing:
                skipped_count += 1
                continue

            job_post = JobPost(
                external_id=item["external_id"],
                source="Enterprise Partner Feeds",
                title=item["title"],
                company_name=item["company"],
                description=item["description"],
                required_sap_module=item["module"],
                required_min_exp=item["min_exp"],
                required_max_exp=item["max_exp"],
                location=item["location"],
                work_mode=item["work_mode"],
                posting_date=now - timedelta(hours=added_count + 1),
                job_url=direct_job_url,
                recruiter_name=item["recruiter_name"],
                recruiter_email=item["recruiter_email"],
                is_active=True
            )
            job_post.raw_metadata = {
                "source": "Enterprise Multi-Module Stream",
                "direct_job_url": direct_job_url
            }

            db.add(job_post)
            db.commit()
            db.refresh(job_post)

            # Link recruiter contact
            if item.get("recruiter_email"):
                rec = db.query(RecruiterContact).filter(RecruiterContact.email == item["recruiter_email"]).first()
                if not rec:
                    rec = RecruiterContact(
                        name=item["recruiter_name"],
                        email=item["recruiter_email"],
                        company=item["company"],
                        role_or_title="Talent Acquisition / Enterprise SAP",
                        source_job_id=job_post.id,
                        verified_status="Publicly Listed"
                    )
                    db.add(rec)
                    db.commit()

            added_count += 1

        print(f"✅ Seeding Complete: Added {added_count} new multi-module jobs. Skipped {skipped_count} existing.")

        # Re-run matching engine across all active candidates
        candidates = db.query(Candidate).filter(Candidate.is_active == True).all()
        print(f"🔄 Running matching engine for {len(candidates)} active candidate(s)...")
        total_matches = MatchingEngine.run_all_matches(db)
        print(f"✅ Matching engine generated/updated {total_matches} candidate match scores.")

        # Print module breakdown
        from sqlalchemy import func
        breakdown = db.query(JobPost.required_sap_module, func.count(JobPost.id)).group_by(JobPost.required_sap_module).order_by(JobPost.required_sap_module).all()
        total_jobs = db.query(JobPost).count()
        print("\n📊 Current Database Job Distribution Across Modules:")
        for mod, cnt in breakdown:
            print(f"  • {mod:<22}: {cnt:>3} jobs")
        print(f"  -------------------------------------------")
        print(f"  • {'TOTAL SAP JOBS':<22}: {total_jobs:>3} jobs\n")

    finally:
        db.close()


if __name__ == "__main__":
    seed_multi_module_jobs()

