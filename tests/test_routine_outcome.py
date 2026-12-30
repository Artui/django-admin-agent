from __future__ import annotations

import json
from typing import Any

import django_spec_agents
import pytest
from django.contrib import admin
from django.test import Client, override_settings
from django.urls import path
from pydantic_ai.models.test import TestModel

from django_admin_agent import AdminAgentServer
from tests.testapp.ended_queue import EndedQueue
from tests.testapp.models import Routine

urlpatterns = [
    path("admin/", admin.site.urls),
    path(
        "admin-agent/",
        AdminAgentServer(model=TestModel(), id="helper", routine_model=Routine).urls,
    ),
]


@pytest.mark.django_db
@override_settings(ROOT_URLCONF=__name__)
@pytest.mark.parametrize("outcome", ["error", "completed"])
def test_the_runs_route_says_how_the_last_firing_ended(
    outcome: str, superuser: Any, client: Client
) -> None:
    routine = Routine.objects.create(
        name="Overdue books",
        agent_id="helper",
        prompt="Tell me what is overdue.",
        schedule={"kind": "weekly", "weekdays": [0], "at": "08:00"},
        timezone="UTC",
        requester=superuser,
        last_run_id=outcome,
        last_thread_id="t1",
    )
    client.force_login(superuser)

    answer = client.get(f"/admin-agent/routines/{routine.pk}/runs/")

    assert answer.status_code == 200, answer.content
    (run,) = json.loads(answer.content)["runs"]
    assert (run["state"], run.get("outcome")) == ("finished", outcome)


def test_the_test_queue_has_the_shape_the_server_asks_for() -> None:
    assert isinstance(EndedQueue(), django_spec_agents.OutcomeFiringQueue)
