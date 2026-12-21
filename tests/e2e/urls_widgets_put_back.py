from __future__ import annotations

from django_ag_ui import DrawnSurfaces
from django_spec_agents.contrib.store.default_conversation_store import DefaultConversationStore
from django_spec_agents.contrib.store.default_step_store import DefaultStepStore

from tests.e2e.urls_widgets import patterns

urlpatterns = patterns(
    conversation_store=DefaultConversationStore(),
    thread_activity_source=DrawnSurfaces(DefaultStepStore),
)
