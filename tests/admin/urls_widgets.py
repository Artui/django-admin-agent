from __future__ import annotations

from django.contrib import admin
from django.urls import path
from django_ag_ui.widgets import WidgetMount
from django_spec_agents.contrib.store.default_step_store import DefaultStepStore

from django_admin_agent import AdminAgentServer
from tests.testapp.models import Widget, WidgetPin

_MODEL = "anthropic:claude-sonnet-4.6"

urlpatterns = [
    path("admin/", admin.site.urls),
    path(
        "admin-agent/",
        AdminAgentServer(
            model=_MODEL,
            step_store=DefaultStepStore,
            widgets=WidgetMount(model=Widget, pins=WidgetPin),
        ).urls,
    ),
    path(
        "plain-agent/",
        AdminAgentServer(model=_MODEL, namespace="plain-agent").urls,
    ),
]
