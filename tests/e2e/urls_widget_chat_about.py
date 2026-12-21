from __future__ import annotations

from collections.abc import AsyncIterator, Callable

from django.contrib import admin
from django.http import HttpRequest, HttpResponse
from django.template import RequestContext, Template
from django.urls import path
from django_ag_ui.widgets import WidgetMount
from django_spec_agents.contrib.store.default_step_store import DefaultStepStore
from pydantic_ai.messages import ModelMessage, ToolReturnPart
from pydantic_ai.models.function import AgentInfo, DeltaToolCall, DeltaToolCalls, FunctionModel

from django_admin_agent import AdminAgentServer
from tests.testapp.models import Widget, WidgetPin

NO_WIDGET = "I was asked about no widget."
SIDEBAR = "{% django_admin_agent_sidebar %}"
PINNED = "{% django_admin_agent_widgets %}"
ALL = "{% django_admin_agent_widgets pinned=False %}"
OTHER = '{% django_admin_agent_widgets namespace="other-agent" pinned=False %}'


async def _stream(
    messages: list[ModelMessage], info: AgentInfo
) -> AsyncIterator[str | DeltaToolCalls]:
    """Read the widget the run is about, then say what the tool gave."""
    (last,) = messages[-1].parts[-1:]
    if isinstance(last, ToolReturnPart):
        read = last.content
        yield read if isinstance(read, str) else f"It says {read['data'][0]['value']['names']}."
    elif "read_widget" in {tool.name for tool in info.function_tools}:
        yield {0: DeltaToolCall(name="read_widget", json_args="{}")}
    else:
        yield NO_WIDGET


def _server(namespace: str) -> AdminAgentServer:
    return AdminAgentServer(
        model=FunctionModel(stream_function=_stream),
        namespace=namespace,
        step_store=DefaultStepStore,
        widgets=WidgetMount(model=Widget, pins=WidgetPin),
    )


def _page(*tags: str) -> Callable[[HttpRequest], HttpResponse]:
    """A page of a project's own, with only these tags on it."""
    drawn = Template("<!doctype html>{% load django_admin_agent %}" + "".join(tags))
    return lambda request: HttpResponse(drawn.render(RequestContext(request)))


urlpatterns = [
    path("admin/", admin.site.urls),
    path("admin-agent/", _server("admin_agent").urls),
    path("other-agent/", _server("other-agent").urls),
    path("no-sidebar/", _page(ALL)),
    path("several-lists/", _page(PINNED, ALL, OTHER, SIDEBAR)),
]
