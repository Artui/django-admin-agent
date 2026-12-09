from __future__ import annotations

import pytest
from playwright.sync_api import expect

from tests.e2e.conftest import send_message
from tests.testapp.models import Author, Book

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


def _save(page) -> None:  # noqa: ANN001
    send_message(page, "save this form")
    page.get_by_role("group", name="Confirm action").get_by_role("button", name="Confirm").click(
        timeout=15000
    )
    expect(
        page.locator("ag-ui-chat .message--assistant", has_text="The save came back with errors."),
    ).to_be_visible(timeout=15000)


def _landed_errors(page):  # noqa: ANN001, ANN202
    return page.locator("ag-ui-chat#django-admin-agent").evaluate("(el) => el.navigationResult()")[
        "errors"
    ]


def test_a_list_editable_cell_error_is_named_by_its_row(admin_page, live_server):  # noqa: ANN001, ANN201
    Author.objects.create(name="Ada Lovelace", email="ada@example.com")
    admin_page.goto(f"{live_server.url}/admin/testapp/author/")
    admin_page.fill("#id_form-0-email", "not-an-email")
    send_message(admin_page, "save the list")
    admin_page.get_by_role("group", name="Confirm action").get_by_role(
        "button", name="Confirm"
    ).click(timeout=15000)
    expect(
        admin_page.locator("ag-ui-chat .message--assistant", has_text="Saved the list."),
    ).to_be_visible(timeout=15000)

    assert _landed_errors(admin_page) == [
        {"field": "form-0-email", "message": "Enter a valid email address."}
    ]


def test_a_list_editable_edit_saved_by_the_agent_persists(admin_page, live_server):  # noqa: ANN001, ANN201
    author = Author.objects.create(name="Ada Lovelace", email="ada@example.com")
    admin_page.goto(f"{live_server.url}/admin/testapp/author/")
    admin_page.fill("#id_form-0-email", "ada@lovelace.org")
    send_message(admin_page, "save the list")
    admin_page.get_by_role("group", name="Confirm action").get_by_role(
        "button", name="Confirm"
    ).click(timeout=15000)
    expect(
        admin_page.locator("ag-ui-chat .message--assistant", has_text="Saved the list."),
    ).to_be_visible(timeout=15000)

    author.refresh_from_db()
    assert author.email == "ada@lovelace.org"


def test_a_formset_error_on_an_unfold_form_has_no_field(admin_page, live_server):  # noqa: ANN001, ANN201
    author = Author.objects.create(name="Ada Lovelace", email="ada@example.com")
    for title in ("Dune", "Emma", "Moby"):
        Book.objects.create(title=title, author=author)
    admin_page.goto(f"{live_server.url}/admin/testapp/author/{author.pk}/change/")
    admin_page.fill("#id_books-1-title", "Zed")
    admin_page.fill("#id_books-2-title", "Zed")
    _save(admin_page)

    assert _landed_errors(admin_page) == [
        {"field": None, "message": "Please correct the duplicate data for title."},
        {"field": None, "message": "Please correct the duplicate values below."},
    ]


def test_errors_unfold_runs_together_come_back_one_each(admin_page, live_server):  # noqa: ANN001, ANN201
    author = Author.objects.create(name="Ada Lovelace", email="ada@example.com")
    Book.objects.create(title="Dune", author=author)
    admin_page.goto(f"{live_server.url}/admin/testapp/author/{author.pk}/change/")
    admin_page.fill("#id_name", "Two problems")
    admin_page.fill("#id_books-0-title", "")
    _save(admin_page)

    assert _landed_errors(admin_page) == [
        {"field": None, "message": "First problem."},
        {"field": None, "message": "Second problem."},
        {"field": "books-0-title", "message": "This field is required."},
    ]
