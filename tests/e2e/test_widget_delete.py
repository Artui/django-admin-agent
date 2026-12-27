from __future__ import annotations

from typing import Any

import pytest
from django.contrib.auth.models import Permission, User
from django.core.cache import cache
from django.test import override_settings
from playwright.sync_api import expect

from tests.e2e.drawing_model import SURFACE_TITLE
from tests.e2e.test_shown_widgets import authors_widget
from tests.testapp.models import Author, Widget, WidgetPin

pytestmark = [
    pytest.mark.e2e,
    pytest.mark.django_db(transaction=True),
    pytest.mark.urls("tests.e2e.urls_widgets"),
    pytest.mark.usefixtures("clear_cache"),
]

ON = override_settings(DJANGO_ADMIN_AGENT={"SAVED_WIDGETS": True})
LIST = "ag-ui-widgets"


@pytest.fixture
def clear_cache() -> None:
    """The time of each viewer's last refresh is in the cache, which outlives a test's rows."""
    cache.clear()


def _part(page: Any, part: str) -> Any:
    return page.locator(f'{LIST} [part~="{part}"]')


def _sign_in_as_staff_without_share(page: Any, client: Any, live_server: Any) -> User:
    viewer = User.objects.create_user("ben", password="password", is_staff=True)
    viewer.user_permissions.add(
        *Permission.objects.filter(codename__in=["view_author", "view_book"])
    )
    client.force_login(viewer)
    session = {"name": "sessionid", "value": client.cookies["sessionid"].value}
    page.context.add_cookies([session | {"url": live_server.url}])
    return viewer


@ON
def test_a_person_deletes_their_own_widget_after_being_asked(admin_page, live_server) -> None:  # noqa: ANN001
    Author.objects.create(name="Ada Lovelace")
    authors_widget(User.objects.get())
    admin_page.goto(f"{live_server.url}/admin/")
    expect(_part(admin_page, "delete")).to_be_visible()

    _part(admin_page, "delete").click()
    expect(_part(admin_page, "delete-prompt")).to_have_text(f'Delete "{SURFACE_TITLE}"?')
    _part(admin_page, "delete-cancel").click()
    expect(_part(admin_page, "delete-question")).to_be_hidden()
    assert Widget.objects.count() == 1

    _part(admin_page, "delete").click()
    with admin_page.expect_response(lambda a: a.request.method == "DELETE") as deleted:
        _part(admin_page, "delete-agree").click()
    assert deleted.value.status == 204
    expect(admin_page.locator(LIST).get_by_text("Ada Lovelace")).to_have_count(0)
    assert Widget.objects.count() == 0


@ON
def test_a_person_without_the_share_permission_has_no_delete_button_on_a_shared_widget(
    admin_page,  # noqa: ANN001
    live_server,  # noqa: ANN001
    client,  # noqa: ANN001
) -> None:
    Author.objects.create(name="Ada Lovelace")
    authors_widget(User.objects.get(), scope="shared")
    viewer = _sign_in_as_staff_without_share(admin_page, client, live_server)
    admin_page.goto(f"{live_server.url}/admin/testapp/")
    expect(admin_page.locator(LIST).get_by_text("Ada Lovelace")).to_be_visible()
    expect(_part(admin_page, "delete")).to_be_hidden()

    viewer.user_permissions.add(Permission.objects.get(codename="share_widget"))
    admin_page.reload()
    expect(_part(admin_page, "delete")).to_be_visible()


@ON
def test_a_person_who_lost_the_share_permission_since_the_page_opened_reads_why(
    admin_page,  # noqa: ANN001
    live_server,  # noqa: ANN001
    client,  # noqa: ANN001
) -> None:
    Author.objects.create(name="Ada Lovelace")
    authors_widget(User.objects.get(), scope="shared")
    viewer = _sign_in_as_staff_without_share(admin_page, client, live_server)
    share = Permission.objects.get(codename="share_widget")
    viewer.user_permissions.add(share)
    admin_page.goto(f"{live_server.url}/admin/testapp/")
    expect(admin_page.locator(LIST).get_by_text("Ada Lovelace")).to_be_visible()

    _part(admin_page, "delete").click()
    expect(_part(admin_page, "delete-shared")).to_be_visible()
    viewer.user_permissions.remove(share)
    with admin_page.expect_response(lambda a: a.request.method == "DELETE") as refused:
        _part(admin_page, "delete-agree").click()

    assert refused.value.status == 403
    expect(_part(admin_page, "delete-status")).to_have_text("You may not delete this widget.")
    expect(admin_page.locator(LIST).get_by_text("Ada Lovelace")).to_be_visible()
    assert Widget.objects.count() == 1


@ON
def test_pinning_and_unpinning_each_answer_204_and_the_pin_follows(admin_page, live_server) -> None:  # noqa: ANN001
    Author.objects.create(name="Ada Lovelace")
    authors_widget(User.objects.get())
    WidgetPin.objects.all().delete()
    pin = admin_page.locator(LIST).get_by_role("button", name="Pin", exact=True)
    admin_page.goto(f"{live_server.url}/admin/testapp/")
    expect(pin).to_be_visible()

    with admin_page.expect_response(lambda a: a.url.endswith("/pin/")) as pinned:
        pin.click()
    assert (pinned.value.request.method, pinned.value.status) == ("PUT", 204)
    assert WidgetPin.objects.count() == 1

    with admin_page.expect_response(lambda a: a.url.endswith("/pin/")) as unpinned:
        pin.click()
    assert (unpinned.value.request.method, unpinned.value.status) == ("DELETE", 204)
    assert WidgetPin.objects.count() == 0
