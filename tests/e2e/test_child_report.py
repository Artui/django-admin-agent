from __future__ import annotations

import pytest
from django.contrib.auth.models import User
from django.test import RequestFactory, override_settings
from django_ag_ui.agent.outcome_agui_adapter import OutcomeAGUIAdapter
from django_spec_agents.child_sessions.report_frame import report_frame
from django_spec_agents.contrib.store.default_conversation_store import DefaultConversationStore
from django_spec_agents.persistence.types.conversation import Conversation
from django_spec_agents.persistence.types.thread_ref import ThreadRef
from playwright.sync_api import expect
from pydantic_ai.messages import ModelRequest, ModelResponse, TextPart, UserPromptPart

from tests.e2e.conftest import open_sidebar

pytestmark = [pytest.mark.e2e, pytest.mark.django_db(transaction=True)]

THREAD = "a-thread-with-a-child"
REPORT = "\n\n".join(
    ["### Authors on file", "**Three** of [them](/admin/testapp/author/) have no email address."]
    + ["| Name | Books |\n| --- | --- |\n| Ada Lovelace | 2 |"]
    + [f"Paragraph {number} of what the child found." for number in range(1, 13)]
)


def _seed(user: User) -> None:
    """A stored thread holding a child's report, as django-ag-ui writes one."""
    child = ThreadRef(thread_id="child-1", scope="researcher")
    history = [
        ModelRequest(parts=[UserPromptPart("Check the authors.")]),
        ModelResponse(parts=[TextPart("I asked a researcher.")]),
        ModelRequest(parts=[report_frame(child, agent_id="researcher", output=REPORT)]),
        ModelResponse(parts=[TextPart("The report is in.")]),
    ]
    messages = [
        message.model_dump(mode="json", by_alias=True, exclude_none=True)
        for message in OutcomeAGUIAdapter.dump_messages(history)
    ]
    request = RequestFactory().get("/")
    request.user = user
    DefaultConversationStore()._save(Conversation(thread_id=THREAD, messages=messages), request)


def _open_thread(page, live_server):  # noqa: ANN001, ANN202
    """The sidebar showing the seeded thread, restored from the server."""
    page.goto(f"{live_server.url}/admin/")
    open_sidebar(page)
    page.evaluate(
        """(thread) => Object.keys(sessionStorage).filter((key) => key.endsWith(":thread"))
            .forEach((key) => sessionStorage.setItem(key, thread))""",
        THREAD,
    )
    page.reload()
    return open_sidebar(page)


@pytest.mark.parametrize("scheme", ["light", "dark"])
def test_a_childs_report_is_drawn_as_text_and_opens_and_closes(
    scheme,  # noqa: ANN001
    admin_page,  # noqa: ANN001
    live_server,  # noqa: ANN001
) -> None:
    _seed(User.objects.get())
    admin_page.emulate_media(color_scheme=scheme)

    chat = _open_thread(admin_page, live_server)

    report = chat.locator('[part~="child-report-body"]')
    expect(report.get_by_role("heading", name="Authors on file")).to_be_visible()
    expect(report.get_by_role("cell", name="Ada Lovelace")).to_be_visible()
    expect(report).not_to_contain_text("###")
    view = chat.locator(".child-report-view")
    cut = view.bounding_box()["height"]
    toggle = chat.locator('[part~="child-report-toggle"]')
    expect(toggle).to_have_text("Show more")
    toggle.click()
    expect(toggle).to_have_attribute("aria-expanded", "true")
    expect(toggle).to_have_text("Show less")
    assert view.bounding_box()["height"] > cut * 2
    toggle.click()
    expect(toggle).to_have_attribute("aria-expanded", "false")
    assert view.bounding_box()["height"] == cut


@pytest.mark.parametrize(
    "link",
    [
        '[part~="child-report-toggle"]',
        '[part~="child-report-link"]',
        '[part~="child-report-body"] a',
    ],
)
@pytest.mark.parametrize("scheme", ["light", "dark"])
@pytest.mark.parametrize("theme", ["quiet", "soft", "ledger", "classic", "code"])
def test_a_reports_links_are_as_readable_as_its_text(
    theme,  # noqa: ANN001
    scheme,  # noqa: ANN001
    link,  # noqa: ANN001
    admin_page,  # noqa: ANN001
    live_server,  # noqa: ANN001
) -> None:
    _seed(User.objects.get())
    admin_page.emulate_media(color_scheme=scheme)

    with override_settings(DJANGO_ADMIN_AGENT={"THEME": theme}):
        chat = _open_thread(admin_page, live_server)
        expect(chat).to_have_attribute("theme", theme)

    colour = "(element) => getComputedStyle(element).color"
    text = chat.locator('[part~="child-report-body"]').evaluate(colour)
    assert chat.locator(link).evaluate(colour) == text


@override_settings(
    DJANGO_ADMIN_AGENT={"STRINGS": {"childReportMore": "Mehr", "childReportLess": "Weniger"}}
)
def test_a_childs_report_is_cut_in_the_sites_words(admin_page, live_server) -> None:  # noqa: ANN001
    _seed(User.objects.get())

    toggle = _open_thread(admin_page, live_server).locator('[part~="child-report-toggle"]')

    expect(toggle).to_have_text("Mehr")
    toggle.click()
    expect(toggle).to_have_text("Weniger")
