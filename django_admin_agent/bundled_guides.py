from __future__ import annotations

from pathlib import Path
from typing import Any

GUIDES_DIR = Path(__file__).resolve().parent / "guides"


def bundled_guides() -> tuple[Any, ...]:
    """The admin's own guides: one for a changelist, one for an add or change form."""
    # Imported late: django_spec_agents.guides reaches a model, so needs the app registry.
    from django_spec_agents.guides import load_guides

    return load_guides(GUIDES_DIR)


__all__ = ["GUIDES_DIR", "bundled_guides"]
