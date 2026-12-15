from __future__ import annotations

from typing import Any

from django.contrib import admin
from django.urls import path
from django_ag_ui import build_ag_ui_config
from django_ag_ui.widgets import WidgetMount
from django_spec_agents.contrib.store.default_conversation_store import DefaultConversationStore
from django_spec_agents.contrib.store.default_step_store import DefaultStepStore

from django_admin_agent import AdminAgentServer
from tests.e2e.drawing_model import drawing_model, recipe_model
from tests.testapp.models import Widget, WidgetPin


def patterns(**stores: Any) -> list[Any]:
    """The admin beside a sidebar whose agent draws, and whose surfaces can be saved."""
    server = AdminAgentServer(
        model=drawing_model,
        config=build_ag_ui_config(a2ui_enabled=True, widget_compiler_model=recipe_model),
        step_store=DefaultStepStore,
        widgets=WidgetMount(model=Widget, pins=WidgetPin),
        **stores,
    )
    return [path("admin/", admin.site.urls), path("admin-agent/", server.urls)]


urlpatterns = patterns(conversation_store=DefaultConversationStore())
