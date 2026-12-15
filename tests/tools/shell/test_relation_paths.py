from __future__ import annotations

import datetime
import json
from collections.abc import Callable
from typing import Any

import pytest
from django.contrib import admin
from django.contrib.auth.models import User
from django.core.exceptions import FieldError, PermissionDenied
from django.db import connection
from django.db.models import (
    Case,
    Count,
    ExpressionWrapper,
    F,
    FilteredRelation,
    ForeignKey,
    Manager,
    OuterRef,
    Q,
    QuerySet,
    Subquery,
    Value,
    When,
)
from django.db.models.expressions import RawSQL
from django.db.models.functions import Abs, Lower
from django.db.models.sql import Query
from django.test.utils import CaptureQueriesContext, register_lookup
from pydantic_ai import ToolFailed

from django_admin_agent.tools.shell.count_model import count_model
from django_admin_agent.tools.shell.get_model_instance import get_model_instance
from django_admin_agent.tools.shell.inspect_model_schema import inspect_model_schema
from django_admin_agent.tools.shell.query_model import query_model
from tests.conftest import acting_as
from tests.testapp.models import (
    Author,
    Book,
    Club,
    LockedShelf,
    Membership,
    Note,
    Profile,
    SealedShelf,
    Shelf,
    ShownShelf,
    Widget,
    WidgetPin,
)

pytestmark = pytest.mark.django_db
Staff = Callable[..., Any]
Show = Callable[..., None]
EMAIL = "zed@example.com"
NOT_READABLE = "not readable by this user"
NARROWED = "cannot be used on testapp"


def _view(*models: type[Any]) -> tuple[str, ...]:
    return tuple(f"{m._meta.app_label}.view_{m._meta.model_name}" for m in models)


@pytest.fixture
def show(monkeypatch: pytest.MonkeyPatch) -> Show:
    """Register a model whose admin shows what ``rows`` makes of its queryset."""

    def register(model: type[Any], rows: Callable[[Any, Any], Any] = lambda qs, _: qs) -> None:
        class Showing(admin.ModelAdmin):
            def get_queryset(self, request: Any) -> Any:
                return rows(super().get_queryset(request), request)

        monkeypatch.setitem(admin.site._registry, model, Showing(model, admin.site))

    return register


@pytest.fixture(autouse=True)
def book(show: Show, settings: Any) -> Book:
    """One row in every model, all with the same primary key but the user's."""
    settings.PASSWORD_HASHERS = ["django.contrib.auth.hashers.MD5PasswordHasher"]
    for model in (Profile, Note, Shelf, LockedShelf, SealedShelf, Club, Membership):
        show(model)
    author = Author.objects.create(pk=7, name="Zed", email=EMAIL)
    book = Book.objects.create(pk=7, title="Ode", author=author)
    joined = datetime.date(2020, 5, 1)
    profile = Profile.objects.create(author=author, bio="Poet", joined=joined, exact="Wide")
    shelf = LockedShelf.objects.create(pk=7, name="Top", code="c0de", keeper=profile)
    shelf.books.add(book)
    Club.objects.create(pk=7, name="Poets").members.add(author)
    Note.objects.create(pk=7, text="Dusty", about=Shelf.objects.get())
    return book


def _first(model: type[Any], path: str) -> Any:
    pk = model._default_manager.values_list("pk", flat=True).first()
    return get_model_instance(model._meta.app_label, model.__name__, pk, fields=[path])


