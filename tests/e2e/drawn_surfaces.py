from __future__ import annotations

from collections.abc import Sequence

from ag_ui.core import Message, ToolMessage
from django.http import HttpRequest
from django_ag_ui import ThreadActivity, a2ui_activity
from django_ag_ui.widgets.find_drawn_surface import find_drawn_surface
from django_spec_agents.contrib.store.default_step_store import DefaultStepStore


class DrawnSurfaces:
    """Puts a stored thread's surfaces back, as a project's own source may."""

    async def activities_for(
        self, thread_id: str, *, messages: Sequence[Message], request: HttpRequest
    ) -> list[ThreadActivity]:
        found = []
        for message in messages:
            if not isinstance(message, ToolMessage):
                continue
            surface_id = f"a2ui-surface-{message.tool_call_id}"
            drawn = await find_drawn_surface(DefaultStepStore(request), thread_id, surface_id)
            if drawn is not None:
                event = a2ui_activity(drawn.operations, message_id=surface_id)
                found.append(ThreadActivity(event, after_message_id=message.id))
        return found
