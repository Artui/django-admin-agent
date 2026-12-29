from __future__ import annotations

import pytest
from django.contrib.auth.models import Permission
from playwright.sync_api import expect

from tests.e2e.conftest import open_sidebar
from tests.testapp.models import Author, Book

pytestmark = [
    pytest.mark.e2e,
    pytest.mark.django_db(transaction=True),
    pytest.mark.urls("tests.e2e.urls_mentions"),
]


def _type(chat, text):  # noqa: ANN001, ANN202
    chat.locator(".input").press_sequentially(text)


def _open(page, live_server):  # noqa: ANN001, ANN202
    with page.expect_response("**/admin-agent/mentions/"):
        page.goto(f"{live_server.url}/admin/")
    return open_sidebar(page)


def test_a_picked_record_reaches_the_agent_and_again_after_a_reload(admin_page, live_server):  # noqa: ANN001, ANN201
    author = Author.objects.create(name="Ada")
    book = Book.objects.create(title="Notes", author=author)
    Book.objects.create(title="Other", author=author)
    chat = _open(admin_page, live_server)

    _type(chat, "Who wrote @not")
    match = chat.locator("#mention-palette .skill-item")
    expect(match).to_have_count(1)
    expect(match).to_contain_text("book")
    match.click()
    chat.locator(".send").click()

    told = f"testapp.Book, primary key {book.pk}, named {book}"
    expect(chat.locator(".message--assistant")).to_contain_text(told, timeout=15000)
    expect(chat.locator(".message--user .mention")).to_have_text(f"@{book}")

    chat = _open(admin_page, live_server)
    expect(chat.locator(".message--user .mention")).to_have_text(f"@{book}")
    chat.locator(".input").fill("And when?")
    chat.locator(".send").click()

    expect(chat.locator(".message--assistant")).to_have_count(2)
    expect(chat.locator(".message--assistant").last).to_contain_text(told, timeout=15000)


def test_the_menu_holds_only_what_this_person_may_view(
    limited_page, live_server, django_user_model
):  # noqa: ANN001, ANN201
    author = Author.objects.create(name="Ada", email="ada@example.com")
    Book.objects.create(title="Ada", author=author)
    django_user_model.objects.get(username="support").user_permissions.add(
        Permission.objects.get(content_type__app_label="testapp", codename="view_author")
    )
    chat = _open(limited_page, live_server)

    _type(chat, "@ada")

    match = chat.locator("#mention-palette .skill-item")
    expect(match).to_have_count(1)
    expect(match).to_contain_text(str(author))
    expect(match).to_contain_text("author")
