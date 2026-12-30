from __future__ import annotations

import subprocess
import sys
from collections.abc import Callable
from typing import Any

import pytest
from asgiref.sync import sync_to_async
from django.contrib import admin
from django.contrib.auth.models import AnonymousUser, Permission
from django.contrib.contenttypes.models import ContentType
from django.core.exceptions import PermissionDenied
from django.test import RequestFactory
from django.test.utils import isolate_apps
from django.urls import path
from django_spec_agents.widgets.abstract_widget import AbstractWidget
from django_spec_agents.widgets.save_widget import save_widget
from django_spec_agents.widgets.types.widget_draft import WidgetDraft
from django_spec_agents.widgets.types.widget_mode import WidgetMode
from django_spec_agents.widgets.types.widget_scope import WidgetScope
from django_spec_agents.widgets.widget_write_refused_error import WidgetWriteRefusedError

from django_admin_agent.tools.shell.query_model import query_model
from django_admin_agent.widgets.admin_widget_policy import AdminWidgetPolicy
from tests.conftest import acting_as, request_for
from tests.testapp.models import Author, Widget, WidgetPin
from tests.widgets.updating_model import UPDATED, updating_model
from tests.widgets.utils import approve, ask, chat, save, send, serving, signed_in

pytestmark = pytest.mark.django_db
Staff = Callable[..., Any]
POLICY = AdminWidgetPolicy(Widget)
SHARE = "testapp.share_widget"
VIEW = "testapp.view_author"
NAME = "Ximena Zwart"
SURFACE = {"surfaceId": "s", "catalogId": "c", "components": [], "dataModel": {"n": 1}}


def _draft(scope: WidgetScope) -> WidgetDraft:
    return WidgetDraft(
        title="Kept",
        scope=scope,
        mode=WidgetMode.SNAPSHOT,
        operations=[{"version": "1.0", "createSurface": SURFACE}],
    )


def _stored(saver: Any, scope: str = "personal") -> Widget:
    return Widget.objects.create(
        title="Kept",
        scope=scope,
        mode="snapshot",
        catalog_id="c",
        operations=[{"version": "1.0", "createSurface": SURFACE}],
        saved_by=saver,
    )


def test_the_caller_sees_their_own_widgets_and_every_shared_one(make_staff_user: Staff) -> None:
    ana, bob = make_staff_user("ana"), make_staff_user("bob")
    mine, theirs = _stored(ana), _stored(bob)
    shared = _stored(bob, "shared")

    assert set(POLICY.visible(request_for(ana))) == {mine, shared}
    assert set(POLICY.visible(request_for(bob))) == {theirs, shared}


def test_the_policy_leaves_the_staff_gate_to_the_mount(django_user_model: Any) -> None:
    shared = _stored(None, "shared")
    visitor = django_user_model.objects.create_user("visitor")

    assert list(POLICY.visible(request_for(visitor))) == [shared]


def test_only_the_saver_writes_a_personal_widget(make_staff_user: Staff, superuser: Any) -> None:
    ana, sharer = make_staff_user("ana"), make_staff_user("sharer", perms=(SHARE,))
    widget = _stored(ana)

    answers = [POLICY.can_write(request_for(user), widget) for user in (ana, sharer, superuser)]

    assert answers == [True, False, False]


def test_only_the_share_permission_writes_a_shared_widget(
    make_staff_user: Staff, superuser: Any
) -> None:
    ana, sharer = make_staff_user("ana"), make_staff_user("sharer", perms=(SHARE,))
    widget = _stored(ana, "shared")

    answers = [POLICY.can_write(request_for(user), widget) for user in (ana, sharer, superuser)]

    assert answers == [False, True, True]


@isolate_apps("tests.testapp")
def test_the_share_permission_is_named_after_the_model_and_its_app(
    make_staff_user: Staff,
) -> None:
    class Board(AbstractWidget):
        class Meta:
            app_label = "reports"

    own = ContentType.objects.create(app_label="reports", model="board")
    Permission.objects.create(codename="share_board", content_type=own)
    holder = make_staff_user("holder", perms=("reports.share_board",))
    sharer = make_staff_user("sharer", perms=(SHARE,))
    shared = _stored(None, "shared")

    policy = AdminWidgetPolicy(Board)
    answers = [policy.can_write(request_for(user), shared) for user in (holder, sharer)]

    assert answers == [True, False]


def test_a_proxy_asks_for_a_share_permission_of_its_own(make_staff_user: Staff) -> None:
    with isolate_apps("tests.testapp"):

        class Pinboard(Widget):
            class Meta:
                app_label = "testapp"
                proxy = True

    widget = _stored(make_staff_user("ana"), "shared")
    sharer = request_for(make_staff_user("sharer", perms=(SHARE,)))

    assert AdminWidgetPolicy(Widget).can_write(sharer, widget) is True
    assert AdminWidgetPolicy(Pinboard).can_write(sharer, widget) is False


