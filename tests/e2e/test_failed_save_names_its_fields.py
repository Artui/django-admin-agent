from __future__ import annotations

import json

import pytest
from playwright.sync_api import expect

from tests.e2e.conftest import send_message
from tests.testapp.models import Author, Book

pytestmark = [pytest.mark.e2e, pytest.mark.django_db(transaction=True)]

EXPECTED = [
    {"field": "name", "message": "This field is required."},
    {"field": "email", "message": "Enter a valid email address."},
    {"field": "books-0-title", "message": "This field is required."},
    {"field": None, "message": "Book with this Title and Author already exists."},
]


def _save_an_invalid_form(page, live_server) -> list[str]:  # noqa: ANN001
    """Have the agent save two bad fields, an inline one and a duplicate row; the run's bodies."""
    author = Author.objects.create(name="Ada Lovelace", email="ada@example.com")
    Book.objects.create(title="Dune", author=author)
    Book.objects.create(title="Emma", author=author)
    bodies: list[str] = []
    page.on("request", lambda r: bodies.append(r.post_data) if r.method == "POST" else None)
    page.goto(f"{live_server.url}/admin/testapp/author/{author.pk}/change/")
    page.fill("#id_name", "")
    page.fill("#id_email", "not-an-email")
    page.fill("#id_books-0-title", "")
    page.fill("#id_books-1-title", "Dune")

    send_message(page, "save this form")
    page.get_by_role("group", name="Confirm action").get_by_role("button", name="Confirm").click(
        timeout=15000
    )
    expect(
        page.locator("ag-ui-chat .message--assistant", has_text="The save came back with errors."),
    ).to_be_visible(timeout=15000)
    return [b for b in bodies if b and '"messages"' in b]


def _landed_result(bodies: list[str]) -> dict:
    """What the resumed run sent the model as ``submit_form``'s result."""
    for body in reversed(bodies):
        for message in json.loads(body)["messages"]:
            if message.get("role") == "tool" and '"navigated"' in str(message.get("content")):
                return json.loads(message["content"])
    raise AssertionError("no resumed run carried the landed page")


def test_a_failed_save_names_the_field_of_each_error(admin_page, live_server):  # noqa: ANN001, ANN201
    bodies = _save_an_invalid_form(admin_page, live_server)

    assert _landed_result(bodies)["errors"] == EXPECTED


def test_errors_are_named_by_their_row_where_django_gives_the_list_no_id(  # noqa: ANN201
    admin_page,  # noqa: ANN001
    live_server,  # noqa: ANN001
):
    _save_an_invalid_form(admin_page, live_server)
    admin_page.evaluate(
        "() => document.querySelectorAll('.errorlist').forEach((l) => l.removeAttribute('id'))"
    )

    result = admin_page.locator("ag-ui-chat#django-admin-agent").evaluate(
        "(el) => el.navigationResult()"
    )

    assert result["errors"] == EXPECTED
