from __future__ import annotations

from django.contrib import admin
from django.urls import path
from django_ag_ui import DrawnSurfaces, build_ag_ui_config
from django_ag_ui.widgets import WidgetMount
from django_spec_agents.contrib.store.default_conversation_store import DefaultConversationStore
from django_spec_agents.contrib.store.default_run_store import DefaultRunStore
from django_spec_agents.contrib.store.default_step_store import DefaultStepStore

from django_admin_agent import AdminAgentServer
from tests.e2e.drawing_model import recipe_model
from tests.testapp.models import Widget, WidgetPin
from tests.widgets.updating_model import updating_model

_server = AdminAgentServer(
    model=updating_model("Ada Lovelace"),
    config=build_ag_ui_config(a2ui_enabled=True, widget_compiler_model=recipe_model),
    conversation_store=DefaultConversationStore(),
    run_store=DefaultRunStore(),  # A card that waits is drawn again after a reload.
    step_store=DefaultStepStore,
    thread_activity_source=DrawnSurfaces(DefaultStepStore),
    widgets=WidgetMount(model=Widget, pins=WidgetPin),
)

urlpatterns = [path("admin/", admin.site.urls), path("admin-agent/", _server.urls)]
