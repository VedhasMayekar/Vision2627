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

## Vercel deployment

The Django settings allow Vercel's exact deployment, branch, and production
hostnames from `VERCEL_URL`, `VERCEL_BRANCH_URL`, and
`VERCEL_PROJECT_PRODUCTION_URL`, along with `visions2627.vercel.app`. Django
debug mode is disabled on Vercel. For a custom domain not included in those
values, set `DJANGO_ALLOWED_HOSTS` to a comma-separated list of hostnames in the
Vercel project environment.

## Event chatbot

The chatbot is a dedicated Django app using LangChain, LangGraph, Groq, and a
local Chroma index built from the official event PDF. Groq provides chat
generation; Gemini is used only for PDF embeddings.

1. The default PDF location is
   `festival/static/festival/assets/PRALAY_Official_Event_Details_with_Support_Contacts.pdf`.
   Set `CHATBOT_PDF_PATH` in `.env` if you put it elsewhere.
2. Copy `.env.example` to `.env` and set `GROQ_API_KEY` for chat generation and
   `GOOGLE_API_KEY` for PDF indexing. Never put real keys in `.env.example`.
3. Install dependencies with `python -m pip install -r requirements.txt`.
4. Build the local PDF index with `python manage.py index_pralay_pdf`.
5. Start Django with `python manage.py runserver`.

The keys are used only by the Django server. The index build uses Gemini
embeddings and is persisted under `chatbot/data/vector_store/`. To store the
index elsewhere, set `CHATBOT_VECTOR_STORE_PATH` in `.env`. The chat model
defaults to `openai/gpt-oss-20b`; `CHATBOT_MODEL` and
`CHATBOT_EMBEDDING_MODEL` can override the model names. Embedding batches are
throttled conservatively for Google's free-tier quota; adjust
`CHATBOT_EMBEDDING_TOKENS_PER_MINUTE` only if your Google project has a
different limit. Chat requests use a 30-second Groq timeout; transient provider
failures are reported as temporary service errors instead of leaving the
request hanging.

On Vercel, the index is built under the writable system temporary directory
because the deployed application directory is read-only. Vercel's temporary
storage is ephemeral, so the index may need to be rebuilt after a cold start.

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
