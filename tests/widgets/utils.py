from __future__ import annotations

import json
import re
from typing import Any

from asgiref.sync import sync_to_async
from django.http import HttpResponseBase
from django.test import AsyncClient
from django.urls import reverse
from django_ag_ui import A2UI_SCHEMA_CONTEXT_DESCRIPTION, ToolGuardConfig, build_ag_ui_config
from django_ag_ui.widgets import WidgetMount
from django_spec_agents.contrib.store.default_step_store import DefaultStepStore
from django_spec_agents.widgets.recipe import RecipeEvaluator
from pydantic_ai.messages import ModelMessage, ModelResponse, ToolCallPart, ToolReturnPart
from pydantic_ai.models.function import AgentInfo, DeltaToolCall, FunctionModel

from django_admin_agent import AdminAgentServer
from tests.testapp.models import Widget, WidgetPin

EVALUATOR = RecipeEvaluator()
QUERY = {"app_label": "testapp", "model": "Author", "fields": ["name"]}
NAMES = '$join([calls.c1.name], ", ")'
_TEXT = {"type": "object", "properties": {"component": {"const": "Text"}, "text": {}}}
_COLUMN = {"type": "object", "properties": {"component": {"const": "Column"}, "children": {}}}
_CATALOG = {
    "catalogId": "https://example.com/catalog.json",
    "protocolVersion": "1.0",
    "components": {
        "Text": _TEXT | {"required": ["component", "text"]},
        "Column": _COLUMN | {"required": ["component", "children"]},
    },
}


def chatting(value: str, query: dict[str, Any]) -> FunctionModel:
    """The chat's model: it calls ``query_model``, then draws a surface that shows ``value``."""
    surface = {
        "surfaceId": "authors",
        "components": [{"id": "root", "component": "Text", "text": {"@path": "/names"}}],
        "data": {"names": value},
    }
    calls = [("query_model", query, "read-1"), ("render_a2ui", surface, "draw-1")]

    async def stream(messages: list[ModelMessage], info: AgentInfo) -> Any:
        made = sum(isinstance(part, ToolReturnPart) for m in messages for part in m.parts)
        if made == len(calls):
            yield "Here it is."
            return
        name, arguments, call_id = calls[made]
        yield {0: DeltaToolCall(name, json.dumps(arguments), tool_call_id=call_id)}

    return FunctionModel(stream_function=stream)


def compiling(**paths: str) -> FunctionModel:
    """The model that writes a recipe: every draft computes ``paths`` the same way."""

    async def answer(messages: list[ModelMessage], info: AgentInfo) -> ModelResponse:
        drafted = [
            {"pointer": f"/{at}", "calls": sorted(set(re.findall(r"c\d+", expr))), "expr": expr}
            for at, expr in paths.items()
        ]
        draft = {"paths": drafted, "parameters": [], "arguments": []}
        return ModelResponse([ToolCallPart("try_recipe", draft)])

    return FunctionModel(answer, model_name="compiler")


def serving(
    value: str = "",
    *,
    registry: Any = None,
    guard: ToolGuardConfig | None = None,
    query: dict[str, Any] = QUERY,
    names: str = NAMES,
    model: FunctionModel | None = None,
    **mount: Any,
) -> AdminAgentServer:
    """The admin's mount with saved widgets on, and ``mount`` passed to its ``WidgetMount``."""
    return AdminAgentServer(
        registry,
        model=model or chatting(value, query),
        config=build_ag_ui_config(
            a2ui_enabled=True,
            widget_compiler_model=compiling(names=names),
            tool_guard=guard,
        ),
        step_store=DefaultStepStore,
        widgets=WidgetMount(model=Widget, pins=WidgetPin, evaluator=EVALUATOR, **mount),
    )


async def signed_in(user: Any) -> AsyncClient:
    client = AsyncClient()
    await sync_to_async(client.force_login)(user)
    return client


async def send(
    client: AsyncClient, method: str, name: str, *args: Any, body: Any = None
) -> HttpResponseBase:
    """One request to the mount's route ``name``, with a JSON body unless it is a read."""
    sent = {} if method in ("get", "delete") else {"data": body or {}}
    return await getattr(client, method)(
        reverse(f"admin_agent:{name}", args=args), content_type="application/json", **sent
    )


async def ask(
    client: AsyncClient, context: str, value: Any, thread: str = "t1", draws: bool = False
) -> str:
    """The frames of one chat run; without ``draws``, the agent has no tool to draw with."""
    entries = {context: value} | ({A2UI_SCHEMA_CONTEXT_DESCRIPTION: _CATALOG} if draws else {})
    body = {
        "threadId": thread,
        "runId": f"{thread}-r1",
        "state": {},
        "messages": [{"id": "u1", "role": "user", "content": "Who are the authors?"}],
        "tools": [],
        "context": [{"description": at, "value": json.dumps(each)} for at, each in entries.items()],
        "forwardedProps": {},
    }
    return await _frames(await send(client, "post", "endpoint", body=body))


async def approve(client: AsyncClient, call_id: str, thread: str) -> str:
    """Approve the call that ``ask``'s run waits on, from a page that sends nothing else."""
    body = {
        "threadId": thread,
        "runId": f"{thread}-r2",
        "state": {},
        "messages": [],
        "tools": [],
        "context": [],
        "forwardedProps": {},
        "resume": [
            {
                "interruptId": f"int-{call_id}",
                "status": "resolved",
                "payload": {"approved": True},
            }
        ],
    }
    return await _frames(await send(client, "post", "resume", f"{thread}-r1", body=body))


async def _frames(response: Any) -> str:
    return "".join([chunk.decode() async for chunk in response.streaming_content])


async def chat(client: AsyncClient) -> None:
    """One run whose surface can then be saved."""
    frames = await ask(client, A2UI_SCHEMA_CONTEXT_DESCRIPTION, _CATALOG)
    assert "a2ui-surface-draw-1" in frames and "RUN_FINISHED" in frames, frames


async def save(client: AsyncClient, **changed: Any) -> Any:
    """Ask to save the surface ``chat`` drew."""
    asked = {
        "threadId": "t1",
        "messageId": "a2ui-surface-draw-1",
        "title": "Authors",
        "scope": "personal",
        "timezone": "UTC",
    }
    return await send(client, "post", "widgets", body=asked | changed)
