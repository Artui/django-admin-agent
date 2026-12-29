from __future__ import annotations

from collections import Counter
from typing import Any

import pytest
from asgiref.sync import sync_to_async
from django.contrib import admin
from django.core.exceptions import ImproperlyConfigured
from django.db import DataError, connection
from django.template import Context, Template
from django.test import AsyncClient, Client, override_settings
from django.test.utils import CaptureQueriesContext
from django.urls import path, reverse
from django_ag_ui import MentionMatch, MentionSource
from pydantic_ai.messages import ModelMessage
from pydantic_ai.models.function import AgentInfo, FunctionModel

from django_admin_agent import AdminAgentServer
from tests.testapp.admin import AuthorAdmin
from tests.testapp.models import Author, Book, Club, Note, Profile, Shelf

pytestmark = pytest.mark.django_db(transaction=True)

NOT_RESOLVED = "not found or not permitted"
VIEWS = ("testapp.view_author", "testapp.view_book")


@pytest.fixture
def mount(settings: Any) -> Any:
    """Serve the sidebar's mount for ``MENTION_MODELS``, and answer what its agent was told."""
    told: list[str] = []

    async def stream(messages: list[ModelMessage], info: AgentInfo) -> Any:
        told.append(info.instructions or "")
        yield "Read."

    def _mount(*models: str, scope: list[str] | None = None, **kwargs: Any) -> list[str]:
        settings.DJANGO_ADMIN_AGENT = {"MENTION_MODELS": list(models), "MODEL_SCOPE": scope}
        server = AdminAgentServer(model=FunctionModel(stream_function=stream), **kwargs)
        settings.ROOT_URLCONF = (
            path("admin/", admin.site.urls),
            path("admin-agent/", server.urls),
        )
        return told

    return _mount


def _sidebar() -> str:
    tag = "{% load django_admin_agent %}{% django_admin_agent_sidebar %}"
    return Template(tag).render(Context())


def _search(user: Any, query: str = "") -> list[dict[str, str]]:
    client = Client()
    client.force_login(user)
    response = client.get(reverse("admin_agent:mentions"), {"trigger": "records", "q": query})
    assert response.status_code == 200, response.content
    return response.json()


def _labels(user: Any, query: str = "") -> list[str]:
    return [match["label"] for match in _search(user, query)]


async def _run(user: Any, *refs: tuple[str, str]) -> None:
    """One run whose message mentions each ``(kind, id)``, as the component posts them."""
    client = AsyncClient()
    await sync_to_async(client.force_login)(user)
    mentions = [{"kind": k, "id": i, "label": "that", "text": "@that"} for k, i in refs]
    message = {"id": "u1", "role": "user", "content": "Who is @that?"}
    body = {
        "threadId": "t1",
        "runId": "r1",
        "state": {},
        "messages": [message | {"metadata": {"mentions": mentions}}],
        "tools": [],
        "context": [],
        "forwardedProps": {},
    }
    response: Any = await client.post(
        reverse("admin_agent:endpoint"), data=body, content_type="application/json"
    )
    frames = "".join([chunk.decode() async for chunk in response.streaming_content])
    assert "RUN_FINISHED" in frames, frames


def _use(monkeypatch: pytest.MonkeyPatch, model: Any, model_admin: Any) -> None:
    monkeypatch.setitem(admin.site._registry, model, model_admin(model, admin.site))


def test_a_search_answers_the_records_the_changelist_would(mount: Any, superuser: Any) -> None:
    ada = Author.objects.create(name="Ada", email="ada@example.com")
    Author.objects.create(name="Bea")
    mount("testapp.Author")

    found = _search(superuser, "ada@")

    assert found == [
        {
            "id": str(ada.pk),
            "kind": "testapp.author",
            "label": f"Author object ({ada.pk})",
            "description": "author",
        }
    ]


