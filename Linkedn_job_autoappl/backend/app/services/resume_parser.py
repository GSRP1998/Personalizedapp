import re
from pathlib import Path
from typing import Dict, List, Any
import pypdf
import docx

# Key SAP Modules and Skill keywords dictionary for targeted extraction
SAP_KEYWORDS_DICTIONARY = [
    "SAP FICO", "FICO", "GL Accounting", "General Ledger", "Accounts Payable", "AP", "Accounts Receivable", "AR",
    "Asset Accounting", "Cost Center Accounting", "Profit Center Accounting", "COPA", "Internal Orders", "New GL",
    "SAP MM", "Materials Management", "Procure to Pay", "P2P", "Inventory Management", "Purchasing", "PO", "PR", "GR",
    "Material Valuation", "LSMW", "BAPI", "EDI", "IDOC", "Release Strategy",
    "SAP SD", "Sales and Distribution", "Order to Cash", "O2C", "Pricing Procedure", "Billing", "Shipping",
    "Credit Management", "Partner Determination",
    "SAP ABAP", "ABAP on HANA", "CDS Views", "AMDP", "OData", "ALV", "SmartForms", "Adobe Forms", "BADI", "User Exits",
    "Enhancement Framework", "RAP", "CAP", "Web Dynpro",
    "SAP HANA", "S/4HANA", "S4HANA", "HANA Studio", "Calculation Views", "HANA Modeling", "SQLScript",
    "SAP Basis", "System Administration", "TMS", "Transport Management", "Kernel Upgrade", "Client Copy",
    "SAP SuccessFactors", "Employee Central", "EC", "PMGM", "Recruiting", "Onboarding", "LMS",
    "SAP EWM", "Extended Warehouse Management", "Inbound Processing", "Outbound Processing", "Wave Management",
    "SAP PP", "Production Planning", "BOM", "Work Center", "Routing", "MRP", "Shop Floor",
    "SAP PM", "Plant Maintenance", "Preventive Maintenance", "Work Orders",
    "SAP QM", "Quality Management", "Inspection Lot", "Quality Notifications",
    "SAP Ariba", "SAP IBP", "SAP BTP", "SAP CPI", "SAP PI/PO"
]

class ResumeParser:
    """Extracts text and key SAP metadata from PDF and DOCX resume files."""

    @staticmethod
    def extract_text(file_path: Path) -> str:
        suffix = file_path.suffix.lower()
        text = ""

        if suffix == ".pdf":
            try:
                reader = pypdf.PdfReader(str(file_path))
                pages = [page.extract_text() or "" for page in reader.pages]
                text = "\n".join(pages)
            except Exception as e:
                text = f"Error reading PDF: {str(e)}"
        elif suffix in [".docx", ".doc"]:
            try:
                doc = docx.Document(str(file_path))
                text = "\n".join([p.text for p in doc.paragraphs if p.text])
            except Exception as e:
                text = f"Error reading DOCX: {str(e)}"
        else:
            try:
                with open(file_path, "r", encoding="utf-8", errors="ignore") as f:
                    text = f.read()
            except Exception as e:
                text = f"Error reading text file: {str(e)}"

        return text.strip()

    @classmethod
    def extract_metadata(cls, text: str) -> Dict[str, Any]:
        """Scans extracted text for SAP keywords, emails, phones, and estimated experience."""
        found_keywords = set()
        lower_text = text.lower()

        # Find SAP matching keywords
        for keyword in SAP_KEYWORDS_DICTIONARY:
            # Case-insensitive word boundary search
            pattern = r'\b' + re.escape(keyword.lower()) + r'\b'
            if re.search(pattern, lower_text):
                found_keywords.add(keyword)

        # Detect email
        email_pattern = r'[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}'
        emails = re.findall(email_pattern, text)
        detected_email = emails[0] if emails else None

        # Detect phone
        phone_pattern = r'(\+?[0-9]{1,3}[-.\s]?)?(\(?[0-9]{3,4}\)?[-.\s]?)?[0-9]{3,4}[-.\s]?[0-9]{4}'
        phones = re.findall(phone_pattern, text)
        detected_phone = "".join(phones[0]) if phones else None

        # Detect years of experience pattern
        exp_pattern = r'(\d+(?:\.\d+)?)\+?\s*(?:years?|yrs?)(?:\s*(?:of)?\s*experience)?'
        exp_matches = re.findall(exp_pattern, lower_text)
        detected_exp = None
        if exp_matches:
            try:
                exp_values = [float(x) for x in exp_matches if float(x) <= 40]
                if exp_values:
                    detected_exp = max(exp_values)
            except Exception:
                pass

        return {
            "keywords": sorted(list(found_keywords)),
            "detected_email": detected_email,
            "detected_phone": detected_phone,
            "detected_experience": detected_exp,
            "text_length": len(text)
        }

    @classmethod
    def parse_file(cls, file_path: Path) -> Dict[str, Any]:
        text = cls.extract_text(file_path)
        meta = cls.extract_metadata(text)
        return {
            "parsed_text": text,
            "extracted_keywords": meta["keywords"],
            "detected_email": meta["detected_email"],
            "detected_phone": meta["detected_phone"],
            "detected_experience": meta["detected_experience"]
        }

