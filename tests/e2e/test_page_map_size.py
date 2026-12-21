from __future__ import annotations

import json
from typing import Any

import pytest
from django.test import override_settings
from django_ag_ui import A2UI_SCHEMA_CONTEXT_DESCRIPTION, build_ag_ui_config
from playwright.sync_api import expect

from tests.e2e.conftest import open_sidebar, send_message
from tests.e2e.urls_page_map import MEASUREMENTS, READ_WHOLE

pytestmark = [
    pytest.mark.e2e,
    pytest.mark.django_db(transaction=True),
    pytest.mark.urls("tests.e2e.urls_page_map"),
]

WITH_WIDGETS = {"SAVED_WIDGETS": True}
BUDGET = 6_000
BUDGET_WITHOUT_WIDGETS = 18_000
FIELDS = MEASUREMENTS + 1

# The map as it was built before it had a budget, for a page that must not notice.
_UNLIMITED = """() => {
  const label = (el) =>
    (el.id ? document.querySelector(`label[for="${el.id}"]`) : null)?.textContent?.trim() ||
    el.getAttribute("aria-label") || el.name || el.id || "";
  const type = (el) =>
    ({ SELECT: "select", TEXTAREA: "textarea" })[el.tagName] ?? (el.type || "text");
  const fields = [...document.querySelectorAll('form [id^="id_"]:is(input, select, textarea)')].map(
    (el) => ({ name: el.name || el.id.replace(/^id_/, ""), type: type(el), label: label(el) }),
  );
  const buttons = [...document.querySelectorAll(
    "button, input[type=submit], a.button, .submit-row [type=submit]",
  )].map((el, index) => ({
    handle: `btn-${index}`,
    label:
      (el.textContent ?? "").trim() || el.value || el.getAttribute("aria-label") || el.name || "",
  }));
  return JSON.stringify({ path: window.location.pathname, fields, buttons });
}"""

# Each named tool's result, from the module registered on a stub, after it builds a map.
_CALL_TOOLS = """async (calls) => {
  const mod = await import("/static/django_admin_agent/admin_tools.js");
  const tools = {};
  const el = { getAttribute: () => "/admin/", registerTool: (tool) => (tools[tool.name] = tool) };
  mod.registerAdminTools(el);
  el.getPageMap();
  return Promise.all(calls.map(([name, args]) => tools[name].handler(args)));
}"""

_ADD_BUTTONS = """([count, label]) => {
  const form = document.querySelector("#content-main form");
  for (let index = 0; index < count; index += 1) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = `${label} ${index}`;
    form.prepend(button);
  }
}"""


def _open(page, live_server, where):  # noqa: ANN001, ANN202
    page.goto(f"{live_server.url}/admin/{where}")
    return open_sidebar(page)


def _map(chat) -> str:  # noqa: ANN001
    return chat.evaluate("(el) => JSON.stringify(el.getPageMap())")


def _posted(page) -> dict[str, str]:  # noqa: ANN001
    """Send a message and return the context entries its request carries."""
    with page.expect_request(
        lambda request: request.method == "POST" and request.url.endswith("/admin-agent/")
    ) as sent:
        send_message(page, "what is on this page?")
    entries = json.loads(sent.value.post_data)["context"]
    return {entry["description"]: entry["value"] for entry in entries}


def _in_page_order(short: dict[str, Any], whole: dict[str, Any], key: str) -> bool:
    return short[key] == whole[key][: len(short[key])]


@override_settings(DJANGO_ADMIN_AGENT=WITH_WIDGETS)
def test_a_form_of_200_fields_starts_a_run_the_server_does_not_cut(
    admin_page,  # noqa: ANN001
    live_server,  # noqa: ANN001
    record_property,  # noqa: ANN001
) -> None:
    _open(admin_page, live_server, "testapp/shelf/add/")

    posted = _posted(admin_page)

    sizes = {name: len(value.strip()) for name, value in posted.items()}
    record_property("context_chars", sizes)
    assert {A2UI_SCHEMA_CONTEXT_DESCRIPTION, "page_map", "place"} == set(sizes)
    assert sum(sizes.values()) <= build_ag_ui_config().run_context.max_chars, sizes
    answer = admin_page.locator("ag-ui-chat .message--assistant")
    expect(answer).to_contain_text(READ_WHOLE, timeout=15000)


@override_settings(DJANGO_ADMIN_AGENT=WITH_WIDGETS)
def test_a_shortened_map_says_what_it_left_out_and_how_to_read_it(
    admin_page,  # noqa: ANN001
    live_server,  # noqa: ANN001
) -> None:
    chat = _open(admin_page, live_server, "testapp/shelf/add/")

    short, whole = json.loads(_map(chat)), json.loads(admin_page.evaluate(_UNLIMITED))

    left = FIELDS - len(short["fields"])
    assert 0 < left < FIELDS
    assert _in_page_order(short, whole, "fields")
    assert short["buttons"] == whole["buttons"]
    assert short["left_out"] == (
        f"This map is shortened. Left out: the last {left} of the page's {FIELDS} fields; "
        "call get_form_state to read all of them."
    )


