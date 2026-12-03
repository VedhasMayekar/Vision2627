import asyncio
import json
import tempfile
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import patch

from django.core.cache import cache
from django.test import AsyncClient, SimpleTestCase, override_settings
from django.urls import reverse
from groq import APIError as GroqAPIError
from langchain_core.documents import Document
from redis.exceptions import RedisError

from .exceptions import ChatbotProviderError
from .services import (
    NO_MATCH_ANSWER,
    _copy_packaged_index,
    _index_identity,
    _bm25_search,
    _build_bm25_index,
    _clean_answer,
    _query_with_history,
    _retrieve_context,
    generate_answer,
    generate_answer_stream,
)


def _read_stream_events(response):
    body = b"".join(response.streaming_content).decode("utf-8")
    return [
        json.loads(line[5:].strip())
        for line in body.splitlines()
        if line.startswith("data:")
    ]


class ChatbotApiTests(SimpleTestCase):
    def setUp(self):
        cache.clear()

    @override_settings(GROQ_API_KEY="test-groq-key", GOOGLE_API_KEY="test-google-key")
    @patch(
        "chatbot.views.generate_answer_stream",
        return_value=iter(
            [
                {"type": "status", "text": "Thinking about your question…"},
                {"type": "token", "text": "TĀLAM costs ₹100 per participant [PDF p. 25]."},
                {"type": "done", "text": "TĀLAM costs ₹100 per participant [PDF p. 25]."},
            ]
        ),
    )
    def test_chat_streams_cited_answer(self, generate_answer_stream):
        response = self.client.post(
            reverse("chatbot:chat"),
            data=json.dumps({"message": "What is the TĀLAM fee?", "history": []}),
            content_type="application/json",
        )

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response["Content-Type"], "text/event-stream")
        self.assertIn("no-transform", response["Cache-Control"])
        self.assertEqual(
            _read_stream_events(response)[-1],
            {
                "type": "done",
                "text": "TĀLAM costs ₹100 per participant [PDF p. 25].",
            },
        )
        generate_answer_stream.assert_called_once_with("What is the TĀLAM fee?", [])

    @override_settings(GROQ_API_KEY="test-groq-key", GOOGLE_API_KEY="test-google-key")
    @patch(
        "chatbot.views.generate_answer_stream",
        return_value=iter(
            [
                {"type": "status", "text": "Thinking about your question…"},
                {"type": "done", "text": "TĀLAM costs ₹100 per participant [PDF p. 25]."},
            ]
        ),
    )
    def test_asgi_chat_streams_events_asynchronously(self, generate_answer_stream):
        async def post_and_read():
            response = await AsyncClient().post(
                reverse("chatbot:chat"),
                data=json.dumps({"message": "What is the TĀLAM fee?", "history": []}),
                content_type="application/json",
            )
            events = []
            async for part in response.streaming_content:
                events.extend(
                    json.loads(line[5:].strip())
                    for line in part.decode("utf-8").splitlines()
                    if line.startswith("data:")
                )
            return response, events

        response, events = asyncio.run(post_and_read())

        self.assertEqual(response.status_code, 200)
        self.assertEqual(
            events[-1],
            {"type": "done", "text": "TĀLAM costs ₹100 per participant [PDF p. 25]."},
        )
        generate_answer_stream.assert_called_once_with("What is the TĀLAM fee?", [])

    def test_answer_formatting_preserves_pdf_citations(self):
        answer = "## Fees\n**TĀLAM** costs ₹100 [PDF p. 25].\n- Solo entry"

        self.assertEqual(
            _clean_answer(answer),
            "Fees\nTĀLAM costs ₹100 [PDF p. 25].\n• Solo entry",
        )

    def test_hybrid_keyword_search_finds_exact_event_names(self):
        documents = [
            Document(page_content="The TĀLAM event fee is ₹100.", metadata={"page": 24}),
            Document(page_content="The NIRVANA event is a music competition.", metadata={"page": 8}),
        ]
        results = _bm25_search(_build_bm25_index(documents), "TĀLAM fee", limit=2)

        self.assertEqual(results[0][0].metadata["page"], 24)

    def test_low_relevance_semantic_match_is_not_treated_as_grounded(self):
        irrelevant = Document(
            page_content="The event takes place in the auditorium.",
            metadata={"page": 2},
        )
        vector_store = SimpleNamespace(
            similarity_search_by_vector_with_relevance_scores=lambda _vector, k: [
                (irrelevant, 0.1)
            ]
        )
        embeddings = SimpleNamespace(embed_query=lambda _query: [0.0, 1.0])

        documents, confident = _retrieve_context(
            vector_store,
            _build_bm25_index([irrelevant]),
            embeddings,
            "What is the underwater robotics schedule?",
        )

        self.assertEqual(documents, [irrelevant])
        self.assertFalse(confident)

    def test_packaged_index_copies_to_a_cold_runtime_directory(self):
        identity = _index_identity()
        with tempfile.TemporaryDirectory() as temp_dir:
            destination = Path(temp_dir) / identity
            _copy_packaged_index(identity, destination)
            manifest = json.loads((destination / "manifest.json").read_text(encoding="utf-8"))

        self.assertEqual(manifest["identity"], identity)
        self.assertEqual(manifest["chunks"], 74)

    def test_follow_up_retrieval_query_includes_previous_user_question(self):
        query = _query_with_history(
            "What about the fee?",
            [{"role": "user", "content": "What is the TĀLAM event?"}],
        )

        self.assertEqual(query, "What is the TĀLAM event?\nWhat about the fee?")

    def test_chat_requires_a_valid_json_object(self):
        response = self.client.post(
            reverse("chatbot:chat"),
            data="{",
            content_type="application/json",
        )

        self.assertEqual(response.status_code, 400)
        self.assertIn("valid JSON", response.json()["error"])

    @override_settings(GROQ_API_KEY="", GOOGLE_API_KEY="test-google-key")
    def test_chat_reports_missing_groq_api_key(self):
        response = self.client.post(
            reverse("chatbot:chat"),
            data=json.dumps({"message": "List event categories"}),
            content_type="application/json",
        )

        self.assertEqual(response.status_code, 503)
        self.assertIn("GROQ_API_KEY", response.json()["error"])

    @override_settings(
        IS_VERCEL=True,
        REDIS_URL="",
        GROQ_API_KEY="test-groq-key",
        GOOGLE_API_KEY="test-google-key",
    )
    def test_vercel_chat_requires_shared_redis_cache(self):
        response = self.client.post(
            reverse("chatbot:chat"),
            data=json.dumps({"message": "List event categories"}),
            content_type="application/json",
        )

        self.assertEqual(response.status_code, 503)
        self.assertIn("REDIS_URL", response.json()["error"])

    @override_settings(
        GROQ_API_KEY="test-groq-key",
        GOOGLE_API_KEY="test-google-key",
        CHATBOT_RATE_LIMIT_PER_MINUTE=1,
    )
    @patch(
        "chatbot.views.generate_answer_stream",
        return_value=iter([{"type": "done", "text": "Event answer [PDF p. 1]."}]),
    )
    def test_rate_limit_is_enforced_after_one_request(self, generate_answer_stream):
        payload = json.dumps({"message": "List event categories"})
        first = self.client.post(
            reverse("chatbot:chat"),
            data=payload,
            content_type="application/json",
        )
        second = self.client.post(
            reverse("chatbot:chat"),
            data=payload,
            content_type="application/json",
        )

        self.assertEqual(first.status_code, 200)
        self.assertEqual(second.status_code, 429)
        generate_answer_stream.assert_not_called()

    @override_settings(GROQ_API_KEY="test-groq-key", GOOGLE_API_KEY="test-google-key")
    @patch("chatbot.views.cache.incr", side_effect=RedisError("unavailable"))
    def test_shared_rate_limit_cache_failure_returns_service_unavailable(self, _incr):
        response = self.client.post(
            reverse("chatbot:chat"),
            data=json.dumps({"message": "List event categories"}),
            content_type="application/json",
        )

        self.assertEqual(response.status_code, 503)
        self.assertIn("shared chatbot service", response.json()["error"])

    @override_settings(GROQ_API_KEY="test-groq-key", GOOGLE_API_KEY="test-google-key")
    @patch(
        "chatbot.views.generate_answer_stream",
        side_effect=ChatbotProviderError("The configured Groq model is unavailable."),
    )
    def test_chat_stream_reports_provider_failure(self, generate_answer_stream):
        response = self.client.post(
            reverse("chatbot:chat"),
            data=json.dumps({"message": "What is the TĀLAM fee?"}),
            content_type="application/json",
        )

        self.assertEqual(response.status_code, 200)
        self.assertEqual(
            _read_stream_events(response),
            [{"type": "error", "error": "The configured Groq model is unavailable."}],
        )
        generate_answer_stream.assert_called_once()

    @override_settings(GROQ_API_KEY="test-groq-key", GOOGLE_API_KEY="test-google-key")
    @patch("chatbot.views.generate_answer_stream")
    def test_chat_stream_reports_unexpected_failure(self, generate_answer_stream):
        def broken_stream(message, history):
            yield {"type": "status", "text": "Thinking about your question…"}
            raise RuntimeError("unexpected stream failure")

        generate_answer_stream.side_effect = broken_stream
        with self.assertLogs("chatbot.views", level="ERROR"):
            response = self.client.post(
                reverse("chatbot:chat"),
                data=json.dumps({"message": "Show event categories"}),
                content_type="application/json",
            )
            events = _read_stream_events(response)

        self.assertEqual(response.status_code, 200)
        self.assertEqual(
            events,
            [
                {"type": "status", "text": "Thinking about your question…"},
                {
                    "type": "error",
                    "error": "An unexpected error occurred while generating the answer. Please try again.",
                },
            ],
        )
        generate_answer_stream.assert_called_once()


