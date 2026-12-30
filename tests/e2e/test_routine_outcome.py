from __future__ import annotations

import pytest
from django.contrib.auth.models import User
from django.test import override_settings
from playwright.sync_api import expect

from tests.e2e.conftest import open_sidebar
from tests.e2e.text_contrast import text_contrast
from tests.testapp.models import Routine

pytestmark = [
    pytest.mark.e2e,
    pytest.mark.django_db(transaction=True),
    pytest.mark.urls("tests.e2e.urls_routines"),
]


def _last_run(page, live_server, outcome):  # noqa: ANN001, ANN202
    """How the sidebar's routines list words a last firing that ended with ``outcome``."""
    Routine.objects.create(
        name="Overdue books",
        agent_id="helper",
        prompt="Tell me what is overdue.",
        schedule={"kind": "weekly", "weekdays": [0], "at": "08:00"},
        timezone="UTC",
        requester=User.objects.get(),
        last_run_id=outcome,
        last_thread_id="t1",
    )
    page.goto(f"{live_server.url}/admin/")
    chat = open_sidebar(page)
    chat.get_by_role("button", name="Routines").click()
    return chat.locator('[part~="routine-last"]')


@pytest.mark.parametrize(
    ("outcome", "words"),
    [
        ("completed", "Finished"),
        ("error", "Failed"),
        ("cancelled", "Cancelled"),
        ("timed_out", "Timed out"),
    ],
)
def test_the_routines_list_says_how_the_last_run_ended(  # noqa: ANN201
    outcome,  # noqa: ANN001
    words,  # noqa: ANN001
    admin_page,  # noqa: ANN001
    live_server,  # noqa: ANN001
):
    expect(_last_run(admin_page, live_server, outcome)).to_have_text(words)


@pytest.mark.parametrize("scheme", ["light", "dark"])
@pytest.mark.parametrize("theme", ["quiet", "soft", "ledger", "classic", "code"])
def test_a_failed_run_is_readable(theme, scheme, admin_page, live_server) -> None:  # noqa: ANN001
    admin_page.emulate_media(color_scheme=scheme)
    with override_settings(DJANGO_ADMIN_AGENT={"THEME": theme}):
        failed = _last_run(admin_page, live_server, "error")
        expect(failed).to_have_text("Failed")
        assert text_contrast(failed) >= 4.5
