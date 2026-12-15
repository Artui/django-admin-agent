from __future__ import annotations

from typing import Any

from django_admin_agent.admin.utils import strings_json
from django_admin_agent.admin.widgets_url import widgets_url
from django_admin_agent.conf import get_settings
from django_admin_agent.staff_required import staff_required


def build_widgets_context(request: Any, namespace: str, *, pinned: bool) -> dict[str, Any]:
    """What the list's template needs, or nothing for a viewer the routes would refuse."""
    if not staff_required(request):
        return {}
    return {
        "widgets_url": widgets_url(namespace),
        "pinned": pinned,
        "strings_json": strings_json(get_settings().saved_widgets_strings),
    }


__all__ = ["build_widgets_context"]