# Each answers what a read through ``path`` gives when it finds ``value`` in the one row.
READS: dict[str, Callable[[type[Any], str, Any], Any]] = {
    "query fields": lambda m, p, v: (
        query_model(m._meta.app_label, m.__name__, fields=[p]) == [{p: v}]
    ),
    "instance fields": lambda m, p, v: _first(m, p) == {p: v},
    "query filter": lambda m, p, v: (
        len(query_model(m._meta.app_label, m.__name__, filter={p: v})) == 1
    ),
    "query exclude": lambda m, p, v: (
        query_model(m._meta.app_label, m.__name__, exclude={p: v}) == []
    ),
    "query order_by": lambda m, p, v: (
        len(query_model(m._meta.app_label, m.__name__, order_by=[f"-{p}"])) == 1
    ),
    "count filter": lambda m, p, v: count_model(m._meta.app_label, m.__name__, filter={p: v}) == 1,
    "count exclude": lambda m, p, v: (
        count_model(m._meta.app_label, m.__name__, exclude={p: v}) == 0
    ),
}
LOOKUPS = [name for name in READS if name.endswith(("filter", "exclude"))]
PATHS: dict[str, tuple[type[Any], str, Any, set[type[Any]]]] = {
    "foreign key": (Book, "author__email", EMAIL, {Author}),
    "its column name": (Book, "author_id__email", EMAIL, {Author}),
    "reverse": (Author, "books__title", "Ode", {Book}),
    "reverse as the last step": (Author, "books", 7, {Book}),
    "reverse one to one": (Author, "profile", 7, {Profile}),
    "two steps": (Book, "author__profile__bio", "Poet", {Author, Profile}),
    "many to many": (Shelf, "books__title", "Ode", {Book}),
    "many to many as the last step": (Shelf, "books", 7, {Book}),
    "many to many reverse": (Book, "shelves__name", "Top", {Shelf}),
    "many to many reverse as the last step": (Book, "shelves", 7, {Shelf}),
    "many to many, two steps": (Shelf, "books__author__name", "Zed", {Book, Author}),
    "many to many through a model": (Club, "members__name", "Zed", {Author, Membership}),
    "through a model, as the last step": (Club, "members", 7, {Author, Membership}),
    "through a model, reverse": (Author, "clubs__name", "Poets", {Club, Membership}),
    "generic": (Shelf, "notes__text", "Dusty", {Note}),
    "generic as the last step": (Shelf, "notes", 7, {Note}),
    "generic reverse": (Note, "shelf__name", "Top", {Shelf}),
    "primary key": (Profile, "pk__email", EMAIL, {Author}),
    "a field named as a lookup": (LockedShelf, "keeper__exact", "Wide", {Profile}),
    "parent to child": (Shelf, "lockedshelf__code", "c0de", {LockedShelf}),
    "parent to child as the last step": (Shelf, "lockedshelf", 7, {LockedShelf}),
    "through a parent": (LockedShelf, "shelf_ptr__notes__text", "Dusty", {Note}),
    "inherited": (LockedShelf, "books__title", "Ode", {Book}),
}
ONE_MISSING = [
    pytest.param(model, path, value, reached, missing, id=f"{name}, no {missing.__name__}")
    for name, (model, path, value, reached) in PATHS.items()
    for missing in sorted(reached, key=lambda m: m.__name__)
]


@pytest.mark.parametrize("read", READS)
@pytest.mark.parametrize(("model", "path", "value", "reached", "missing"), ONE_MISSING)
def test_a_path_needs_every_model_it_reaches(
    make_staff_user: Staff,
    read: str,
    model: type[Any],
    path: str,
    value: Any,
    reached: set[type[Any]],
    missing: type[Any],
) -> None:
    most = make_staff_user("most", perms=_view(model, *(reached - {missing})))
    every = make_staff_user("every", perms=_view(model, *reached))

    with acting_as(every):
        assert READS[read](model, path, value)
    with acting_as(most), pytest.raises(PermissionDenied, match=NOT_READABLE):
        READS[read](model, path, value)


@pytest.mark.parametrize("read", LOOKUPS)
@pytest.mark.parametrize(
    ("path", "value", "reached"),
    [
        ("author__email__startswith", "zed", (Author,)),
        ("author__books__isnull", False, (Author,)),
        ("author__profile__joined__year", 2020, (Author, Profile)),
        ("author__profile__joined__year__gte", 2020, (Author, Profile)),
        ("shelves__isnull", False, (Shelf,)),
        ("shelves__in", [7], (Shelf,)),
    ],
)
def test_a_lookup_or_a_transform_at_the_end_hides_nothing(
    make_staff_user: Staff, read: str, path: str, value: Any, reached: tuple[type[Any], ...]
) -> None:
    with acting_as(make_staff_user("every", perms=_view(Book, *reached))):
        assert READS[read](Book, path, value)
    some = make_staff_user("some", perms=_view(Book, *reached[1:]))
    with acting_as(some), pytest.raises(PermissionDenied, match=NOT_READABLE):
        READS[read](Book, path, value)


