from __future__ import annotations

from collections.abc import AsyncIterator

from django.contrib import admin
from django.test import override_settings
from django.urls import path
from django_spec_agents.contrib.store.default_conversation_store import DefaultConversationStore
from pydantic_ai.messages import ModelMessage
from pydantic_ai.models.function import AgentInfo, FunctionModel

from django_admin_agent import AdminAgentServer


async def _stream(messages: list[ModelMessage], info: AgentInfo) -> AsyncIterator[str]:
    """Say back each line the server told the agent of a mention."""
    lines = (info.instructions or "").splitlines()
    told = [line for line in lines if line.startswith("- @") or "not permitted" in line]
    yield f"Told {len(told)}: {' '.join(told)}"


# The list is read when the server is built, so it is set here and not in a test.
with override_settings(DJANGO_ADMIN_AGENT={"MENTION_MODELS": ["testapp.Author", "testapp.Book"]}):
    _server = AdminAgentServer(
        model=FunctionModel(stream_function=_stream),
        conversation_store=DefaultConversationStore(),
    )

urlpatterns = [path("admin/", admin.site.urls), path("admin-agent/", _server.urls)]
