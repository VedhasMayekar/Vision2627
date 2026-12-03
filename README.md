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

The chatbot is a dedicated Django app using Groq for streamed answer generation,
Gemini for query embeddings, and a bundled Chroma index plus lightweight BM25
keyword retrieval for the official event PDF.

1. The default PDF location is
   `festival/static/festival/assets/PRALAY_Official_Event_Details_with_Support_Contacts.pdf`.
   Set `CHATBOT_PDF_PATH` in `.env` if you put it elsewhere.
2. Copy `.env.example` to `.env` and set `GROQ_API_KEY` for chat generation and
   `GOOGLE_API_KEY` for PDF indexing. Never put real keys in `.env.example`.
3. Install dependencies with `python -m pip install -r requirements.txt`.
4. Build or refresh the PDF index with `python manage.py index_pralay_pdf`.
5. Start Django with `python manage.py runserver`.

The keys are used only by the Django server. The generated index and manifest
are stored under `chatbot/data/vector_store/` and are included in deployments.
When the official PDF or embedding model changes, rebuild the index locally and
deploy the updated index files. To use a different local index location, set
`CHATBOT_VECTOR_STORE_PATH` in `.env`. The chat model defaults to
`openai/gpt-oss-20b`; `CHATBOT_MODEL` and `CHATBOT_EMBEDDING_MODEL` can override
the model names. Index-time embedding batches are throttled conservatively for
Google's free-tier quota; adjust `CHATBOT_EMBEDDING_TOKENS_PER_MINUTE` only if
your Google project has a different limit.

Set `REDIS_URL` to an Upstash Redis connection URL in Vercel's production
environment. Redis provides shared answer/retrieval caching and atomic
rate-limiting across serverless instances. The chatbot endpoint deliberately
returns a configuration error on Vercel if `REDIS_URL` is missing rather than
falling back to per-instance memory. Local development uses Django's in-memory
cache when `REDIS_URL` is not set. Vercel copies the packaged index to its
writable temporary directory once per cold instance; requests do not parse or
re-embed the PDF. Chat generation uses a 15-second provider timeout and one
provider retry. Logs report PDF fingerprinting, index loading, embedding,
retrieval, first-token, and total-stream timings without logging prompts or
conversation contents.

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
