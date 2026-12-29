from __future__ import annotations

import logging
from collections.abc import Iterable, Sequence
from itertools import islice
from typing import Any

from django.db import DataError
from django.db.models import Model
from django.http import HttpRequest
from django.utils.text import Truncator
from django_ag_ui import MentionMatch, MentionRef, MentionSource

from django_admin_agent.mentions.mentionable_models import mentionable_models
from django_admin_agent.tools.bind_acting_request import bind_acting_request
from django_admin_agent.tools.utils import visible_model_admin

_logger = logging.getLogger(__name__)

_MAX_MATCHES = 50
_MAX_MATCHES_PER_MODEL = 10
_MAX_ROWS_READ_PER_MODEL = 50
_MAX_LABEL_CHARS = 80


def admin_mention_source(entries: Iterable[str]) -> MentionSource:
    """The records of ``entries``' models under ``@``; both halves ask as the request's own user."""
    models = mentionable_models(entries)

    def search(request: HttpRequest, query: str) -> list[MentionMatch]:
        each = max(1, min(_MAX_MATCHES_PER_MODEL, _MAX_MATCHES // len(models)))
        matches: list[MentionMatch] = []
        with bind_acting_request(request):
            for kind, model in models.items():
                # One model's broken search must not take the menu away from the others.
                try:
                    matches += [
                        MentionMatch(
                            id=str(record.pk),
                            kind=kind,
                            label=Truncator(_name(record)).chars(_MAX_LABEL_CHARS),
                            description=str(model._meta.verbose_name),
                        )
                        for record in islice(_found(model, request, query), each)
                    ]
                except Exception:
                    _logger.exception("The mention search over %s failed", model._meta.label)
        return matches

    def resolve(request: HttpRequest, refs: Sequence[MentionRef]) -> dict[tuple[str, str], str]:
        with bind_acting_request(request):
            records = {(ref.kind, ref.id): _record(models[ref.kind], request, ref) for ref in refs}
        return {key: _told(record) for key, record in records.items() if record is not None}

    return MentionSource(
        name="records",
        trigger="@",
        label="Records",
        kinds=tuple(models),
        search=search,
        resolve=resolve,
    )


def _found(model: type[Model], request: HttpRequest, query: str) -> Iterable[Any]:
    """The records of ``model`` its changelist would find for ``query``, that the user may view."""
    if "\x00" in query:
        return ()
    model_admin = visible_model_admin(model)
    if model_admin is None or (query and not model_admin.get_search_fields(request)):
        return ()
    rows, may_have_duplicates = model_admin.get_search_results(
        request, model_admin.get_queryset(request), query
    )
    if may_have_duplicates:
        rows = rows.distinct()
    if not rows.ordered:
        rows = rows.order_by("-pk")
    read = rows[:_MAX_ROWS_READ_PER_MODEL]
    return (record for record in read if model_admin.has_view_permission(request, record))


def _record(model: type[Model], request: HttpRequest, ref: MentionRef) -> Any | None:
    """What ``ref`` claims, or ``None``; ``get_object`` raises for an id the database refuses."""
    model_admin = visible_model_admin(model)
    if model_admin is None:
        return None
    try:
        record = model_admin.get_object(request, ref.id)
    except (OverflowError, DataError):
        return None
    if record is None or not model_admin.has_view_permission(request, record):
        return None
    return record


def _told(record: Any) -> str:
    """The model, the id and the name, in the words the ``shell.*`` tools take."""
    return f"{record._meta.label}, primary key {record.pk}, named {_name(record)}"


def _name(record: Any) -> str:
    """``str(record)`` on one line; a blank one could not be shown in the menu."""
    return " ".join(str(record).split()) or f"{record._meta.verbose_name} {record.pk}"


__all__ = ["admin_mention_source"]