@pytest.mark.parametrize("read", READS)
def test_a_hidden_reverse_relation_is_walked_too(make_staff_user: Staff, read: str) -> None:
    """``WidgetPin.user`` has ``related_name="+"``, and Django resolves ``+`` as a name."""
    user = make_staff_user("ana", perms=_view(User))
    surface = {"surfaceId": "s", "catalogId": "c", "components": []}
    widget = Widget.objects.create(
        title="Kept",
        scope="personal",
        mode="snapshot",
        catalog_id="c",
        operations=[{"version": "1.0", "createSurface": surface}],
    )
    WidgetPin.objects.create(user=user, widget=widget, position=3)

    with acting_as(user), pytest.raises(PermissionDenied, match=NOT_READABLE):
        READS[read](User, "+__position", 3)


def test_a_plus_is_part_of_the_name_to_order_by(make_staff_user: Staff) -> None:
    ana = make_staff_user("ana", perms=_view(User))
    with acting_as(ana), pytest.raises(PermissionDenied, match=NOT_READABLE):
        query_model("auth", "User", order_by=["+__position"])


@pytest.mark.parametrize(
    ("read", "model", "path", "value"),
    [
        *[(read, Book, "author", 7) for read in READS if read != "query order_by"],
        *[(read, Book, "author_id", 7) for read in READS],
        *[(read, Profile, "pk", 7) for read in READS],
        *[(read, LockedShelf, "shelf_ptr__name", "Top") for read in READS],
        *[(read, LockedShelf, "name", "Top") for read in READS],
        *[(read, Book, "author__in", [7]) for read in LOOKUPS],
        *[(read, Book, "author__isnull", False) for read in LOOKUPS],
        *[(read, Book, "author_id__gt", 6) for read in LOOKUPS],
        *[(read, Book, "title__startswith", "O") for read in LOOKUPS],
        ("query order_by", LockedShelf, "shelf_ptr_id", None),
    ],
)
def test_a_models_own_columns_need_no_other_permission(
    make_staff_user: Staff, read: str, model: type[Any], path: str, value: Any
) -> None:
    with acting_as(make_staff_user("ana", perms=_view(model))):
        assert READS[read](model, path, value)


@pytest.mark.parametrize(
    ("model", "path", "reached"),
    [
        (Book, "author", Author),
        (Book, "-author", Author),
        (Profile, "author", Author),
        (LockedShelf, "shelf_ptr", Shelf),
        (LockedShelf, "keeper__pk", Author),
    ],
)
def test_ordering_by_a_relations_name_reads_the_other_model(
    make_staff_user: Staff, model: type[Any], path: str, reached: type[Any]
) -> None:
    """Django sorts by the other model's ``Meta.ordering``, ``__pk`` of a relation included."""
    label, name = model._meta.app_label, model.__name__
    held = _view(model, *({Profile} if "keeper" in path else ()))

    ana = make_staff_user("ana", perms=held)
    with acting_as(ana), pytest.raises(PermissionDenied, match=NOT_READABLE):
        query_model(label, name, order_by=[path])
    with acting_as(make_staff_user("bob", perms=(*held, *_view(reached)))):
        assert len(query_model(label, name, order_by=[path])) == 1


@pytest.fixture
def sort(monkeypatch: pytest.MonkeyPatch) -> Callable[..., None]:
    return lambda model, *ordering: monkeypatch.setattr(model._meta, "ordering", ordering)


def _sorted_by(path: str, model: str = "Book") -> Any:
    """Without the relation among ``fields``, where Django would sort by that column."""
    return query_model("testapp", model, fields=["pk"], order_by=[path])


