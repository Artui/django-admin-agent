from __future__ import annotations

from django.urls import NoReverseMatch, reverse

from django_admin_agent.conf import get_settings


def widgets_url(namespace: str) -> str | None:
    """The saved-widget routes of ``namespace``, or ``None`` unless set on and mounted."""
    if not get_settings().saved_widgets:
        return None
    try:
        return reverse(f"{namespace}:widgets")
    except NoReverseMatch:
        return None


__all__ = ["widgets_url"]
