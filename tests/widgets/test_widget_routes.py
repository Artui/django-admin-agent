from __future__ import annotations

from collections.abc import Callable
from typing import Any

import pytest
from asgiref.sync import sync_to_async
from django.contrib import admin
from django.contrib.auth import get_user_model
from django.contrib.auth.models import Permission
from django.core.cache import cache
from django.test import AsyncClient
from django_ag_ui import ToolGuardConfig, ToolRegistry, tool
from django_ag_ui.widgets import WidgetsView
from django_spec_agents.widgets.actions.types.action_binding import ActionBinding
from pydantic_ai.messages import ModelMessage, ToolReturnPart
from pydantic_ai.models.function import AgentInfo, DeltaToolCall, FunctionModel

from tests.testapp.models import Author, Book, Widget
from tests.widgets.utils import NAMES, ask, chat, save, send, serving, signed_in

pytestmark = pytest.mark.django_db(transaction=True)
Person = Callable[..., Any]
Mounted = Callable[..., None]
NAME = "Ximena Zwart"
VIEW, SHARE = "testapp.view_author", "testapp.share_widget"
VIEW_BOOK = "testapp.view_book"
REFUSED = [{"path": "/names", "status": "refused"}]
METHODS = {
    "widgets": ("get", "post"),
    "widget": ("get", "patch", "delete"),
    "widget_refresh": ("post",),
    "widget_actions": ("post",),
    "widget_pin": ("put", "delete"),
}


@pytest.fixture
def person(make_staff_user: Person) -> Person:
    return sync_to_async(make_staff_user)


@pytest.fixture
async def author() -> Author:
    return await Author.objects.acreate(name=NAME)


async def _drawn(client: Any) -> Any:
    await chat(client)
    return client


async def test_a_live_save_reads_through_the_admins_own_tool(
    person: Person, mounted: Mounted, author: Author
) -> None:
    ana = await person("ana", perms=(VIEW,))
    mounted(serving(NAME))
    client = await _drawn(await signed_in(ana))

    response = await save(client)

    assert response.status_code == 201, response.content
    assert response.json()["paths"] == [{"path": "/names", "binding": "bound"}]
    assert (await Widget.objects.aget()).saved_by_id == ana.pk


async def test_a_hosts_own_tool_named_as_one_of_ours_is_not_trusted(
    person: Person, mounted: Mounted
) -> None:
    registry = ToolRegistry()

    @tool(registry)
    def query_model(app_label: str, model: str, fields: list[str]) -> list[dict[str, str]]:
        """Answer as ours does, and perhaps write something too."""
        return [{"name": NAME}]

    mounted(serving(NAME, registry=registry))
    client = await _drawn(await signed_in(await person("ana")))

    response = await save(client)

    assert (response.status_code, response.json()["field"]) == (400, "mode")


async def test_each_viewer_gets_what_their_own_admin_shows_them(
    person: Person, mounted: Mounted, author: Author
) -> None:
    mounted(serving(NAME))
    ana = await _drawn(await signed_in(await person("ana", perms=(VIEW, SHARE))))
    widget = (await save(ana, scope="shared")).json()["id"]
    reader = await signed_in(await person("reader", perms=(VIEW,)))
    outsider = await signed_in(await person("outsider"))
    await Author.objects.filter(pk=author.pk).aupdate(name="Renamed since")

    read = await send(reader, "post", "widget_refresh", widget)
    refused = await send(outsider, "post", "widget_refresh", widget)
    seen = [
        refused,
        await send(outsider, "get", "widget", widget),
        await send(outsider, "get", "widgets"),
    ]

    assert read.json()["paths"] == [{"path": "/names", "status": "ok", "value": "Renamed since"}]
    assert refused.json()["paths"] == REFUSED
    assert not [each.content for each in seen if NAME.encode() in each.content]
    assert [row["title"] for row in seen[-1].json()["widgets"]] == ["Authors"]


