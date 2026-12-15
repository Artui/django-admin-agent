from __future__ import annotations

from django_spec_agents.contrib.store.default_conversation_store import DefaultConversationStore

from tests.e2e.drawn_surfaces import DrawnSurfaces
from tests.e2e.urls_widgets import patterns

urlpatterns = patterns(
    conversation_store=DefaultConversationStore(), thread_activity_source=DrawnSurfaces()
)
