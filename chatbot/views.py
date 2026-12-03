import hashlib
import json
import logging
import time

from asgiref.sync import sync_to_async
from django.conf import settings
from django.core.cache import cache
from django.core.handlers.asgi import ASGIRequest
from django.http import JsonResponse, StreamingHttpResponse
from django.views.decorators.csrf import csrf_protect
from django.views.decorators.http import require_POST
from redis.exceptions import RedisError

from .exceptions import ChatbotProviderError, ChatbotSetupError
from .services import generate_answer_stream


logger = logging.getLogger(__name__)
MAX_REQUEST_BYTES = 65_536
MAX_MESSAGE_LENGTH = 2_000
MAX_HISTORY_ITEMS = 12
MAX_HISTORY_MESSAGE_LENGTH = 4_000


def _rate_limit_key(request):
    address = request.META.get("REMOTE_ADDR", "unknown")
    digest = hashlib.sha256(address.encode("utf-8")).hexdigest()[:32]
    return f"pralay-chat:{digest}"


def _is_rate_limited(request):
    window = int(time.time() // 60)
    key = f"{_rate_limit_key(request)}:{window}"
    try:
        cache.add(key, 0, timeout=120)
        count = cache.incr(key)
        cache.touch(key, timeout=120)
    except RedisError as error:
        logger.exception("Chatbot shared rate-limit cache is unavailable.")
        raise ChatbotSetupError(
            "The shared chatbot service is temporarily unavailable. Please try again shortly."
        ) from error
    return count > settings.CHATBOT_RATE_LIMIT_PER_MINUTE


def _parse_history(value):
    if value is None:
        return []
    if not isinstance(value, list) or len(value) > MAX_HISTORY_ITEMS:
        raise ValueError("Conversation history must contain no more than 12 messages.")

    history = []
    for item in value:
        if not isinstance(item, dict):
            raise ValueError("Each conversation message must include a role and content.")
        role = item.get("role")
        content = item.get("content")
        if role not in {"user", "assistant"} or not isinstance(content, str):
            raise ValueError("Conversation history may contain only user and assistant messages.")
        content = content.strip()
        if not content or len(content) > MAX_HISTORY_MESSAGE_LENGTH:
            raise ValueError("Each conversation message must be between 1 and 4000 characters.")
        history.append({"role": role, "content": content})
    return history


def _encode_event(event):
    return f"event: {event['type']}\ndata: {json.dumps(event, ensure_ascii=False)}\n\n"


def _stream_chat(message, history):
    stream_started = time.perf_counter()
    first_token_logged = False
    try:
        for event in generate_answer_stream(message, history):
            if event["type"] == "token" and not first_token_logged:
                first_token_logged = True
                logger.info(
                    "chatbot_timing stage=api_first_token duration_ms=%.1f",
                    (time.perf_counter() - stream_started) * 1000,
                )
            if event["type"] in {"done", "error"}:
                logger.info(
                    "chatbot_timing stage=api_stream_complete duration_ms=%.1f result=%s",
                    (time.perf_counter() - stream_started) * 1000,
                    event["type"],
                )
            yield _encode_event(event)
    except ChatbotProviderError as error:
        logger.warning("Chatbot provider request failed: %s", error)
        yield _encode_event({"type": "error", "error": str(error)})
    except ChatbotSetupError as error:
        logger.warning("Chatbot setup is incomplete: %s", error)
        yield _encode_event({"type": "error", "error": str(error)})
    except Exception:
        logger.exception("Unexpected chatbot stream failure.")
        yield _encode_event(
            {
                "type": "error",
                "error": "An unexpected error occurred while generating the answer. Please try again.",
            }
        )


async def _async_stream_chat(message, history):
    stream = _stream_chat(message, history)
    sentinel = object()
    next_event = sync_to_async(lambda: next(stream, sentinel), thread_sensitive=True)
    while True:
        event = await next_event()
        if event is sentinel:
            break
        yield event


@require_POST
@csrf_protect
def chat(request):
    request_started = time.perf_counter()
    if len(request.body) > MAX_REQUEST_BYTES:
        return JsonResponse({"error": "The request is too large."}, status=413)
    if request.content_type != "application/json":
        return JsonResponse({"error": "Send the request as application/json."}, status=415)

    try:
        payload = json.loads(request.body.decode("utf-8"))
    except (UnicodeDecodeError, json.JSONDecodeError):
        return JsonResponse({"error": "The request body must be valid JSON."}, status=400)
    if not isinstance(payload, dict):
        return JsonResponse({"error": "The request body must be a JSON object."}, status=400)

    message = payload.get("message")
    if not isinstance(message, str) or not message.strip():
        return JsonResponse({"error": "Enter a message to continue."}, status=400)
    message = message.strip()
    if len(message) > MAX_MESSAGE_LENGTH:
        return JsonResponse({"error": "Messages must be 2000 characters or fewer."}, status=400)

    try:
        history = _parse_history(payload.get("history"))
    except ValueError as error:
        return JsonResponse({"error": str(error)}, status=400)

    if settings.IS_VERCEL and not settings.REDIS_URL:
        return JsonResponse(
            {"error": "The chatbot requires REDIS_URL to be configured for shared production caching."},
            status=503,
        )
    if not settings.GOOGLE_API_KEY:
        return JsonResponse(
            {"error": "The chatbot is not configured yet. Add GOOGLE_API_KEY for PDF search."},
            status=503,
        )
    if not settings.GROQ_API_KEY:
        return JsonResponse(
            {"error": "The chatbot is not configured yet. Add GROQ_API_KEY for answer generation."},
            status=503,
        )

    try:
        rate_limited = _is_rate_limited(request)
    except ChatbotSetupError as error:
        return JsonResponse({"error": str(error)}, status=503)
    if rate_limited:
        return JsonResponse(
            {"error": "You have sent too many messages. Please wait a minute and try again."},
            status=429,
        )

    stream = (
        _async_stream_chat(message, history)
        if isinstance(request, ASGIRequest)
        else _stream_chat(message, history)
    )
    logger.info(
        "chatbot_timing stage=api_validation duration_ms=%.1f",
        (time.perf_counter() - request_started) * 1000,
    )
    response = StreamingHttpResponse(stream, content_type="text/event-stream")
    response["Cache-Control"] = "no-cache, no-store, no-transform"
    response["X-Accel-Buffering"] = "no"
    return response
