from __future__ import annotations

import json
from collections.abc import AsyncIterator
from typing import Any

import pytest
from django.core.exceptions import ImproperlyConfigured
from django.http import HttpRequest
from django.test import RequestFactory
from django_spec_agents import AgentDeps
from django_spec_agents.contrib.store.default_conversation_store import DefaultConversationStore
from django_spec_agents.contrib.store.default_run_store import DefaultRunStore
from django_spec_agents.contrib.store.default_step_store import DefaultStepStore
from django_spec_agents.routines import ROUTINE_AUTHORING_TOOLS
from pydantic_ai.messages import ModelMessage
from pydantic_ai.models.function import AgentInfo, DeltaToolCall, FunctionModel

from django_admin_agent import AdminAgentServer
from tests.testapp.models import Routine

pytestmark = [
    pytest.mark.django_db(transaction=True),
    pytest.mark.filterwarnings("ignore:django-ag-ui. the AG-UI endpoint streams"),
]

_DRAFT = {
    "name": "Overdue books",
    "prompt": "Tell me what is overdue.",
    "schedule": {"kind": "weekly", "weekdays": [0], "at": "08:00"},
    "timezone": "UTC",
}


class _Writes:
    """Records the tools it is offered, and calls `create_routine` when it is one of them."""

    def __init__(self) -> None:
        self.offered: set[str] = set()

    async def __call__(
        self, messages: list[ModelMessage], info: AgentInfo
    ) -> AsyncIterator[str | dict[int, DeltaToolCall]]:
        self.offered = {tool.name for tool in info.function_tools}
        if "create_routine" in self.offered:
            yield {0: DeltaToolCall("create_routine", json.dumps(_DRAFT), tool_call_id="c1")}
        else:
            yield "Done."


async def _run(user: Any, **kwargs: Any) -> tuple[set[str], str]:
    model = _Writes()
    server = AdminAgentServer(
        model=FunctionModel(stream_function=model),
        id="helper",
        routine_model=Routine,
        conversation_store=DefaultConversationStore(),
        run_store=DefaultRunStore(),
        step_store=DefaultStepStore,
        **kwargs,
    )
    body = {
        "threadId": "t1",
        "runId": "r1",
        "state": {},
        "messages": [
            {"id": "u1", "role": "user", "content": "Every Monday at 8, tell me what is overdue."}
        ],
        "tools": [],
        "context": [],
        "forwardedProps": {},
    }
    request = RequestFactory().post("/", data=json.dumps(body), content_type="application/json")
    request.user = user
    response = await server.urls[0][0].callback(request)
    chunks = [c if isinstance(c, str) else c.decode() async for c in response.streaming_content]
    return model.offered, "".join(chunks)


async def test_the_agent_is_offered_the_routine_tools_and_a_write_waits_for_an_answer(
    superuser: Any,
) -> None:
    offered, stream = await _run(superuser, routine_authoring=True)
    assert offered >= ROUTINE_AUTHORING_TOOLS
    assert '"outcome":{"type":"interrupt"' in stream
    assert not await Routine.objects.aexists()


async def test_the_agent_has_no_routine_tools_unless_asked_for(superuser: Any) -> None:
    offered, _ = await _run(superuser)
    assert not ROUTINE_AUTHORING_TOOLS & offered


async def test_a_deps_factory_that_drops_the_request_is_refused(superuser: Any) -> None:
    def bare(request: HttpRequest) -> AgentDeps:
        return AgentDeps(user=request.user)

    with pytest.raises(ImproperlyConfigured, match="deps_factory"):
        await _run(superuser, routine_authoring=True, deps_factory=bare)