def test_a_widget_whose_saver_was_deleted_is_nobodys(
    superuser: Any, make_staff_user: Staff
) -> None:
    ana = make_staff_user("ana")
    orphan = _stored(ana)
    ana.delete()
    orphan.refresh_from_db()
    assert orphan.saved_by_id is None

    for user in (superuser, AnonymousUser()):
        assert list(POLICY.visible(request_for(user))) == []
        assert POLICY.can_write(request_for(user), orphan) is False


def test_a_widget_keeps_a_viewer_once_personal_only_while_its_saver_exists(
    superuser: Any, make_staff_user: Staff
) -> None:
    ana = make_staff_user("ana")
    widget = _stored(ana)
    assert POLICY.keeps_viewer(request_for(superuser), widget) is True
    ana.is_active = False
    ana.save()
    widget.refresh_from_db()
    assert POLICY.keeps_viewer(request_for(superuser), widget) is True

    ana.delete()
    widget.refresh_from_db()

    assert POLICY.keeps_viewer(request_for(superuser), widget) is False


def test_an_inactive_or_absent_user_sees_and_writes_nothing(make_staff_user: Staff) -> None:
    ana = make_staff_user("ana", perms=(SHARE,))
    personal, shared = _stored(ana), _stored(ana, "shared")
    ana.is_active = False

    for request in (
        request_for(ana),
        request_for(AnonymousUser()),
        request_for(None),
        RequestFactory().get("/"),
    ):
        assert list(POLICY.visible(request)) == []
        assert POLICY.can_write(request, personal) is False
        assert POLICY.can_write(request, shared) is False


def test_a_change_of_scope_needs_the_right_to_write_both(make_staff_user: Staff) -> None:
    class Sharing(AdminWidgetPolicy[Widget]):
        def allows_shared_snapshot(self, request: Any, widget: Widget) -> bool:
            return True

    policy = Sharing(Widget)
    ana, sharer = make_staff_user("ana"), make_staff_user("sharer", perms=(SHARE,))
    personal, shared = _stored(ana), _stored(ana, "shared")

    for user, widget, scope in (
        (ana, personal, WidgetScope.SHARED),
        (ana, shared, WidgetScope.PERSONAL),
        (sharer, personal, WidgetScope.SHARED),
    ):
        with pytest.raises(WidgetWriteRefusedError):
            save_widget(policy, request_for(user), _draft(scope), widget)

    taken = save_widget(policy, request_for(sharer), _draft(WidgetScope.PERSONAL), shared)
    assert (taken.scope, taken.saved_by) == ("personal", sharer)


async def _shared_by(client: Any) -> str:
    """The id of a live widget that ``client`` draws and saves as shared."""
    await Author.objects.acreate(name=NAME)
    await chat(client)
    response = await save(client, scope="shared")
    assert response.status_code == 201, response.content
    return response.json()["id"]


@pytest.mark.django_db(transaction=True)
async def test_only_a_person_with_the_share_permission_is_offered_the_update_of_a_shared_widget(
    make_staff_user: Staff, mounted: Callable[..., None]
) -> None:
    offered: list[list[str]] = []
    mounted(serving(model=updating_model(NAME, offered)))
    staff = sync_to_async(make_staff_user)
    widget = await _shared_by(await signed_in(await staff("ana", perms=(VIEW, SHARE))))
    ben = await staff("ben", perms=(VIEW,))
    client = await signed_in(ben)

    async def offers(thread: str) -> set[bool]:
        """Whether the update was offered, over all the steps of one run about the widget."""
        offered.clear()
        await ask(client, "widget", {"id": widget, "include": "both"}, thread, draws=True)
        assert len(offered) == 4 and all("read_widget" in tools for tools in offered)
        return {"update_widget" in tools for tools in offered}

    without = await offers("t2")
    share = await Permission.objects.aget(codename="share_widget")
    await ben.user_permissions.aadd(share)

    assert without == {False}
    assert await offers("t3") == {True}


