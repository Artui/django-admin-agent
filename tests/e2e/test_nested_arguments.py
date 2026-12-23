from __future__ import annotations

import pytest
from playwright.sync_api import expect

from tests.e2e.conftest import send_message

pytestmark = [pytest.mark.e2e, pytest.mark.django_db(transaction=True)]


def test_a_nested_argument_is_drawn_as_a_labelled_group(admin_page, live_server) -> None:  # noqa: ANN001
    admin_page.goto(f"{live_server.url}/admin/testapp/author/")
    send_message(admin_page, "narrow it by name and email")
    expect(
        admin_page.locator("ag-ui-chat .message--assistant", has_text="Narrowed the count."),
    ).to_be_visible(timeout=15000)
    admin_page.locator("ag-ui-chat .tool-group-head").click()
    call = admin_page.locator("ag-ui-chat .tool-group .tool-call")
    call.locator(".tool-call-toggle").click()

    _expect_the_filter_as_a_group(call)


@pytest.mark.urls("tests.e2e.urls_guarded")
def test_a_held_call_shows_its_nested_argument_beside_approve(admin_page, live_server) -> None:  # noqa: ANN001
    admin_page.goto(f"{live_server.url}/admin/testapp/author/")
    send_message(admin_page, "narrow it by name and email")

    chat = admin_page.locator("ag-ui-chat")
    expect(chat.get_by_role("button", name="Approve")).to_be_visible(timeout=15000)
    _expect_the_filter_as_a_group(chat.locator(".tool-call"))


def _expect_the_filter_as_a_group(call) -> None:  # noqa: ANN001
    argument = call.locator('[part~="tool-card-fields"] > [data-key="filter"]')
    expect(argument.locator("> dt")).to_have_text("Filter")
    group = argument.locator('[part~="tool-card-field-group"]')
    expect(group).to_be_visible()
    expect(group.locator('[part~="tool-card-field-label"]')).to_have_text(
        ["Name in", "Email contains"]
    )
    expect(group.locator('[part~="tool-card-field-item"]')).to_have_text(["Ada", "Grace"])
    expect(group.locator('[data-key="email__contains"] > dd')).to_have_text("example")
