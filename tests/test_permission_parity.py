from __future__ import annotations

import json
from contextvars import ContextVar
from typing import Any, NamedTuple

import pytest
from asgiref.sync import sync_to_async
from django.contrib import admin
from django.core.exceptions import PermissionDenied
from django.urls import path
from django_ag_ui import ToolFailureConfig, ToolRegistry, build_ag_ui_config, tool
from django_service_specs import ServiceSpec, Unrestricted
from django_spec_agents.spec_tools import SpecToolset
from django_spec_mcp import MCPServer
from pydantic_ai.messages import ModelMessage, ToolReturnPart
from pydantic_ai.models.function import AgentInfo, DeltaToolCall, FunctionModel

from django_admin_agent import AdminAgentServer
from django_admin_agent.tools.admin_queryset import admin_queryset
from django_admin_agent.tools.build_admin_deps import build_admin_deps
from django_admin_agent.tools.shell.count_model import count_model
from django_admin_agent.tools.utils import ACTING_REQUEST
from tests.conftest import request_for
from tests.testapp.models import Author, Book
from tests.widgets.utils import ask, serving, signed_in

pytestmark = pytest.mark.django_db


class _Run(NamedTuple):
    frames: str
    read: list[ToolReturnPart]


def _view(server: AdminAgentServer) -> Any:
    patterns, _, _ = server.urls
    return patterns[0].callback


def test_the_run_hook_binds_the_acting_request_and_builds_the_default_deps(
    superuser: Any,
) -> None:
    request = request_for(superuser)

    deps = build_admin_deps(request)

    assert ACTING_REQUEST.get() is request
    assert deps.user is superuser
    assert deps.ip_address == request.META.get("REMOTE_ADDR")
    # django-ag-ui's default carries the request here for the spec toolset.
    assert deps.call_context == {"request": request}


def test_a_projects_own_deps_factory_still_gets_the_binding(superuser: Any) -> None:
    """Otherwise passing ``deps_factory=`` would quietly switch the gate off."""
    sentinel = object()
    request = request_for(superuser)

    deps = build_admin_deps(request, factory=lambda _request: sentinel)

    assert deps is sentinel
    assert ACTING_REQUEST.get() is request


def test_the_mounted_endpoint_binds_the_request_the_transport_hands_it(
    superuser: Any,
) -> None:
    """Through the transport's own dispatch, not our factory called directly."""
    Author.objects.create(name="Bea")
    request = request_for(superuser)

    deps = _view(AdminAgentServer())._build_deps(request)

    assert deps.user is superuser
    assert deps.call_context["request"] is request
    assert count_model("testapp", "Author") == 1


def test_a_staff_user_without_permissions_gets_nothing_through_the_endpoint(
    make_staff_user: Any,
) -> None:
    """The finding's scenario, driven the way a request drives it."""
    Author.objects.create(name="Bea")
    user = make_staff_user("support")

    _view(AdminAgentServer())._build_deps(request_for(user))

    with pytest.raises(PermissionDenied, match="not readable by this user"):
        count_model("testapp", "Author")


async def _run(
    settings: Any, user: Any, tool: str, asked: dict[str, Any], serve: Any = serving
) -> _Run:
    """One chat through the mounted endpoint, whose model calls ``tool`` once and then answers."""
    read: list[ToolReturnPart] = []

    async def stream(messages: list[ModelMessage], info: AgentInfo) -> Any:
        read.extend(part for part in messages[-1].parts if isinstance(part, ToolReturnPart))
        if read:
            yield "Another way, then."
        else:
            yield {0: DeltaToolCall(tool, json.dumps(asked), tool_call_id="c1")}

    server = serve(model=FunctionModel(stream_function=stream))
    settings.ROOT_URLCONF = (path("admin-agent/", server.urls),)
    return _Run(await ask(await signed_in(user), "page", "books"), read)


@pytest.mark.django_db(transaction=True)
@pytest.mark.parametrize(
    ("tool", "asked"),
    [
        ("get_model_instance", {"pk": 1}),
        ("query_model", {}),
        ("count_model", {}),
        ("inspect_model_schema", {}),
        ("inspect_modeladmin", {}),
    ],
)
async def test_the_model_reads_that_a_model_is_refused_and_the_run_finishes(
    make_staff_user: Any, settings: Any, tool: str, asked: dict[str, Any]
) -> None:
    await Author.objects.acreate(pk=1, name="Ximena Zwart")
    user = await sync_to_async(make_staff_user)("support", perms=("testapp.view_book",))

    run = await _run(settings, user, tool, {"app_label": "testapp", "model": "Author"} | asked)

    [refusal] = run.read
    assert refusal.outcome == "failed"
    assert "testapp.Author is not readable by this user" in str(refusal.content)
    assert "RUN_FINISHED" in run.frames and "Another way" in run.frames
    assert "RUN_ERROR" not in run.frames
    assert "Ximena Zwart" not in run.frames


