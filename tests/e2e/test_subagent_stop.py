from __future__ import annotations

from typing import Any

import pytest
from ag_ui.core import (
    RunStartedEvent,
    SubagentStartedEvent,
    ToolCallArgsEvent,
    ToolCallEndEvent,
    ToolCallStartEvent,
)
from ag_ui.encoder import EventEncoder
from django_ag_ui.agent.subagent_progress import subagent_progress
from playwright.sync_api import expect

from tests.e2e.conftest import send_message

pytestmark = [pytest.mark.e2e, pytest.mark.django_db(transaction=True)]

STOP = 'ag-ui-chat#django-admin-agent [part~="tool-group-stop"]'
STOP_URL = "**/threads/*/delegations/delegate-1/stop/"
HIDE = "ag-ui-chat#django-admin-agent::part(tool-group-stop) { display: none; }"
# The live server buffers a stream until it ends, so the page holds an unfinished run open itself.
HOLD_THE_RUN_OPEN = """(frames) => {
  const send = window.fetch;
  window.fetch = (input, init) => {
    const url = new URL(input.url ?? input, location.href);
    const method = init?.method ?? input.method;
    if (method !== "POST" || url.pathname !== "/admin-agent/") return send(input, init);
    const body = new ReadableStream({
      start: (stream) => stream.enqueue(new TextEncoder().encode(frames)),
    });
    const headers = { "Content-Type": "text/event-stream" };
    return Promise.resolve(new Response(body, { headers }));
  };
}"""


def _delegating() -> str:
    """The frames of a run whose sub-agent is still working, by the server's own encoder."""
    call = "delegate-1"
    events = [
        RunStartedEvent(thread_id="t1", run_id="r1"),
        ToolCallStartEvent(tool_call_id=call, tool_call_name="delegate_task"),
        ToolCallArgsEvent(tool_call_id=call, delta='{"agent_name": "researcher", "task": "Go."}'),
        ToolCallEndEvent(tool_call_id=call),
        SubagentStartedEvent(
            subagent_run_id=f"subagent-{call}", name="researcher", parent_tool_call_id=call
        ),
        subagent_progress(
            delegation_id=call, agent="researcher", phase="stoppable", status="researcher: working"
        ),
    ]
    return "".join(EventEncoder().encode(event) for event in events)


def _delegate(page: Any, live_server: Any) -> Any:
    page.goto(f"{live_server.url}/admin/")
    page.evaluate(HOLD_THE_RUN_OPEN, _delegating())
    send_message(page, "read every author")
    stop = page.locator(STOP)
    expect(stop).to_be_visible(timeout=15000)
    return stop


def test_a_running_sub_agent_is_stopped_from_its_folded_row(
    admin_page,  # noqa: ANN001
    live_server,  # noqa: ANN001
) -> None:
    admin_page.route(
        STOP_URL, lambda route: route.fulfill(status=202, json={"stop_requested": True})
    )
    stop = _delegate(admin_page, live_server)
    expect(stop).to_have_accessible_name("Stop researcher")

    with admin_page.expect_request(STOP_URL) as asked:
        stop.click()

    assert asked.value.method == "POST"


def test_the_documented_rule_hides_the_stop(
    admin_page,  # noqa: ANN001
    live_server,  # noqa: ANN001
) -> None:
    stop = _delegate(admin_page, live_server)

    admin_page.add_style_tag(content=HIDE)

    expect(stop).to_be_hidden()