@pytest.mark.parametrize(
    "entry",
    [
        "profile__bio",
        "-profile__bio",
        "profile",
        F("profile"),
        F("profile__bio").desc(),
        Lower("profile__bio"),
    ],
    ids=repr,
)
@pytest.mark.parametrize("path", ["author", "-author", "writer"])
def test_the_ordering_of_a_related_model_needs_every_model_it_names(
    make_staff_user: Staff, show: Show, sort: Callable[..., None], entry: Any, path: str
) -> None:
    show(Book, lambda qs, _: qs.annotate(writer=FilteredRelation("author")))
    sort(Author, entry)

    ana = make_staff_user("ana", perms=_view(Book, Author))
    with acting_as(ana), pytest.raises(PermissionDenied, match=NOT_READABLE):
        _sorted_by(path)
    with acting_as(make_staff_user("bob", perms=_view(Book, Author, Profile))):
        assert len(_sorted_by(path)) == 1


@pytest.mark.parametrize("missing", [Author, Book, Shelf])
def test_an_ordering_is_followed_through_every_model(
    make_staff_user: Staff, sort: Callable[..., None], missing: type[Any]
) -> None:
    sort(Profile, "bio", "author")
    sort(Author, "name", "books")
    sort(Book, "shelves__name")
    every = {LockedShelf, Profile, Author, Book, Shelf}

    ana = make_staff_user("ana", perms=_view(*(every - {missing})))
    with acting_as(ana), pytest.raises(PermissionDenied, match=NOT_READABLE):
        _sorted_by("keeper", "LockedShelf")
    with acting_as(make_staff_user("bob", perms=_view(*every))):
        assert len(_sorted_by("keeper", "LockedShelf")) == 1


@pytest.mark.parametrize("entry", ["author_id", "pk", "-pk", "bio", F("author"), Lower("bio")])
def test_an_ordering_by_the_models_own_columns_needs_no_other(
    make_staff_user: Staff, sort: Callable[..., None], entry: Any
) -> None:
    sort(Profile, entry)
    with acting_as(make_staff_user("ana", perms=_view(LockedShelf, Profile))):
        assert len(_sorted_by("keeper", "LockedShelf")) == 1


def test_orderings_that_name_each_other_end_as_django_ends_them(
    as_superuser: Any, sort: Callable[..., None]
) -> None:
    sort(Author, "profile")
    sort(Profile, "author")
    with pytest.raises(FieldError, match="Infinite loop"):
        _sorted_by("author")


@pytest.mark.parametrize(
    "entry",
    [
        lambda: Subquery(Note.objects.values("text")[:1]),
        lambda: RawSQL("(select text from testapp_note)", ()),
        lambda: Case(When(profile__bio="Poet", then=Value(1)), default=Value(0)),
    ],
    ids=["subquery", "raw sql", "condition"],
)
def test_an_ordering_that_cannot_be_followed_is_refused(
    as_superuser: Any, sort: Callable[..., None], entry: Callable[[], Any]
) -> None:
    sort(Author, entry())
    assert len(_sorted_by("author_id")) == 1
    with pytest.raises(ToolFailed, match=NARROWED):
        _sorted_by("author")


def test_rows_hidden_behind_an_ordering_are_refused_and_only_the_log_says_why(
    make_staff_user: Staff, show: Show, sort: Callable[..., None], caplog: Any
) -> None:
    sort(Author, "profile__bio")
    show(Profile, _mine)
    caplog.set_level("INFO", logger="django_admin_agent")

    ana = make_staff_user("ana", perms=_view(Book, Author, Profile))
    with acting_as(ana), pytest.raises(ToolFailed) as refused:
        _sorted_by("-author")

    assert refused.value.message == (
        "'-author' cannot be used on testapp.Book. Query the related model on its own "
        "instead, without this path."
    )
    assert "the admin of testapp.Profile may hide rows" in caplog.text


@pytest.mark.parametrize("read", LOOKUPS)
def test_a_transform_of_a_foreign_key_reads_its_own_column(
    make_staff_user: Staff, read: str
) -> None:
    ana = make_staff_user("ana", perms=_view(Book))
    with register_lookup(ForeignKey, Abs), acting_as(ana):
        assert READS[read](Book, "author__abs", 7)


