import io
from datetime import datetime, timezone
import openpyxl
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter
from sqlalchemy.orm import Session, joinedload

from app.models.job import JobPost
from app.models.match import JobMatch
from app.models.email import SentApplication

class ReportService:
    """
    Generates professional multi-sheet Excel reports (.xlsx)
    containing all Discovered Jobs and all Sent Applications.
    """

    @staticmethod
    def generate_daily_excel_report(db: Session) -> io.BytesIO:
        wb = openpyxl.Workbook()

        # Styles
        header_fill = PatternFill(start_color="1E3A8A", end_color="1E3A8A", fill_type="solid")  # Navy Blue
        header_font = Font(name="Calibri", size=11, bold=True, color="FFFFFF")
        sub_header_fill = PatternFill(start_color="0F172A", end_color="0F172A", fill_type="solid")
        title_font = Font(name="Calibri", size=14, bold=True, color="FFFFFF")
        
        applied_fill = PatternFill(start_color="DCFCE7", end_color="DCFCE7", fill_type="solid")  # Light green
        applied_font = Font(name="Calibri", size=10, bold=True, color="166534")

        unapplied_fill = PatternFill(start_color="EFF6FF", end_color="EFF6FF", fill_type="solid")  # Light blue
        unapplied_font = Font(name="Calibri", size=10, bold=False, color="1E40AF")

        regular_font = Font(name="Calibri", size=10)
        link_font = Font(name="Calibri", size=10, underline="single", color="2563EB")
        bold_font = Font(name="Calibri", size=10, bold=True)
        thin_border = Border(
            left=Side(style='thin', color='E2E8F0'),
            right=Side(style='thin', color='E2E8F0'),
            top=Side(style='thin', color='E2E8F0'),
            bottom=Side(style='thin', color='E2E8F0')
        )
        center_align = Alignment(horizontal="center", vertical="center")
        left_align = Alignment(horizontal="left", vertical="center")

        # ----------------------------------------------------
        # SHEET 1: DISCOVERED JOBS
        # ----------------------------------------------------
        ws1 = wb.active
        ws1.title = "Discovered Jobs"
        ws1.views.sheetView[0].showGridLines = True

        # Sheet 1 Title Block
        ws1.merge_cells("A1:M1")
        title_cell = ws1["A1"]
        title_cell.value = f"SAP Job Hunter — All Discovered Job Opportunities ({datetime.now(timezone.utc).strftime('%d-%b-%Y')})"
        title_cell.font = title_font
        title_cell.fill = sub_header_fill
        title_cell.alignment = Alignment(horizontal="left", vertical="center", indent=1)
        ws1.row_dimensions[1].height = 36

        headers_sheet1 = [
            "Job ID",
            "Job Title",
            "Company Name",
            "SAP Module",
            "Required Exp (Yrs)",
            "Location",
            "Work Mode",
            "Recruiter Email",
            "Recruiter Name",
            "Application Status",
            "Top Candidate Match",
            "Best Match Score",
            "LinkedIn Job Posting URL"
        ]

        ws1.append([])  # Row 2 blank
        ws1.append(headers_sheet1)  # Row 3
        ws1.row_dimensions[3].height = 26

        for col_idx in range(1, len(headers_sheet1) + 1):
            cell = ws1.cell(row=3, column=col_idx)
            cell.fill = header_fill
            cell.font = header_font
            cell.alignment = center_align

        # Query all jobs with sent applications and matches
        jobs = db.query(JobPost).options(
            joinedload(JobPost.sent_applications),
            joinedload(JobPost.matches).joinedload(JobMatch.candidate)
        ).order_by(JobPost.id.desc()).all()

        row_num = 4
        for job in jobs:
            is_applied = any(app.status == "Sent" for app in job.sent_applications)
            app_status = "Applied" if is_applied else "Unapplied"

            # Top match
            top_match_name = "N/A"
            top_score_str = "N/A"
            if job.matches:
                sorted_matches = sorted(job.matches, key=lambda m: m.match_score, reverse=True)
                top = sorted_matches[0]
                top_match_name = top.candidate.full_name if top.candidate else "Associate"
                top_score_str = f"{top.match_score:.0f}% ({top.match_classification})"

            row_data = [
                job.id,
                job.title,
                job.company_name,
                job.required_sap_module,
                f"{job.required_min_exp:.1f} – {job.required_max_exp:.1f}",
                job.location,
                job.work_mode,
                job.recruiter_email or "Not Available",
                job.recruiter_name or "Talent Acquisition",
                app_status,
                top_match_name,
                top_score_str,
                job.job_url
            ]

            ws1.append(row_data)
            ws1.row_dimensions[row_num].height = 20

            # Formatting
            for c_idx in range(1, len(row_data) + 1):
                c = ws1.cell(row=row_num, column=c_idx)
                c.border = thin_border
                c.font = regular_font
                c.alignment = left_align

                if c_idx in [1, 4, 5, 7, 10, 12]:
                    c.alignment = center_align

                # Status highlight
                if c_idx == 10:
                    if is_applied:
                        c.fill = applied_fill
                        c.font = applied_font
                    else:
                        c.fill = unapplied_fill
                        c.font = unapplied_font

                # Hyperlink on URL
                if c_idx == 13 and job.job_url:
                    c.hyperlink = job.job_url
                    c.font = link_font

            row_num += 1

        # ----------------------------------------------------
        # SHEET 2: APPLICATIONS SENT
        # ----------------------------------------------------
        ws2 = wb.create_sheet(title="Applications Sent")
        ws2.views.sheetView[0].showGridLines = True

        ws2.merge_cells("A1:J1")
        title_cell2 = ws2["A1"]
        title_cell2.value = f"SAP Job Hunter — Applications Sent & Recruiter Outreach Audit Trail ({datetime.now(timezone.utc).strftime('%d-%b-%Y')})"
        title_cell2.font = title_font
        title_cell2.fill = sub_header_fill
        title_cell2.alignment = Alignment(horizontal="left", vertical="center", indent=1)
        ws2.row_dimensions[1].height = 36

        headers_sheet2 = [
            "App ID",
            "Candidate Name",
            "Candidate Module",
            "Target Company",
            "Job Title / Role",
            "Recruiter Email",
            "Date Applied",
            "Status",
            "Gmail Message ID",
            "Job Posting Link"
        ]

        ws2.append([])  # Row 2 blank
        ws2.append(headers_sheet2)  # Row 3
        ws2.row_dimensions[3].height = 26

        for col_idx in range(1, len(headers_sheet2) + 1):
            cell = ws2.cell(row=3, column=col_idx)
            cell.fill = header_fill
            cell.font = header_font
            cell.alignment = center_align

        sent_apps = db.query(SentApplication).options(
            joinedload(SentApplication.candidate),
            joinedload(SentApplication.job)
        ).order_by(SentApplication.sent_at.desc()).all()

        row_num2 = 4
        for app in sent_apps:
            cand_name = app.candidate.full_name if app.candidate else "Candidate"
            cand_mod = app.candidate.primary_sap_module if app.candidate else "SAP"
            job_title = app.job.title if app.job else "SAP Consultant"
            company = app.job.company_name if app.job else "Enterprise Employer"
            job_url = app.job.job_url if app.job else ""
            date_str = app.sent_at.strftime("%d/%m/%Y, %H:%M:%S") if app.sent_at else "N/A"

            row_data2 = [
                app.id,
                cand_name,
                cand_mod,
                company,
                job_title,
                app.recipient_email,
                date_str,
                app.status,
                app.gmail_message_id or "gmail-smtp-direct",
                job_url
            ]

            ws2.append(row_data2)
            ws2.row_dimensions[row_num2].height = 20

            for c_idx in range(1, len(row_data2) + 1):
                c = ws2.cell(row=row_num2, column=c_idx)
                c.border = thin_border
                c.font = regular_font
                c.alignment = left_align

                if c_idx in [1, 3, 7, 8]:
                    c.alignment = center_align

                # Status highlight
                if c_idx == 8:
                    c.fill = applied_fill
                    c.font = applied_font

                # Hyperlink
                if c_idx == 10 and job_url:
                    c.hyperlink = job_url
                    c.font = link_font

            row_num2 += 1

        # Auto-adjust column widths for both sheets
        for ws in [ws1, ws2]:
            for col in ws.columns:
                max_len = 0
                for cell in col:
                    if cell.row == 1:
                        continue  # Skip merged title row
                    val_str = str(cell.value or '')
                    if len(val_str) > max_len:
                        max_len = len(val_str)
                col_letter = get_column_letter(col[0].column)
                ws.column_dimensions[col_letter].width = min(max(max_len + 4, 12), 48)

        # Save to memory buffer
        output = io.BytesIO()
        wb.save(output)
        output.seek(0)
        return output

