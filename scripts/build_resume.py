"""Generate the public resume and browser previews. Requires ReportLab, pypdf, Pillow and Poppler or pypdfium2."""

from pathlib import Path
from shutil import copyfile, which
from subprocess import run

from PIL import Image
from pypdf import PdfReader
from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import (
    HRFlowable,
    KeepTogether,
    Paragraph,
    SimpleDocTemplate,
)

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "output/pdf/siabul-hassan-resume.pdf"
PUBLIC = ROOT / "static/resume/Siabul-Hassan-Resume.pdf"
PREVIEW = PUBLIC.with_suffix(".png")
OUTPUT.parent.mkdir(parents=True, exist_ok=True)
INK = colors.HexColor("#172b40")
TEXT = colors.HexColor("#28333e")
MUTED = colors.HexColor("#536171")
styles = {
    "name": ParagraphStyle(
        "name",
        fontName="Helvetica-Bold",
        fontSize=26,
        leading=30,
        textColor=INK,
        spaceAfter=5,
    ),
    "role": ParagraphStyle(
        "role",
        fontName="Helvetica",
        fontSize=11,
        leading=15,
        textColor=INK,
        spaceAfter=7,
    ),
    "contact": ParagraphStyle(
        "contact", fontName="Helvetica", fontSize=9, leading=13, textColor=MUTED
    ),
    "body": ParagraphStyle(
        "body",
        fontName="Helvetica",
        fontSize=10,
        leading=14,
        textColor=TEXT,
        spaceAfter=3,
    ),
    "section": ParagraphStyle(
        "section",
        fontName="Helvetica-Bold",
        fontSize=10,
        leading=14,
        textColor=INK,
        spaceBefore=9,
        spaceAfter=4,
    ),
    "project": ParagraphStyle(
        "project",
        fontName="Helvetica-Bold",
        fontSize=10.5,
        leading=15,
        textColor=INK,
        spaceBefore=6,
        spaceAfter=2,
    ),
    "meta": ParagraphStyle(
        "meta",
        fontName="Helvetica",
        fontSize=9,
        leading=12.5,
        textColor=MUTED,
        spaceAfter=3,
    ),
    "bullet": ParagraphStyle(
        "bullet",
        fontName="Helvetica",
        fontSize=10,
        leading=14,
        textColor=TEXT,
        leftIndent=10,
        firstLineIndent=-8,
        spaceAfter=2,
    ),
}


def p(text, style="body"):
    return Paragraph(text, styles[style])


def section(title):
    return [
        p(title.upper(), "section"),
        HRFlowable(
            width="100%", thickness=0.5, color=colors.HexColor("#b6c0c9"), spaceAfter=6
        ),
    ]


def project(title, repo, stack, bullets, url=None, display_url=None):
    project_url = url or f"https://github.com/HexCore99/{repo}"
    project_display = display_url or f"github.com/HexCore99/{repo}"
    return KeepTogether(
        [
            p(
                f'{title} <font name="Helvetica" size="8.5" color="#536171"> | <link href="{project_url}">{project_display}</link></font>',
                "project",
            ),
            p(stack, "meta"),
            *[p("- " + line, "bullet") for line in bullets],
        ]
    )


