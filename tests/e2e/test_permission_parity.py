from __future__ import annotations

import pytest
from playwright.sync_api import expect

from tests.e2e.conftest import send_message
from tests.testapp.models import Author

pytestmark = [pytest.mark.e2e, pytest.mark.django_db(transaction=True)]


def test_a_superuser_gets_the_count(admin_page, live_server):  # noqa: ANN001, ANN201
    Author.objects.create(name="Bea")
    admin_page.goto(f"{live_server.url}/admin/")

    send_message(admin_page, "how many authors are there?")

    expect(
        admin_page.locator("ag-ui-chat .message--assistant", has_text="Counted the authors. 1"),
    ).to_be_visible(timeout=15000)


def test_staff_without_model_permissions_is_told_why_and_gets_no_count(limited_page, live_server):  # noqa: ANN001, ANN201
    """``is_staff`` opened the sidebar; it does not open the table."""
    Author.objects.create(name="Bea")
    limited_page.goto(f"{live_server.url}/admin/")

    send_message(limited_page, "how many authors are there?")

    reply = limited_page.locator("ag-ui-chat .message--assistant", has_text="Counted the authors.")
    expect(reply).to_contain_text("testapp.Author is not readable by this user", timeout=15000)
    expect(reply).not_to_contain_text("Counted the authors. 1")
    card = limited_page.locator("ag-ui-chat .tool-call")
    expect(card).to_have_count(1)
    expect(card).to_have_attribute("data-status", "error")
    expect(limited_page.locator("ag-ui-chat")).not_to_contain_text("The response failed")