def test_a_random_order_still_works(make_staff_user: Staff) -> None:
    with acting_as(make_staff_user("ana", perms=_view(Book))):
        assert len(query_model("testapp", "Book", order_by=["?"])) == 1


def test_the_column_of_a_model_on_the_way_needs_only_that_model(make_staff_user: Staff) -> None:
    with acting_as(make_staff_user("ana", perms=_view(LockedShelf, Profile))):
        assert READS["query fields"](LockedShelf, "keeper__pk", 7)


@pytest.mark.parametrize("read", READS)
def test_a_related_model_must_be_registered_and_in_scope(
    as_superuser: Any, read: str, settings: Any, monkeypatch: pytest.MonkeyPatch
) -> None:
    settings.DJANGO_ADMIN_AGENT = {"MODEL_SCOPE": ["testapp.Book"]}
    with pytest.raises(PermissionDenied, match=NOT_READABLE):
        READS[read](Book, "author__email", EMAIL)

    settings.DJANGO_ADMIN_AGENT = {"MODEL_SCOPE": ["testapp.Book", "testapp.Author"]}
    assert READS[read](Book, "author__email", EMAIL)

    monkeypatch.delitem(admin.site._registry, Author)
    with pytest.raises(PermissionDenied, match=NOT_READABLE):
        READS[read](Book, "author__email", EMAIL)


@pytest.mark.parametrize("read", READS)
def test_nothing_is_read_before_the_refusal(make_staff_user: Staff, read: str) -> None:
    with (
        acting_as(make_staff_user("ana", perms=_view(Author))),
        CaptureQueriesContext(
            connection,
        ) as ran,
        pytest.raises(PermissionDenied),
    ):
        if read == "instance fields":
            get_model_instance("testapp", "Author", 7, fields=["books__title"])
        else:
            READS[read](Author, "books__title", "Ode")

    assert not [each["sql"] for each in ran if "testapp_" in each["sql"]]


@pytest.mark.parametrize("read", READS)
def test_an_unknown_name_fails_as_django_fails_it(as_superuser: Any, read: str) -> None:
    for path in ("nosuch", "author__nosuch", "author__books__nosuch"):
        with pytest.raises(FieldError):
            READS[read](Book, path, 1)


@pytest.mark.parametrize("read", READS)
@pytest.mark.parametrize("path", ["author__nosuch", "author__nosuch__in"])
def test_a_guess_does_not_list_the_fields_of_a_model_the_user_may_not_view(
    make_staff_user: Staff, read: str, path: str
) -> None:
    ana = make_staff_user("ana", perms=_view(Book))
    with acting_as(ana), pytest.raises(PermissionDenied, match=NOT_READABLE):
        READS[read](Book, path, 1)


def test_a_lookups_name_in_fields_lists_no_other_models_fields(make_staff_user: Staff) -> None:
    ana = make_staff_user("ana", perms=_view(Book))
    with acting_as(ana), pytest.raises(PermissionDenied, match=NOT_READABLE):
        query_model("testapp", "Book", fields=["author__in"])


@pytest.mark.parametrize("read", READS)
def test_a_projects_annotation_is_its_own(make_staff_user: Staff, show: Show, read: str) -> None:
    """``Count("shelves")`` is named ``shelves__count``, which reads like a path."""
    show(Book, lambda qs, _: qs.annotate(Count("shelves")))

    with acting_as(make_staff_user("ana", perms=_view(Book))):
        assert READS[read](Book, "shelves__count", 1)
        if read in LOOKUPS:
            assert READS[read](Book, "shelves__count__gte", 1)


@pytest.mark.parametrize("read", READS)
@pytest.mark.parametrize(("path", "value"), [("writer__email", EMAIL), ("writer", 7)])
def test_a_filtered_relation_of_the_project_reaches_its_model(
    make_staff_user: Staff, show: Show, read: str, path: str, value: Any
) -> None:
    show(Book, lambda qs, _: qs.annotate(writer=FilteredRelation("author")))

    ana = make_staff_user("ana", perms=_view(Book))
    with acting_as(ana), pytest.raises(PermissionDenied, match=NOT_READABLE):
        READS[read](Book, path, value)
    with acting_as(make_staff_user("bob", perms=_view(Book, Author))):
        assert READS[read](Book, path, value)


