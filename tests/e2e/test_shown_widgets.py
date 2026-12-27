from __future__ import annotations

import re
from typing import Any

import pytest
from django.contrib.auth.models import Permission, User
from django.core.cache import cache
from django.test import override_settings
from django.utils.translation import gettext_lazy
from playwright.sync_api import expect

from tests.e2e.conftest import send_message
from tests.e2e.drawing_model import DRAWN_REPLY, OWN_IMAGE, REMOTE_IMAGE, SURFACE_TITLE
from tests.e2e.text_contrast import text_contrast
from tests.testapp.models import Author, Widget, WidgetPin

pytestmark = [
    pytest.mark.e2e,
    pytest.mark.django_db(transaction=True),
    pytest.mark.urls("tests.e2e.urls_widgets"),
]

ON = {"SAVED_WIDGETS": True}
LIST = "ag-ui-widgets"
NONE_PINNED = "No pinned widgets yet."
AS_SAVED = "Grace Hopper"
NEW_FILES = ("admin_widgets.js", "admin_widgets.css", "agents-web-components.widget.bundle.js")
_CATALOG = "https://raw.githubusercontent.com/Artui/agents-web-components/main/a2ui/v1/catalog.json"
_QUERY = {"app_label": "testapp", "model": "Author", "fields": ["name"]}


@pytest.fixture(autouse=True)
def _no_refresh_is_held_back() -> None:
    """The time of each viewer's last refresh is in the cache, which outlives a test's rows."""
    cache.clear()


def operations(children: list[dict[str, Any]], data: dict[str, Any]) -> list[dict[str, Any]]:
    """What draws one surface of ``children``, as the agent's drawing tool writes it."""
    root = {"id": "root", "component": "Column", "children": [child["id"] for child in children]}
    drawn = {"surfaceId": "s", "components": [root, *children]}
    return [
        {"version": "1.0", "createSurface": {"surfaceId": "s", "catalogId": _CATALOG}},
        {"version": "1.0", "updateComponents": drawn},
        {"version": "1.0", "updateDataModel": {"surfaceId": "s", "path": "/", "value": data}},
    ]


def authors_widget(saver: User, title: str = SURFACE_TITLE, scope: str = "personal") -> Widget:
    """A live widget over the authors' names, pinned by its saver, who saw ``AS_SAVED``."""
    call = {"id": "c1", "tool": "query_model", "toolset": "<agent>", "side": "server"}
    names = {"calls": ["c1"], "expr": '$join([calls.c1.name], ", ")'}
    text = {"id": "names", "component": "Text", "text": {"@path": "/names"}}
    widget = Widget.objects.create(
        title=title,
        scope=scope,
        mode="live",
        catalog_id=_CATALOG,
        operations=operations([text], {"names": AS_SAVED}),
        saved_by=saver,
        recipe={
            "format": "widget-recipe",
            "version": 1,
            "language": "jsonata-2",
            "timezone": "UTC",
            "calls": [call | {"arguments": _QUERY}],
            "paths": {"/names": names},
        },
    )
    WidgetPin.objects.create(widget=widget, user=saver)
    return widget


def _text(page, text):  # noqa: ANN001, ANN202
    return page.locator(LIST).get_by_text(text)


def _button(page, name):  # noqa: ANN001, ANN202
    return page.locator(LIST).get_by_role("button", name=name, exact=True)


@override_settings(DJANGO_ADMIN_AGENT=ON)
def test_a_widget_saved_in_the_chat_is_listed_pinned_and_unpinned(admin_page, live_server) -> None:  # noqa: ANN001
    Author.objects.create(name="Ada Lovelace")
    admin_page.goto(f"{live_server.url}/admin/testapp/author/")
    send_message(admin_page, "draw the authors")
    chat = admin_page.locator("ag-ui-chat")
    expect(chat.locator(".message--assistant", has_text=DRAWN_REPLY)).to_be_visible(timeout=15000)
    chat.locator('[part~="a2ui-save-button"]').click()
    chat.locator('[part~="a2ui-save-submit"]').click()
    expect(chat.locator('[part~="a2ui-save-status"]')).to_contain_text("Saved.", timeout=15000)

    admin_page.goto(f"{live_server.url}/admin/")
    expect(_text(admin_page, NONE_PINNED)).to_be_visible()
    admin_page.goto(f"{live_server.url}/admin/testapp/")
    expect(_text(admin_page, "Ada Lovelace")).to_be_visible()
    with admin_page.expect_response(lambda answer: answer.url.endswith("/pin/")) as pinned:
        _button(admin_page, "Pin").click()
    assert pinned.value.ok

    admin_page.goto(f"{live_server.url}/admin/")
    expect(_text(admin_page, "Ada Lovelace")).to_be_visible()
    _button(admin_page, "Pin").click()
    expect(_text(admin_page, NONE_PINNED)).to_be_visible()


