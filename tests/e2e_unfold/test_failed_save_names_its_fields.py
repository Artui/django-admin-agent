from __future__ import annotations

import pytest
from playwright.sync_api import expect

from tests.e2e.conftest import send_message
from tests.testapp.models import Author

pytestmark = [pytest.mark.e2e, pytest.mark.django_db(transaction=True)]


@pytest.mark.parametrize("ids", [True, False])
def test_a_failed_save_names_the_field_of_each_error(admin_page, live_server, ids):  # noqa: ANN001, ANN201
    """Without ids the error lists render as they do on Django before 5.2."""
    author = Author.objects.create(name="Ada Lovelace", email="ada@example.com")
    admin_page.goto(f"{live_server.url}/admin/testapp/author/{author.pk}/change/")
    admin_page.fill("#id_name", "")
    admin_page.fill("#id_email", "not-an-email")

    send_message(admin_page, "save this form")
    admin_page.get_by_role("group", name="Confirm action").get_by_role(
        "button", name="Confirm"
    ).click(timeout=15000)
    expect(
        admin_page.locator(
            "ag-ui-chat .message--assistant", has_text="The save came back with errors."
        ),
    ).to_be_visible(timeout=15000)

    if not ids:
        admin_page.evaluate(
            "() => document.querySelectorAll('.errorlist').forEach((l) => l.removeAttribute('id'))"
        )
    result = admin_page.locator("ag-ui-chat#django-admin-agent").evaluate(
        "(el) => el.navigationResult()"
    )
    assert result["errors"] == [
        {"field": "name", "message": "This field is required."},
        {"field": "email", "message": "Enter a valid email address."},
    ]
