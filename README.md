# SIES Visions 2026–27 — Pralay

The original single-page Visions website is served as a Django project. Its HTML
template, stylesheet, and vanilla JavaScript modules live in the `festival` app.

## Requirements

- Python 3.10 or newer
- pip
- Internet access for the existing Google Fonts and Three.js r128 CDN assets

## Windows setup

Open PowerShell in this project folder and create/activate a virtual environment:

```powershell
py -m venv .venv
.\.venv\Scripts\Activate.ps1
```

Install the project dependency:

```powershell
python -m pip install --upgrade pip
python -m pip install -r requirements.txt
```

Start the development server:

```powershell
python manage.py runserver
```

Open <http://127.0.0.1:8000/>. Django serves app static files automatically
with `DEBUG=True`.

## Static assets

Place the corresponding source files in `festival/static/festival/assets/`.
The available branding files are in `festival/static/festival/assets/logos/`.
Keep event banners in
`assets/events/`, explore photography in `assets/explore/`, tale photography in
`assets/tale/`, sponsor logos in `assets/sponsors/`, team photographs in
`assets/team/`, and reserve `assets/models/`, `assets/videos/`, and
`assets/documents/` for those media types.

The current source bundle includes the three logo files only. The page retains
its existing missing-image behavior for banner, sponsor, and photography slots.
JavaScript asset URLs are built from the static root emitted by Django in the
template, so the app does not depend on a deployment-specific URL prefix.

The optional theme video URL and brochure PDF setting are in
`festival/static/festival/js/config.js`. The brochure button continues to show
the in-page rules when no brochure file is configured.
