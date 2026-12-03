from __future__ import annotations

import pytest
from django.test import override_settings
from playwright.sync_api import expect

from tests.e2e.conftest import send_message

pytestmark = [pytest.mark.e2e, pytest.mark.django_db(transaction=True)]

GROUP = "ag-ui-chat .tool-group"


def _open_the_group(page, live_server):  # noqa: ANN001, ANN202
    page.goto(f"{live_server.url}/admin/testapp/author/")
    send_message(page, "how many authors are there?")
    expect(
        page.locator("ag-ui-chat .message--assistant", has_text="Counted the authors."),
    ).to_be_visible(timeout=15000)
    page.locator(f"{GROUP} .tool-group-head").click()
    call = page.locator(f"{GROUP} .tool-call")
    expect(call).to_have_count(1)
    expect(call).to_be_visible()
    return call


def test_an_opened_group_draws_a_row_per_call_by_default(admin_page, live_server):  # noqa: ANN001, ANN201
    call = _open_the_group(admin_page, live_server)

    # One row: the arguments and the result are behind the row's own toggle.
    expect(call.locator(".tool-call-section").first).to_be_hidden()
    expect(call.locator(".tool-call-toggle")).to_be_visible()
    assert call.bounding_box()["height"] == pytest.approx(27, abs=3)


def test_full_draws_the_card_with_its_arguments_as_a_readable_list(admin_page, live_server):  # noqa: ANN001, ANN201
    with override_settings(DJANGO_ADMIN_AGENT={"TOOL_GROUP_DISPLAY": "full"}):
        call = _open_the_group(admin_page, live_server)

        expect(call.locator(".tool-call-section").first).to_be_visible()
        fields = call.locator('[part~="tool-card-fields"]').first
        expect(fields).to_be_visible()
        expect(fields.locator('[part~="tool-card-field-label"]')).to_have_text(
            ["App label", "Model"]
        )
        expect(fields.locator('[part~="tool-card-field-value"]')).to_have_text(
            ["testapp", "Author"]
        )
        expect(call.locator('[part~="tool-card-raw-toggle"]').first).to_be_visible()


def test_an_unknown_value_draws_the_default_rows(admin_page, live_server):  # noqa: ANN001, ANN201
    with override_settings(DJANGO_ADMIN_AGENT={"TOOL_GROUP_DISPLAY": "not-a-mode"}):
        call = _open_the_group(admin_page, live_server)

        expect(call.locator(".tool-call-section").first).to_be_hidden()
        expect(call.locator(".tool-call-toggle")).to_be_visible()


def test_a_model_tool_is_labelled_by_the_model_it_read(admin_page, live_server):  # noqa: ANN001, ANN201
    call = _open_the_group(admin_page, live_server)

    expect(call).to_contain_text("Count testapp.Author")


@pytest.mark.parametrize("tool_display", ["inline", "minimal", "compact", "full"])
def test_the_inner_mode_means_nothing_outside_the_grouped_display(  # noqa: ANN201
    admin_page,  # noqa: ANN001
    live_server,  # noqa: ANN001
    tool_display,  # noqa: ANN001
):
    """Set to the mode furthest from each, the call is drawn the same as with it unset."""

    def height_with(group_display):  # noqa: ANN001, ANN202
        config = {"TOOL_DISPLAY": tool_display, "TOOL_GROUP_DISPLAY": group_display}
        with override_settings(DJANGO_ADMIN_AGENT=config):
            admin_page.goto(f"{live_server.url}/admin/testapp/author/")
            send_message(admin_page, "how many authors are there?")
            # The second page restores the first turn, so wait for this turn's message.
            expect(
                admin_page.locator(
                    "ag-ui-chat .message--assistant:not(.message--restored)",
                    has_text="Counted the authors.",
                ),
            ).to_be_visible(timeout=15000)
            expect(admin_page.locator(f"{GROUP} .tool-group-head")).to_have_count(0)
            return admin_page.locator("ag-ui-chat .tool-call").last.bounding_box()["height"]

    assert height_with("compact") == height_with("full")


def test_a_refused_call_still_says_why_from_its_row_by_default(admin_page, live_server):  # noqa: ANN001, ANN201
    """The group head says it failed; a one-step group draws no second head on its row."""
    admin_page.goto(f"{live_server.url}/admin/")
    send_message(admin_page, "how many widgets are there?")
    expect(
        admin_page.locator("ag-ui-chat .message--assistant", has_text="not installed here"),
    ).to_be_visible(timeout=15000)

    admin_page.locator(f"{GROUP} .tool-group-head").click()
    expect(admin_page.locator(f"{GROUP} .tool-group-head")).to_contain_text("failed")
    row = admin_page.locator(f"{GROUP} .tool-call")
    expect(row).to_be_visible()
    expect(row).to_have_attribute("data-status", "error")
    reason = row.locator(".tool-call-section").last
    expect(reason).to_be_hidden()

    row.locator(".tool-call-toggle").click()

    expect(reason).to_be_visible()
    expect(reason).to_contain_text("count_model tool failed")


@pytest.mark.parametrize("group_display", ["compact", "full", "minimal", "inline"])
def test_a_confirmation_keeps_its_arguments_and_buttons_on_screen_in_every_mode(  # noqa: ANN201
    admin_page,  # noqa: ANN001
    live_server,  # noqa: ANN001
    group_display,  # noqa: ANN001
):
    """A compact row folds a call's arguments, which a confirmation is asking about."""
    with override_settings(DJANGO_ADMIN_AGENT={"TOOL_GROUP_DISPLAY": group_display}):
        admin_page.goto(f"{live_server.url}/admin/")
        send_message(admin_page, "press the button")

        asking = admin_page.get_by_role("group", name="Confirm action")
        expect(asking).to_be_visible(timeout=15000)
        expect(asking.get_by_text("#nothing-here")).to_be_visible()
        expect(asking.get_by_role("button", name="Confirm")).to_be_visible()
        cancel = asking.get_by_role("button", name="Cancel")
        expect(cancel).to_be_visible()

        cancel.click()

        expect(
            admin_page.locator("ag-ui-chat .message--assistant", has_text="Left the page alone."),
        ).to_be_visible(timeout=15000)


def test_a_template_it_cannot_fill_keeps_the_static_label(admin_page, live_server):  # noqa: ANN001, ANN201
    admin_page.goto(f"{live_server.url}/admin/testapp/author/")
    send_message(admin_page, "fetch that author")
    expect(
        admin_page.locator("ag-ui-chat .message--assistant", has_text="Fetched the author.")
    ).to_be_visible(timeout=15000)
    row = admin_page.locator(f"{GROUP} .tool-group-head")

    expect(row).to_contain_text("Fetch a record")
    expect(row).not_to_contain_text("{pk}")
