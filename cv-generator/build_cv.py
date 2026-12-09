"""
Genera los PDF del CV (ES y EN) en frontend/public/cv/.

Uso:
    pip install reportlab
    python cv-generator/build_cv.py

Edita el contenido en cv_content.py. Usa la fuente Carlito (métricas de Calibri);
si no la tienes, cambia FONT_DIR o las rutas en register_fonts().
"""

from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (
    HRFlowable,
    KeepTogether,
    ListFlowable,
    ListItem,
    Paragraph,
    SimpleDocTemplate,
    Spacer,
    Table,
    TableStyle,
)

from cv_content import CONTENT

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "frontend" / "public" / "cv"
FONT_DIR = Path("/usr/share/fonts/truetype/crosextra")

ACCENT = colors.HexColor("#0B6E99")
INK = colors.HexColor("#1A1A1A")
MUTED = colors.HexColor("#555555")


def register_fonts():
    pdfmetrics.registerFont(TTFont("Body", str(FONT_DIR / "Carlito-Regular.ttf")))
    pdfmetrics.registerFont(TTFont("Body-Bold", str(FONT_DIR / "Carlito-Bold.ttf")))
    pdfmetrics.registerFont(TTFont("Body-Italic", str(FONT_DIR / "Carlito-Italic.ttf")))
    pdfmetrics.registerFont(TTFont("Body-BoldItalic", str(FONT_DIR / "Carlito-BoldItalic.ttf")))
    pdfmetrics.registerFontFamily(
        "Body", normal="Body", bold="Body-Bold", italic="Body-Italic", boldItalic="Body-BoldItalic"
    )


S = {
    "name": ParagraphStyle("name", fontName="Body-Bold", fontSize=22, leading=26, alignment=TA_CENTER, textColor=INK),
    "headline": ParagraphStyle("headline", fontName="Body", fontSize=11, leading=14, alignment=TA_CENTER, textColor=ACCENT),
    "contact": ParagraphStyle("contact", fontName="Body", fontSize=9.5, leading=12.5, alignment=TA_CENTER, textColor=MUTED),
    "section": ParagraphStyle("section", fontName="Body-Bold", fontSize=11.5, leading=14, textColor=ACCENT, spaceBefore=7, spaceAfter=1),
    "body": ParagraphStyle("body", fontName="Body", fontSize=10.5, leading=13.4, textColor=INK),
    "role_left": ParagraphStyle("role_left", fontName="Body-Bold", fontSize=10.5, leading=13.4, textColor=INK),
    "role_right": ParagraphStyle("role_right", fontName="Body", fontSize=10, leading=13.4, textColor=MUTED, alignment=2),
    "sub": ParagraphStyle("sub", fontName="Body-Italic", fontSize=10.5, leading=13.2, textColor=MUTED),
    "bullet": ParagraphStyle("bullet", fontName="Body", fontSize=10.5, leading=13.2, textColor=INK),
}


def section(title):
    return [
        Paragraph(title.upper(), S["section"]),
        HRFlowable(width="100%", thickness=0.7, color=ACCENT, spaceBefore=0, spaceAfter=3),
    ]


def bullets(items, space_after=3):
    return ListFlowable(
        [ListItem(Paragraph(t, S["bullet"]), leftIndent=11, value="•") for t in items],
        bulletType="bullet",
        bulletFontName="Body",
        bulletFontSize=9,
        leftIndent=11,
        bulletColor=ACCENT,
        spaceAfter=space_after,
    )


def row(left, right, width):
    t = Table(
        [[Paragraph(left, S["role_left"]), Paragraph(right, S["role_right"])]],
        colWidths=[width * 0.72, width * 0.28],
    )
    t.setStyle(
        TableStyle(
            [
                ("LEFTPADDING", (0, 0), (-1, -1), 0),
                ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                ("TOPPADDING", (0, 0), (-1, -1), 0),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 0),
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
            ]
        )
    )
    return t


def entry(item, width):
    parts = [row(item["title"], item["date"], width)]
    if item.get("sub"):
        parts.append(Paragraph(item["sub"], S["sub"]))
    if item.get("bullets"):
        parts.append(Spacer(1, 1))
        parts.append(bullets(item["bullets"]))
    else:
        parts.append(Spacer(1, 3))
    return KeepTogether(parts)


def build(lang):
    c = CONTENT[lang]
    out = OUT_DIR / c["filename"]
    doc = SimpleDocTemplate(
        str(out),
        pagesize=A4,
        leftMargin=16 * mm,
        rightMargin=16 * mm,
        topMargin=13 * mm,
        bottomMargin=13 * mm,
        title=c["meta_title"],
        author="Cyndi Silva Abanto",
        subject=c["headline"],
        keywords=c["meta_keywords"],
    )
    width = doc.width
    story = [
        Paragraph(c["name"], S["name"]),
        Spacer(1, 2),
        Paragraph(c["headline"], S["headline"]),
        Spacer(1, 2),
        Paragraph(c["contact"], S["contact"]),
        Spacer(1, 4),
    ]

    story += section(c["labels"]["summary"])
    story.append(Paragraph(c["summary"], S["body"]))

    story += section(c["labels"]["experience"])
    for item in c["experience"]:
        story.append(entry(item, width))

    story += section(c["labels"]["projects"])
    for item in c["projects"]:
        story.append(entry(item, width))

    story += section(c["labels"]["education"])
    for item in c["education"]:
        story.append(entry(item, width))

    story += section(c["labels"]["recognition"])
    story.append(bullets(c["recognition"]))

    story += section(c["labels"]["certifications"])
    story.append(bullets(c["certifications"]))

    story += section(c["labels"]["community"])
    story.append(bullets(c["community"]))

    story += section(c["labels"]["skills"])
    story.append(bullets([f"<b>{k}:</b> {v}" for k, v in c["skills"]]))

    doc.build(story)
    return out


if __name__ == "__main__":
    register_fonts()
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    for lang in CONTENT:
        print("OK", build(lang))
