from __future__ import annotations

import json
from typing import Any

from django.urls import NoReverseMatch, reverse


def admin_url(meta: Any, action: str) -> str | None:
    """Reverse a model's admin URL for ``action``, or ``None`` when it has none."""
    try:
        return reverse(f"admin:{meta.app_label}_{meta.model_name}_{action}")
    except NoReverseMatch:
        return None


def strings_json(table: dict[str, Any] | None) -> str | None:
    """A table of UI text as the JSON an element's attribute carries, or ``None`` when unset."""
    if table is None:
        return None
    return json.dumps(table, default=str)


__all__ = ["admin_url", "strings_json"]
