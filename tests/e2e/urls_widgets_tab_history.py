from __future__ import annotations

from tests.e2e.urls_widgets import patterns

# No conversation store, so a reload replays the tab's own copy of the conversation.
urlpatterns = patterns()
