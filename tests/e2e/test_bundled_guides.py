from __future__ import annotations

import json

import pytest

from tests.e2e.conftest import send_message
from tests.testapp.models import Author

pytestmark = [pytest.mark.e2e, pytest.mark.django_db(transaction=True)]


def _run(page):  # noqa: ANN001, ANN202
    """The next run's sent ``place`` entry, and the guide names its stream offered."""
    with page.expect_response(
        lambda r: r.request.method == "POST" and '"context"' in (r.request.post_data or "")
    ) as caught:
        send_message(page, "what is here?")
    response = caught.value
    context = json.loads(response.request.post_data)["context"]
    place = json.loads(next(e["value"] for e in context if e["description"] == "place"))
    offered: list[str] = []
    for line in response.text().splitlines():
        if line.startswith("data:") and "ag_ui.guides_offered" in line:
            offered = json.loads(line.removeprefix("data:"))["value"]["names"]
    return place, offered


@pytest.mark.parametrize(
    ("path", "route_id", "guide"),
    [
        ("/admin/testapp/author/", "testapp.author.changelist", "admin-changelist"),
        ("/admin/testapp/author/add/", "testapp.author.add", "admin-change-form"),
        ("/admin/testapp/author/{pk}/change/", "testapp.author.change", "admin-change-form"),
    ],
)
def test_an_admin_page_sends_its_route_and_is_offered_its_guide(  # noqa: ANN201
    admin_page,
    live_server,
    path,
    route_id,
    guide,  # noqa: ANN001
):
    author = Author.objects.create(name="Ada Lovelace")
    admin_page.goto(f"{live_server.url}{path.format(pk=author.pk)}")

    place, offered = _run(admin_page)

    assert place["route_id"] == route_id, place
    assert offered == [guide], offered
