import json
from types import SimpleNamespace
from unittest.mock import patch

from django.core.cache import cache
from django.test import SimpleTestCase, override_settings
from django.urls import reverse
from google.genai.errors import APIError as GoogleAPIError

from .exceptions import ChatbotProviderError
from .services import _clean_answer, generate_answer, generate_answer_stream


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

    @override_settings(GOOGLE_API_KEY="test-google-key")
    @patch(
        "chatbot.views.generate_answer_stream",
        return_value=iter(
            [
                {"type": "status", "text": "Thinking about your question…"},
                {"type": "token", "text": "TĀLAM costs ₹100 per participant."},
                {"type": "done", "text": "TĀLAM costs ₹100 per participant."},
            ]
        ),
    )
    def test_chat_streams_agent_answer(self, generate_answer_stream):
        response = self.client.post(
            reverse("chatbot:chat"),
            data=json.dumps({"message": "What is the TĀLAM fee?", "history": []}),
            content_type="application/json",
        )

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response["Content-Type"], "text/event-stream")
        self.assertEqual(
            _read_stream_events(response)[-1],
            {"type": "done", "text": "TĀLAM costs ₹100 per participant."},
        )
        generate_answer_stream.assert_called_once_with("What is the TĀLAM fee?", [])

    def test_answer_formatting_removes_markdown_and_pdf_citations(self):
        answer = "## Fees\n**TĀLAM** costs ₹100 [PDF p. 25].\n- Solo entry"

        self.assertEqual(
            _clean_answer(answer),
            "Fees\nTĀLAM costs ₹100.\n• Solo entry",
        )

    def test_chat_requires_a_valid_json_object(self):
        response = self.client.post(
            reverse("chatbot:chat"),
            data="{",
            content_type="application/json",
        )

        self.assertEqual(response.status_code, 400)
        self.assertIn("valid JSON", response.json()["error"])

    @override_settings(GOOGLE_API_KEY="")
    def test_chat_reports_missing_google_api_key(self):
        response = self.client.post(
            reverse("chatbot:chat"),
            data=json.dumps({"message": "List event categories"}),
            content_type="application/json",
        )

        self.assertEqual(response.status_code, 503)
        self.assertIn("GOOGLE_API_KEY", response.json()["error"])

    @override_settings(GOOGLE_API_KEY="test-google-key")
    @patch(
        "chatbot.views.generate_answer_stream",
        side_effect=ChatbotProviderError("The configured Gemini model is unavailable."),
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
            [{"type": "error", "error": "The configured Gemini model is unavailable."}],
        )
        generate_answer_stream.assert_called_once()

    @patch("chatbot.services._get_vector_store")
    @patch("chatbot.services._get_agent")
    def test_generate_answer_stream_emits_status_tokens_and_clean_final_answer(
        self,
        get_agent,
        get_vector_store,
    ):
        graph = get_agent.return_value
        graph.stream.return_value = iter(
            [
                (
                    SimpleNamespace(
                        content="",
                        tool_call_chunks=[{"name": "search_pralay_pdf"}],
                    ),
                    {"langgraph_node": "agent"},
                ),
                (
                    SimpleNamespace(content="## Fees\n**TĀLAM** costs ₹100 [PDF p. 25]."),
                    {"langgraph_node": "agent"},
                ),
            ]
        )

        events = list(generate_answer_stream("What is the TĀLAM fee?", []))

        self.assertEqual([event["type"] for event in events], [
            "status",
            "status",
            "status",
            "token",
            "done",
        ])
        self.assertEqual(events[-1], {"type": "done", "text": "Fees\nTĀLAM costs ₹100."})
        get_vector_store.assert_called_once_with()
        get_agent.assert_called_once_with(get_vector_store.return_value)

    @patch("chatbot.services._get_vector_store")
    @patch("chatbot.services._get_agent")
    def test_generate_answer_converts_google_api_errors(self, get_agent, get_vector_store):
        graph = get_agent.return_value
        graph.invoke.side_effect = GoogleAPIError(
            504,
            {"error": {"code": 504, "status": "DEADLINE_EXCEEDED", "message": "deadline expired"}},
        )

        with self.assertRaisesRegex(ChatbotProviderError, "temporarily unavailable or timed out"):
            generate_answer("What is the TĀLAM fee?", [])

        get_vector_store.assert_called_once_with()
        get_agent.assert_called_once_with(get_vector_store.return_value)
