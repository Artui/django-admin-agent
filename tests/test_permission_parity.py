from __future__ import annotations

import json
from typing import Any

import pytest
from asgiref.sync import sync_to_async
from django.contrib import admin
from django.core.exceptions import PermissionDenied
from django.urls import path
from pydantic_ai.messages import ModelMessage, ToolReturnPart
from pydantic_ai.models.function import AgentInfo, DeltaToolCall, FunctionModel

from django_admin_agent import AdminAgentServer
from django_admin_agent.tools.build_admin_deps import build_admin_deps
from django_admin_agent.tools.shell.count_model import count_model
from django_admin_agent.tools.utils import ACTING_REQUEST
from tests.conftest import request_for
from tests.testapp.models import Author
from tests.widgets.utils import ask, serving, signed_in

pytestmark = pytest.mark.django_db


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


@pytest.mark.django_db(transaction=True)
@pytest.mark.parametrize("may_view", [True, False])
async def test_a_chat_goes_on_past_hidden_rows_and_ends_at_a_missing_permission(
    make_staff_user: Any, monkeypatch: pytest.MonkeyPatch, settings: Any, may_view: bool
) -> None:
    class Scoped(admin.ModelAdmin):
        def get_queryset(self, request: Any) -> Any:
            return super().get_queryset(request).none()

    monkeypatch.setitem(admin.site._registry, Author, Scoped(Author, admin.site))
    asked = {"app_label": "testapp", "model": "Book", "fields": ["author__name"]}

    async def stream(messages: list[ModelMessage], info: AgentInfo) -> Any:
        if any(isinstance(part, ToolReturnPart) for part in messages[-1].parts):
            yield "Another way, then."
        else:
            yield {0: DeltaToolCall("query_model", json.dumps(asked), tool_call_id="c1")}

    server = serving(model=FunctionModel(stream_function=stream))
    settings.ROOT_URLCONF = (path("admin-agent/", server.urls),)
    perms = ("testapp.view_book", *(("testapp.view_author",) if may_view else ()))
    user = await sync_to_async(make_staff_user)("support", perms=perms)

    frames = await ask(await signed_in(user), "page", "books")

    assert ("Another way" in frames, "RUN_FINISHED" in frames) == (may_view, may_view)
    assert ("RUN_ERROR" in frames) is not may_view
    assert ("Query the related model on its own instead" in frames) is may_view
    assert "testapp.Author" not in frames
