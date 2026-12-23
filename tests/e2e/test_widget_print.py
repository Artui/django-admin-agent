from __future__ import annotations

from copy import deepcopy
from pathlib import Path

import pytest
from django.conf import settings
from django.contrib.auth.models import User
from django.template.loader import get_template
from django.test import override_settings
from playwright.sync_api import expect

from tests.e2e.test_shown_widgets import (  # noqa: F401
    LIST,
    ON,
    _no_refresh_is_held_back,
    authors_widget,
    pytestmark,
)
from tests.testapp.models import Author

# Headless Chromium has no print dialog; the component lays its paper on `beforeprint`.
STUB_PRINT = "window.print = () => window.dispatchEvent(new Event('beforeprint'));"

_PAPER = """() => {
    const shown = (element) => getComputedStyle(element).display !== "none";
    const paper = document.querySelector("ag-ui-print");
    const root = paper.shadowRoot;
    const ink = getComputedStyle(root.querySelector(".title"));
    return {
        besides: [...document.body.children]
            .filter((child) => child !== paper && shown(child))
            .map((child) => child.tagName),
        buttons: [...root.querySelectorAll("button")].filter((button) => button.offsetParent)
            .map((button) => button.textContent.trim()),
        opacity: getComputedStyle(paper).opacity,
        page: getComputedStyle(document.documentElement).backgroundColor,
        ink: ink.color,
    };
}"""


@pytest.mark.parametrize("scheme", ["light", "dark"])
@override_settings(DJANGO_ADMIN_AGENT=ON)
def test_print_puts_one_widget_alone_on_the_paper(
    scheme,  # noqa: ANN001
    admin_page,  # noqa: ANN001
    live_server,  # noqa: ANN001
) -> None:
    Author.objects.create(name="Ada Lovelace")
    authors_widget(User.objects.get(), title="First report")
    authors_widget(User.objects.get(), title="Second report")
    admin_page.add_init_script(STUB_PRINT)
    admin_page.emulate_media(color_scheme=scheme)
    admin_page.goto(f"{live_server.url}/admin/", wait_until="networkidle")
    card = admin_page.locator(f"{LIST} ag-ui-widget").filter(has_text="First report")
    expect(card.get_by_text("Ada Lovelace")).to_be_visible()

    card.get_by_role("button", name="Print", exact=True).click()
    admin_page.emulate_media(color_scheme=scheme, media="print")
    paper = admin_page.locator("ag-ui-print")
    expect(paper.get_by_text("Ada Lovelace")).to_be_visible()
    expect(paper.get_by_text("First report", exact=True)).to_be_visible()
    expect(admin_page.get_by_text("Second report", exact=True)).not_to_be_visible()

    assert admin_page.evaluate(_PAPER) == {
        "besides": [],
        "buttons": [],
        "opacity": "1",
        "page": "rgb(255, 255, 255)",
        "ink": "rgb(27, 27, 29)",
    }

    admin_page.evaluate("window.dispatchEvent(new Event('afterprint'))")
    admin_page.emulate_media(color_scheme=scheme, media="screen")
    expect(paper).to_have_count(0)
    expect(card.get_by_text("Ada Lovelace")).to_be_visible()


@override_settings(DJANGO_ADMIN_AGENT=ON)
def test_print_all_puts_the_whole_list_on_one_paper(admin_page, live_server) -> None:  # noqa: ANN001
    Author.objects.create(name="Ada Lovelace")
    authors_widget(User.objects.get(), title="First report")
    authors_widget(User.objects.get(), title="Second report")
    admin_page.add_init_script(STUB_PRINT)
    admin_page.goto(f"{live_server.url}/admin/", wait_until="networkidle")
    expect(admin_page.locator(LIST).get_by_text("Ada Lovelace")).to_have_count(2)

    admin_page.locator(LIST).get_by_role("button", name="Print all", exact=True).click()
    admin_page.emulate_media(media="print")
    paper = admin_page.locator("ag-ui-print")
    expect(paper.get_by_text("Pinned widgets", exact=True)).to_be_visible()
    expect(paper.get_by_text("First report", exact=True)).to_be_visible()
    expect(paper.get_by_text("Second report", exact=True)).to_be_visible()
    expect(paper.get_by_text("Ada Lovelace")).to_have_count(2)