def test_a_nested_filtered_relation_reaches_every_model_on_its_way(
    make_staff_user: Staff, show: Show
) -> None:
    show(Book, lambda qs, _: qs.annotate(about=FilteredRelation("author__profile")))

    ana = make_staff_user("ana", perms=_view(Book, Profile))
    with acting_as(ana), pytest.raises(PermissionDenied, match=NOT_READABLE):
        query_model("testapp", "Book", fields=["about__bio"])


def _holding_a_key(qs: Any, _: Any) -> Any:
    key = Book._meta.get_field("author")
    newest = Book.objects.filter(pk=OuterRef("pk")).values("author")[:1]
    return qs.annotate(
        newest=Subquery(newest), wrapped=ExpressionWrapper(F("author"), output_field=key)
    )


@pytest.mark.parametrize("name", ["newest", "wrapped"])
@pytest.mark.parametrize("asked", ["fields", "order_by"])
def test_a_path_past_an_annotation_that_holds_a_key_is_walked(
    make_staff_user: Staff, show: Show, name: str, asked: str
) -> None:
    show(Book, _holding_a_key)
    past = f"{name}__email"
    beyond = (
        {"fields": [name], "order_by": [past]} if asked == "order_by" else {"fields": [name, past]}
    )

    ana = make_staff_user("ana", perms=_view(Book))
    with acting_as(ana):
        assert query_model("testapp", "Book", fields=[name]) == [{name: 7}]
        with pytest.raises(PermissionDenied, match=NOT_READABLE):
            query_model("testapp", "Book", **beyond)
    show(Author, lambda qs, _: qs.filter(pk=1))
    bob = make_staff_user("bob", perms=_view(Book, Author))
    with acting_as(bob), pytest.raises(ToolFailed, match=NARROWED):
        query_model("testapp", "Book", **beyond)


def test_an_annotations_name_counts_at_every_step(make_staff_user: Staff, show: Show) -> None:
    """Django looks a name up among the annotations wherever it stands on the path."""
    show(Book, _holding_a_key)
    ana = make_staff_user("ana", perms=_view(Book, Shelf))
    with acting_as(ana), pytest.raises(PermissionDenied, match=NOT_READABLE):
        query_model("testapp", "Book", fields=["newest", "shelves__newest__email"])


@pytest.mark.parametrize("read", LOOKUPS)
@pytest.mark.parametrize("name", ["_connector", "_negated"])
def test_a_filter_takes_lookups_alone(as_superuser: Any, read: str, name: str) -> None:
    with pytest.raises(ToolFailed, match="is not a lookup"):
        READS[read](Book, name, "OR")


@pytest.mark.parametrize(
    "name", ["title__a b", 'title__a"b', "title__a'b", "title__a;b", "title__a--b", "title__a/*b"]
)
def test_a_field_is_named_in_plain_characters(as_superuser: Any, name: str) -> None:
    for read in ("query fields", "instance fields"):
        with pytest.raises(ToolFailed, match="is not the name of a field"):
            READS[read](Book, name, "x")


def test_rows_are_compared_on_the_database_the_join_reads(as_superuser: Any, show: Show) -> None:
    show(Book, lambda qs, _: qs.using("replica"))
    show(Author, lambda qs, _: qs.using("default"))
    with pytest.raises(ToolFailed, match=NARROWED):
        query_model("testapp", "Book", fields=["author__email"])


def test_a_related_models_ordering_matters_only_to_order_by(
    make_staff_user: Staff, sort: Callable[..., None]
) -> None:
    sort(Book, "shelves__name")
    with acting_as(make_staff_user("ana", perms=_view(Book, Author))):
        for read in READS:
            if read != "query order_by":
                assert READS[read](Author, "books", 7)


def _mine(qs: Any, request: Any) -> Any:
    return qs if request.user.is_superuser else qs.filter(pk=1)