@pytest.mark.django_db(transaction=True)
async def test_a_shared_widget_a_colleague_updated_is_theirs_once_taken_back(
    make_staff_user: Staff, mounted: Callable[..., None]
) -> None:
    mounted(serving(model=updating_model(NAME)))
    staff = sync_to_async(make_staff_user)
    ana = await signed_in(await staff("ana", perms=(VIEW, SHARE)))
    colleague = await staff("ben", perms=(VIEW, SHARE))
    ben = await signed_in(colleague)
    widget = await _shared_by(ana)

    asked = await ask(ben, "widget", {"id": widget, "include": "both"}, "t2", draws=True)
    assert "If it is taken back as personal later, it will be yours." in asked
    assert (await Widget.objects.aget()).version == 1
    assert UPDATED in await approve(ben, "update_widget", "t2")
    updated = await send(ana, "get", "widget", widget)
    taken = await send(ana, "patch", "widget", widget, body={"scope": "personal"})

    assert (updated.status_code, taken.status_code) == (200, 200)
    row = await Widget.objects.aget()
    assert (str(row.pk), row.version, row.saved_by_id) == (widget, 2, colleague.pk)
    assert (await send(ana, "get", "widget", widget)).status_code == 404
    assert (await send(ben, "get", "widget", widget)).status_code == 200


def test_a_new_widget_is_saved_as_the_callers(make_staff_user: Staff) -> None:
    ana = make_staff_user("ana")

    saved = save_widget(POLICY, request_for(ana), _draft(WidgetScope.PERSONAL))

    assert (type(saved), saved.saved_by) == (Widget, ana)


def test_a_registered_widget_model_gives_the_agent_every_column(
    make_staff_user: Staff, monkeypatch: pytest.MonkeyPatch
) -> None:
    class Hiding(admin.ModelAdmin):
        fields = ("title",)

    monkeypatch.setitem(admin.site._registry, Widget, Hiding(Widget, admin.site))
    _stored(make_staff_user("ana"))

    with acting_as(make_staff_user("bob", perms=("testapp.view_widget",))):
        (row,) = query_model("testapp", "Widget")

    assert row["operations"][0]["createSurface"]["dataModel"] == {"n": 1}


@pytest.mark.parametrize("registered", [True, False])
def test_a_registered_pin_model_gives_the_agent_who_pinned_what_and_no_widget(
    make_staff_user: Staff, monkeypatch: pytest.MonkeyPatch, registered: bool
) -> None:
    for model in (WidgetPin, *((Widget,) if registered else ())):
        monkeypatch.setitem(admin.site._registry, model, admin.ModelAdmin(model, admin.site))
    ana = make_staff_user("ana")
    widget = _stored(ana)
    pin = WidgetPin.objects.create(user=ana, widget=widget, position=3)

    with acting_as(make_staff_user("bob", perms=("testapp.view_widgetpin",))):
        rows = query_model("testapp", "WidgetPin")
        with pytest.raises(PermissionDenied, match="not readable by this user"):
            query_model("testapp", "WidgetPin", fields=["widget__operations"])

    assert rows == [{"id": pin.pk, "user": ana.pk, "widget": widget.pk, "position": 3}]


@pytest.mark.parametrize("named", ["", "Salaries"])
def test_the_admins_own_page_of_a_pin_shows_what_the_widget_prints_as(
    make_staff_user: Staff, monkeypatch: pytest.MonkeyPatch, settings: Any, named: str
) -> None:
    pins = admin.ModelAdmin(WidgetPin, admin.site)
    monkeypatch.setitem(admin.site._registry, WidgetPin, pins)
    settings.ROOT_URLCONF = (path("admin/", admin.site.urls),)
    if named:
        monkeypatch.setattr(Widget, "__str__", lambda widget: named)
    ana = make_staff_user("ana")
    widget = _stored(ana)
    pin = WidgetPin.objects.create(user=ana, widget=widget)
    request = RequestFactory().get("/")
    request.user = make_staff_user("bob", perms=("testapp.view_widgetpin",))

    page = pins.change_view(request, str(pin.pk)).render()

    assert (named or f"Widget object ({widget.pk})") in page.content.decode()


def test_the_form_of_a_pin_lists_every_widget(
    make_staff_user: Staff, monkeypatch: pytest.MonkeyPatch, settings: Any
) -> None:
    pins = admin.ModelAdmin(WidgetPin, admin.site)
    monkeypatch.setitem(admin.site._registry, WidgetPin, pins)
    settings.ROOT_URLCONF = (path("admin/", admin.site.urls),)
    ana = make_staff_user("ana")
    pin, other = WidgetPin.objects.create(user=ana, widget=_stored(ana)), _stored(ana)
    request = RequestFactory().get("/")
    request.user = make_staff_user("bob", perms=("testapp.change_widgetpin",))

    page = pins.change_view(request, str(pin.pk)).render()

    assert f"Widget object ({other.pk})" in page.content.decode()


def test_the_policy_is_importable_while_the_apps_load() -> None:
    code = (
        "from django.conf import settings; settings.configure();"
        "import django_admin_agent.widgets.admin_widget_policy"
    )
    subprocess.run([sys.executable, "-c", code], check=True, env={}, timeout=60)