def test_the_menu_is_offered_under_the_at_sign(mount: Any, superuser: Any) -> None:
    mount("testapp.Author")
    client = Client()
    client.force_login(superuser)

    triggers = client.get(reverse("admin_agent:mentions")).json()

    assert triggers == [{"name": "records", "trigger": "@", "label": "Records"}]
    assert ' data-mentions-url="/admin-agent/mentions/"' in _sidebar()


def test_a_search_offers_only_models_the_user_may_view(mount: Any, make_staff_user: Any) -> None:
    author = Author.objects.create(name="Ada")
    Book.objects.create(title="Ada's notes", author=author)
    mount("testapp.Author", "testapp.Book")

    kinds = [
        {match["kind"] for match in _search(make_staff_user(name, perms=perms), "ada")}
        for name, perms in {"none": (), "one": VIEWS[:1], "both": VIEWS}.items()
    ]

    assert kinds == [set(), {"testapp.author"}, {"testapp.author", "testapp.book"}]


def test_a_search_covers_no_model_the_host_did_not_list(mount: Any, superuser: Any) -> None:
    author = Author.objects.create(name="Ada")
    Book.objects.create(title="Ada", author=author)
    mount("testapp.Book")

    assert {match["kind"] for match in _search(superuser, "ada")} == {"testapp.book"}


def test_model_scope_narrows_a_search(mount: Any, superuser: Any) -> None:
    author = Author.objects.create(name="Ada")
    Book.objects.create(title="Ada", author=author)
    mount("testapp.Author", "testapp.Book", scope=["testapp.book"])

    assert {match["kind"] for match in _search(superuser, "ada")} == {"testapp.book"}


def test_a_search_offers_only_rows_the_admin_shows_this_user(
    mount: Any, superuser: Any, monkeypatch: pytest.MonkeyPatch
) -> None:
    """``get_queryset`` hides one row, and the check on the object itself another."""

    class Scoped(AuthorAdmin):
        def get_queryset(self, request: Any) -> Any:
            return super().get_queryset(request).exclude(name="Ada hidden")

        def has_view_permission(self, request: Any, obj: Any = None) -> bool:
            return obj is None or obj.name != "Ada refused"

    monkeypatch.setattr(Author, "__str__", lambda self: self.name)
    _use(monkeypatch, Author, Scoped)
    for name in ("Ada hidden", "Ada refused", "Ada shown"):
        Author.objects.create(name=name)
    mount("testapp.Author")

    assert _labels(superuser, "ada") == ["Ada shown"]
    assert _labels(superuser) == ["Ada shown"]


def test_refused_rows_do_not_use_up_the_matches(
    mount: Any, superuser: Any, monkeypatch: pytest.MonkeyPatch
) -> None:
    class Guarded(AuthorAdmin):
        def has_view_permission(self, request: Any, obj: Any = None) -> bool:
            return obj is None or obj.email is not None

    _use(monkeypatch, Author, Guarded)
    Author.objects.bulk_create(Author(name=f"A{n:02}") for n in range(20))
    last = Author.objects.create(name="Z", email="z@example.com")
    mount("testapp.Author")

    assert [match["id"] for match in _search(superuser)] == [str(last.pk)]


def test_the_matches_are_shared_between_the_models(mount: Any, superuser: Any) -> None:
    authors = Author.objects.bulk_create(Author(name=f"A{n:02}") for n in range(60))
    Book.objects.bulk_create(Book(title=f"B{n:02}", author=authors[0]) for n in range(60))
    mount("testapp.Author", "testapp.Book")

    kinds = [match["kind"] for match in _search(superuser)]

    assert kinds == ["testapp.author"] * 10 + ["testapp.book"] * 10


