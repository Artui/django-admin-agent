from __future__ import annotations

import subprocess
import sys
from collections.abc import Callable
from typing import Any

import pytest
from django.contrib import admin
from django.contrib.auth.models import AnonymousUser
from django.test import RequestFactory
from django_spec_agents.widgets.save_widget import save_widget
from django_spec_agents.widgets.types.widget_draft import WidgetDraft
from django_spec_agents.widgets.types.widget_mode import WidgetMode
from django_spec_agents.widgets.types.widget_scope import WidgetScope
from django_spec_agents.widgets.widget_write_refused_error import WidgetWriteRefusedError

from django_admin_agent.tools.shell.query_model import query_model
from django_admin_agent.widgets.admin_widget_policy import AdminWidgetPolicy
from tests.conftest import acting_as, request_for
from tests.testapp.models import Widget

pytestmark = pytest.mark.django_db
Staff = Callable[..., Any]
POLICY = AdminWidgetPolicy(Widget)
SHARE = "testapp.share_widget"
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


def test_the_policy_is_importable_while_the_apps_load() -> None:
    code = (
        "from django.conf import settings; settings.configure();"
        "import django_admin_agent.widgets.admin_widget_policy"
    )
    subprocess.run([sys.executable, "-c", code], check=True, env={}, timeout=60)
