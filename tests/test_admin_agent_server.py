from __future__ import annotations

import dataclasses
import warnings
from typing import Any

import pytest
from django.core.exceptions import ImproperlyConfigured
from django.urls import URLPattern
from django_ag_ui import (
    AttachmentsView,
    DjangoAGUIView,
    ThreadsView,
    ToolRegistry,
    ToolsView,
    TranscribeView,
    tool,
)
from django_ag_ui.widgets import WidgetMount
from django_spec_agents.contrib.store.default_step_store import DefaultStepStore

from django_admin_agent import AdminAgentServer, staff_required
from django_admin_agent.admin_agent_server import DEFAULT_URL_NAMESPACE
from django_admin_agent.tools.register import build_default_registry
from django_admin_agent.tools.shell.count_model import count_model
from tests.testapp.models import Widget, WidgetPin


def _patterns(server: AdminAgentServer) -> list[URLPattern]:
    patterns, _, _ = server.urls
    return patterns


def _names(server: AdminAgentServer) -> list[str]:
    return [p.name for p in _patterns(server)]


def test_urls_is_the_namespaced_triple() -> None:
    patterns, app_name, namespace = AdminAgentServer().urls
    assert app_name == namespace == DEFAULT_URL_NAMESPACE == "admin_agent"
    assert isinstance(patterns, list)


def test_default_mount_is_endpoint_tools_and_the_mcp_apps_relay() -> None:
    # No stores configured; django-ag-ui 0.101.0 and later also mount capabilities/.
    patterns = [p for p in _patterns(AdminAgentServer()) if p.name != "capabilities"]
    assert [p.name for p in patterns] == ["endpoint", "tools", "mcp_apps"]
    endpoint, tools, mcp_apps = patterns
    assert str(mcp_apps.pattern) == "mcp-apps/"
    assert isinstance(endpoint, URLPattern)
    assert str(endpoint.pattern) == ""
    assert isinstance(endpoint.callback, DjangoAGUIView)
    assert str(tools.pattern) == "tools/"
    assert isinstance(tools.callback, ToolsView)


def test_default_registry_is_used() -> None:
    # The built-in admin registry is wired when none is passed.
    view = _patterns(AdminAgentServer())[0].callback
    assert len(list(view._registry)) > 0


def test_thread_endpoints_mount_for_a_configured_store() -> None:
    patterns = _patterns(AdminAgentServer(conversation_store=_DummyStore()))
    threads = next(p for p in patterns if p.name == "threads")
    detail = next(p for p in patterns if p.name == "thread")
    assert str(threads.pattern) == "threads/"
    assert str(detail.pattern) == "threads/<str:thread_id>/"
    assert isinstance(threads.callback, ThreadsView)
    assert threads.callback is detail.callback


def test_attachment_endpoints_mount_for_a_configured_store() -> None:
    patterns = _patterns(AdminAgentServer(attachment_store=_DummyAttachmentStore()))
    attachments = next(p for p in patterns if p.name == "attachments")
    detail = next(p for p in patterns if p.name == "attachment")
    assert str(attachments.pattern) == "attachments/"
    assert str(detail.pattern) == "attachments/<str:attachment_id>/"
    assert isinstance(attachments.callback, AttachmentsView)
    assert attachments.callback is detail.callback


def test_transcribe_endpoint_mounts_for_a_configured_backend() -> None:
    patterns = _patterns(AdminAgentServer(transcription_backend=_DummyBackend()))
    transcribe = next(p for p in patterns if p.name == "transcribe")
    assert str(transcribe.pattern) == "transcribe/"
    assert isinstance(transcribe.callback, TranscribeView)


def test_namespace_is_overridable() -> None:
    _, app_name, namespace = AdminAgentServer(namespace="copilot").urls
    assert app_name == namespace == "copilot"


def test_supplied_registry_is_used() -> None:
    registry = ToolRegistry()
    view = _patterns(AdminAgentServer(registry))[0].callback
    assert view._registry is registry


def test_model_passes_through_to_the_view() -> None:
    sentinel = object()
    view = _patterns(AdminAgentServer(model=sentinel))[0].callback
    assert view._model is sentinel


def test_mounted_routes_are_staff_gated_and_csrf_protected_by_default() -> None:
    server = AdminAgentServer(
        conversation_store=_DummyStore(),
        attachment_store=_DummyAttachmentStore(),
        transcription_backend=_DummyBackend(),
    )
    for pattern in _patterns(server):
        view = pattern.callback
        assert view._require_authenticated is True
        assert view._authorize_predicate is staff_required
    # The agent endpoint is CSRF-protected by default.
    assert _patterns(server)[0].callback.csrf_exempt is False


def test_auth_can_be_relaxed_deliberately() -> None:
    view = _patterns(AdminAgentServer(require_authenticated=False, authorize=None))[0].callback
    assert view._require_authenticated is False
    assert view._authorize_predicate is None


def test_mcp_server_reaches_the_spec_mcp_bridge_without_a_warning() -> None:
    server = _ServerStub()
    with warnings.catch_warnings(record=True) as caught:
        warnings.simplefilter("always")
        view = _patterns(AdminAgentServer(mcp_server=server))[0].callback
    assert [w for w in caught if issubclass(w.category, DeprecationWarning)] == []
    assert view._mcp_server is server


def test_the_removed_drf_mcp_server_keyword_is_refused() -> None:
    # Removed rather than kept as an alias.
    with pytest.raises(TypeError, match="drf_mcp_server"):
        AdminAgentServer(drf_mcp_server=_ServerStub())


def _mounted(registry: ToolRegistry | None, mount: WidgetMount) -> Any:
    """The mount the widget routes read, as the server hands it on."""
    server = AdminAgentServer(registry, step_store=DefaultStepStore, widgets=mount)
    return next(p for p in _patterns(server) if p.name == "widgets").callback._mount


def test_no_widget_route_is_mounted_unless_asked_for() -> None:
    for server in (AdminAgentServer(), AdminAgentServer(widgets=None)):
        assert not [name for name in _names(server) if name.startswith("widget")]


def test_a_widget_mount_without_a_step_store_is_refused() -> None:
    with pytest.raises(ImproperlyConfigured, match="step_store"):
        AdminAgentServer(widgets=WidgetMount(model=Widget, pins=WidgetPin))


def test_a_widget_may_read_through_every_built_in_tool_and_the_hosts_own_names() -> None:
    mount = WidgetMount(model=Widget, pins=WidgetPin, read_only_tools=["list_orders"], call_limit=3)

    served = _mounted(None, mount)

    built_in = {binding.spec.name for binding in build_default_registry()}
    assert set(served.read_only_tools) == {"list_orders"} | built_in
    assert dataclasses.replace(served, read_only_tools=["list_orders"]) == mount
    assert mount.read_only_tools == ["list_orders"]


def test_only_this_packages_own_functions_are_taken_to_read() -> None:
    registry = ToolRegistry()

    @tool(registry)
    def query_model() -> None:
        """A host's own tool under one of our names."""

    tool(registry, name="how_many")(count_model)

    served = _mounted(registry, WidgetMount(model=Widget, pins=WidgetPin))

    assert set(served.read_only_tools) == {"how_many"}


class _ServerStub:
    """An MCP server stand-in: nothing reads it until a request is served."""


class _DummyStore:
    """A minimal non-``Null`` conversation store — only its type matters here."""


class _DummyAttachmentStore:
    """A minimal non-``Null`` attachment store — only its type matters here."""


class _DummyBackend:
    """A minimal non-``Null`` transcription backend — only its type matters here."""
