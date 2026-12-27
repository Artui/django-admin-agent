from __future__ import annotations

from copy import deepcopy
from pathlib import Path
from typing import Any

import pytest
from django.conf import settings
from django.contrib.auth.models import Permission, User
from django.core.cache import cache
from django.template.loader import get_template
from django.test import override_settings
from playwright.sync_api import expect

from tests.e2e.drawing_model import SURFACE_TITLE
from tests.e2e.test_shown_widgets import authors_widget
from tests.testapp.models import Author, Widget

pytestmark = [
    pytest.mark.e2e,
    pytest.mark.django_db(transaction=True),
    pytest.mark.urls("tests.e2e.urls_widgets"),
    pytest.mark.usefixtures("clear_cache"),
]

ON = override_settings(DJANGO_ADMIN_AGENT={"SAVED_WIDGETS": True})
LIST = "ag-ui-widgets"
LISTED = "/admin/testapp/"


@pytest.fixture
def clear_cache() -> None:
    """The time of each viewer's last refresh is in the cache, which outlives a test's rows."""
    cache.clear()


def _part(page: Any, part: str) -> Any:
    return page.locator(f'{LIST} [part~="{part}"]')


def _staff(name: str, *extra: str) -> User:
    person = User.objects.create_user(name, password="password", is_staff=True)
    codenames = ["view_author", *extra]
    person.user_permissions.add(*Permission.objects.filter(codename__in=codenames))
    return person


def _open_as(page: Any, client: Any, live_server: Any, person: User) -> None:
    client.force_login(person)
    session = {"name": "sessionid", "value": client.cookies["sessionid"].value}
    page.context.add_cookies([session | {"url": live_server.url}])
    page.goto(f"{live_server.url}{LISTED}")
    expect(page.locator(LIST).get_by_text("Ada Lovelace")).to_be_visible()


def _agree(page: Any) -> int:
    with page.expect_response(lambda answer: answer.request.method == "PATCH") as moved:
        _part(page, "share-agree").click()
    return moved.value.status


@ON
def test_a_person_with_the_permission_shares_a_widget_and_takes_it_back(
    admin_page,  # noqa: ANN001
    live_server,  # noqa: ANN001
    client,  # noqa: ANN001
) -> None:
    Author.objects.create(name="Ada Lovelace")
    sharer = _staff("ana", "share_widget")
    authors_widget(sharer)
    _open_as(admin_page, client, live_server, sharer)

    share = _part(admin_page, "share")
    expect(share).to_have_text("Share")
    share.click()
    expect(_part(admin_page, "share-prompt")).to_have_text(f'Share "{SURFACE_TITLE}"?')
    assert _agree(admin_page) == 200
    expect(share).to_have_text("Stop sharing")
    assert Widget.objects.get().scope == "shared"

    share.click()
    assert _agree(admin_page) == 200
    expect(share).to_have_text("Share")
    assert Widget.objects.get().scope == "personal"


@ON
def test_a_saver_without_the_permission_has_no_control_on_a_shared_widget(
    admin_page,  # noqa: ANN001
    live_server,  # noqa: ANN001
    client,  # noqa: ANN001
) -> None:
    Author.objects.create(name="Ada Lovelace")
    saver = _staff("ana")
    authors_widget(saver, scope="shared")

    _open_as(admin_page, client, live_server, saver)
    expect(_part(admin_page, "delete")).to_be_hidden()
    expect(_part(admin_page, "share")).to_be_hidden()

    saver.user_permissions.add(Permission.objects.get(codename="share_widget"))
    admin_page.reload()
    expect(_part(admin_page, "share")).to_have_text("Stop sharing")
    expect(_part(admin_page, "delete")).to_be_visible()


@ON
def test_taking_back_a_widget_whose_saver_is_gone_says_to_delete_it(
    admin_page,  # noqa: ANN001
    live_server,  # noqa: ANN001
    client,  # noqa: ANN001
) -> None:
    Author.objects.create(name="Ada Lovelace")
    saver = _staff("ana")
    authors_widget(saver, scope="shared")
    _open_as(admin_page, client, live_server, _staff("ben", "share_widget"))
    _part(admin_page, "share").click()
    saver.delete()

    assert _agree(admin_page) == 400
    expect(_part(admin_page, "share-status")).to_contain_text("delete it instead")
    assert Widget.objects.get().scope == "shared"

    admin_page.reload()
    expect(_part(admin_page, "delete")).to_be_visible()
    expect(_part(admin_page, "share")).to_be_hidden()


@ON
def test_a_template_of_the_projects_takes_the_share_button_off(
    admin_page,  # noqa: ANN001
    live_server,  # noqa: ANN001
    client,  # noqa: ANN001
    tmp_path,  # noqa: ANN001
) -> None:
    Author.objects.create(name="Ada Lovelace")
    sharer = _staff("ana", "share_widget")
    authors_widget(sharer)
    name = "django_admin_agent/widgets.html"
    source = Path(get_template(name).origin.name).read_text()
    override = tmp_path / name
    override.parent.mkdir()
    override.write_text(
        source.replace("<ag-ui-widgets", '<ag-ui-widgets data-share-button="false"')
    )
    templates = deepcopy(settings.TEMPLATES)
    templates[0]["DIRS"] = [tmp_path, *templates[0]["DIRS"]]

    with override_settings(TEMPLATES=templates):
        _open_as(admin_page, client, live_server, sharer)

    expect(_part(admin_page, "delete")).to_be_visible()
    expect(_part(admin_page, "share")).to_be_hidden()