@override_settings(DJANGO_ADMIN_AGENT=ON, CSRF_USE_SESSIONS=True)
def test_a_listed_widget_is_refreshed_then_gone_with_the_token_in_the_session(
    admin_page,  # noqa: ANN001
    live_server,  # noqa: ANN001
) -> None:
    author = Author.objects.create(name="Ada Lovelace")
    widget = authors_widget(User.objects.get())
    admin_page.goto(f"{live_server.url}/admin/")
    expect(_text(admin_page, "Ada Lovelace")).to_be_visible()

    Author.objects.filter(pk=author.pk).update(name="Ada King")
    cache.clear()
    admin_page.reload()
    expect(_text(admin_page, "Ada King")).to_be_visible()

    widget.delete()
    admin_page.reload()
    expect(_text(admin_page, NONE_PINNED)).to_be_visible()


@override_settings(DJANGO_ADMIN_AGENT=ON)
def test_a_viewer_who_lost_the_permission_never_gets_the_savers_value(
    admin_page,  # noqa: ANN001
    live_server,  # noqa: ANN001
    client,  # noqa: ANN001
) -> None:
    Author.objects.create(name="Ada Lovelace")
    authors_widget(User.objects.get(), scope="shared")
    viewer = User.objects.create_user("ben", password="password", is_staff=True)
    may_read = Permission.objects.get(codename="view_author")
    viewer.user_permissions.add(may_read, Permission.objects.get(codename="view_book"))
    client.force_login(viewer)
    session = {"name": "sessionid", "value": client.cookies["sessionid"].value}
    admin_page.context.add_cookies([session | {"url": live_server.url}])
    answers: list[Any] = []
    admin_page.on("response", lambda a: "/widgets/" in a.url and answers.append(a))
    admin_page.goto(f"{live_server.url}/admin/testapp/")
    expect(_text(admin_page, "Ada Lovelace")).to_be_visible()

    viewer.user_permissions.remove(may_read)
    cache.clear()
    answers.clear()
    admin_page.reload()

    expect(
        _text(admin_page, "Some of this data is not shown: you may not read it.")
    ).to_be_visible()
    expect(_text(admin_page, "Ada Lovelace")).to_have_count(0)
    said = "".join(answer.text() for answer in answers)
    assert SURFACE_TITLE in said
    assert not [name for name in (AS_SAVED, "Ada Lovelace") if name in said]


@override_settings(DJANGO_ADMIN_AGENT=ON)
def test_an_image_on_another_site_is_never_requested_by_a_widget(admin_page, live_server) -> None:  # noqa: ANN001
    """The admin's own image loads beside it."""
    images = [
        {"id": "remote", "component": "Image", "url": REMOTE_IMAGE},
        {"id": "own", "component": "Image", "url": OWN_IMAGE},
    ]
    admin = User.objects.get()
    Widget.objects.create(
        title="Images",
        scope="personal",
        mode="snapshot",
        catalog_id=_CATALOG,
        operations=operations(images, {}),
        saved_by=admin,
    )
    requested: list[str] = []
    admin_page.on("request", lambda request: requested.append(request.url))
    admin_page.route("http://images.example.test/**", lambda route: route.fulfill(status=204))

    admin_page.goto(f"{live_server.url}/admin/testapp/")
    own = admin_page.locator(f'{LIST} img[src$="{OWN_IMAGE}"]')
    expect(own).to_be_visible()
    admin_page.wait_for_function("img => img.naturalWidth > 0", arg=own.element_handle())

    assert [url for url in requested if url.startswith(REMOTE_IMAGE)] == []


@override_settings(
    DJANGO_ADMIN_AGENT={**ON, "SAVED_WIDGETS_STRINGS": {"refresh": gettext_lazy("Read again")}}
)
def test_a_listed_widget_says_what_the_strings_setting_says(admin_page, live_server) -> None:  # noqa: ANN001
    authors_widget(User.objects.get())
    admin_page.goto(f"{live_server.url}/admin/")

    expect(_button(admin_page, "Read again")).to_be_visible()
    expect(_button(admin_page, "Pin")).to_be_visible()