@pytest.mark.parametrize("read", READS)
def test_a_path_into_rows_the_users_admin_hides_is_refused(
    make_staff_user: Staff, superuser: Any, show: Show, read: str
) -> None:
    show(Author, _mine)

    with acting_as(make_staff_user("ana", perms=_view(Book, Author))):
        assert READS[read](Book, "author_id", 7)
        with pytest.raises(ToolFailed, match=NARROWED):
            READS[read](Book, "author__email", EMAIL)
    with acting_as(superuser):
        assert READS[read](Book, "author__email", EMAIL)


@pytest.mark.parametrize("read", READS)
def test_a_path_that_comes_back_to_the_root_model_is_held_to_its_rows(
    make_staff_user: Staff, show: Show, read: str
) -> None:
    show(Book, lambda qs, _: qs.filter(pk=7))

    with acting_as(make_staff_user("ana", perms=_view(Book, Author))):
        assert READS[read](Book, "author__email", EMAIL)
        with pytest.raises(ToolFailed, match=NARROWED):
            READS[read](Book, "author__books__title", "Ode")


def test_a_missing_permission_is_said_before_hidden_rows(
    make_staff_user: Staff, show: Show
) -> None:
    show(Author, _mine)

    with acting_as(make_staff_user("ana", perms=_view(Book, Author))):
        for fields in (["author__profile__bio"], ["author__email", "shelves__name"]):
            with pytest.raises(PermissionDenied, match=NOT_READABLE):
                query_model("testapp", "Book", fields=fields)


def test_a_default_manager_that_filters_hides_rows_from_everyone(
    as_superuser: Any, monkeypatch: pytest.MonkeyPatch
) -> None:
    class Live(Manager):
        def get_queryset(self) -> Any:
            return super().get_queryset().exclude(name="")

    manager = Live()
    manager.model = Author
    monkeypatch.setattr(Author._meta, "default_manager", manager)

    with pytest.raises(ToolFailed, match=NARROWED):
        query_model("testapp", "Book", fields=["author__email"])


@pytest.mark.parametrize("model", [SealedShelf, ShownShelf])
def test_every_parent_above_is_the_same_row(
    make_staff_user: Staff, show: Show, model: type[Any]
) -> None:
    """Of a grandchild and of a proxy, whose ``_meta.parents`` leaves the far parent out."""
    show(model)
    SealedShelf.objects.create(pk=8, name="Deep", code="k")
    own = {"pk": 8, "shelf_ptr__name": "Deep"}

    with acting_as(make_staff_user("ana", perms=_view(model))):
        assert get_model_instance("testapp", model.__name__, 8, fields=list(own)) == own


def test_a_plain_foreign_key_to_a_parent_is_another_row(make_staff_user: Staff) -> None:
    other = Shelf.objects.create(name="Attic")
    SealedShelf.objects.create(pk=80, name="Deep", code="k", moved_from=other)
    path = ["moved_from__name"]

    with acting_as(make_staff_user("bob", perms=_view(SealedShelf, Shelf))):
        (row,) = query_model("testapp", "SealedShelf", fields=path)
    assert row == {"moved_from__name": "Attic"}
    ana = make_staff_user("ana", perms=_view(SealedShelf))
    with acting_as(ana), pytest.raises(PermissionDenied, match=NOT_READABLE):
        query_model("testapp", "SealedShelf", fields=path)


def test_a_parent_link_to_a_model_that_is_no_parent_is_a_relation(
    make_staff_user: Staff, monkeypatch: pytest.MonkeyPatch
) -> None:
    monkeypatch.setattr(Profile._meta.get_field("author").remote_field, "parent_link", True)
    ana = make_staff_user("ana", perms=_view(Profile))

    with acting_as(ana), pytest.raises(PermissionDenied, match=NOT_READABLE):
        query_model("testapp", "Profile", fields=["author__email"])


def test_a_parents_rows_are_the_childs(make_staff_user: Staff, show: Show) -> None:
    show(Shelf, _mine)

    with acting_as(make_staff_user("ana", perms=_view(LockedShelf, Shelf))):
        assert READS["query fields"](LockedShelf, "shelf_ptr__name", "Top")


