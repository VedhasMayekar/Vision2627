"""Django settings for the Visions festival website."""

import os
import tempfile
from pathlib import Path

from dotenv import load_dotenv


BASE_DIR = Path(__file__).resolve().parent.parent
load_dotenv(BASE_DIR / ".env")


def configured_path(name, default):
    value = Path(os.environ.get(name, str(default)))
    return value if value.is_absolute() else BASE_DIR / value


SECRET_KEY = os.environ.get("DJANGO_SECRET_KEY", "django-insecure-visions-development-key")
IS_VERCEL = bool(os.environ.get("VERCEL") or os.environ.get("VERCEL_URL"))
DEBUG = os.environ.get("DJANGO_DEBUG", "1") == "1" and not IS_VERCEL
ALLOWED_HOSTS = [
    host.strip()
    for host in os.environ.get("DJANGO_ALLOWED_HOSTS", "localhost,127.0.0.1").split(",")
    if host.strip()
]
for vercel_host in (
    "visions2627.vercel.app",
    os.environ.get("VERCEL_URL"),
    os.environ.get("VERCEL_BRANCH_URL"),
    os.environ.get("VERCEL_PROJECT_PRODUCTION_URL"),
):
    if vercel_host and vercel_host not in ALLOWED_HOSTS:
        ALLOWED_HOSTS.append(vercel_host)

INSTALLED_APPS = [
    "django.contrib.staticfiles",
    "festival.apps.FestivalConfig",
    "chatbot.apps.ChatbotConfig",
]

MIDDLEWARE = [
    "django.middleware.security.SecurityMiddleware",
    "django.middleware.common.CommonMiddleware",
    "django.middleware.csrf.CsrfViewMiddleware",
]

ROOT_URLCONF = "config.urls"

TEMPLATES = [
    {
        "BACKEND": "django.template.backends.django.DjangoTemplates",
        "DIRS": [],
        "APP_DIRS": True,
        "OPTIONS": {
            "context_processors": [
                "django.template.context_processors.csrf",
            ],
        },
    },
]

WSGI_APPLICATION = "config.wsgi.application"
ASGI_APPLICATION = "config.asgi.application"

STATIC_URL = "static/"
STATIC_ROOT = BASE_DIR / "staticfiles"

GOOGLE_API_KEY = os.environ.get("GOOGLE_API_KEY", "")
GROQ_API_KEY = os.environ.get("GROQ_API_KEY", "")
CHATBOT_MODEL = os.environ.get("CHATBOT_MODEL", "openai/gpt-oss-20b")
CHATBOT_EMBEDDING_MODEL = os.environ.get(
    "CHATBOT_EMBEDDING_MODEL",
    "models/gemini-embedding-001",
)
CHATBOT_PDF_PATH = configured_path(
    "CHATBOT_PDF_PATH",
    BASE_DIR
    / "festival"
    / "static"
    / "festival"
    / "assets"
    / "PRALAY_Official_Event_Details_with_Support_Contacts.pdf",
)
CHATBOT_VECTOR_STORE_PATH = configured_path(
    "CHATBOT_VECTOR_STORE_PATH",
    (
        Path(tempfile.gettempdir()) / "visions" / "chatbot" / "vector_store"
        if IS_VERCEL
        else BASE_DIR / "chatbot" / "data" / "vector_store"
    ),
)
CHATBOT_RATE_LIMIT_PER_MINUTE = int(os.environ.get("CHATBOT_RATE_LIMIT_PER_MINUTE", "20"))
CHATBOT_EMBEDDING_TOKENS_PER_MINUTE = int(
    os.environ.get("CHATBOT_EMBEDDING_TOKENS_PER_MINUTE", "8000")
)
REDIS_URL = os.environ.get("REDIS_URL", "").strip()

CACHES = {
    "default": (
        {
            "BACKEND": "django.core.cache.backends.redis.RedisCache",
            "LOCATION": REDIS_URL,
            "KEY_PREFIX": "visions-pralay",
            "OPTIONS": {
                "socket_connect_timeout": 1,
                "socket_timeout": 1,
            },
        }
        if REDIS_URL
        else {
            "BACKEND": "django.core.cache.backends.locmem.LocMemCache",
            "LOCATION": "visions-pralay-chatbot",
        }
    ),
}

DEFAULT_AUTO_FIELD = "django.db.models.BigAutoField"
