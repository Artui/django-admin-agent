from __future__ import annotations

from typing import Any

import pytest
from django.contrib.auth.models import User
from django.core.cache import cache
from django.test import override_settings
from playwright.sync_api import expect

from tests.e2e.conftest import open_sidebar, send_message
from tests.e2e.drawing_model import SURFACE_TITLE
from tests.e2e.test_shown_widgets import authors_widget
from tests.testapp.models import Author
from tests.widgets.updating_model import NEW_HEADING, UPDATED

pytestmark = [
    pytest.mark.e2e,
    pytest.mark.django_db(transaction=True),
    pytest.mark.urls("tests.e2e.urls_widget_update"),
]

AUTHOR = "Ada Lovelace"


@pytest.fixture(autouse=True)
def _no_refresh_is_held_back() -> None:
    """The time of each viewer's last refresh is in the cache, which outlives a test's rows."""
    cache.clear()


def _button(within: Any, name: str) -> Any:
    return within.get_by_role("button", name=name, exact=True)


@override_settings(DJANGO_ADMIN_AGENT={"SAVED_WIDGETS": True})
def test_an_update_approved_after_a_reload_shows_on_the_pinned_card(
    admin_page,  # noqa: ANN001
    live_server,  # noqa: ANN001
) -> None:
    Author.objects.create(name=AUTHOR)
    widget = authors_widget(User.objects.get())
    pinned = admin_page.locator("ag-ui-widgets")
    admin_page.goto(f"{live_server.url}/admin/", wait_until="networkidle")
    _button(pinned, "Chat about this").click()
    send_message(admin_page, "put a heading on it")
    chat = admin_page.locator("ag-ui-chat")
    expect(_button(chat, "Approve")).to_be_visible(timeout=15000)

    admin_page.clock.install()
    cache.clear()
    admin_page.reload(wait_until="networkidle")
    open_sidebar(admin_page)
    expect(chat).to_contain_text(f"Replace the saved widget '{SURFACE_TITLE}'")
    expect(chat.get_by_role("paragraph").get_by_text(NEW_HEADING)).to_be_visible()
    expect(pinned.get_by_text(AUTHOR)).to_be_visible()
    expect(pinned.get_by_text(NEW_HEADING)).to_have_count(0)
    with admin_page.expect_request(f"{live_server.url}/admin-agent/", timeout=5000) as resumed:
        _button(chat, "Approve").click()
    expect(chat.locator(".message--assistant", has_text=UPDATED)).to_be_visible(timeout=15000)
    named = [entry["description"] for entry in resumed.value.post_data_json["context"]]
    assert "widget" not in named

    expect(pinned.get_by_text(NEW_HEADING)).to_have_count(0)
    cache.clear()
    admin_page.clock.fast_forward("01:01")  # A page asks for a widget's data once a minute.
    _button(pinned, "Refresh").click()
    expect(pinned.get_by_text(NEW_HEADING)).to_be_visible()
    expect(pinned.get_by_text(AUTHOR)).to_be_visible()
    widget.refresh_from_db()
    assert (widget.version, widget.title) == (2, SURFACE_TITLE)