story = [
    p("Siabul Hassan", "name"),
    p("Software Developer | Desktop / Systems &amp; Full-Stack", "role"),
    p(
        'Tongi, Dhaka, Bangladesh | <link href="tel:+8801572923076">+880 1572-923076</link> | <link href="mailto:siabulhassan@gmail.com">siabulhassan@gmail.com</link>',
        "contact",
    ),
    p(
        '<link href="https://github.com/HexCore99/">github.com/HexCore99</link> | <link href="https://www.linkedin.com/in/siabul-hassan/">linkedin.com/in/siabul-hassan</link> | Portfolio: <link href="https://siabulhassan.com/">siabulhassan.com</link>',
        "contact",
    ),
    *section("Education"),
    p("<b>B.Sc. in Computer Science &amp; Engineering</b> | United International University"),
    p("Aug 2023 - Expected January-February 2028 | 10th Trimester | <b>CGPA:</b> 3.91/4.00"),
    p("Awarded multiple 25% and 50% scholarships."),
    *section("Experience"),
    p("<b>Undergraduate Assistant</b> | United International University"),
    p("Mentored approximately 80 students across two trimesters in Data Structures and Algorithms I and II. Helped students trace C and C++ programs, debug implementations and solve problems."),
    *section("Technical skills"),
    p("<b>Languages:</b> Rust, TypeScript, JavaScript, Python, C, C++, Java"),
    p("<b>Desktop and graphics:</b> GPUI, Tauri 2, raylib"),
    p("<b>Frontend:</b> React, SvelteKit, Next.js, Vite, Tailwind CSS, Zustand, React Router"),
    p("<b>Backend and data:</b> Express.js, Flask, PostgreSQL, MySQL, SQLite, REST APIs, JWT"),
    *section("Top projects"),
    project(
        'HexNotch | <link href="https://siabulhassan.com/hexnotch/">Product site</link>',
        "hexnotch",
        "Rust / GPUI / Windows APIs / SQLite",
        [
            "Built and shipped a Windows 11 overlay that expands from a clock to show file search, clipboard history, media controls and a drag-and-drop file shelf.",
            "Indexed files in the background, tracked file changes and connected playback controls to Windows media sessions.",
        ],
    ),
    project(
        "QuickJudge",
        "QuickJudge",
        "React / Express / MySQL / JWT",
        ["Developed an online judge with contest submissions, leaderboards and separate student and admin workflows."],
    ),
    project(
        "Taskora",
        "Taskora",
        "Tauri 2 / Rust / React / SQLite / Zustand",
        ["Built a desktop Kanban app that stores projects, boards and tasks locally in SQLite through a Rust backend."],
    ),
    project(
        "Event Ticket Booking Platform",
        "Event-Ticket-Booking-Platform",
        "TypeScript / Express.js / PostgreSQL / REST APIs / JWT",
        ["Implemented event and booking management with JWT authentication, role-based authorization for attendees and organizers, and seat tracking for reservations and cancellations."],
    ),
    project(
        "WhoLocks",
        "wholocks",
        "Rust / GPUI / Windows",
        ["Built a utility that identifies processes locking files or folders from File Explorer or the command line."],
    ),
    project(
        "HexSolve",
        "hexcore99.github.io",
        "C / C++ / Java",
        ["Organized programming solutions by topic, from sorting and recursion to linked lists and graphs."],
        url="https://hexcore99.github.io/",
        display_url="hexcore99.github.io",
    ),
]
doc = SimpleDocTemplate(
    str(OUTPUT),
    pagesize=A4,
    rightMargin=43,
    leftMargin=43,
    topMargin=35,
    bottomMargin=34,
    title="Siabul Hassan - Resume",
    author="Siabul Hassan",
    subject="Desktop, systems and full-stack software development",
)
doc.build(story)
reader = PdfReader(OUTPUT)
assert len(reader.pages) == 1, f"Expected one page, got {len(reader.pages)}"
text = reader.pages[0].extract_text()
for required in [
    "Siabul Hassan",
    "3.91/4.00",
    "10th Trimester",
    "Expected January-February 2028",
    "Undergraduate Assistant",
    "PostgreSQL",
    "1572-923076",
    "siabulhassan.com",
]:
    assert required in text, required
project_titles = ["HexNotch", "QuickJudge", "Taskora", "Event Ticket Booking Platform", "WhoLocks", "HexSolve"]
positions = [text.index(title) for title in project_titles]
assert positions == sorted(positions), "Unexpected project order"
assert "Neural Movie Recommender" not in text
preview = OUTPUT.with_suffix(".png")
if which("pdftoppm"):
    run(
        ["pdftoppm", "-scale-to", "2200", "-singlefile", "-png", str(OUTPUT), str(preview.with_suffix(""))],
        check=True,
    )
else:
    import pypdfium2 as pdfium

    with pdfium.PdfDocument(OUTPUT) as pdf:
        page = pdf[0]
        page.render(scale=2200 / page.get_height()).to_pil().save(preview)
with Image.open(preview) as image:
    image.save(PUBLIC.with_suffix(".webp"), lossless=True, method=6)
copyfile(preview, PREVIEW)
copyfile(OUTPUT, PUBLIC)
copyfile(OUTPUT, ROOT / 'static/siabul-hassan-resume.pdf')
print(f"Created one-page resume: {OUTPUT} ({OUTPUT.stat().st_size:,} bytes)")
print(f"Public copy: {PUBLIC}")
