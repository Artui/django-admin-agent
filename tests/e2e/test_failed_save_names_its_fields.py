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


_INVALID = {"name": "", "email": "not-an-email", "books-0-title": "", "books-1-title": "Dune"}


def _save_an_invalid_form(page, live_server, values=_INVALID) -> list[str]:  # noqa: ANN001
    """Have the agent save the Ada Lovelace form with ``values`` typed in; the run's bodies."""
    author = Author.objects.create(name="Ada Lovelace", email="ada@example.com")
    for title in ("Dune", "Emma", "Moby"):
        Book.objects.create(title=title, author=author)
    bodies: list[str] = []
    page.on("request", lambda r: bodies.append(r.post_data) if r.method == "POST" else None)
    page.goto(f"{live_server.url}/admin/testapp/author/{author.pk}/change/")
    for name, value in values.items():
        page.fill(f"#id_{name}", value)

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


# The name and email rows as one two-field line, in the markup of Django before 5.2 ("beside")
# or after ("inside"), each box led by a filter_horizontal-style helper control with no #id_.
_TWO_FIELD_LINE = """(layout) => {
  const rows = ["name", "email"].map((n) => document.querySelector(`.form-row.field-${n}`));
  const line = document.createElement("div");
  line.className = "form-row field-name field-email";
  ["name", "email"].forEach((name, i) => {
    const list = rows[i].querySelector(".errorlist");
    list.removeAttribute("id");
    const box = document.createElement("div");
    box.className = `flex-container fieldBox field-${name} errors`;
    const helper = Object.assign(document.createElement("select"), {
      name: `${name}_old`,
      id: `id_${name}_from`,
    });
    box.append(rows[i].querySelector("label"), helper, rows[i].querySelector(`#id_${name}`));
    const wrap = document.createElement("div");
    if (layout === "beside") {
      wrap.append(list, box);
    } else {
      box.prepend(list);
      wrap.append(box);
    }
    line.append(wrap);
  });
  rows[0].before(line);
  rows.forEach((row) => row.remove());
}"""


def test_a_formset_error_outside_every_row_has_no_field(admin_page, live_server):  # noqa: ANN001, ANN201
    bodies = _save_an_invalid_form(
        admin_page, live_server, {"books-1-title": "Zed", "books-2-title": "Zed"}
    )

    assert _landed_result(bodies)["errors"] == [
        {"field": None, "message": "Please correct the duplicate data for title."},
        {"field": None, "message": "Please correct the duplicate values below."},
    ]


@pytest.mark.parametrize("layout", ["beside", "inside"])
def test_each_field_of_a_two_field_line_is_named_by_its_own_box(  # noqa: ANN201
    admin_page,  # noqa: ANN001
    live_server,  # noqa: ANN001
    layout,  # noqa: ANN001
):
    _save_an_invalid_form(admin_page, live_server)
    admin_page.evaluate(_TWO_FIELD_LINE, layout)

    result = admin_page.locator("ag-ui-chat#django-admin-agent").evaluate(
        "(el) => el.navigationResult()"
    )

    assert result["errors"] == EXPECTED


def test_a_widget_split_over_inputs_is_named_by_its_first(admin_page, live_server):  # noqa: ANN001, ANN201
    """The email input split in two, as SplitDateTimeWidget renders a date and a time."""
    _save_an_invalid_form(admin_page, live_server)
    admin_page.evaluate("""() => {
      const whole = document.getElementById("id_email");
      const halves = ["0", "1"].map((n) =>
        Object.assign(document.createElement("input"), { name: `email_${n}`, id: `id_email_${n}` }),
      );
      whole.replaceWith(...halves);
    }""")

    result = admin_page.locator("ag-ui-chat#django-admin-agent").evaluate(
        "(el) => el.navigationResult()"
    )

    assert result["errors"][1] == {"field": "email_0", "message": "Enter a valid email address."}
