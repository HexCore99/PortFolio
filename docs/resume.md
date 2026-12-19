# Resume

The download linked from the hero and contact section is `static/resume/Siabul-Hassan-Resume.pdf`. The browser preview uses a lossless WebP with a PNG fallback.

To update the résumé, edit `scripts/build_resume.py` and run these commands.

```sh
python -m pip install reportlab pypdf Pillow pypdfium2
python scripts/build_resume.py
```

The generator uses Poppler if `pdftoppm` is on your PATH and pypdfium2 otherwise. It validates the one-page PDF and creates both previews from it. Inspect the rendered page, then rebuild the website. The previous `/siabul-hassan-resume.pdf` download receives the same PDF.

Content uses the portfolio's project descriptions and details supplied by Siabul. The current CGPA is 3.91/4.00 in the 10th trimester, with expected graduation in January-February 2028. Experience covers the undergraduate assistant role at United International University. The selected projects target general software engineering internships and appear in this order: HexNotch, QuickJudge, Taskora, Event Ticket Booking Platform, WhoLocks, and HexSolve. Review the academic details and project links when updating.