class ChatbotServiceTests(SimpleTestCase):
    def setUp(self):
        cache.clear()

    def test_streams_grounded_answer_and_preserves_citations(self):
        document = Document(
            page_content="TĀLAM costs ₹100 per participant.",
            metadata={"page": 24},
        )
        model = SimpleNamespace(
            stream=lambda _messages: iter(
                [
                    SimpleNamespace(
                        content="## Fees\n**TĀLAM** costs ₹100 per participant [PDF p. 25]."
                    )
                ]
            )
        )
        with (
            patch("chatbot.services._index_identity", return_value="test-index"),
            patch(
                "chatbot.services._resolve_context",
                return_value=([document], True),
            ),
            patch("chatbot.services._get_chat_model", return_value=model),
        ):
            events = list(generate_answer_stream("What is the TĀLAM fee?", []))

        self.assertEqual(
            [event["type"] for event in events],
            ["status", "status", "status", "token", "done"],
        )
        self.assertEqual(
            events[-1],
            {
                "type": "done",
                "text": "Fees\nTĀLAM costs ₹100 per participant [PDF p. 25].",
            },
        )

    def test_low_confidence_retrieval_uses_grounded_fallback_without_llm(self):
        with (
            patch("chatbot.services._index_identity", return_value="test-index"),
            patch("chatbot.services._resolve_context", return_value=([], False)),
            patch("chatbot.services._get_chat_model") as get_chat_model,
        ):
            events = list(generate_answer_stream("Unrelated question", []))

        self.assertEqual(events[-1], {"type": "done", "text": NO_MATCH_ANSWER})
        get_chat_model.assert_not_called()

    def test_repeated_question_uses_shared_answer_cache(self):
        document = Document(page_content="Known fact.", metadata={"page": 0})
        model = SimpleNamespace(
            stream=lambda _messages: iter([SimpleNamespace(content="Known fact [PDF p. 1].")])
        )
        with (
            patch("chatbot.services._index_identity", return_value="test-index"),
            patch(
                "chatbot.services._resolve_context",
                return_value=([document], True),
            ) as resolve_context,
            patch("chatbot.services._get_chat_model", return_value=model) as get_chat_model,
        ):
            first = list(generate_answer_stream("Tell me a known fact", []))
            second = list(generate_answer_stream("Tell me a known fact", []))

        self.assertEqual(first[-1], second[-1])
        self.assertEqual(second[-1]["text"], "Known fact [PDF p. 1].")
        self.assertEqual(resolve_context.call_count, 1)
        self.assertEqual(get_chat_model.call_count, 1)

    def test_generate_answer_converts_groq_api_errors(self):
        document = Document(page_content="Known fact.", metadata={"page": 0})

        def raise_provider_error(_messages):
            raise GroqAPIError(
                "deadline expired",
                request=SimpleNamespace(),
                body={"error": {"code": 504, "message": "deadline expired"}},
            )

        model = SimpleNamespace(invoke=raise_provider_error)
        with (
            patch("chatbot.services._index_identity", return_value="test-index"),
            patch(
                "chatbot.services._resolve_context",
                return_value=([document], True),
            ),
            patch("chatbot.services._get_chat_model", return_value=model),
        ):
            with self.assertRaisesRegex(
                ChatbotProviderError,
                "temporarily unavailable or timed out",
            ):
                generate_answer("Tell me a known fact", [])