@override_settings(DJANGO_ADMIN_AGENT=WITH_WIDGETS)
@pytest.mark.parametrize(
    ("count", "label"), [(300, "Remove this row"), (300, '"""' + "\U0001f4d5" * 2000)]
)
@pytest.mark.parametrize("where", ["testapp/shelf/add/", "testapp/author/add/"])
def test_buttons_and_long_labels_stay_inside_the_budget(
    where,  # noqa: ANN001
    count,  # noqa: ANN001
    label,  # noqa: ANN001
    admin_page,  # noqa: ANN001
    live_server,  # noqa: ANN001
) -> None:
    chat = _open(admin_page, live_server, where)
    admin_page.evaluate(_ADD_BUTTONS, [count, label])

    text = _map(chat)

    short, whole = json.loads(text), json.loads(admin_page.evaluate(_UNLIMITED))
    size = len(text.encode("utf-16-le")) // 2  # as the browser counts
    assert BUDGET * 0.9 < size <= BUDGET
    json.dumps(short, ensure_ascii=False).encode()
    left = len(whole["buttons"]) - len(short["buttons"])
    assert (
        f"the last {left} of the page's {len(whole['buttons'])} buttons; "
        "call get_visible_buttons to read all of them" in short["left_out"]
    )
    kept = [button["handle"] for button in short["buttons"]]
    assert kept == [button["handle"] for button in whole["buttons"]][: len(kept)]
    assert kept
    assert len(short["fields"]) >= min(len(whole["fields"]), 20)
    assert ("Long labels are cut" in short["left_out"]) == (len(label) > 120)
    all_fields = len(short["fields"]) == len(whole["fields"])
    assert ("fields; call get_form_state" in short["left_out"]) is not all_fields


@override_settings(DJANGO_ADMIN_AGENT=WITH_WIDGETS)
def test_a_long_field_label_is_cut_and_no_field_is_left_out(admin_page, live_server) -> None:  # noqa: ANN001
    chat = _open(admin_page, live_server, "testapp/author/add/")
    admin_page.evaluate(
        "() => { document.querySelector('label[for=id_name]').textContent = 'x'.repeat(9000); }"
    )

    short, whole = json.loads(_map(chat)), json.loads(admin_page.evaluate(_UNLIMITED))

    cut = [
        {**field, "label": "x" * 120 + "..."} if field["name"] == "name" else field
        for field in whole["fields"]
    ]
    assert short["fields"] == cut
    assert short["buttons"] == whole["buttons"]
    assert short["left_out"] == (
        'This map is shortened. Long labels are cut and end in "..."; '
        "the same tools read them whole."
    )


@override_settings(DJANGO_ADMIN_AGENT=WITH_WIDGETS)
def test_a_button_kept_in_a_shortened_map_is_the_one_its_handle_clicks(
    admin_page,  # noqa: ANN001
    live_server,  # noqa: ANN001
) -> None:
    chat = _open(admin_page, live_server, "testapp/shelf/add/")
    admin_page.evaluate(_ADD_BUTTONS, [300, "Remove this row"])
    admin_page.evaluate(
        "() => document.addEventListener('click', (event) => {"
        " window.clicked = event.target.textContent; })"
    )
    last = json.loads(_map(chat))["buttons"][-1]

    admin_page.evaluate(_CALL_TOOLS, [["click_button", {"handle": last["handle"]}]])

    assert last["label"].startswith("Remove this row")
    assert admin_page.evaluate("window.clicked") == last["label"]


@override_settings(DJANGO_ADMIN_AGENT=WITH_WIDGETS)
def test_the_tools_the_note_names_read_what_was_left_out(
    admin_page,  # noqa: ANN001
    live_server,  # noqa: ANN001
) -> None:
    chat = _open(admin_page, live_server, "testapp/shelf/add/")
    admin_page.evaluate(_ADD_BUTTONS, [300, "Remove this row"])
    whole = json.loads(admin_page.evaluate(_UNLIMITED))

    fields, buttons = admin_page.evaluate(
        _CALL_TOOLS, [["get_form_state", {}], ["get_visible_buttons", {}]]
    )

    note = json.loads(_map(chat))["left_out"]
    assert "get_form_state" in note
    assert "get_visible_buttons" in note
    assert [field["name"] for field in fields] == [field["name"] for field in whole["fields"]]
    assert [button["label"] for button in buttons] == [
        button["label"] for button in whole["buttons"]
    ]


@pytest.mark.parametrize("where", ["", "testapp/author/", "testapp/author/add/"])
@override_settings(DJANGO_ADMIN_AGENT=WITH_WIDGETS)
def test_a_page_under_the_budget_sends_the_map_it_always_sent(
    where,  # noqa: ANN001
    admin_page,  # noqa: ANN001
    live_server,  # noqa: ANN001
) -> None:
    _open(admin_page, live_server, where)

    assert _posted(admin_page)["page_map"] == admin_page.evaluate(_UNLIMITED)


@pytest.mark.parametrize(("over", "shortened"), [(0, False), (1, True)])
@pytest.mark.parametrize(
    ("settings", "budget"), [(WITH_WIDGETS, BUDGET), ({}, BUDGET_WITHOUT_WIDGETS)]
)
def test_only_a_map_past_the_budget_is_shortened(
    settings,  # noqa: ANN001
    budget,  # noqa: ANN001
    over,  # noqa: ANN001
    shortened,  # noqa: ANN001
    admin_page,  # noqa: ANN001
    live_server,  # noqa: ANN001
) -> None:
    with override_settings(DJANGO_ADMIN_AGENT=settings):
        chat = _open(admin_page, live_server, "testapp/author/add/")
        size = len(admin_page.evaluate(_UNLIMITED))
        admin_page.evaluate(
            "(count) => { document.querySelector('label[for=id_name]').textContent"
            " += 'x'.repeat(count); }",
            budget - size + over,
        )

        whole = admin_page.evaluate(_UNLIMITED)
        assert len(whole) == budget + over
        assert (_map(chat) != whole) is shortened
