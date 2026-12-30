from __future__ import annotations

from collections.abc import Mapping
from typing import Any

from django_spec_agents import FiringState, RunOutcome


class EndedQueue:
    """A queue whose every run has ended, in the way its run id names, such as ``error``."""

    def enqueue(self, spec_name: str, params: Mapping[str, Any], *, actor: Any) -> str:
        return RunOutcome.COMPLETED.value

    def state(self, run_id: str) -> FiringState:
        return FiringState.FINISHED

    def outcome(self, run_id: str) -> RunOutcome:
        return RunOutcome(run_id)
