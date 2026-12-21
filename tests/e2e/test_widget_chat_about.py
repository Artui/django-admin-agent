from __future__ import annotations

from typing import Any

import pytest
from django.contrib.auth.models import User
from django.core.cache import cache
from django.test import override_settings
from django.utils.translation import gettext_lazy
from playwright.sync_api import expect

from tests.e2e.conftest import send_message
from tests.e2e.drawing_model import SURFACE_TITLE
from tests.e2e.test_shown_widgets import authors_widget
from tests.testapp.models import Author, Widget

pytestmark = [
    pytest.mark.e2e,
    pytest.mark.django_db(transaction=True),
    pytest.mark.urls("tests.e2e.urls_widget_chat_about"),
]

ON = {"SAVED_WIDGETS": True}
ASK = "Chat about this"
AUTHOR = "Ada Lovelace"
REFUSED = "This widget is not available to the person you are talking to."


@pytest.fixture(autouse=True)
def _authors() -> None:
    """The time of each viewer's last refresh is in the cache, which outlives a test's rows."""
    cache.clear()
    Author.objects.create(name=AUTHOR)


def _open(page, url: str) -> Any:  # noqa: ANN001
    """The page at ``url`` once its lists and its sidebar have loaded all they ask for."""
    page.goto(url, wait_until="networkidle")
    expect(_buttons(page, "Pin").first).to_be_visible()
    return page.locator("ag-ui-chat")


def _buttons(within, name: str = ASK) -> Any:  # noqa: ANN001
    return within.get_by_role("button", name=name, exact=True)


@override_settings(DJANGO_ADMIN_AGENT=ON)
def test_the_button_opens_the_sidebar_on_the_widget_and_the_agent_reads_it(
    admin_page,  # noqa: ANN001
    live_server,  # noqa: ANN001
) -> None:
    authors_widget(User.objects.get())
    chat = _open(admin_page, f"{live_server.url}/admin/")
    expect(chat).to_have_attribute("collapsed", "")

    _buttons(admin_page).click()

    expect(chat).not_to_have_attribute("collapsed", "")
    expect(chat.locator('[part~="reference-label"]')).to_have_text(SURFACE_TITLE)
    expect(chat.locator('[part~="reference-label"]')).to_be_visible()
    expect(chat.locator(".input")).to_be_focused()
    expect(chat.locator(".message")).to_have_count(0)
    send_message(admin_page, "Who is on it?")
    expect(chat.locator(".message--assistant")).to_contain_text(f"It says {AUTHOR}.", timeout=15000)


@override_settings(DJANGO_ADMIN_AGENT=ON)
def test_a_widget_that_became_someone_elses_is_refused(admin_page, live_server) -> None:  # noqa: ANN001
    """A superuser too: the page still names the widget, and `AdminWidgetPolicy` decides."""
    saver = User.objects.create_user("ben", password="password", is_staff=True)
    widget = authors_widget(saver, scope="shared")
    chat = _open(admin_page, f"{live_server.url}/admin/testapp/")
    _buttons(admin_page).click()
    expect(chat.locator('[part~="reference-label"]')).to_have_text(SURFACE_TITLE)
    Widget.objects.filter(pk=widget.pk).update(scope="personal", title="Ben's own")

    with admin_page.expect_response(f"{live_server.url}/admin-agent/") as answered:
        send_message(admin_page, "Who is on it?")

    expect(chat.locator(".message--assistant")).to_contain_text(REFUSED, timeout=15000)
    said = answered.value.text()
    assert REFUSED in said
    assert not [kept for kept in (AUTHOR, "Grace Hopper", "Ben's own") if kept in said]


@override_settings(DJANGO_ADMIN_AGENT=ON)
def test_only_the_lists_of_the_sidebars_own_mount_have_the_button(admin_page, live_server) -> None:  # noqa: ANN001
    authors_widget(User.objects.get())
    chat = _open(admin_page, f"{live_server.url}/several-lists/")
    lists = admin_page.locator("ag-ui-widgets")

    expect(_buttons(lists, "Pin")).to_have_count(3)
    expect(_buttons(lists)).to_have_count(2)
    expect(_buttons(lists.nth(2))).to_have_count(0)
    _buttons(lists.nth(1)).click()
    expect(chat.locator('[part~="reference-label"]')).to_have_text(SURFACE_TITLE)


@override_settings(DJANGO_ADMIN_AGENT=ON)
def test_a_page_without_the_sidebar_has_no_button(admin_page, live_server) -> None:  # noqa: ANN001
    authors_widget(User.objects.get())
    _open(admin_page, f"{live_server.url}/no-sidebar/")

    expect(_buttons(admin_page)).to_have_count(0)


@override_settings(DJANGO_ADMIN_AGENT=ON)
def test_the_button_waits_for_a_sidebar_that_loads_late(admin_page, live_server) -> None:  # noqa: ANN001
    authors_widget(User.objects.get())
    held: list[Any] = []
    admin_page.route("**/agents-web-components.bundle.js", lambda route: held.append(route))
    admin_page.goto(f"{live_server.url}/several-lists/", wait_until="commit")
    expect(_buttons(admin_page, "Pin")).to_have_count(3)
    expect(_buttons(admin_page)).to_have_count(0)

    (script,) = held
    script.continue_()

    _buttons(admin_page).first.click()
    expect(admin_page.locator('ag-ui-chat [part~="reference-label"]')).to_have_text(SURFACE_TITLE)


@override_settings(DJANGO_ADMIN_AGENT=ON)
def test_the_button_is_there_when_the_list_loads_after_the_sidebar(admin_page, live_server) -> None:  # noqa: ANN001
    authors_widget(User.objects.get())
    held: list[Any] = []
    admin_page.route("**/admin_widgets.js", lambda route: held.append(route))
    admin_page.goto(f"{live_server.url}/admin/", wait_until="commit")
    expect(admin_page.locator("ag-ui-chat .launcher")).to_be_visible()

    (script,) = held
    script.continue_()

    expect(_buttons(admin_page)).to_be_visible()


@override_settings(
    DJANGO_ADMIN_AGENT={**ON, "SAVED_WIDGETS_STRINGS": {"chatAbout": gettext_lazy("Ask about it")}}
)
def test_the_button_says_what_the_strings_setting_says_and_css_hides_it(
    admin_page,  # noqa: ANN001
    live_server,  # noqa: ANN001
) -> None:
    authors_widget(User.objects.get())
    _open(admin_page, f"{live_server.url}/admin/")
    expect(_buttons(admin_page, "Ask about it")).to_be_visible()

    admin_page.add_style_tag(content="ag-ui-widgets::part(chat-about) { display: none; }")

    expect(_buttons(admin_page, "Ask about it")).to_have_count(0)
    expect(_buttons(admin_page, "Pin")).to_be_visible()
