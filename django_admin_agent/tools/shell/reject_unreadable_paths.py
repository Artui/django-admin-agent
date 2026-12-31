from __future__ import annotations

import logging
import re
from collections.abc import Callable, Iterable, Iterator
from typing import Any

from django.core.exceptions import FieldDoesNotExist
from django.db.models import F, ForeignKey, Model, QuerySet, Subquery
from django.db.models.constants import LOOKUP_SEP
from django.db.models.expressions import RawSQL
from django.db.models.query_utils import refs_expression
from pydantic_ai import ToolFailed

from django_admin_agent.tools.model_not_readable_error import ModelNotReadableError
from django_admin_agent.tools.shell.narrows_rows import narrows_rows
from django_admin_agent.tools.utils import require_acting_request, visible_model_admin

_logger = logging.getLogger(__name__)

# What ``Q()`` takes beside lookups.
_NOT_LOOKUPS = {"_connector", "_negated"}
# What Django refuses in a column alias from 4.2.15 on.
_NOT_IN_A_NAME = re.compile(r"[\s'\"`;\[\]]|--|/\*|\*/")

# Whether a path stops at this field, given its name there and the names after it.
_StopsAt = Callable[[Any, str, list[str]], bool]


def reject_unreadable_paths(
    queryset: QuerySet[Any],
    *,
    fields: list[str] | None = None,
    filter: dict[str, Any] | None = None,
    exclude: dict[str, Any] | None = None,
    order_by: list[str] | None = None,
) -> None:
    """Refuse a path that reads a related model past the acting user's admin.

    The gate on the model a call names says nothing about the models its paths
    walk into. So every path is walked as Django would resolve it, before the
    query runs, and each model it reaches is held to two rules.

    - The user may view it, as
      [`visible_model_admin`][django_admin_agent.tools.utils.visible_model_admin]
      decides.
    - Its ``ModelAdmin.get_queryset(request)`` shows the user every row
      ([`narrows_rows`][django_admin_agent.tools.shell.narrows_rows.narrows_rows]).
      A join reads the whole table, rows that admin hides included.

    What the model itself holds reaches no other: a foreign key as the last step
    (``author``, ``author_id``, ``author__in``), and the fields of a concrete
    parent. A many-to-many, reverse or generic relation reaches the other model
    even as the last step, and a many-to-many with a ``through=`` model of its own
    reaches that one as well. So does a relation's name in ``order_by``, which sorts
    by the other model's ``Meta.ordering``, while ``author_id`` does not. That
    ordering is followed in turn, through every model it names. A
    ``FilteredRelation`` the project's admin added reaches its model, and any
    other annotation is the project's own answer, while a path that goes on past one
    that holds a foreign key is walked. A name that is no field ends the walk and is
    left for Django to refuse.

    Args:
        queryset: The rows of the model the call names, from its admin.
        fields: Names to pass to ``values()``.
        filter: Lookups to pass to ``filter()``.
        exclude: Lookups to pass to ``exclude()``.
        order_by: Names to pass to ``order_by()``.

    Raises:
        ModelNotReadableError: when a model on a path is not readable by this user. The
            agent reads the message, which does not say which model, or why. It is a
            ``PermissionDenied`` too.
        ToolFailed: when the user may view every model on the paths, but one
            admin shows only some of its rows. The agent reads the message as it
            is: it names the path and says to query the related model on its own.
            The log says which model it was. Also for a ``filter`` or ``exclude``
            key that is no lookup, and for a name in ``fields`` that holds a quote,
            a space or another character no field has.
    """
    meta = queryset.model._meta
    for key in (*(filter or ()), *(exclude or ())):
        if key in _NOT_LOOKUPS:
            raise ToolFailed(f"{key!r} is not a lookup.")
    for name in fields or ():
        if _NOT_IN_A_NAME.search(name):
            raise ToolFailed(f"{name!r} is not the name of a field.")
    reached: dict[type[Model] | None, str] = {}
    for path, names, stops_at in _walks(
        queryset.query, fields or (), (*(filter or ()), *(exclude or ())), order_by or ()
    ):
        for model in _models_on(queryset.query, names, stops_at):
            reached.setdefault(model, path)
    admins: dict[Any, Any] = {model: visible_model_admin(model) for model in reached if model}
    for model, path in reached.items():
        if model is not None and admins[model] is None:
            raise ModelNotReadableError(
                f"{path!r} on {meta.label} is not readable by this user: it reaches a "
                f"model that is either not registered with the admin site, outside the "
                f"sidebar's MODEL_SCOPE, or one this user has no view permission for."
            )
    for model, path in reached.items():
        if model is not None:
            rows = admins[model].get_queryset(require_acting_request())
            if not narrows_rows(rows, model, queryset.db):
                continue
        _logger.info(
            "Refused %r on %s: %s",
            path,
            meta.label,
            f"the admin of {model._meta.label} may hide rows that a join reads"
            if model
            else "a Meta.ordering on it holds a subquery or raw SQL",
        )
        raise ToolFailed(
            f"{path!r} cannot be used on {meta.label}. Query the related model on its "
            f"own instead, without this path."
        )


