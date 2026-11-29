import asyncio
import json
from types import SimpleNamespace
from unittest.mock import patch

from django.core.cache import cache
from django.test import AsyncClient, SimpleTestCase, override_settings
from django.urls import reverse
from groq import APIError as GroqAPIError
from langgraph.errors import GraphRecursionError

from .exceptions import ChatbotProviderError, ChatbotSetupError
from .services import (
    GRAPH_RECURSION_LIMIT,
    _clean_answer,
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

    @override_settings(GROQ_API_KEY="test-groq-key")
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

    @override_settings(GROQ_API_KEY="test-groq-key")
    @patch(
        "chatbot.views.generate_answer_stream",
        return_value=iter(
            [
                {"type": "status", "text": "Thinking about your question…"},
                {"type": "done", "text": "TĀLAM costs ₹100 per participant."},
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

    @override_settings(GROQ_API_KEY="")
    def test_chat_reports_missing_groq_api_key(self):
        response = self.client.post(
            reverse("chatbot:chat"),
            data=json.dumps({"message": "List event categories"}),
            content_type="application/json",
        )

        self.assertEqual(response.status_code, 503)
        self.assertIn("GROQ_API_KEY", response.json()["error"])

    @override_settings(GROQ_API_KEY="test-groq-key")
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

    @override_settings(GROQ_API_KEY="test-groq-key")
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
        self.assertEqual(
            graph.stream.call_args.kwargs["config"]["recursion_limit"],
            GRAPH_RECURSION_LIMIT,
        )

    @patch("chatbot.services._get_vector_store")
    @patch("chatbot.services._get_agent")
    def test_generate_answer_stream_reports_graph_recursion_limit(
        self,
        get_agent,
        get_vector_store,
    ):
        graph = get_agent.return_value
        graph.stream.side_effect = GraphRecursionError("recursion limit reached")

        with self.assertRaisesRegex(ChatbotSetupError, "too many steps"):
            list(generate_answer_stream("Show event categories", []))

        self.assertEqual(
            graph.stream.call_args.kwargs["config"]["recursion_limit"],
            GRAPH_RECURSION_LIMIT,
        )
        get_vector_store.assert_called_once_with()
        get_agent.assert_called_once_with(get_vector_store.return_value)

    @patch("chatbot.services._get_vector_store")
    @patch("chatbot.services._get_agent")
    def test_generate_answer_converts_groq_api_errors(self, get_agent, get_vector_store):
        graph = get_agent.return_value
        graph.invoke.side_effect = GroqAPIError(
            "deadline expired",
            request=SimpleNamespace(),
            body={"error": {"code": 504, "message": "deadline expired"}},
        )

        with self.assertRaisesRegex(ChatbotProviderError, "temporarily unavailable or timed out"):
            generate_answer("What is the TĀLAM fee?", [])

        get_vector_store.assert_called_once_with()
        get_agent.assert_called_once_with(get_vector_store.return_value)
        self.assertEqual(
            graph.invoke.call_args.kwargs["config"]["recursion_limit"],
            GRAPH_RECURSION_LIMIT,
        )