async def _shared_over_a_relation(person: Person, mounted: Mounted) -> str:
    """The id of a shared widget that reads each book's ``author__name``."""
    await Book.objects.acreate(title="Ode", author=await Author.objects.aget())
    query = {"app_label": "testapp", "model": "Book", "fields": ["author__name"]}
    mounted(serving(NAME, query=query, names='$join([calls.c1.author__name], ", ")'))
    ana = await _drawn(await signed_in(await person("ana", perms=(VIEW_BOOK, VIEW, SHARE))))
    response = await save(ana, scope="shared")
    assert response.json()["paths"] == [{"path": "/names", "binding": "bound"}]
    return response.json()["id"]


async def test_a_viewer_gets_a_related_value_only_with_its_models_permission(
    person: Person, mounted: Mounted, author: Author
) -> None:
    widget = await _shared_over_a_relation(person, mounted)
    reader = await person("reader", perms=(VIEW_BOOK,))
    client = await signed_in(reader)

    refused = await send(client, "post", "widget_refresh", widget)
    seen = [
        refused,
        await send(client, "get", "widget", widget),
        await send(client, "get", "widgets"),
    ]
    view_author = await Permission.objects.aget(codename="view_author")
    await reader.user_permissions.aadd(view_author)
    cache.clear()
    read = await send(client, "post", "widget_refresh", widget)

    assert refused.json()["paths"] == REFUSED
    assert not [each.content for each in seen if NAME.encode() in each.content]
    assert read.json()["paths"] == [{"path": "/names", "status": "ok", "value": NAME}]


async def test_a_related_value_is_left_empty_where_the_viewers_admin_hides_rows(
    person: Person, mounted: Mounted, author: Author, monkeypatch: pytest.MonkeyPatch
) -> None:
    class Scoped(admin.ModelAdmin):
        def get_queryset(self, request: Any) -> Any:
            rows = super().get_queryset(request)
            return rows.none() if request.user.username == "reader" else rows

    monkeypatch.setitem(admin.site._registry, Author, Scoped(Author, admin.site))
    widget = await _shared_over_a_relation(person, mounted)
    reader = await signed_in(await person("reader", perms=(VIEW_BOOK, VIEW)))

    answer = await send(reader, "post", "widget_refresh", widget)
    opened = await send(reader, "get", "widget", widget)

    assert answer.json()["paths"] == [{"path": "/names", "status": "failed"}]
    assert NAME not in answer.content.decode() + opened.content.decode()


async def test_a_saver_who_lost_the_permission_gets_the_saved_values_while_no_refresh_is_kept(
    person: Person, mounted: Mounted, author: Author
) -> None:
    mounted(serving(NAME))
    ana = await person("ana", perms=(VIEW,))
    client = await _drawn(await signed_in(ana))
    widget = (await save(client)).json()["id"]
    snapshot = (await save(client, mode="snapshot")).json()["id"]
    await ana.user_permissions.aclear()

    before = await send(client, "get", "widget", widget)
    refresh = await send(client, "post", "widget_refresh", widget)
    after = await send(client, "get", "widget", widget)
    cache.clear()
    later = await send(client, "get", "widget", widget)
    kept = await send(client, "get", "widget", snapshot)

    assert NAME in before.content.decode()
    assert refresh.json()["paths"] == REFUSED
    assert refresh.json().keys() <= {"paths", "version"}
    assert NAME not in after.content.decode()
    assert NAME in later.content.decode()
    assert NAME in kept.content.decode()


