from __future__ import annotations

from collections.abc import Iterable
from typing import Any

from django.apps import apps
from django.contrib import admin
from django.core.exceptions import ImproperlyConfigured
from django.db.models import Model


def mentionable_models(entries: Iterable[str]) -> dict[str, type[Model]]:
    """The models by mention kind; an entry nobody could ever pick a record of is refused."""
    if isinstance(entries, str):
        raise ImproperlyConfigured(
            f"DJANGO_ADMIN_AGENT['MENTION_MODELS'] is a list of 'app_label.ModelName'; "
            f"got the string {entries!r}"
        )
    models = [_mentionable(entry) for entry in entries]
    return {model._meta.label_lower: model for model in models}


def _mentionable(entry: Any) -> type[Model]:
    try:
        model = apps.get_model(entry)
    except (AttributeError, LookupError, ValueError) as e:
        raise _refused(entry, "names no installed model; write it as 'app_label.ModelName'") from e
    model_admin = admin.site._registry.get(model)
    if model_admin is None:
        raise _refused(entry, "is not registered with the admin site")
    if not model_admin.search_fields:
        raise _refused(entry, f"needs search_fields on its {type(model_admin).__name__}")
    return model


def _refused(entry: Any, why: str) -> ImproperlyConfigured:
    return ImproperlyConfigured(f"DJANGO_ADMIN_AGENT['MENTION_MODELS']: {entry!r} {why}")


__all__ = ["mentionable_models"]
