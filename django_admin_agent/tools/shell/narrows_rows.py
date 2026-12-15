from __future__ import annotations

from typing import Any

from django.db.models import Model, QuerySet
from django.db.models.sql import Query
from django.db.models.sql.constants import INNER


def narrows_rows(queryset: Any, model: type[Model], using: str) -> bool:
    """Whether ``queryset`` may leave out rows that ``model``'s table has.

    Asked of what a related model's ``ModelAdmin.get_queryset(request)`` returns,
    because a join reads the table and not that queryset. It looks at how the
    queryset is built and runs no query. ``False`` means that nothing in it can
    drop a row: ordering, ``select_related``, ``defer`` and most annotations do
    not. Whatever it cannot judge counts as narrowed.

    Args:
        queryset: What the admin returned.
        model: The model that admin is registered for.
        using: The database the join reads.
    """
    if not isinstance(queryset, QuerySet):
        return True
    query = queryset.query
    # `test_rows_that_are_not_the_whole_table_count_as_hidden` needs every line below.
    return (
        type(query) is not Query
        or query.model is not model
        or queryset._db not in (None, using)
        or bool(query.where)
        or query.is_sliced
        or query.distinct
        or query.combinator is not None
        or bool(query.extra_tables)
        or any(_may_drop_rows(join) for join in query.alias_map.values())
    )


def _may_drop_rows(join: Any) -> bool:
    """An inner join keeps every row only along a foreign key that the database enforces."""
    if join.join_type != INNER:
        return False
    return join.filtered_relation is not None or not getattr(
        join.join_field, "db_constraint", False
    )


__all__ = ["narrows_rows"]
