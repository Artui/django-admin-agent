from __future__ import annotations

import html
import json
import re
from pathlib import Path

import pytest
from django.contrib.auth.models import AnonymousUser, User
from django.template import RequestContext, Template
from django.test import RequestFactory, override_settings
from django.utils.translation import gettext_lazy

pytestmark = pytest.mark.urls("tests.admin.urls_widgets")
STAFF = User(username="ana", is_staff=True)
ROOT = Path(__file__).resolve().parent.parent.parent
ON = {"SAVED_WIDGETS": True}


def _render(arguments: str = "", user: object = STAFF) -> str:
    """The tag as an admin page renders it for ``user``."""
    request = RequestFactory().get("/admin/")
    request.user = user  # ty: ignore[invalid-assignment]
    tag = f"{{% load django_admin_agent %}}{{% django_admin_agent_widgets {arguments} %}}"
    return Template(tag).render(RequestContext(request)).strip()


def _element(rendered: str) -> dict[str, str | None]:
    """The attributes of the one list in ``rendered``, ``None`` for one with no value."""
    (tag,) = re.findall(r"<ag-ui-widgets\b([^>]*)>", rendered)
    return {
        name: html.unescape(value) if equals else None
        for name, equals, value in re.findall(r'([\w-]+)(="([^"]*)")?', tag)
    }


@override_settings(DJANGO_ADMIN_AGENT=ON)
def test_the_list_is_the_viewers_pinned_widgets_with_remote_images_blocked() -> None:
    rendered = _render()
    element = _element(rendered)

    assert element["data-widgets-url"] == "/admin-agent/widgets/"
    assert {"pinned", "block-remote-images"} <= element.keys()
    assert len(element["data-csrf-token"] or "") == 64
    assert not {"data-widgets-strings", "refresh-seconds", "chat-about"} & element.keys()
    assert 'src="/static/django_admin_agent/admin_widgets.js"' in rendered
    assert 'href="/static/django_admin_agent/admin_widgets.css"' in rendered


@override_settings(DJANGO_ADMIN_AGENT=ON)
def test_the_list_holds_every_widget_when_pinned_is_false() -> None:
    assert "pinned" not in _element(_render("pinned=False"))


@override_settings(
    DJANGO_ADMIN_AGENT={**ON, "SAVED_WIDGETS_STRINGS": {"refresh": gettext_lazy('Read "again"')}}
)
def test_the_list_carries_the_replaced_words() -> None:
    words = _element(_render())["data-widgets-strings"]
    assert json.loads(words or "") == {"refresh": 'Read "again"'}


def test_the_list_carries_the_words_for_printing_retrying_and_an_ended_sign_in() -> None:
    keys = ["print", "readAt", "printedAt", "retrying", "refreshRetrying"]
    keys += ["signInExpired", "refreshSignInExpired"]
    words = {key: gettext_lazy(f"own {key}") for key in keys}

    with override_settings(DJANGO_ADMIN_AGENT={**ON, "SAVED_WIDGETS_STRINGS": words}):
        carried = _element(_render())["data-widgets-strings"]

    assert json.loads(carried or "") == {key: f"own {key}" for key in keys}


@pytest.mark.parametrize(
    "user",
    [
        pytest.param(AnonymousUser(), id="anonymous"),
        pytest.param(User(username="ben"), id="not-staff"),
        pytest.param(User(username="ana", is_staff=True, is_active=False), id="inactive"),
    ],
)
@override_settings(DJANGO_ADMIN_AGENT=ON)
def test_nothing_is_rendered_for_someone_the_routes_would_refuse(user: object) -> None:
    assert _render(user=user) == ""


@override_settings(DJANGO_ADMIN_AGENT=ON)
def test_nothing_is_rendered_where_no_request_says_who_is_looking() -> None:
    tag = "{% load django_admin_agent %}{% django_admin_agent_widgets %}"
    assert Template(tag).render(RequestContext(None)).strip() == ""


def test_nothing_is_rendered_while_the_setting_is_off() -> None:
    assert _render() == ""


@pytest.mark.parametrize("namespace", ["plain-agent", "not-mounted"])
@override_settings(DJANGO_ADMIN_AGENT=ON)
def test_nothing_is_rendered_for_a_mount_without_widgets(namespace: str) -> None:
    assert _render(f'namespace="{namespace}"') == ""


@pytest.mark.parametrize(
    ("page", "suite", "template", "shown_as"),
    [
        ("saved-widgets.md", "e2e", "index.html", "index.html"),
        ("saved-widgets.md", "e2e", "testapp/app_index.html", "myapp/app_index.html"),
        ("unfold.md", "e2e_unfold", "index.html", "index.html"),
    ],
)
def test_the_docs_show_the_templates_the_browser_tests_run(
    page: str, suite: str, template: str, shown_as: str
) -> None:
    run = (ROOT / "tests" / suite / "templates" / "admin" / template).read_text()
    shown = f'```django title="templates/admin/{shown_as}"\n{run}```\n'
    assert shown in (ROOT / "docs" / page).read_text()
