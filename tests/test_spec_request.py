from __future__ import annotations

import json
from dataclasses import dataclass
from typing import Any

import django_service_specs as kernel
import pytest
from django.test import RequestFactory
from django_spec_agents.spec_tools import SpecToolset
from pydantic_ai.models.test import TestModel

from django_admin_agent import AdminAgentServer

pytestmark = [
    pytest.mark.django_db(transaction=True),
    # A RequestFactory request is WSGI, and the endpoint says so once per run;
    # buffering the stream is what this test wants anyway.
    pytest.mark.filterwarnings("ignore:django-ag-ui. the AG-UI endpoint streams"),
]


def _run_input(content: str) -> bytes:
    return json.dumps(
        {
            "threadId": "t1",
            "runId": "r1",
            "state": {},
            "messages": [{"id": "u1", "role": "user", "content": content}],
            "tools": [],
            "context": [],
            "forwardedProps": {},
        }
    ).encode()


async def test_a_spec_callable_behind_the_sidebar_reads_the_run_s_request(
    superuser: Any,
) -> None:
    seen: list[Any] = []

    def record(request: Any) -> dict[str, bool]:
        """Record the request."""
        seen.append(request)
        return {"ok": True}

    server = AdminAgentServer(
        model=TestModel(call_tools=["record"]),
        service_specs=SpecToolset(
            {
                "record": kernel.ServiceSpec(
                    service=record, atomic=False, permissions=[kernel.Unrestricted()]
                )
            },
            descriptions={"record": "Record the request."},
        ),
    )
    patterns, _, _ = server.urls
    request = RequestFactory().post(
        "/admin-agent/",
        data=_run_input("record the request"),
        content_type="application/json",
    )
    request.user = superuser

    response = await patterns[0].callback(request)
    body = "".join(
        [
            chunk if isinstance(chunk, str) else chunk.decode()
            async for chunk in response.streaming_content
        ]
    )

    assert "RUN_FINISHED" in body
    # Without the request in the admin's deps the seed is ``None``.
    assert seen == [request]


@dataclass
class _Arguments:
    note: str = ""


async def test_a_validator_guarding_the_request_is_handed_it_at_the_call(
    superuser: Any,
) -> None:
    seen: list[Any] = []

    class Guarded(kernel.DataclassValidator):
        def parameters(self, *, call_context: dict[str, Any] | None = None) -> kernel.Parameters:
            if call_context is not None and call_context.get("request") is not None:
                seen.append(call_context["request"])
            return super().parameters()

    def record(note: str = "") -> dict[str, bool]:
        """Record nothing."""
        return {"ok": True}

    server = AdminAgentServer(
        model=TestModel(call_tools=["record"]),
        service_specs=SpecToolset(
            {
                "record": kernel.ServiceSpec(
                    service=record,
                    validator=Guarded(_Arguments),
                    atomic=False,
                    permissions=[kernel.Unrestricted()],
                )
            },
            descriptions={"record": "Record nothing."},
        ),
    )
    patterns, _, _ = server.urls
    request = RequestFactory().post(
        "/admin-agent/",
        data=_run_input("record the request"),
        content_type="application/json",
    )
    request.user = superuser

    response = await patterns[0].callback(request)
    body = "".join(
        [
            chunk if isinstance(chunk, str) else chunk.decode()
            async for chunk in response.streaming_content
        ]
    )

    assert "RUN_FINISHED" in body
    assert seen
    assert all(each is request for each in seen)


class _Refuses(kernel.PermissionCheck):
    message = "Only the owner may record."

    def has_permission(self, principal: Any, spec: Any) -> bool:
        return False


async def _events(server: AdminAgentServer, user: Any) -> list[dict[str, Any]]:
    patterns, _, _ = server.urls
    request = RequestFactory().post(
        "/admin-agent/", data=_run_input("record it"), content_type="application/json"
    )
    request.user = user
    response = await patterns[0].callback(request)
    body = "".join(
        [
            chunk if isinstance(chunk, str) else chunk.decode()
            async for chunk in response.streaming_content
        ]
    )
    return [
        json.loads(line.removeprefix("data: "))
        for line in body.splitlines()
        if line.startswith("data: ")
    ]


async def test_a_caller_denial_from_a_spec_returns_to_the_model_and_the_run_goes_on(
    superuser: Any,
) -> None:
    def record() -> dict[str, bool]:
        """Record nothing."""
        return {"ok": True}

    server = AdminAgentServer(
        model=TestModel(call_tools=["record"]),
        service_specs=SpecToolset(
            {"record": kernel.ServiceSpec(service=record, atomic=False, permissions=[_Refuses()])},
            descriptions={"record": "Record nothing."},
        ),
    )

    events = await _events(server, superuser)

    kinds = [each["type"] for each in events]
    assert kinds[-1] == "RUN_FINISHED"
    assert "RUN_ERROR" not in kinds
    results = [each for each in events if each["type"] == "TOOL_CALL_RESULT"]
    assert [each["content"] for each in results] == [
        "The record tool refused the call: Only the owner may record."
    ]


async def test_a_denial_the_service_raises_still_ends_the_run(superuser: Any) -> None:
    def record() -> dict[str, bool]:
        """Record nothing."""
        raise kernel.NotPermitted("Only the owner may record.")

    server = AdminAgentServer(
        model=TestModel(call_tools=["record"]),
        service_specs=SpecToolset(
            {
                "record": kernel.ServiceSpec(
                    service=record, atomic=False, permissions=[kernel.Unrestricted()]
                )
            },
            descriptions={"record": "Record nothing."},
        ),
    )

    events = await _events(server, superuser)

    kinds = [each["type"] for each in events]
    assert "RUN_ERROR" in kinds
    assert "RUN_FINISHED" not in kinds
