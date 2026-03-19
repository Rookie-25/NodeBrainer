"""
PDF Export API — generates a clean executive summary report.
Uses reportlab (pure Python, no system deps).
"""
from __future__ import annotations
from datetime import datetime
from io import BytesIO
from fastapi import APIRouter
from fastapi.responses import StreamingResponse
from loguru import logger

router = APIRouter(prefix="/export", tags=["export"])


def _build_pdf(summary: dict, channels: list[dict], anomalies: list[dict]) -> BytesIO:
    """Build PDF in memory using reportlab."""
    from reportlab.lib.pagesizes import A4
    from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
    from reportlab.lib.units import cm
    from reportlab.lib import colors
    from reportlab.platypus import (
        SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable
    )

    buf = BytesIO()
    doc = SimpleDocTemplate(
        buf, pagesize=A4,
        rightMargin=2*cm, leftMargin=2*cm,
        topMargin=2*cm, bottomMargin=2*cm,
    )

    # ── Styles ────────────────────────────────────────────────────────────────
    styles = getSampleStyleSheet()
    BRAND = colors.HexColor("#e8366a")
    DARK  = colors.HexColor("#020810")
    GRAY  = colors.HexColor("#64748b")
    GREEN = colors.HexColor("#10b981")
    AMBER = colors.HexColor("#f59e0b")
    RED   = colors.HexColor("#ef4444")

    h1 = ParagraphStyle("h1", fontSize=22, textColor=DARK, spaceAfter=4, fontName="Helvetica-Bold")
    h2 = ParagraphStyle("h2", fontSize=13, textColor=BRAND, spaceAfter=6, fontName="Helvetica-Bold")
    body = ParagraphStyle("body", fontSize=9, textColor=GRAY, spaceAfter=4, fontName="Helvetica")
    mono = ParagraphStyle("mono", fontSize=8, textColor=DARK, fontName="Courier", spaceAfter=2)

    story = []

    # ── Header ────────────────────────────────────────────────────────────────
    story.append(Paragraph("Frammer AI", h1))
    story.append(Paragraph(
        f"Intelligence Dashboard — Executive Report",
        ParagraphStyle("sub", fontSize=11, textColor=GRAY, fontName="Helvetica")
    ))
    story.append(Paragraph(
        f"Generated: {datetime.now().strftime('%B %d, %Y at %H:%M UTC')} | Period: Mar 2025–Feb 2026",
        body
    ))
    story.append(HRFlowable(width="100%", thickness=2, color=BRAND, spaceAfter=12))

    # ── KPI Summary ───────────────────────────────────────────────────────────
    story.append(Paragraph("Key Performance Indicators", h2))

    kpi_data = [
        ["Metric", "Value", "Status"],
        ["Total Uploaded", f"{summary.get('total_uploaded', 0):,}", "—"],
        ["Total Created (AI Output)", f"{summary.get('total_created', 0):,}", "—"],
        ["Total Published", f"{summary.get('total_published', 0):,}", "—"],
        ["Publish Conversion Rate (PCR)", f"{summary.get('overall_pcr', 0):.3f}%", "⚠ Critical"],
        ["Content Amplification Ratio (CAR)", f"{summary.get('overall_car', 0):.2f}×", "✓ Healthy"],
        ["Processing Yield Rate (PYR)", f"{summary.get('overall_pyr', 0):.2f}×", "✓ Healthy"],
        ["Active Channels", f"{summary.get('active_channels', 0)} / {summary.get('total_channels', 0)}", "⚠ 12 dormant"],
        ["Unpublished Gap", f"{summary.get('unpublished_gap', 0):,}", "⚠ 99.3% waste"],
        ["Unknown Team Records", f"{summary.get('unknown_team_count', 0):,}", "⚠ Data quality"],
    ]

    kpi_style = TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), BRAND),
        ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
        ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
        ("FONTSIZE", (0, 0), (-1, -1), 9),
        ("ROWBACKGROUNDS", (0, 1), (-1, -1), [colors.white, colors.HexColor("#f8fafc")]),
        ("GRID", (0, 0), (-1, -1), 0.25, colors.HexColor("#e2e8f0")),
        ("TOPPADDING", (0, 0), (-1, -1), 5),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 5),
        ("LEFTPADDING", (0, 0), (-1, -1), 8),
    ])
    kpi_table = Table(kpi_data, colWidths=[7*cm, 4*cm, 4.5*cm])
    kpi_table.setStyle(kpi_style)
    story.append(kpi_table)
    story.append(Spacer(1, 16))

    # ── Channel Scorecard ─────────────────────────────────────────────────────
    story.append(Paragraph("Channel Scorecard", h2))
    ch_data = [["Channel", "Uploaded", "Created", "Published", "CAR", "PCR%", "Status"]]
    for ch in sorted(channels, key=lambda x: x.get("uploaded", 0), reverse=True)[:10]:
        status = "Active" if ch.get("is_active") else "Dormant"
        ch_data.append([
            ch.get("channel", ""),
            f"{ch.get('uploaded', 0):,}",
            f"{ch.get('created', 0):,}",
            str(ch.get("published", 0)),
            f"{ch.get('car', 0):.2f}×",
            f"{ch.get('pcr', 0):.2f}%",
            status,
        ])
    ch_style = TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#0f172a")),
        ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
        ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
        ("FONTSIZE", (0, 0), (-1, -1), 8),
        ("ROWBACKGROUNDS", (0, 1), (-1, -1), [colors.white, colors.HexColor("#f8fafc")]),
        ("GRID", (0, 0), (-1, -1), 0.25, colors.HexColor("#e2e8f0")),
        ("TOPPADDING", (0, 0), (-1, -1), 4),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
        ("LEFTPADDING", (0, 0), (-1, -1), 6),
    ])
    ch_table = Table(ch_data, colWidths=[2.5*cm, 2.5*cm, 2.5*cm, 2.5*cm, 2*cm, 2*cm, 2*cm])
    ch_table.setStyle(ch_style)
    story.append(ch_table)
    story.append(Spacer(1, 16))

    # ── Anomalies ─────────────────────────────────────────────────────────────
    if anomalies:
        story.append(Paragraph("Anomalies & Alerts", h2))
        for a in anomalies[:8]:
            sev = a.get("severity", "warning")
            icon = "🔴" if sev == "critical" else "🟡"
            story.append(Paragraph(
                f"{icon} [{a.get('metric', '')}] {a.get('message', '')} — {a.get('month', '')}",
                body
            ))
        story.append(Spacer(1, 12))

    # ── Recommendations ───────────────────────────────────────────────────────
    story.append(Paragraph("Recommendations", h2))
    recs = [
        "1. Mandate team_name field at upload — unblocks team-level analytics (DCS: 0.7%)",
        "2. Build editorial publishing calendar — 3 zero-publish months in 2025",
        "3. Scale discussion-show production — highest PCR at 3.80%",
        "4. Activate 12 dormant channels — Channel Activation Rate at 33%",
        "5. Investigate why 99.3% of AI outputs are never published",
    ]
    for r in recs:
        story.append(Paragraph(r, body))

    story.append(Spacer(1, 20))
    story.append(HRFlowable(width="100%", thickness=1, color=colors.HexColor("#e2e8f0")))
    story.append(Paragraph(
        f"Frammer AI Intelligence Dashboard v2 — Confidential — {datetime.now().year}",
        ParagraphStyle("footer", fontSize=7, textColor=GRAY, fontName="Helvetica", alignment=1)
    ))

    doc.build(story)
    buf.seek(0)
    return buf


@router.get("/report")
async def export_report():
    """Generate and stream a PDF executive report."""
    try:
        from app.services.analytics.queries import get_summary, get_channel_stats, get_anomalies
        summary = get_summary()
        channels = get_channel_stats()
        anomalies = get_anomalies()
        buf = _build_pdf(summary, channels, anomalies)
        filename = f"frammer_report_{datetime.now().strftime('%Y%m%d_%H%M')}.pdf"
        return StreamingResponse(
            buf,
            media_type="application/pdf",
            headers={"Content-Disposition": f"attachment; filename={filename}"},
        )
    except ImportError:
        return {"error": "reportlab not installed. Run: pip install reportlab"}
    except Exception as e:
        logger.error(f"PDF export error: {e}")
        return {"error": str(e)}