@pytest.mark.parametrize(("most", "each"), [(50, 8), (5, 1)])
def test_many_models_share_the_total_and_none_is_left_out(
    mount: Any, superuser: Any, monkeypatch: pytest.MonkeyPatch, most: int, each: int
) -> None:
    monkeypatch.setattr("django_admin_agent.mentions.admin_mention_source._MAX_MATCHES", most)
    models = (Author, Book, Club, Note, Profile, Shelf)

    class Searchable(admin.ModelAdmin):
        search_fields = ("pk",)

    for model in models:
        _use(monkeypatch, model, Searchable)
    for number in range(12):
        author = Author.objects.create(name=f"A{number}")
        Book.objects.create(title="B", author=author)
        Club.objects.create(name="C")
        Note.objects.create(text="N", about=author)
        Profile.objects.create(author=author)
        Shelf.objects.create(name="S")
    mount(*(model._meta.label for model in models))

    kinds = Counter(match["kind"] for match in _search(superuser))

    assert kinds == {model._meta.label_lower: each for model in models}


def test_one_search_reads_a_bounded_number_of_rows(mount: Any, superuser: Any) -> None:
    mount("testapp.Author")

    with CaptureQueriesContext(connection) as asked:
        _search(superuser, "ada")

    (search,) = [query["sql"] for query in asked if "testapp_author" in query["sql"]]
    assert search.endswith("LIMIT 50")


def test_a_query_with_a_null_character_finds_nothing_and_asks_no_table(
    mount: Any, superuser: Any
) -> None:
    """PostgreSQL raises on one."""
    mount("testapp.Author")

    with CaptureQueriesContext(connection) as asked:
        assert _search(superuser, "a\x00") == []

    assert not [query for query in asked if "testapp_author" in query["sql"]]


def test_a_model_whose_search_fails_leaves_the_others_their_matches(
    mount: Any, superuser: Any, monkeypatch: pytest.MonkeyPatch, caplog: pytest.LogCaptureFixture
) -> None:
    class Broken(admin.ModelAdmin):
        search_fields = ("title",)

        def get_search_results(self, request: Any, queryset: Any, search_term: str) -> Any:
            raise ValueError("not a number")

    _use(monkeypatch, Book, Broken)
    author = Author.objects.create(name="Ada")
    mount("testapp.Book", "testapp.Author")

    assert [match["id"] for match in _search(superuser, "ada")] == [str(author.pk)]
    assert "testapp.Book" in caplog.text
    assert "not a number" in caplog.text


def test_the_first_records_come_in_the_admins_order(mount: Any, superuser: Any) -> None:
    pks = {name: Author.objects.create(name=name).pk for name in ("Bea", "Cy", "Ada")}
    mount("testapp.Author")

    found = [match["id"] for match in _search(superuser)]

    assert found == [str(pks[name]) for name in ("Ada", "Bea", "Cy")]


def test_a_model_the_admin_does_not_order_offers_its_newest_records_first(
    mount: Any, superuser: Any
) -> None:
    author = Author.objects.create(name="Ada")
    books = [Book.objects.create(title=title, author=author) for title in ("old", "new")]
    mount("testapp.Book")

    assert [match["id"] for match in _search(superuser)] == [str(book.pk) for book in books[::-1]]


def test_a_record_found_through_several_rows_is_offered_once(
    mount: Any, superuser: Any, monkeypatch: pytest.MonkeyPatch
) -> None:
    class ByBook(admin.ModelAdmin):
        search_fields = ("books__title",)

    _use(monkeypatch, Author, ByBook)
    author = Author.objects.create(name="Ada")
    for title in ("Notes one", "Notes two"):
        Book.objects.create(title=title, author=author)
    mount("testapp.Author")

    assert len(_search(superuser, "notes")) == 1


def test_a_user_whose_admin_searches_nothing_gets_no_matches_for_a_word(
    mount: Any, superuser: Any, monkeypatch: pytest.MonkeyPatch
) -> None:
    """Django answers every row to a search over no fields."""

    class NoSearch(AuthorAdmin):
        def get_search_fields(self, request: Any) -> tuple[str, ...]:
            return ()

    _use(monkeypatch, Author, NoSearch)
    Author.objects.create(name="Bea")
    mount("testapp.Author")

    assert _search(superuser, "ada") == []
    assert len(_search(superuser)) == 1