class _OtherQuery(Query): ...


def _writer(**condition: Any) -> FilteredRelation:
    return FilteredRelation("author", condition=Q(**condition))


@pytest.mark.parametrize(
    "rows",
    [
        pytest.param(lambda qs: qs.filter(title="x"), id="filter"),
        pytest.param(lambda qs: qs.none(), id="none"),
        pytest.param(lambda qs: qs.extra(where=["1=0"]), id="extra where"),
        pytest.param(lambda qs: qs.extra(tables=["testapp_note"]), id="extra tables"),
        pytest.param(lambda qs: qs[:1], id="slice"),
        pytest.param(lambda qs: qs.distinct(), id="distinct"),
        pytest.param(lambda qs: qs.union(qs), id="union"),
        pytest.param(
            lambda qs: qs.annotate(w=_writer(author__name="x"), n=F("w__name")), id="inner join"
        ),
        pytest.param(lambda qs: qs.using("replica"), id="another database"),
        pytest.param(lambda qs: list(qs), id="a list"),
        pytest.param(lambda qs: Author.objects.all(), id="another model"),
        pytest.param(lambda qs: QuerySet(Book, _OtherQuery(Book)), id="a query of its own"),
    ],
)
def test_rows_that_are_not_the_whole_table_count_as_hidden(
    as_superuser: Any, show: Show, rows: Callable[[Any], Any]
) -> None:
    show(Book, lambda qs, _: rows(qs))

    with pytest.raises(ToolFailed, match=NARROWED):
        query_model("testapp", "Author", fields=["books__title"])


@pytest.mark.parametrize(
    "rows",
    [
        pytest.param(lambda qs: qs.select_related("author"), id="select_related"),
        pytest.param(lambda qs: qs.prefetch_related("shelves"), id="prefetch_related"),
        pytest.param(lambda qs: qs.annotate(Count("shelves")), id="aggregate"),
        pytest.param(lambda qs: qs.annotate(n=F("author__name")), id="joined annotation"),
        pytest.param(lambda qs: qs.order_by("author__name"), id="order"),
        pytest.param(lambda qs: qs.extra(select={"one": "1"}), id="extra select"),
        pytest.param(lambda qs: qs.defer("title").using("default"), id="defer"),
    ],
)
def test_an_admin_that_only_adds_to_its_rows_hides_none(
    as_superuser: Any, show: Show, rows: Callable[[Any], Any]
) -> None:
    show(Book, lambda qs, _: rows(qs))

    assert READS["query fields"](Author, "books__title", "Ode")


def test_a_join_no_constraint_holds_may_drop_rows(
    as_superuser: Any, show: Show, monkeypatch: pytest.MonkeyPatch
) -> None:
    monkeypatch.setattr(Book._meta.get_field("author"), "db_constraint", False)
    show(Book, lambda qs, _: qs.annotate(n=F("author__name")))

    with pytest.raises(ToolFailed, match=NARROWED):
        query_model("testapp", "Author", fields=["books__title"])


def test_a_schema_gives_the_name_of_a_related_model_and_no_more(make_staff_user: Staff) -> None:
    with acting_as(make_staff_user("ana", perms=_view(Book))):
        schema = inspect_model_schema("testapp", "Book")

    (author,) = [field for field in schema["fields"] if field["name"] == "author"]
    assert author["related_to"] == "testapp.Author"
    assert {field["name"] for field in schema["fields"]} == {"id", "title", "author", "published"}
    assert "email" not in json.dumps(schema)


def test_related_rows_to_load_reach_no_answer(make_staff_user: Staff) -> None:
    """``values()`` drops both, so neither is checked, and a name nobody has is no error."""
    with acting_as(make_staff_user("ana", perms=_view(Book))):
        plain = query_model("testapp", "Book")
        for path in ("author", "nosuch"):
            asked = query_model(
                "testapp", "Book", select_related=[path], prefetch_related=[path, "shelves"]
            )
            assert asked == plain
            one = get_model_instance("testapp", "Book", 7, select_related=[path])
            assert [one] == plain
