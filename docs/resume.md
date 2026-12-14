# Resume

The download linked from the hero and contact section is `static/resume/Siabul-Hassan-Resume.pdf`. The browser preview uses a lossless WebP with a PNG fallback.

To update the résumé, edit `scripts/build_resume.py` and run these commands.

```sh
python -m pip install reportlab pypdf Pillow pypdfium2
python scripts/build_resume.py
```

The generator uses Poppler if `pdftoppm` is on your PATH and pypdfium2 otherwise. It validates the one-page PDF and creates both previews from it. Inspect the rendered page, then rebuild the website. The previous `/siabul-hassan-resume.pdf` download receives the same PDF.

Content uses the portfolio's project descriptions and details supplied by Siabul. CGPA is shown as 3.90 without an unconfirmed grading scale. Experience covers the undergraduate assistant role at United International University. Review the trimester and expected graduation date when updating.
