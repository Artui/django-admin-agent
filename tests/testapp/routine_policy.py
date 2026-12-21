from __future__ import annotations

from collections.abc import Iterable
from typing import Any

from django.http import HttpRequest
from django_spec_agents.routines import RoutinePolicy

from tests.testapp.models import Routine


class OwnRoutinesPolicy(RoutinePolicy[Routine]):
    """Each person has their own routines."""

    def visible(self, request: HttpRequest) -> Iterable[Routine]:
        return Routine.objects.filter(principal=request.user)

    def can_write(self, request: HttpRequest, routine: Routine) -> bool:
        return True

    def can_run(self, principal: Any, routine: Routine) -> bool:
        return True

    def new_routine(self, request: HttpRequest) -> Routine:
        return Routine()
