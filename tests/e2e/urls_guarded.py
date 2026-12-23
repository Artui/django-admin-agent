from __future__ import annotations

from django.contrib import admin
from django.test import override_settings
from django.urls import path

from django_admin_agent import AdminAgentServer
from tests.e2e.scripted_model import scripted_model

# The guard is read when the server is built, so a test's own override comes too late.
_HELD = {"TOOL_GUARD": {"ENABLED": True, "REQUIRE_APPROVAL": ["count_model"]}}
with override_settings(DJANGO_AG_UI=_HELD):
    _agent = AdminAgentServer(model=scripted_model)

urlpatterns = [
    path("admin/", admin.site.urls),
    path("admin-agent/", _agent.urls),
]