def _walks(
    query: Any, fields: Iterable[str], lookups: Iterable[str], order_by: Iterable[str]
) -> Iterator[tuple[str, list[str], _StopsAt]]:
    for path in fields:
        if path not in query.annotations:
            yield path, path.split(LOOKUP_SEP), _field_stops
    for path in lookups:
        names = path.split(LOOKUP_SEP)
        if not refs_expression(names, query.annotations)[0]:
            yield path, names, _lookup_stops
    for path in order_by:
        # Only the "-" that Django strips: a "+" belongs to the name.
        name = path.removeprefix("-")
        if name != "pk" and name not in query.annotations:
            yield path, name.split(LOOKUP_SEP), _ordering_stops


def _models_on(query: Any, names: list[str], stops_at: _StopsAt) -> Iterator[type[Model] | None]:
    """Every model the names reach, and ``None`` for what cannot be followed."""
    alias = query._filtered_relations.get(names[0])
    if alias is not None:
        last = [] if stops_at is _ordering_stops else ["pk"]
        names = [*alias.relation_name.split(LOOKUP_SEP), *(names[1:] or last)]
    yield from _models_from(query.get_meta(), names, stops_at, set(), query.annotations)


def _models_from(
    meta: Any,
    names: list[str],
    stops_at: _StopsAt,
    sorted_by: set[type[Model]],
    annotations: dict[str, Any],
) -> Iterator[type[Model] | None]:
    for position, name in enumerate(names, start=1):
        field, rest = _get_field(meta, name), names[position:]
        if field is None and name in annotations:
            # Django looks here at every step, not only the first.
            field = annotations[name].output_field
        related = getattr(field, "related_model", None)
        if related is None or stops_at(field, name, rest):
            return
        if not (rest and _links_to_parent(meta, field)):
            yield related
        through = getattr(field, "through", None) or getattr(field.remote_field, "through", None)
        if through is not None and not through._meta.auto_created:
            yield through
        meta = related._meta
    if stops_at is _ordering_stops and meta.model not in sorted_by:
        sorted_by.add(meta.model)
        for each in meta.ordering:
            for path, follow in _named_in(each):
                if path is None:
                    yield None
                elif path != "pk":
                    names = path.split(LOOKUP_SEP)
                    yield from _models_from(meta, names, follow, sorted_by, annotations)


def _named_in(value: Any) -> Iterator[tuple[str | None, _StopsAt]]:
    """The paths in one entry of a ``Meta.ordering``, and ``None`` for one that cannot be read."""
    if isinstance(value, str):
        yield value.removeprefix("-"), _ordering_stops
    elif isinstance(value, (Subquery, RawSQL)):
        yield None, _ordering_stops
    elif isinstance(value, F):
        yield value.name, _lookup_stops
    elif hasattr(value, "get_source_expressions"):
        for source in value.get_source_expressions():
            yield from _named_in(source)
    else:
        yield None, _ordering_stops


def _links_to_parent(meta: Any, field: Any) -> bool:
    """A concrete parent is the same row, whose fields this model already has."""
    parent_link = getattr(field.remote_field, "parent_link", False)
    return parent_link and issubclass(meta.model, field.related_model)


def _get_field(meta: Any, name: str) -> Any:
    try:
        return meta.get_field(meta.pk.name if name == "pk" else name)
    except FieldDoesNotExist:
        return None


def _field_stops(field: Any, name: str, rest: list[str]) -> bool:
    return isinstance(field, ForeignKey) and not rest


def _lookup_stops(field: Any, name: str, rest: list[str]) -> bool:
    """A field of the other model wins over a lookup of the same name, as in Django."""
    if not isinstance(field, ForeignKey) or not rest:
        return isinstance(field, ForeignKey)
    if _get_field(field.related_model._meta, rest[0]) is not None:
        return False
    return bool(field.get_lookup(rest[0]) or field.get_transform(rest[0]))


def _ordering_stops(field: Any, name: str, rest: list[str]) -> bool:
    """By a relation's name Django sorts by the other model's ``Meta.ordering``."""
    return isinstance(field, ForeignKey) and not rest and name == field.attname


__all__ = ["reject_unreadable_paths"]