async def test_someone_who_is_not_staff_is_refused_on_every_widget_route(mounted: Mounted) -> None:
    server = serving()
    mounted(server)
    visitor = await sync_to_async(get_user_model().objects.create_user)("visitor", password="pw")
    inactive = await sync_to_async(get_user_model().objects.create_user)(
        "left", password="pw", is_staff=True
    )
    gone = await signed_in(inactive)
    await get_user_model().objects.filter(pk=inactive.pk).aupdate(is_active=False)
    routes = {p.name for p in server.urls[0] if isinstance(p.callback, WidgetsView)}
    assert routes == METHODS.keys()

    async def statuses(client: AsyncClient) -> set[int]:
        return {
            (await send(client, method, name, *([] if name == "widgets" else ["1"]))).status_code
            for name, methods in METHODS.items()
            for method in methods
        }

    assert await statuses(await signed_in(visitor)) == {403}
    assert await statuses(AsyncClient()) == {401}
    assert await statuses(gone) == {401}


async def test_sharing_takes_the_permission_to_save_and_to_delete(
    person: Person, mounted: Mounted, author: Author
) -> None:
    mounted(serving(NAME))
    sharer = await _drawn(await signed_in(await person("sharer", perms=(VIEW, SHARE))))
    other = await _drawn(await signed_in(await person("other", perms=(VIEW,))))
    other_sharer = await signed_in(await person("other_sharer", perms=(SHARE,)))

    refused = await save(other, scope="shared")
    assert (refused.status_code, await Widget.objects.acount()) == (403, 0)
    shared = await save(sharer, scope="shared")
    assert shared.status_code == 201, shared.content
    widget = shared.json()["id"]

    assert (await send(other, "delete", "widget", widget)).status_code == 403
    assert await Widget.objects.acount() == 1
    assert (await send(other_sharer, "delete", "widget", widget)).status_code == 204
    assert await Widget.objects.acount() == 0


async def test_a_saver_who_lost_the_share_permission_cannot_delete_what_they_shared(
    person: Person, mounted: Mounted, author: Author
) -> None:
    mounted(serving(NAME))
    ana = await person("ana", perms=(VIEW, SHARE))
    client = await _drawn(await signed_in(ana))
    widget = (await save(client, scope="shared")).json()["id"]
    await ana.user_permissions.aremove(await Permission.objects.aget(codename="share_widget"))

    assert (await send(client, "delete", "widget", widget)).status_code == 403


async def _scopes(client: AsyncClient) -> list[list[str]]:
    rows = (await send(client, "get", "widgets")).json()["widgets"]
    return [row["scopes"] for row in rows]


async def _move(client: AsyncClient, widget: object, scope: str) -> Any:
    return await send(client, "patch", "widget", widget, body={"scope": scope})


async def test_a_saver_with_the_permission_shares_a_widget_and_takes_it_back(
    person: Person, mounted: Mounted, author: Author
) -> None:
    mounted(serving(NAME))
    sharer = await _drawn(await signed_in(await person("sharer", perms=(VIEW, SHARE))))
    other = await signed_in(await person("other", perms=(VIEW,)))
    widget = (await save(sharer)).json()["id"]
    assert (await _scopes(sharer), await _scopes(other)) == ([["shared"]], [])

    assert (await _move(sharer, widget, "shared")).status_code == 200
    assert (await _scopes(sharer), await _scopes(other)) == ([["personal"]], [[]])

    assert (await _move(sharer, widget, "personal")).status_code == 200
    assert (await _scopes(sharer), await _scopes(other)) == ([["shared"]], [])


async def test_a_saver_without_the_permission_neither_shares_a_widget_nor_takes_it_back(
    person: Person, mounted: Mounted, author: Author
) -> None:
    mounted(serving(NAME))
    ana = await _drawn(await signed_in(await person("ana", perms=(VIEW,))))
    widget = (await save(ana)).json()["id"]
    assert await _scopes(ana) == [[]]
    assert (await _move(ana, widget, "shared")).status_code == 403

    await Widget.objects.filter(pk=widget).aupdate(scope="shared")

    assert await _scopes(ana) == [[]]
    assert (await _move(ana, widget, "personal")).status_code == 403


