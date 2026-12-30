from __future__ import annotations

import json
from collections.abc import AsyncIterator
from typing import Any

from pydantic_ai.messages import ModelMessage, ToolReturnPart, UserPromptPart
from pydantic_ai.models.function import AgentInfo, DeltaToolCall, DeltaToolCalls, FunctionModel

NEW_HEADING = "Authors, drawn again"
NOT_OFFERED = "I cannot update this widget."
NOT_UPDATED = "Nothing was updated."
UPDATED = "The widget is updated."

_CALL_IDS = {"query_model": "read-1", "render_a2ui": "draw-1"}
_QUERY = {"app_label": "testapp", "model": "Author", "fields": ["name"]}


def updating_model(names: str, offered: list[list[str]] | None = None) -> FunctionModel:
    """Update the widget asked about, else draw. Goes by the answers: a resume has other tools."""
    surface = {
        "surfaceId": "authors",
        "components": [
            {"id": "root", "component": "Column", "children": ["heading", "names"]},
            {"id": "heading", "component": "Text", "text": NEW_HEADING},
            {"id": "names", "component": "Text", "text": {"@path": "/names"}},
        ],
        "data": {"names": names},
    }

    async def stream(
        messages: list[ModelMessage], info: AgentInfo
    ) -> AsyncIterator[str | DeltaToolCalls]:
        tools = [tool.name for tool in info.function_tools]
        if offered is not None:
            offered.append(tools)
        answers = _answers(messages)
        about_a_widget = "read_widget" in answers or (not answers and "read_widget" in tools)
        steps: dict[str, dict[str, Any]] = {"query_model": _QUERY, "render_a2ui": surface}
        if about_a_widget:
            steps = {"read_widget": {}} | steps | {"update_widget": {}}
        waiting = [name for name in steps if name not in answers]
        if not waiting:
            yield UPDATED if isinstance(answers.get("update_widget"), dict) else NOT_UPDATED
            return
        (name, *_) = waiting
        arguments = steps[name]
        if name == "update_widget":
            if name not in tools:
                yield NOT_OFFERED
                return
            read = answers["read_widget"]
            arguments = {
                "widget_id": read["id"],
                "version": read["version"],
                "scope": read["scope"],
            }
        call_id = _CALL_IDS.get(name, name)
        yield {0: DeltaToolCall(name, json.dumps(arguments), tool_call_id=call_id)}

    return FunctionModel(stream_function=stream)


def _answers(messages: list[ModelMessage]) -> dict[str, Any]:
    """What each tool answered since the person last wrote."""
    answers: dict[str, Any] = {}
    for part in (part for message in messages for part in message.parts):
        if isinstance(part, UserPromptPart):
            answers = {}
        elif isinstance(part, ToolReturnPart):
            answers[part.tool_name] = part.content
    return answers
