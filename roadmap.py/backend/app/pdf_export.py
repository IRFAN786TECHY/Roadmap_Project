from io import BytesIO
from xml.sax.saxutils import escape
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.platypus import PageBreak, Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle


def generate_roadmap_pdf(roadmap) -> bytes:
    buffer = BytesIO()
    doc = SimpleDocTemplate(
        buffer,
        pagesize=A4,
        leftMargin=16 * mm,
        rightMargin=16 * mm,
        topMargin=16 * mm,
        bottomMargin=16 * mm,
        title=f"CAREERPATH 90 - {roadmap.domain}",
    )

    styles = getSampleStyleSheet()
    title_style = ParagraphStyle(
        "CPTitle",
        parent=styles["Heading1"],
        fontName="Helvetica-Bold",
        fontSize=20,
        leading=24,
        textColor=colors.black,
        spaceAfter=4,
    )
    subtitle_style = ParagraphStyle(
        "CPSubtitle",
        parent=styles["Normal"],
        fontName="Helvetica",
        fontSize=10,
        leading=14,
        textColor=colors.HexColor("#444444"),
        spaceAfter=12,
    )
    phase_style = ParagraphStyle(
        "CPPhase",
        parent=styles["Heading2"],
        fontName="Helvetica-Bold",
        fontSize=13,
        leading=17,
        textColor=colors.white,
        backColor=colors.black,
        borderPadding=(6, 8, 6, 8),
        spaceBefore=10,
        spaceAfter=8,
    )
    day_title_style = ParagraphStyle(
        "CPDayTitle",
        parent=styles["Heading3"],
        fontName="Helvetica-Bold",
        fontSize=10.5,
        leading=14,
        textColor=colors.black,
        spaceBefore=6,
        spaceAfter=3,
    )
    body_style = ParagraphStyle(
        "CPBody",
        parent=styles["Normal"],
        fontName="Helvetica",
        fontSize=8.8,
        leading=12.2,
        textColor=colors.HexColor("#222222"),
        spaceAfter=3,
    )

    story = []
    days = sorted(roadmap.days, key=lambda d: d.day_number)
    completed_count = sum(1 for d in days if d.is_completed)

    story.append(Paragraph("CAREERPATH 90 — PERSONALIZED PLACEMENT ROADMAP", title_style))
    story.append(
        Paragraph(
            escape(
                f"Domain: {roadmap.domain}  |  Duration: {roadmap.duration_days} Days  |  "
                f"Level: {roadmap.skill_level}  |  Pace: {roadmap.daily_hours}/day  |  "
                f"Progress: {completed_count}/{roadmap.duration_days} Days"
            ),
            subtitle_style,
        )
    )

    summary_data = [
        ["Phase", "Timeline", "Focus"],
        ["PHASE 01 – FOUNDATION", "Early Stage", "Core syntax, fundamentals & CS essentials"],
        ["PHASE 02 – SKILL DEVELOPMENT", "Core Build", "Frameworks, architecture, tooling & patterns"],
        ["PHASE 03 – PRACTICAL PROJECTS", "Portfolio", "End-to-end production builds & deployment"],
        ["PHASE 04 – PLACEMENT PREPARATION", "Final Sprint", "Mock interviews, aptitude, resume & HR"],
    ]
    summary_table = Table(summary_data, colWidths=[65 * mm, 32 * mm, 80 * mm])
    summary_table.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, 0), colors.black),
                ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
                ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
                ("FONTSIZE", (0, 0), (-1, -1), 8.5),
                ("GRID", (0, 0), (-1, -1), 0.5, colors.HexColor("#CCCCCC")),
                ("PADDING", (0, 0), (-1, -1), 5),
            ]
        )
    )
    story.append(summary_table)
    story.append(Spacer(1, 10))

    current_phase = None
    for d in days:
        if d.phase_number != current_phase:
            if current_phase is not None:
                story.append(PageBreak())
            current_phase = d.phase_number
            story.append(Paragraph(escape(f"PHASE 0{d.phase_number} – {d.phase_name}"), phase_style))

        status_badge = "[DONE]" if d.is_completed else "[TODO]"
        story.append(Paragraph(escape(f"Day {d.day_number}: {d.topic}  {status_badge}"), day_title_style))

        objs = " • ".join(d.objectives or [])
        exs = " • ".join(d.coding_exercises or [])
        qs = " • ".join(d.interview_questions or [])

        story.append(Paragraph(escape(f"<b>Objectives:</b> {objs}"), body_style))
        story.append(Paragraph(escape(f"<b>Coding Exercises:</b> {exs}"), body_style))
        story.append(Paragraph(escape(f"<b>Interview Questions:</b> {qs}"), body_style))
        story.append(Paragraph(escape(f"<b>Mini Assignment:</b> {d.mini_assignment}"), body_style))
        story.append(Spacer(1, 4))

    doc.build(story)
    return buffer.getvalue()