def _list_template_with(attribute: str, folder: Path) -> override_settings:
    """The project's own copy of the list's template, in ``folder``, with ``attribute`` added."""
    name = "django_admin_agent/widgets.html"
    source = Path(get_template(name).origin.name).read_text()
    override = folder / name
    override.parent.mkdir()
    override.write_text(source.replace("<ag-ui-widgets", f"<ag-ui-widgets {attribute}"))
    templates = deepcopy(settings.TEMPLATES)
    templates[0]["DIRS"] = [folder, *templates[0]["DIRS"]]
    return override_settings(TEMPLATES=templates)


@pytest.mark.parametrize(
    ("attribute", "gone", "kept"),
    [
        ("data-print-button", "Print", "Print all"),
        ("data-print-all-button", "Print all", "Print"),
    ],
)
@override_settings(DJANGO_ADMIN_AGENT=ON)
def test_a_template_of_the_projects_takes_a_print_button_off(
    attribute,  # noqa: ANN001
    gone,  # noqa: ANN001
    kept,  # noqa: ANN001
    admin_page,  # noqa: ANN001
    live_server,  # noqa: ANN001
    tmp_path,  # noqa: ANN001
) -> None:
    authors_widget(User.objects.get(), title="First report")

    with _list_template_with(f'{attribute}="false"', tmp_path):
        admin_page.goto(f"{live_server.url}/admin/", wait_until="networkidle")

    shown = admin_page.locator(LIST)
    expect(shown.get_by_role("button", name=kept, exact=True)).to_be_visible()
    expect(shown.get_by_role("button", name=gone, exact=True)).not_to_be_visible()


_HEADER = """(card) => {
    const box = card.getBoundingClientRect();
    const buttons = [...card.shadowRoot.querySelectorAll("button")]
        .filter((button) => button.offsetParent)
        .map((button) => [button.textContent.trim(), button.getBoundingClientRect()]);
    const overlap = (a, b) => a.left < b.right - 0.5 && b.left < a.right - 0.5
        && a.top < b.bottom - 0.5 && b.top < a.bottom - 0.5;
    return {
        names: buttons.map(([name]) => name),
        outside: buttons.filter(([, at]) => at.left < box.left || at.right > box.right
            || at.right > window.innerWidth).map(([name]) => name),
        overlapping: buttons.filter(([, at], i) => buttons.slice(i + 1)
            .some(([, other]) => overlap(at, other))).map(([name]) => name),
    };
}"""


@override_settings(DJANGO_ADMIN_AGENT=ON)
def test_a_cards_buttons_fit_a_narrow_screen(admin_page, live_server) -> None:  # noqa: ANN001
    Author.objects.create(name="Ada Lovelace")
    authors_widget(User.objects.get(), title="Authors on file, by name, as of this morning")
    admin_page.set_viewport_size({"width": 375, "height": 800})
    admin_page.goto(f"{live_server.url}/admin/", wait_until="networkidle")
    card = admin_page.locator(f"{LIST} ag-ui-widget")
    expect(card.get_by_role("button", name="Print", exact=True)).to_be_visible()

    header = card.evaluate(_HEADER)
    assert {"Pin", "Print", "Refresh", "Delete"} <= set(header["names"])
    # Only a chart component a project registers has rows to export.
    assert "Export" not in header["names"]
    assert header["outside"] == []
    assert header["overlapping"] == []


_ROW_OF_BUTTONS = """(card, row) => [...card.shadowRoot.querySelectorAll(`[part~="${row}"] button`)]
    .filter((button) => button.offsetParent).map((button) => button.textContent.trim())"""


@pytest.mark.parametrize("everything_beside_the_title", [False, True])
@override_settings(DJANGO_ADMIN_AGENT=ON)
def test_the_documented_attribute_puts_every_button_beside_the_title(
    everything_beside_the_title,  # noqa: ANN001
    admin_page,  # noqa: ANN001
    live_server,  # noqa: ANN001
    tmp_path,  # noqa: ANN001
) -> None:
    documented = 'data-header-buttons="pin refresh print chat-about share delete"'
    authors_widget(User.objects.get(), title="First report")

    with _list_template_with(documented if everything_beside_the_title else "", tmp_path):
        admin_page.goto(f"{live_server.url}/admin/", wait_until="networkidle")

    card = admin_page.locator(f"{LIST} ag-ui-widget")
    expect(card.get_by_role("button", name="Print", exact=True)).to_be_visible()
    header = card.evaluate(_ROW_OF_BUTTONS, "header")
    footer = card.evaluate(_ROW_OF_BUTTONS, "footer")
    others = {"Refresh", "Print", "Chat about this", "Share", "Delete"}
    assert set(header) == ({"Pin"} | others if everything_beside_the_title else {"Pin"})
    assert set(footer) == (set() if everything_beside_the_title else others)
