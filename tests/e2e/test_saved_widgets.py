from __future__ import annotations

import json
import time
from pathlib import Path

import pytest
from django.template import engines
from django.test import override_settings
from django.utils.translation import gettext_lazy
from django_ag_ui import A2UI_SCHEMA_CONTEXT_DESCRIPTION, build_ag_ui_config
from playwright.sync_api import expect

from django_admin_agent.admin.build_sidebar_context import build_sidebar_context
from tests.e2e.conftest import open_sidebar, send_message
from tests.e2e.drawing_model import (
    DRAWN_REPLY,
    OWN_IMAGE,
    PLAIN_REPLY,
    REMOTE_IMAGE,
    SURFACE_TITLE,
)
from tests.testapp.models import Author, Book, Widget

pytestmark = [
    pytest.mark.e2e,
    pytest.mark.django_db(transaction=True),
    pytest.mark.urls("tests.e2e.urls_widgets"),
]

ENTRY = "agents-web-components.a2ui.bundle.js"
SAVE = '[part~="a2ui-save-button"]'
OFFERED = {"SAVED_WIDGETS": True}
_BEFORE = Path(__file__).resolve().parent.parent / "admin" / "sidebar_before_widgets.html"


@pytest.fixture
def requested(admin_page):  # noqa: ANN001, ANN201
    """Every URL the page asks for from here on, whether or not it is answered."""
    urls: list[str] = []
    admin_page.on("request", lambda request: urls.append(request.url))
    return urls


def _answer(page, text):  # noqa: ANN001, ANN202
    return page.locator("ag-ui-chat .message--assistant", has_text=text)


def _draw(page, live_server, what="authors"):  # noqa: ANN001, ANN202
    """Ask for a drawing on the admin's first page and wait for the run to end."""
    page.goto(f"{live_server.url}/admin/")
    send_message(page, f"draw the {what}")
    expect(_answer(page, DRAWN_REPLY)).to_be_visible(timeout=15000)
    return page.locator("ag-ui-chat#django-admin-agent")


def test_the_page_is_as_it_was_while_the_setting_is_off(
    admin_page,  # noqa: ANN001
    live_server,  # noqa: ANN001
    requested,  # noqa: ANN001
    django_user_model,  # noqa: ANN001
) -> None:
    admin_page.goto(f"{live_server.url}/admin/")
    send_message(admin_page, "draw the authors")
    expect(_answer(admin_page, PLAIN_REPLY)).to_be_visible(timeout=15000)

    context = build_sidebar_context(user=django_user_model.objects.get())
    before = engines["django"].from_string(_BEFORE.read_text()).render(context)
    assert before in admin_page.request.get(f"{live_server.url}/admin/").text()
    assert any(url.endswith("agents-web-components.bundle.js") for url in requested)
    assert not [url for url in requested if "a2ui" in url]


@override_settings(DJANGO_ADMIN_AGENT=OFFERED)
def test_the_chat_waits_for_a_slow_drawing_file(admin_page, live_server) -> None:  # noqa: ANN001
    def late(route) -> None:  # noqa: ANN001
        time.sleep(0.5)
        route.continue_()

    admin_page.route(f"**/{ENTRY}", late)
    admin_page.goto(f"{live_server.url}/admin/", wait_until="commit")
    open_sidebar(admin_page)


@pytest.mark.parametrize(
    "history",
    [
        pytest.param("tab", marks=pytest.mark.urls("tests.e2e.urls_widgets_tab_history")),
        pytest.param("put-back", marks=pytest.mark.urls("tests.e2e.urls_widgets_put_back")),
    ],
)
@override_settings(DJANGO_ADMIN_AGENT=OFFERED)
def test_a_drawn_surface_is_saved_and_can_be_saved_again_after_a_reload(
    history,  # noqa: ANN001
    admin_page,  # noqa: ANN001
    live_server,  # noqa: ANN001
    django_user_model,  # noqa: ANN001
) -> None:
    Author.objects.create(name="Ada Lovelace")
    chat = _draw(admin_page, live_server)
    expect(chat.get_by_role("heading", name=SURFACE_TITLE)).to_be_visible()

    chat.locator(SAVE).click()
    expect(chat.get_by_label("Title")).to_have_value(SURFACE_TITLE)
    chat.locator('[part~="a2ui-save-submit"]').click()
    expect(chat.locator('[part~="a2ui-save-status"]')).to_contain_text("Saved.", timeout=15000)

    saved = Widget.objects.get()
    admin = django_user_model.objects.get()
    assert (saved.title, saved.saved_by_id, saved.mode) == (SURFACE_TITLE, admin.pk, "live")

    admin_page.reload()
    open_sidebar(admin_page)
    expect(chat.get_by_role("heading", name=SURFACE_TITLE)).to_be_visible(timeout=15000)
    expect(chat.locator(SAVE)).to_be_visible()