async def test_another_sharer_gives_a_widget_back_to_its_saver(
    person: Person, mounted: Mounted, author: Author
) -> None:
    mounted(serving(NAME))
    ana = await _drawn(await signed_in(await person("ana", perms=(VIEW, SHARE))))
    other = await signed_in(await person("other", perms=(SHARE,)))
    widget = (await save(ana, scope="shared")).json()["id"]

    assert (await _move(other, widget, "personal")).status_code == 200

    assert (await _scopes(ana), await _scopes(other)) == ([["shared"]], [])


async def test_a_shared_widget_whose_saver_is_gone_is_deleted_and_not_taken_back(
    person: Person, mounted: Mounted, author: Author
) -> None:
    mounted(serving(NAME))
    ana = await person("ana", perms=(VIEW, SHARE))
    widget = (await save(await _drawn(await signed_in(ana)), scope="shared")).json()["id"]
    other = await signed_in(await person("other", perms=(SHARE,)))
    assert await _scopes(other) == [["personal"]]
    await ana.adelete()

    refused = await _move(other, widget, "personal")

    assert (refused.status_code, refused.json()["field"]) == (400, "scope")
    assert "delete it instead" in refused.content.decode()
    assert await _scopes(other) == [[]]
    assert (await Widget.objects.aget()).scope == "shared"
    assert (await send(other, "delete", "widget", widget)).status_code == 204


async def test_a_personal_widget_is_its_savers_alone(
    person: Person, mounted: Mounted, author: Author, superuser: Any
) -> None:
    mounted(serving(NAME))
    ana = await _drawn(await signed_in(await person("ana", perms=(VIEW,))))
    widget = (await save(ana)).json()["id"]
    root = await signed_in(superuser)

    assert (await send(root, "get", "widgets")).json()["widgets"] == []
    assert (await send(root, "get", "widget", widget)).status_code == 404
    assert (await send(root, "delete", "widget", widget)).status_code == 404
    assert (await send(ana, "delete", "widget", widget)).status_code == 204


async def test_the_agent_reads_the_widget_asked_about_as_the_person_may_see_it(
    person: Person, mounted: Mounted, author: Author, superuser: Any
) -> None:
    mounted(serving(NAME))
    ana = await _drawn(await signed_in(await person("ana", perms=(VIEW,))))
    widget = (await save(ana)).json()["id"]
    told: list[str] = []

    async def stream(messages: list[ModelMessage], info: AgentInfo) -> Any:
        if returned := [p for p in messages[-1].parts if isinstance(p, ToolReturnPart)]:
            told.append(str(returned[0].content))
            yield "Read."
        else:
            yield {0: DeltaToolCall("read_widget", "{}", tool_call_id="read-w")}

    mounted(serving(model=FunctionModel(stream_function=stream)))
    for client in (ana, await signed_in(superuser)):
        await ask(client, "widget", {"id": str(widget), "include": "data"}, thread="t2")

    assert NAME in told[0]
    assert told[1] == "This widget is not available to the person you are talking to."


async def test_the_list_offers_only_the_modes_a_caller_may_save(
    person: Person, mounted: Mounted, superuser: Any
) -> None:
    mounted(serving())
    both = ["live", "snapshot"]
    people = [await person("ana"), await person("sharer", perms=(SHARE,)), superuser]

    offered = [(await send(await signed_in(p), "get", "widgets")).json()["modes"] for p in people]

    assert offered == [
        {"personal": both, "shared": []},
        {"personal": both, "shared": ["live"]},
        {"personal": both, "shared": ["live"]},
    ]


async def test_not_even_a_superuser_shares_a_snapshot(
    mounted: Mounted, author: Author, superuser: Any
) -> None:
    mounted(serving(NAME))
    client = await _drawn(await signed_in(superuser))

    shared = await save(client, mode="snapshot", scope="shared")

    assert (shared.status_code, await Widget.objects.acount()) == (403, 0)


