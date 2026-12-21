from __future__ import annotations

from collections.abc import AsyncIterator

from django import forms
from django.contrib import admin
from django.urls import path
from django_ag_ui import build_ag_ui_config
from django_ag_ui.widgets import WidgetMount
from django_spec_agents.contrib.store.default_step_store import DefaultStepStore
from pydantic_ai.messages import ModelMessage
from pydantic_ai.models.function import AgentInfo, FunctionModel

from django_admin_agent import AdminAgentServer
from tests.e2e.drawing_model import recipe_model
from tests.testapp.admin import AuthorAdmin
from tests.testapp.models import Author, Shelf, Widget, WidgetPin

MEASUREMENTS = 200
READ_WHOLE = "I read all the page sent."
READ_CUT = "What the page sent was cut short."


class _LongForm(forms.ModelForm):
    class Meta:
        model = Shelf
        fields = ("name",)

    locals().update(
        {
            f"measurement_{number:03}": forms.CharField(
                label=f"Measurement {number}", required=False
            )
            for number in range(1, MEASUREMENTS + 1)
        }
    )


class _LongFormAdmin(admin.ModelAdmin):
    form = _LongForm


async def _stream(messages: list[ModelMessage], info: AgentInfo) -> AsyncIterator[str]:
    """Say whether the server cut what the page sent."""
    read = info.instructions or ""
    assert "page_map" in read
    yield READ_CUT if "[truncated: client context" in read else READ_WHOLE


site = admin.AdminSite()
site.register(Shelf, _LongFormAdmin)
site.register(Author, AuthorAdmin)

_server = AdminAgentServer(
    model=FunctionModel(stream_function=_stream),
    config=build_ag_ui_config(a2ui_enabled=True, widget_compiler_model=recipe_model),
    step_store=DefaultStepStore,
    widgets=WidgetMount(model=Widget, pins=WidgetPin),
)

urlpatterns = [path("admin/", site.urls), path("admin-agent/", _server.urls)]