# Words the component's 0.48.0 and 0.51.0 added to the list, each replaced by one of its own.
WORDS = {
    "print": "Drucken",
    "readAt": "Gelesen {time}",
    "printedAt": "Gedruckt {time}",
    "retrying": "Noch ein Versuch",
    "refreshRetrying": "Noch ein Versuch zu lesen",
    "signInExpired": "Bitte neu anmelden",
    "refreshSignInExpired": "Zum Lesen neu anmelden",
    "listRetrying": "Liste kommt noch",
    "listSignInExpired": "Liste: neu anmelden",
}
REWORDED = {**ON, "SAVED_WIDGETS_STRINGS": WORDS}
_THE_LIST = re.compile(r"/widgets/(\?.*)?$")
_A_WIDGET = re.compile(r"/widgets/[^/]+/$")
_A_REFRESH = re.compile(r"/widgets/[^/]+/refresh/$")


@pytest.mark.parametrize(
    ("asked", "status", "key"),
    [
        pytest.param(_THE_LIST, 503, "listRetrying", id="listRetrying"),
        pytest.param(_THE_LIST, 401, "listSignInExpired", id="listSignInExpired"),
        pytest.param(_A_WIDGET, 503, "retrying", id="retrying"),
        pytest.param(_A_WIDGET, 401, "signInExpired", id="signInExpired"),
        pytest.param(_A_REFRESH, 503, "refreshRetrying", id="refreshRetrying"),
        pytest.param(_A_REFRESH, 401, "refreshSignInExpired", id="refreshSignInExpired"),
    ],
)
@override_settings(DJANGO_ADMIN_AGENT=REWORDED)
def test_an_unanswered_widget_says_so_in_the_sites_words(
    asked,  # noqa: ANN001
    status,  # noqa: ANN001
    key,  # noqa: ANN001
    admin_page,  # noqa: ANN001
    live_server,  # noqa: ANN001
) -> None:
    authors_widget(User.objects.get())
    admin_page.route(asked, lambda route: route.fulfill(status=status))
    admin_page.goto(f"{live_server.url}/admin/")

    expect(_text(admin_page, WORDS[key])).to_be_visible()


@override_settings(DJANGO_ADMIN_AGENT=REWORDED)
def test_a_card_whose_session_ended_says_to_sign_in_again(admin_page, live_server) -> None:  # noqa: ANN001
    authors_widget(User.objects.get())
    admin_page.clock.install()
    admin_page.goto(f"{live_server.url}/admin/", wait_until="networkidle")
    # Past the wait a card keeps between two refreshes, or the button asks nothing.
    admin_page.clock.fast_forward("01:01")

    admin_page.context.clear_cookies(name="sessionid")
    with admin_page.expect_response(lambda answer: answer.url.endswith("/refresh/")) as refused:
        _button(admin_page, "Refresh").click()
    assert refused.value.status == 401

    expect(_text(admin_page, WORDS["refreshSignInExpired"])).to_be_visible()


@pytest.mark.parametrize(
    ("refused", "key"),
    [pytest.param(False, "readAt", id="readAt"), pytest.param(True, "printedAt", id="printedAt")],
)
@override_settings(DJANGO_ADMIN_AGENT=REWORDED)
def test_the_print_button_and_its_paper_use_the_sites_words(
    refused,  # noqa: ANN001
    key,  # noqa: ANN001
    admin_page,  # noqa: ANN001
    live_server,  # noqa: ANN001
) -> None:
    Author.objects.create(name="Ada Lovelace")
    authors_widget(User.objects.get())
    if refused:
        admin_page.route(_A_REFRESH, lambda route: route.fulfill(status=500))
    admin_page.add_init_script("window.print = () => dispatchEvent(new Event('beforeprint'));")
    admin_page.goto(f"{live_server.url}/admin/", wait_until="networkidle")

    _button(admin_page, WORDS["print"]).click()

    word = WORDS[key].removesuffix(" {time}")
    expect(admin_page.locator("ag-ui-print time")).to_contain_text(word)


@override_settings(DJANGO_ADMIN_AGENT=ON)
def test_only_a_page_with_the_list_fetches_its_files(admin_page, live_server) -> None:  # noqa: ANN001
    requested: list[str] = []
    admin_page.on("request", lambda request: requested.append(request.url))

    def fetched(path: str) -> list[str]:
        requested.clear()
        admin_page.goto(f"{live_server.url}{path}", wait_until="networkidle")
        return sorted({name for url in requested for name in NEW_FILES if url.endswith(name)})

    assert fetched("/admin/") == sorted(NEW_FILES)
    assert fetched("/admin/testapp/author/") == []


@override_settings(DJANGO_ADMIN_AGENT=ON)
def test_the_page_still_works_when_the_widget_entry_does_not_load(admin_page, live_server) -> None:  # noqa: ANN001
    warnings: list[str] = []
    admin_page.on("console", lambda said: warnings.append(said.text))
    admin_page.route(f"**/{NEW_FILES[2]}", lambda route: route.abort())

    admin_page.goto(f"{live_server.url}/admin/", wait_until="networkidle")

    assert [text for text in warnings if "saved widgets stay off" in text]
    admin_page.get_by_role("link", name=re.compile("^Authors$")).first.click()
    admin_page.wait_for_url("**/admin/testapp/author/")