@pytest.mark.parametrize(
    ("name", "label"),
    [("Ada\n  Lovelace", "Ada Lovelace"), ("x" * 90, "x" * 79 + "…"), (" \n", "author {pk}")],
)
def test_a_label_is_one_short_line(
    mount: Any, superuser: Any, monkeypatch: pytest.MonkeyPatch, name: str, label: str
) -> None:
    monkeypatch.setattr(Author, "__str__", lambda self: self.name)
    author = Author.objects.create(name=name)
    mount("testapp.Author")

    assert _labels(superuser) == [label.format(pk=author.pk)]


async def test_the_agent_is_told_which_record_was_picked(
    mount: Any, superuser: Any, monkeypatch: pytest.MonkeyPatch
) -> None:
    monkeypatch.setattr(Author, "__str__", lambda self: self.name)
    author = await Author.objects.acreate(name="Ada\nLovelace", email="ada@example.com")
    told = mount("testapp.Author")

    await _run(superuser, ("testapp.author", str(author.pk)))

    assert f"testapp.Author, primary key {author.pk}, named Ada Lovelace" in told[0]
    assert "ada@example.com" not in told[0]


@pytest.mark.parametrize("why", ["permission", "queryset", "object", "scope", "unlisted"])
async def test_a_record_the_user_may_not_view_reads_as_one_that_does_not_exist(
    mount: Any, make_staff_user: Any, monkeypatch: pytest.MonkeyPatch, why: str
) -> None:
    class Guarded(AuthorAdmin):
        def get_queryset(self, request: Any) -> Any:
            rows = super().get_queryset(request)
            return rows.exclude(name="Secret") if why == "queryset" else rows

        def has_view_permission(self, request: Any, obj: Any = None) -> bool:
            allowed = super().has_view_permission(request, obj)
            return allowed and not (why == "object" and obj is not None and obj.name == "Secret")

    monkeypatch.setattr(Author, "__str__", lambda self: self.name)
    _use(monkeypatch, Author, Guarded)
    secret = await Author.objects.acreate(name="Secret")
    listed = "testapp.Book" if why == "unlisted" else "testapp.Author"
    told = mount(listed, scope=["testapp.book"] if why == "scope" else None)
    perms = VIEWS[1:] if why == "permission" else VIEWS
    user = await sync_to_async(make_staff_user)("support", perms=perms)

    await _run(user, ("testapp.author", str(secret.pk)))
    await _run(user, ("testapp.author", "999999"))

    assert NOT_RESOLVED in told[0]
    assert "Secret" not in told[0]
    assert told[0] == told[1]


@pytest.mark.parametrize("bad", ["abc", "", "1.5", "9" * 40, "9" * 5000, "\x00", "1 OR 1=1"])
async def test_a_malformed_id_resolves_to_nothing_and_leaves_the_others_alone(
    mount: Any, superuser: Any, caplog: pytest.LogCaptureFixture, bad: str
) -> None:
    author = await Author.objects.acreate(name="Ada")
    told = mount("testapp.Author")

    await _run(superuser, ("testapp.author", bad), ("testapp.author", str(author.pk)))

    assert f"testapp.Author, primary key {author.pk}, " in told[0]
    assert "failed to resolve" not in caplog.text


@pytest.mark.parametrize("error", [OverflowError, DataError])
async def test_an_id_the_database_refuses_resolves_to_nothing(
    mount: Any,
    superuser: Any,
    monkeypatch: pytest.MonkeyPatch,
    caplog: pytest.LogCaptureFixture,
    error: type[Exception],
) -> None:
    """SQLite on Django 4.2 for a number too long, PostgreSQL for a null character in a text key."""

    class Refusing(AuthorAdmin):
        def get_object(self, request: Any, object_id: str, from_field: str | None = None) -> Any:
            if object_id == "bad":
                raise error("out of range")
            return super().get_object(request, object_id, from_field)

    _use(monkeypatch, Author, Refusing)
    author = await Author.objects.acreate(name="Ada")
    told = mount("testapp.Author")

    await _run(superuser, ("testapp.author", "bad"), ("testapp.author", str(author.pk)))

    assert f"testapp.Author, primary key {author.pk}, " in told[0]
    assert NOT_RESOLVED in told[0]
    assert "failed to resolve" not in caplog.text