@pytest.mark.django_db(transaction=True)
@pytest.mark.parametrize(
    ("tool", "asked"),
    [
        ("query_model", {"fields": ["author__name"]}),
        ("query_model", {"order_by": ["author__name"]}),
        ("count_model", {"filter": {"author__name": "Ximena Zwart"}}),
        ("get_model_instance", {"pk": 1, "fields": ["author__name"]}),
    ],
)
@pytest.mark.parametrize("may_view", [True, False])
async def test_the_model_reads_that_a_relation_path_is_refused_and_the_run_finishes(
    make_staff_user: Any,
    monkeypatch: pytest.MonkeyPatch,
    settings: Any,
    tool: str,
    asked: dict[str, Any],
    may_view: bool,
) -> None:
    """Refused for the related model itself, or for the rows its admin hides."""

    class Scoped(admin.ModelAdmin):
        def get_queryset(self, request: Any) -> Any:
            return super().get_queryset(request).none()

    monkeypatch.setitem(admin.site._registry, Author, Scoped(Author, admin.site))
    author = await Author.objects.acreate(name="Ximena Zwart")
    await Book.objects.acreate(pk=1, title="Tides", author=author)
    perms = ("testapp.view_book", *(("testapp.view_author",) if may_view else ()))
    user = await sync_to_async(make_staff_user)("support", perms=perms)

    run = await _run(settings, user, tool, {"app_label": "testapp", "model": "Book"} | asked)

    [refusal] = run.read
    assert refusal.outcome == "failed"
    said = "Query the related model on its own" if may_view else "is not readable by this user"
    assert "'author__name' " in str(refusal.content) and said in str(refusal.content)
    assert "RUN_FINISHED" in run.frames and "RUN_ERROR" not in run.frames
    assert "testapp.Author" not in run.frames


@pytest.mark.django_db(transaction=True)
async def test_a_call_with_no_request_bound_still_ends_the_run(
    make_staff_user: Any, monkeypatch: pytest.MonkeyPatch, settings: Any
) -> None:
    """A mount that binds nothing is a fault of the project's, which no answer gets around."""
    unbound = ContextVar("unbound", default=None)
    monkeypatch.setattr("django_admin_agent.tools.utils.ACTING_REQUEST", unbound)
    user = await sync_to_async(make_staff_user)("support", perms=("testapp.view_book",))

    run = await _run(settings, user, "count_model", {"app_label": "testapp", "model": "Book"})

    assert run.read == []
    assert "RUN_ERROR" in run.frames and "RUN_FINISHED" not in run.frames


def count_authors() -> dict[str, int]:
    """Count the authors."""
    return {"count": admin_queryset("testapp", "Author").count()}


_SPEC = ServiceSpec(service=count_authors, permissions=[Unrestricted()], atomic=False)


def _in_a_registry() -> dict[str, Any]:
    registry = ToolRegistry()
    tool(registry)(count_authors)
    return {"registry": registry}


def _behind_an_mcp_server() -> dict[str, Any]:
    server = MCPServer(name="test")
    server.register_tool(_SPEC, name="count_authors", description="Count the authors.")
    return {"mcp_server": server}


def _behind_a_spec_toolset() -> dict[str, Any]:
    described = {"count_authors": "Count the authors."}
    return {"service_specs": SpecToolset({"count_authors": _SPEC}, descriptions=described)}


class _Recorded:
    def __init__(self) -> None:
        self.errors: list[str | None] = []

    def record(self, event: Any) -> None:
        self.errors.append(event.error)


@pytest.mark.django_db(transaction=True)
@pytest.mark.parametrize("held", [_in_a_registry, _behind_an_mcp_server, _behind_a_spec_toolset])
async def test_a_tool_of_the_projects_own_that_asks_the_gate_goes_on_as_well(
    make_staff_user: Any, settings: Any, held: Any
) -> None:
    """Even where the project asks for every ``PermissionDenied`` to end the run."""
    audit = _Recorded()
    config = build_ag_ui_config(tool_failure=ToolFailureConfig(reraise=(PermissionDenied,)))

    def serve(model: FunctionModel) -> AdminAgentServer:
        return AdminAgentServer(model=model, config=config, audit_logger=audit, **held())

    user = await sync_to_async(make_staff_user)("support", perms=("testapp.view_book",))

    run = await _run(settings, user, "count_authors", {}, serve)

    [refusal] = run.read
    assert refusal.outcome == "failed"
    assert "testapp.Author is not readable by this user" in str(refusal.content)
    assert "RUN_FINISHED" in run.frames and "RUN_ERROR" not in run.frames
    [error] = audit.errors
    assert str(error).startswith("ToolFailedError: testapp.Author is not readable")
