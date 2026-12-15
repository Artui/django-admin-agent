from __future__ import annotations

from collections.abc import Callable, Iterable, Iterator
from typing import Any

from django.core.exceptions import FieldDoesNotExist, PermissionDenied
from django.db.models import ForeignKey, ManyToManyField, Model, QuerySet
from django.db.models.constants import LOOKUP_SEP
from django.db.models.query_utils import refs_expression

from django_admin_agent.tools.shell.narrows_rows import narrows_rows
from django_admin_agent.tools.utils import require_acting_request, visible_model_admin

# The relations whose value the model itself holds.
_OWN = (ForeignKey, ManyToManyField)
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

    What the model itself holds reaches no other: a foreign key or a many-to-many
    field as the last step (``author``, ``author_id``, ``author__in``), and the
    fields of a concrete parent. A reverse or generic relation reaches the other
    model even as the last step. So does a relation's name in ``order_by``, which
    sorts by the other model's ``Meta.ordering``, while ``author_id`` does not.
    A ``FilteredRelation`` the project's admin added reaches its model, and any
    other annotation is the project's own answer. A name that is no field ends
    the walk and is left for Django to refuse.

    Args:
        queryset: The rows of the model the call names, from its admin.
        fields: Names to pass to ``values()``.
        filter: Lookups to pass to ``filter()``.
        exclude: Lookups to pass to ``exclude()``.
        order_by: Names to pass to ``order_by()``.

    Raises:
        PermissionDenied: when a model on a path is not readable by this user.
            The message does not say which model, or why.
        ValueError: when the user may view every model on the paths, but one
            admin shows only some of its rows. The message names that model, so
            the agent can query it on its own.
    """
    meta = queryset.model._meta
    reached: dict[type[Model], str] = {}
    for path, names, stops_at in _walks(
        queryset.query, fields or (), (*(filter or ()), *(exclude or ())), order_by or ()
    ):
        for model in _models_on(queryset.query, names, stops_at):
            reached.setdefault(model, path)
    admins: dict[type[Model], Any] = {model: visible_model_admin(model) for model in reached}
    for model, path in reached.items():
        if admins[model] is None:
            raise PermissionDenied(
                f"{path!r} on {meta.label} is not readable by this user: it reaches a "
                f"model that is either not registered with the admin site, outside the "
                f"sidebar's MODEL_SCOPE, or one this user has no view permission for."
            )
    for model, path in reached.items():
        rows = admins[model].get_queryset(require_acting_request())
        if narrows_rows(rows, model, queryset.db):
            raise ValueError(
                f"{path!r} on {meta.label} reads {model._meta.label} through a join. "
                f"This user's admin shows only some rows of {model._meta.label}, and a "
                f"join would read the others too. Query {model._meta.label} on its own "
                f"instead."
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


def _models_on(query: Any, names: list[str], stops_at: _StopsAt) -> Iterator[type[Model]]:
    alias = query._filtered_relations.get(names[0])
    if alias is not None:
        names = [*alias.relation_name.split(LOOKUP_SEP), *(names[1:] or ["pk"])]
    meta = query.get_meta()
    for position, name in enumerate(names, start=1):
        field, rest = _get_field(meta, name), names[position:]
        related = getattr(field, "related_model", None)
        if related is None or stops_at(field, name, rest):
            return
        if not (rest and _links_to_parent(meta, field)):
            yield related
        meta = related._meta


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
    return isinstance(field, _OWN) and not rest


def _lookup_stops(field: Any, name: str, rest: list[str]) -> bool:
    """A field of the other model wins over a lookup of the same name, as in Django."""
    if not isinstance(field, _OWN) or not rest:
        return isinstance(field, _OWN)
    if _get_field(field.related_model._meta, rest[0]) is not None:
        return False
    return bool(field.get_lookup(rest[0]) or field.get_transform(rest[0]))


def _ordering_stops(field: Any, name: str, rest: list[str]) -> bool:
    """By a relation's name Django sorts by the other model's ``Meta.ordering``."""
    return isinstance(field, ForeignKey) and not rest and name == field.attname


__all__ = ["reject_unreadable_paths"]
