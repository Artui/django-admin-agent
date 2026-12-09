from __future__ import annotations

import json
from collections.abc import AsyncIterator
from typing import Any

import pytest
from django.test import RequestFactory
from django_spec_agents.guides import Guide
from pydantic_ai.messages import ModelMessage
from pydantic_ai.models.function import AgentInfo, FunctionModel

from django_admin_agent import AdminAgentServer
from django_admin_agent.admin.build_route_map import build_route_map
from django_admin_agent.admin_client_tools import ADMIN_CLIENT_TOOLS

pytestmark = [
    pytest.mark.django_db(transaction=True),
    pytest.mark.filterwarnings("ignore:django-ag-ui. the AG-UI endpoint streams"),
]

_CHANGELIST = "Read the changelist with `get_changelist_state`"
_CHANGE_FORM = "Read the form with `get_form_state`"


class _Scripted:
    def __init__(self) -> None:
        self.instructions: list[str] = []

    async def __call__(self, messages: list[ModelMessage], info: AgentInfo) -> AsyncIterator[str]:
        self.instructions.append(info.instructions or "")
        yield "Done."


def _body(route_id: str | None, tools: frozenset[str] = ADMIN_CLIENT_TOOLS) -> bytes:
    place: dict[str, Any] = {"label": "authors", "href": "/admin/testapp/author/"}
    if route_id is not None:
        place["route_id"] = route_id
    return json.dumps(
        {
            "threadId": "t1",
            "runId": "r1",
            "state": {},
            "messages": [{"id": "u1", "role": "user", "content": "Do it."}],
            "tools": [
                {"name": name, "description": name, "parameters": {"type": "object"}}
                for name in sorted(tools)
            ],
            "context": [{"description": "place", "value": json.dumps(place)}],
            "forwardedProps": {},
        }
    ).encode()


async def _run(user: Any, body: bytes, **kwargs: Any) -> tuple[str, str]:
    scripted = _Scripted()
    server = AdminAgentServer(model=FunctionModel(stream_function=scripted), **kwargs)
    patterns, _, _ = server.urls
    request = RequestFactory().post("/admin-agent/", data=body, content_type="application/json")
    request.user = user
    response = await patterns[0].callback(request)
    chunks = [c if isinstance(c, str) else c.decode() async for c in response.streaming_content]
    return scripted.instructions[0], "".join(chunks)


def _route(suffix: str) -> str:
    return next(r["id"] for r in build_route_map() if r["id"].endswith(suffix))


def _offered(stream: str) -> list[str]:
    for line in stream.splitlines():
        if line.startswith("data:") and "ag_ui.guides_offered" in line:
            return json.loads(line.removeprefix("data:"))["value"]["names"]
    return []


async def test_a_changelist_route_loads_the_changelist_guide(superuser: Any) -> None:
    instructions, stream = await _run(superuser, _body(_route(".changelist")))
    assert _CHANGELIST in instructions
    assert _CHANGE_FORM not in instructions
    assert "admin-changelist" in _offered(stream)


@pytest.mark.parametrize("suffix", [".add", ".change"])
async def test_an_add_or_change_route_loads_the_form_guide(superuser: Any, suffix: str) -> None:
    instructions, _ = await _run(superuser, _body(_route(suffix)))
    assert _CHANGE_FORM in instructions
    assert _CHANGELIST not in instructions


async def test_no_route_claim_loads_no_bundled_guide(superuser: Any) -> None:
    instructions, _ = await _run(superuser, _body(None))
    assert _CHANGELIST not in instructions
    assert _CHANGE_FORM not in instructions


async def test_a_sidebar_without_the_admin_tools_is_offered_neither(superuser: Any) -> None:
    instructions, stream = await _run(superuser, _body(_route(".changelist"), frozenset()))
    assert _CHANGELIST not in instructions
    assert _offered(stream) == []


async def test_a_host_guide_of_the_same_name_replaces_the_bundled_one(superuser: Any) -> None:
    host = Guide(
        "admin-changelist",
        "Ours.",
        "Always group rows by owner.",
        routes=("*.*.changelist",),
        auto_load=True,
    )
    instructions, stream = await _run(superuser, _body(_route(".changelist")), guides=[host])
    assert "Always group rows by owner." in instructions
    assert _CHANGELIST not in instructions
    assert _offered(stream) == ["admin-changelist"]


async def test_a_host_guide_of_another_name_comes_first_beside_the_bundled(
    superuser: Any,
) -> None:
    host = Guide("ours", "Ours.", "Mind the archive.", routes=("*.*.changelist",), auto_load=True)
    instructions, stream = await _run(superuser, _body(_route(".changelist")), guides=[host])
    assert instructions.index("Mind the archive.") < instructions.index(_CHANGELIST)
    assert _offered(stream) == ["ours", "admin-changelist"]


async def test_bundled_guides_off_offers_only_the_host_s(superuser: Any) -> None:
    host = Guide("ours", "Ours.", "Mind the archive.", routes=("*.*.changelist",), auto_load=True)
    instructions, stream = await _run(
        superuser, _body(_route(".changelist")), guides=[host], bundled_guides=False
    )
    assert "Mind the archive." in instructions
    assert _CHANGELIST not in instructions
    assert _offered(stream) == ["ours"]
