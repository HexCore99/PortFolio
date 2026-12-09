# Resume

The download linked from the hero and contact section is `static/resume/Siabul-Hassan-Resume.pdf`. The browser preview uses a lossless WebP with a PNG fallback.

To update the résumé, install Poppler and put its `pdftoppm` command on your PATH. Edit `scripts/build_resume.py` and run:

```sh
python -m pip install reportlab pypdf Pillow
python scripts/build_resume.py
```

The generator validates the one-page PDF and creates both previews from it. Inspect the rendered page, then rebuild the website. The previous `/siabul-hassan-resume.pdf` download remains available for existing links.

Content uses the portfolio's project descriptions and details supplied by Siabul. CGPA is shown as 3.90 without an unconfirmed grading scale. Employment history is omitted because no professional experience was reported. Review the trimester and expected graduation date when updating.
