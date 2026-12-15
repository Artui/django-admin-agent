from __future__ import annotations

from collections.abc import Callable
from typing import Any

import pytest
from django.core.cache import cache
from django.urls import path

from django_admin_agent import AdminAgentServer


@pytest.fixture(autouse=True)
def _empty_cache() -> None:
    cache.clear()


@pytest.fixture
def mounted(settings: Any) -> Callable[[AdminAgentServer], None]:
    """Serve a server at the project's own URLs, through its middleware."""

    def mount(server: AdminAgentServer) -> None:
        settings.ROOT_URLCONF = (path("admin-agent/", server.urls),)

    return mount