async def test_a_mention_does_not_outlive_the_permission(
    mount: Any,
    make_staff_user: Any,
) -> None:
    """The search offered it, and the access went before the message was sent."""
    author = await Author.objects.acreate(name="Ada")
    told = mount("testapp.Author")
    user = await sync_to_async(make_staff_user)("support", perms=VIEWS)
    (match,) = await sync_to_async(_search)(user, "ada")
    await user.user_permissions.aclear()

    await _run(user, (match["kind"], match["id"]))

    assert match["id"] == str(author.pk)
    assert NOT_RESOLVED in told[0]
    assert "primary key" not in told[0]


@pytest.mark.parametrize("models", [None, []])
def test_no_list_means_no_menu(settings: Any, models: Any) -> None:
    settings.DJANGO_ADMIN_AGENT = {"MENTION_MODELS": models}
    settings.ROOT_URLCONF = (path("admin-agent/", AdminAgentServer().urls),)

    assert "data-mentions-url" not in _sidebar()


@pytest.mark.parametrize(
    ("entry", "why"),
    [
        ("testapp.Gadget", "names no installed model"),
        ("nowhere.Author", "names no installed model"),
        ("testapp", "names no installed model"),
        (None, "names no installed model"),
        ("testapp.Shelf", "is not registered with the admin site"),
        ("testapp.Profile", "needs search_fields on its ModelAdmin"),
    ],
)
def test_an_entry_nobody_could_pick_from_is_refused_when_the_server_is_built(
    monkeypatch: pytest.MonkeyPatch, entry: Any, why: str
) -> None:
    _use(monkeypatch, Profile, admin.ModelAdmin)

    with (
        override_settings(DJANGO_ADMIN_AGENT={"MENTION_MODELS": ["testapp.Author", entry]}),
        pytest.raises(ImproperlyConfigured) as refused,
    ):
        AdminAgentServer()

    assert repr(entry) in str(refused.value)
    assert why in str(refused.value)


def test_a_string_in_place_of_the_list_is_refused() -> None:
    with (
        override_settings(DJANGO_ADMIN_AGENT={"MENTION_MODELS": "testapp.Author"}),
        pytest.raises(ImproperlyConfigured, match="is a list of"),
    ):
        AdminAgentServer()


def test_entries_match_whatever_their_case_and_count_once(mount: Any, superuser: Any) -> None:
    Author.objects.create(name="Ada")
    mount("testapp.AUTHOR", "testapp.author")

    assert len(_search(superuser)) == 1


def _tags(trigger: str = "#") -> MentionSource:
    return MentionSource(
        name="tags",
        trigger=trigger,
        label="Tags",
        kinds=("tag",),
        search=lambda request, query: [MentionMatch(id="1", kind="tag", label="Tag")],
        resolve=lambda request, refs: {("tag", "1"): "a tag"},
    )


@pytest.mark.parametrize(
    ("models", "names"), [((), ["tags"]), (("testapp.Author",), ["tags", "records"])]
)
def test_a_source_of_the_hosts_own_is_offered_too(
    mount: Any, superuser: Any, models: tuple[str, ...], names: list[str]
) -> None:
    mount(*models, mentions=[_tags()])
    client = Client()
    client.force_login(superuser)

    offered = [entry["name"] for entry in client.get(reverse("admin_agent:mentions")).json()]

    assert offered == names
    assert ' data-mentions-url="/admin-agent/mentions/"' in _sidebar()


def test_a_source_of_the_hosts_own_cannot_share_the_at_sign(mount: Any) -> None:
    with pytest.raises(ImproperlyConfigured, match="share the trigger '@'"):
        mount("testapp.Author", mentions=[_tags("@")])