@override_settings(DJANGO_ADMIN_AGENT=OFFERED)
def test_a_stored_conversation_comes_back_without_its_surface(admin_page, live_server) -> None:  # noqa: ANN001
    chat = _draw(admin_page, live_server)
    expect(chat.locator(SAVE)).to_be_visible()

    admin_page.reload()
    open_sidebar(admin_page)

    expect(_answer(admin_page, DRAWN_REPLY)).to_be_visible(timeout=15000)
    expect(chat.locator(SAVE)).to_have_count(0)


@override_settings(
    DJANGO_ADMIN_AGENT={
        **OFFERED,
        "SAVED_WIDGETS_STRINGS": {"saveOpen": gettext_lazy("Keep this"), "refresh": "Read again"},
    }
)
def test_the_save_button_says_what_the_strings_setting_says(admin_page, live_server) -> None:  # noqa: ANN001
    chat = _draw(admin_page, live_server)

    expect(chat.locator(SAVE)).to_have_text("Keep this")


@pytest.mark.urls("tests.e2e.urls_widgets_tab_history")
@override_settings(DJANGO_ADMIN_AGENT=OFFERED)
def test_a_drawn_image_on_another_site_is_never_requested(
    admin_page,  # noqa: ANN001
    live_server,  # noqa: ANN001
    requested,  # noqa: ANN001
) -> None:
    """The admin's own image loads beside it, live and again after a reload."""
    admin_page.route("http://images.example.test/**", lambda route: route.fulfill(status=204))
    loaded = "img => img.complete && img.naturalWidth > 0"
    own = admin_page.locator(f'ag-ui-chat img[src$="{OWN_IMAGE}"]')

    _draw(admin_page, live_server, "images")
    expect(own).to_be_visible()
    admin_page.wait_for_function(loaded, arg=own.element_handle())
    admin_page.reload()
    open_sidebar(admin_page)
    expect(own).to_be_visible(timeout=15000)
    admin_page.wait_for_function(loaded, arg=own.element_handle())

    assert any(url.endswith(OWN_IMAGE) for url in requested)
    assert [url for url in requested if url.startswith(REMOTE_IMAGE)] == []


@override_settings(DJANGO_ADMIN_AGENT=OFFERED)
def test_the_chat_still_answers_when_the_drawing_entry_does_not_load(
    admin_page,  # noqa: ANN001
    live_server,  # noqa: ANN001
) -> None:
    warnings: list[str] = []
    admin_page.on("console", lambda said: warnings.append(said.text))
    admin_page.route(f"**/{ENTRY}", lambda route: route.abort())
    admin_page.goto(f"{live_server.url}/admin/")

    send_message(admin_page, "draw the authors")

    expect(_answer(admin_page, PLAIN_REPLY)).to_be_visible(timeout=15000)
    assert [text for text in warnings if "drawn surfaces stay off" in text]


@pytest.mark.parametrize(
    "where", ["testapp/author/", "testapp/author/1/change/", "auth/user/", "auth/user/{}/change/"]
)
@override_settings(DJANGO_ADMIN_AGENT=OFFERED)
def test_the_catalog_and_the_admins_context_fit_the_servers_cap(
    where,  # noqa: ANN001
    admin_page,  # noqa: ANN001
    live_server,  # noqa: ANN001
    django_user_model,  # noqa: ANN001
    record_property,  # noqa: ANN001
) -> None:
    admin = django_user_model.objects.get()
    Book.objects.create(title="Notes", author=Author.objects.create(pk=1, name="Ada Lovelace"))
    admin_page.goto(f"{live_server.url}/admin/{where.format(admin.pk)}")
    with admin_page.expect_request(
        lambda request: request.method == "POST" and request.url.endswith("/admin-agent/")
    ) as sent:
        send_message(admin_page, "draw the authors")

    entries = json.loads(sent.value.post_data)["context"]
    sizes = {entry["description"]: len(entry["value"].strip()) for entry in entries}
    record_property("context_chars", sizes)

    assert {A2UI_SCHEMA_CONTEXT_DESCRIPTION, "page_map", "place"} <= set(sizes)
    assert sum(sizes.values()) <= build_ag_ui_config().run_context.max_chars