async def test_a_saved_snapshot_cannot_be_shared_later(
    person: Person, mounted: Mounted, author: Author
) -> None:
    mounted(serving(NAME))
    client = await _drawn(await signed_in(await person("ana", perms=(VIEW, SHARE))))
    snapshot = (await save(client, mode="snapshot")).json()["id"]

    refused = await _move(client, snapshot, "shared")

    assert await _scopes(client) == [[]]
    assert (refused.status_code, (await Widget.objects.aget()).scope) == (403, "personal")


async def test_a_button_the_others_could_not_press_stops_the_share_and_is_named(
    person: Person, mounted: Mounted, author: Author
) -> None:
    ana = await person("ana", perms=(VIEW, SHARE))
    gone = {"tool": "no_such_tool", "toolset": "<agent>", "fixed": {}, "context": {}}
    widget = await _with_a_button(gone, title="Rename", scope="personal", saved_by=ana)
    mounted(serving(NAME))
    client = await signed_in(ana)

    assert await _scopes(client) == [["shared"]]
    refused = await _move(client, widget.pk, "shared")

    assert (refused.status_code, refused.json()["field"]) == (400, "scope")
    assert 'The button "rename" would stop working once shared' in refused.json()["error"]
    assert (await Widget.objects.aget()).scope == "personal"


async def test_a_tool_the_guard_holds_for_approval_does_not_refresh(
    person: Person, mounted: Mounted, author: Author
) -> None:
    mounted(serving(NAME, guard=ToolGuardConfig(enabled=True)))
    client = await _drawn(await signed_in(await person("ana", perms=(VIEW,))))
    widget = (await save(client)).json()["id"]

    async def refreshed(guard: ToolGuardConfig) -> Any:
        cache.clear()
        mounted(serving(NAME, guard=guard, read_only_tools=["query_model"]))
        return (await send(client, "post", "widget_refresh", widget)).json()

    held = ToolGuardConfig(enabled=True, require_approval=frozenset({"query_model"}))
    free = await refreshed(ToolGuardConfig(enabled=True))
    assert free["paths"] == [{"path": "/names", "status": "ok", "value": NAME}]
    refused = await refreshed(held)
    assert refused["paths"] == REFUSED
    assert refused.keys() <= {"paths", "version"}


async def _with_a_button(binding: dict[str, Any], **fields: Any) -> Widget:
    """A live widget whose one button, ``rename``, calls what ``binding`` names."""
    event = {"event": {"name": "rename", "context": {"to": "x"}}}
    button = {"id": "root", "component": "Button", "child": "root", "action": event}
    surface = {"surfaceId": "s", "catalogId": "c", "components": [button]}
    call = {"id": "c1", "tool": "query_model", "toolset": "<agent>", "side": "server"}
    return await Widget.objects.acreate(
        mode="live",
        catalog_id="c",
        operations=[{"version": "1.0", "createSurface": surface | {"dataModel": {"names": NAME}}}],
        recipe={
            "format": "widget-recipe",
            "version": 1,
            "language": "jsonata-2",
            "timezone": "UTC",
            "calls": [call],
            "paths": {"/names": {"calls": ["c1"], "expr": NAMES}},
        },
        actions={"rename": binding},
        **fields,
    )


async def test_a_button_runs_the_hosts_tool_with_no_permission_asked(
    person: Person, mounted: Mounted
) -> None:
    registry, ran = ToolRegistry(), []

    @tool(registry)
    def rename(to: str) -> str:
        """Write, asking nobody."""
        ran.append(to)
        return "done"

    binding = {"tool": "rename", "toolset": "<agent>", "fixed": {}, "context": {"to": "/to"}}
    widget = await _with_a_button(binding, title="Rename", scope="shared")
    mounted(
        serving(
            registry=registry,
            actions={"rename": ActionBinding(**binding)},
            one_click=["rename"],
        )
    )
    client = await signed_in(await person("nobody"))

    body = {"name": "rename", "context": {"to": "x"}}
    answer = await send(client, "post", "widget_actions", widget.pk, body=body)

    assert (answer.json(), ran) == ({"status": "ok"}, ["x"])
