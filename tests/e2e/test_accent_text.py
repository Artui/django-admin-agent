from __future__ import annotations

import pytest
from django.test import override_settings
from playwright.sync_api import expect

import tests.e2e.scripted_model as scripted
from tests.e2e.conftest import open_sidebar, send_message
from tests.e2e.text_contrast import text_contrast

pytestmark = [pytest.mark.e2e, pytest.mark.django_db(transaction=True)]

SCHEMES = pytest.mark.parametrize("scheme", ["light", "dark"])


def _open(page, live_server, scheme):  # noqa: ANN001, ANN202
    page.emulate_media(color_scheme=scheme)
    page.goto(f"{live_server.url}/admin/testapp/author/add/")
    return open_sidebar(page)


def _assert_readable(locator) -> None:  # noqa: ANN001
    expect(locator).to_be_visible(timeout=15000)
    assert text_contrast(locator) >= 4.5


@SCHEMES
@pytest.mark.parametrize("theme", ["quiet", "soft", "ledger", "classic", "code", "light", "dark"])
def test_what_waits_for_a_person_is_readable(theme, scheme, admin_page, live_server) -> None:  # noqa: ANN001
    with override_settings(DJANGO_ADMIN_AGENT={"THEME": theme}):
        chat = _open(admin_page, live_server, scheme)
        send_message(admin_page, "Name the author for me")
        _assert_readable(chat.get_by_text("1 waiting for you"))


@SCHEMES
@pytest.mark.parametrize("theme", ["quiet", "soft", "ledger"])
def test_a_link_in_an_answer_is_readable(  # noqa: ANN201
    theme,  # noqa: ANN001
    scheme,  # noqa: ANN001
    admin_page,  # noqa: ANN001
    live_server,  # noqa: ANN001
    monkeypatch,  # noqa: ANN001
):
    monkeypatch.setattr(scripted, "CHART_REPLY", "See [the authors](/admin/testapp/author/).")
    with override_settings(DJANGO_ADMIN_AGENT={"THEME": theme}):
        chat = _open(admin_page, live_server, scheme)
        send_message(admin_page, "chart the authors")
        _assert_readable(chat.get_by_role("link", name="the authors"))


@SCHEMES
def test_a_command_and_new_chat_are_readable(scheme, admin_page, live_server) -> None:  # noqa: ANN001
    chat = _open(admin_page, live_server, scheme)
    chat.locator(".input").fill("/")
    # The first row is the marked one, on a wash of its own.
    _assert_readable(chat.locator('[part~="skill-item-token"]').first)
    _assert_readable(chat.locator('[part~="skill-item-token"]').last)

    chat.locator(".input").fill("")
    chat.get_by_role("button", name="Chat history").click()
    _assert_readable(chat.locator('[part~="drawer-new"]'))


@SCHEMES
@override_settings(DJANGO_ADMIN_AGENT={"TOOL_DISPLAY": "full"})
def test_details_on_a_tool_card_is_readable(scheme, admin_page, live_server) -> None:  # noqa: ANN001
    chat = _open(admin_page, live_server, scheme)
    send_message(admin_page, "how many authors")
    _assert_readable(chat.locator('[part~="tool-card-toggle"]').first)


@SCHEMES
def test_undo_on_a_moved_panel_is_readable(scheme, admin_page, live_server) -> None:  # noqa: ANN001
    chat = _open(admin_page, live_server, scheme)
    send_message(admin_page, "move out of the way")
    _assert_readable(chat.locator('[part~="run-notice-undo"]'))


@pytest.mark.urls("tests.e2e.urls_skills")
@SCHEMES
@override_settings(DJANGO_ADMIN_AGENT={"SKILL_EDITOR": True})
def test_the_way_to_the_skill_editor_is_readable(scheme, admin_page, live_server) -> None:  # noqa: ANN001
    chat = _open(admin_page, live_server, scheme)
    chat.locator(".input").fill("/")
    _assert_readable(chat.locator('[part~="skill-manage"]'))


@SCHEMES
def test_a_projects_own_accent_is_readable_as_text(scheme, admin_page, live_server) -> None:  # noqa: ANN001
    """One rule on the element is enough: the text's colour is made from it."""
    chat = _open(admin_page, live_server, scheme)
    admin_page.add_style_tag(content="ag-ui-chat { --ag-ui-accent: #c8a000; }")
    chat.get_by_role("button", name="Chat history").click()
    new_chat = chat.locator('[part~="drawer-new"]')

    _assert_readable(new_chat)
    channels = "(element) => new Set(getComputedStyle(element).color.match(/[\\d.]+/g)).size"
    assert new_chat.evaluate(channels) > 1
