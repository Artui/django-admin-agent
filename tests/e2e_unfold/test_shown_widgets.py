from __future__ import annotations

from pathlib import Path

import pytest
from django.conf import settings
from django.contrib.auth.models import User
from django.test import override_settings
from playwright.sync_api import expect

from tests.e2e.drawing_model import SURFACE_TITLE
from tests.e2e.test_shown_widgets import (  # noqa: F401
    LIST,
    ON,
    _no_refresh_is_held_back,
    authors_widget,
    pytestmark,
    test_a_card_whose_session_ended_says_to_sign_in_again,
    test_a_listed_widget_is_refreshed_then_gone_with_the_token_in_the_session,
    test_a_listed_widget_says_what_the_strings_setting_says,
    test_a_widget_saved_in_the_chat_is_listed_pinned_and_unpinned,
    test_an_image_on_another_site_is_never_requested_by_a_widget,
    test_an_unanswered_widget_says_so_in_the_sites_words,
    test_only_a_page_with_the_list_fetches_its_files,
    test_the_page_still_works_when_the_widget_entry_does_not_load,
    test_the_print_button_and_its_paper_use_the_sites_words,
)
from tests.e2e.test_widget_print import (  # noqa: F401
    test_a_cards_buttons_fit_a_narrow_screen,
    test_print_puts_one_widget_alone_on_the_paper,
)


@pytest.mark.parametrize("scheme", ["light", "dark"])
@override_settings(DJANGO_ADMIN_AGENT=ON)
def test_the_list_follows_unfolds_theme_on_a_page_without_the_sidebar(
    scheme,  # noqa: ANN001
    admin_page,  # noqa: ANN001
    live_server,  # noqa: ANN001
) -> None:
    admin_page.emulate_media(color_scheme=scheme)
    admin_page.goto(f"{live_server.url}/admin/")

    drawn = admin_page.locator(LIST).evaluate("(list) => getComputedStyle(list).colorScheme")
    assert (drawn == "dark") is (scheme == "dark")
    assert admin_page.locator("ag-ui-chat").count() == 0


@override_settings(DJANGO_ADMIN_AGENT=ON)
def test_a_dark_card_has_the_pages_background_or_the_components_own(
    admin_page,  # noqa: ANN001
    live_server,  # noqa: ANN001
) -> None:
    """Unfold wrote its colours as bare channels once, which no background can be."""
    admin_page.emulate_media(color_scheme="dark")
    admin_page.goto(f"{live_server.url}/admin/")
    read = """(list) => {
        list.style.backgroundColor = "var(--ag-ui-bg)";
        const drawn = (element) => getComputedStyle(element).backgroundColor;
        const same = drawn(list) === drawn(document.querySelector("#main"));
        document.documentElement.style.setProperty("--color-base-900", "17 24 39");
        return [same, drawn(list)];
    }"""

    assert admin_page.locator(LIST).evaluate(read) == [True, "rgb(22, 22, 24)"]


@pytest.mark.parametrize("with_sidebar", [True, False])
def test_the_home_page_offers_chat_about_a_widget_once_it_has_the_sidebar(
    with_sidebar,  # noqa: ANN001
    admin_page,  # noqa: ANN001
    live_server,  # noqa: ANN001
) -> None:
    (engine,) = settings.TEMPLATES
    folder = Path(__file__).resolve().parent / "templates_home_sidebar"
    folders = [folder, *engine["DIRS"]] if with_sidebar else engine["DIRS"]
    authors_widget(User.objects.get())
    with override_settings(DJANGO_ADMIN_AGENT=ON, TEMPLATES=[{**engine, "DIRS": folders}]):
        admin_page.goto(f"{live_server.url}/admin/", wait_until="networkidle")
        expect(admin_page.get_by_role("button", name="Pin", exact=True)).to_be_visible()
        ask = admin_page.get_by_role("button", name="Chat about this", exact=True)
        expect(ask).to_have_count(int(with_sidebar))
        if with_sidebar:
            ask.click()
            chip = admin_page.locator('ag-ui-chat [part~="reference-label"]')
            expect(chip).to_have_text(SURFACE_TITLE)
            expect(chip).to_be_visible()
