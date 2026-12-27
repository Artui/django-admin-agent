from __future__ import annotations

import json

import pytest
from playwright.sync_api import expect

from tests.e2e.conftest import send_message

pytestmark = [pytest.mark.e2e, pytest.mark.django_db(transaction=True)]


def test_the_question_before_a_page_change_lists_the_arguments_and_the_exact_call(
    admin_page,  # noqa: ANN001
    live_server,  # noqa: ANN001
) -> None:
    admin_page.goto(f"{live_server.url}/admin/testapp/author/add/")
    send_message(admin_page, "Name the author for me")
    question = admin_page.get_by_role("group", name="Confirm action")
    expect(question).to_be_visible()

    listed = question.locator('[part~="confirm-args-formatted"]')
    expect(listed.locator('[part~="tool-card-field-label"]')).to_have_text(["Field name", "Value"])
    expect(listed).to_contain_text("Ada Lovelace")
    raw = question.locator('[part~="confirm-args-raw"]')
    expect(raw).to_be_hidden()

    question.get_by_role("button", name="View raw").click()
    expect(raw).to_be_visible()
    assert json.loads(raw.inner_text()) == {"field_name": "name", "value": "Ada Lovelace"}
    expect(admin_page.locator("#id_name")).to_have_value("")

    question.get_by_role("button", name="Confirm").click()
    expect(admin_page.locator("#id_name")).to_have_value("Ada Lovelace")


@pytest.mark.parametrize("scheme", ["light", "dark"])
def test_view_raw_is_as_readable_as_the_question(scheme, admin_page, live_server) -> None:  # noqa: ANN001
    admin_page.emulate_media(color_scheme=scheme)
    admin_page.goto(f"{live_server.url}/admin/testapp/author/add/")
    send_message(admin_page, "Name the author for me")
    question = admin_page.get_by_role("group", name="Confirm action")

    colour = "(element) => getComputedStyle(element).color"
    text = question.evaluate(colour)
    assert question.get_by_role("button", name="View raw").evaluate(colour) == text
