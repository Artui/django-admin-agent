from __future__ import annotations

import json
from collections.abc import AsyncIterator
from typing import Any

from pydantic_ai.messages import (
    ModelMessage,
    ModelResponse,
    ToolCallPart,
    ToolReturnPart,
    UserPromptPart,
)
from pydantic_ai.models.function import AgentInfo, DeltaToolCall, DeltaToolCalls, FunctionModel

SURFACE_TITLE = "Authors in this admin"
DRAWN_REPLY = "Here it is."
PLAIN_REPLY = "I can only write here."
REMOTE_IMAGE = "http://images.example.test/pixel.svg?about=ada"
OWN_IMAGE = "/static/admin/img/icon-yes.svg"

_QUERY = {"app_label": "testapp", "model": "Author", "fields": ["name"]}
_AUTHORS = {
    "surfaceId": "authors",
    "components": [
        {"id": "root", "component": "Card", "child": "body"},
        {"id": "body", "component": "Column", "children": ["title", "names"]},
        {"id": "title", "component": "Text", "text": f"## {SURFACE_TITLE}"},
        {"id": "names", "component": "Text", "text": {"@path": "/names"}},
    ],
    "data": {"names": "Ada Lovelace"},
}
_IMAGES = {
    "surfaceId": "images",
    "components": [
        {"id": "root", "component": "Column", "children": ["remote", "bound", "own"]},
        {"id": "remote", "component": "Image", "url": REMOTE_IMAGE},
        {"id": "bound", "component": "Image", "url": {"@path": "/url"}},
        {"id": "own", "component": "Image", "url": OWN_IMAGE},
    ],
    "data": {"url": f"{REMOTE_IMAGE}&bound"},
}


def _turn(messages: list[ModelMessage]) -> tuple[str, int]:
    """The last thing the person wrote, and how many tools have answered since."""
    text, answered = "", 0
    for part in (part for message in messages for part in message.parts):
        if isinstance(part, UserPromptPart) and isinstance(part.content, str):
            text, answered = part.content, 0
        answered += isinstance(part, ToolReturnPart)
    return text, answered


async def _stream(
    messages: list[ModelMessage], info: AgentInfo
) -> AsyncIterator[str | DeltaToolCalls]:
    text, answered = _turn(messages)
    if "render_a2ui" not in {tool.name for tool in info.function_tools}:
        yield PLAIN_REPLY
        return
    calls: list[tuple[str, dict[str, Any]]] = {
        "draw the authors": [("query_model", _QUERY), ("render_a2ui", _AUTHORS)],
        "draw the images": [("render_a2ui", _IMAGES)],
    }[text]
    if answered == len(calls):
        yield DRAWN_REPLY
        return
    name, arguments = calls[answered]
    yield {0: DeltaToolCall(name=name, json_args=json.dumps(arguments))}


async def _recipe(messages: list[ModelMessage], info: AgentInfo) -> ModelResponse:
    """The model a live save asks how to read the names again."""
    names = {"pointer": "/names", "calls": ["c1"], "expr": '$join([calls.c1.name], ", ")'}
    draft = {"paths": [names], "parameters": [], "arguments": []}
    return ModelResponse([ToolCallPart("try_recipe", draft)])


drawing_model = FunctionModel(stream_function=_stream)
recipe_model = FunctionModel(_recipe, model_name="recipes")