@override_settings(DJANGO_ADMIN_AGENT=ON)
def test_the_list_follows_the_admins_theme_and_a_projects_accent(admin_page, live_server) -> None:  # noqa: ANN001
    """The page says light throughout, as before Django 5.1, which had no ``color-scheme``."""
    admin_page.goto(f"{live_server.url}/admin/")
    read = """(theme) => {
        const root = document.documentElement;
        root.dataset.theme = theme;
        root.style.colorScheme = "light";
        const list = document.querySelector("ag-ui-widgets");
        const primary = getComputedStyle(root).getPropertyValue("--primary");
        const drawn = getComputedStyle(list);
        const accent = drawn.getPropertyValue("--ag-ui-accent");
        const font = getComputedStyle(root).getPropertyValue("--font-family-primary");
        const same = accent === primary && drawn.getPropertyValue("--ag-ui-font") === font;
        return [drawn.colorScheme, same];
    }"""

    admin_page.emulate_media(color_scheme="dark")
    dark_system = {theme: admin_page.evaluate(read, theme) for theme in ("auto", "light", "dark")}
    admin_page.emulate_media(color_scheme="light")
    light_system = {theme: admin_page.evaluate(read, theme) for theme in ("auto", "light", "dark")}

    light, dark = ["light", True], ["dark", True]
    assert dark_system == {"auto": dark, "light": light, "dark": dark}
    assert light_system == {"auto": light, "light": light, "dark": dark}

    plain_rule = "ag-ui-widgets { --ag-ui-accent: #6d28d9; }"
    admin_page.evaluate(
        "(rule) => document.head.prepend(Object.assign(document.createElement('style'),"
        " { textContent: rule }))",
        plain_rule,
    )
    assert admin_page.evaluate(read, "light") == ["light", False]


@pytest.mark.parametrize("scheme", ["light", "dark"])
@override_settings(DJANGO_ADMIN_AGENT=ON)
def test_a_pressed_pin_is_readable_on_the_admins_accent(scheme, admin_page, live_server) -> None:  # noqa: ANN001
    Author.objects.create(name="Ada Lovelace")
    authors_widget(User.objects.get())
    admin_page.emulate_media(color_scheme=scheme)
    admin_page.goto(f"{live_server.url}/admin/")
    pin = admin_page.locator(LIST).locator('[part~="pin"]')
    expect(pin).to_have_attribute("aria-pressed", "true")
    filled = """(pin) => {
        const drawn = getComputedStyle(pin).backgroundColor;
        const primary = getComputedStyle(document.documentElement).getPropertyValue("--primary");
        pin.style.backgroundColor = primary;
        return getComputedStyle(pin).backgroundColor === drawn;
    }"""
    assert pin.evaluate(filled)
    assert text_contrast(pin) >= 4.5


@pytest.mark.parametrize("scheme", ["light", "dark"])
@override_settings(DJANGO_ADMIN_AGENT=ON)
def test_the_question_of_a_widgets_button_lists_its_arguments_readably(
    scheme,  # noqa: ANN001
    admin_page,  # noqa: ANN001
    live_server,  # noqa: ANN001
) -> None:
    admin_page.emulate_media(color_scheme=scheme)
    press = {"event": {"name": "rename", "context": {}}}
    label = {"id": "label", "component": "Text", "text": "Rename"}
    button = {"id": "go", "component": "Button", "child": "label", "action": press}
    widget = authors_widget(User.objects.get())
    components = widget.operations[1]["updateComponents"]["components"]
    components[0]["children"].append("go")
    components += [button, label]
    widget.actions = {"rename": {"tool": "rename_author", "toolset": "<agent>"}}
    widget.save()
    asked = {"token": "t", "tool": "rename_author", "arguments": {"new_name": "Ada"}}
    answer = {"status": "consent", "consent": asked}
    admin_page.route("**/widgets/*/actions/", lambda route: route.fulfill(json=answer))
    admin_page.goto(f"{live_server.url}/admin/")
    shown = admin_page.locator(LIST)

    shown.get_by_role("button", name="Rename").click()

    expect(shown.locator('[part~="tool-card-field-label"]')).to_have_text("New name")
    colour = "(element) => getComputedStyle(element).color"
    text = shown.locator('[part~="consent"]').evaluate(colour)
    toggle = shown.locator('[part~="consent-raw-toggle"]')
    assert toggle.evaluate(colour) == text
    toggle.click()
    expect(shown.locator('[part~="consent-arguments"]')).to_contain_text('"new_name": "Ada"')
