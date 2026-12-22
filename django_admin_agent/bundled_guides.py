from __future__ import annotations

from pathlib import Path
from typing import Any

from django.core.exceptions import ImproperlyConfigured

GUIDES_DIR = Path(__file__).resolve().parent / "guides"


def bundled_guides() -> tuple[Any, ...]:
    """The admin's own guides: one for a changelist, one for an add or change form."""
    # Imported late: django_spec_agents.guides reaches a model, so needs the app registry.
    from django_spec_agents.guides import load_guides  # noqa: PLC0415

    guides = load_guides(GUIDES_DIR)
    if not guides:
        raise ImproperlyConfigured(f"django-admin-agent ships no guides at {GUIDES_DIR}.")
    return guides


__all__ = ["GUIDES_DIR", "bundled_guides"]
