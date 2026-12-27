from __future__ import annotations

import asyncio
import json
import re
import sys
import tempfile
import tomllib
from collections.abc import AsyncIterator
from importlib.metadata import version
from pathlib import Path
from typing import Any

import django
from django.conf import settings
from django.core.management import call_command
from django.test import AsyncClient
from django.urls import path
from pydantic_ai.messages import ModelMessage, ToolReturnPart
from pydantic_ai.models.function import AgentInfo, DeltaToolCall, FunctionModel

# Filled once Django is set up; ``ROOT_URLCONF`` is this module.
urlpatterns: list[Any] = []

_GROUP = "floor editors"


def _check_the_floors() -> None:
    """Exit unless each dependency is at its declared floor, where ``2.69`` means ``2.69.0``."""
    pyproject = Path(__file__).parents[1] / "pyproject.toml"
    wrong = []
    for entry in tomllib.loads(pyproject.read_text())["project"]["dependencies"]:
        found = re.match(r"([\w.-]+)(?:\[[^\]]*\])?>=([\d.]+)", entry)
        assert found, f"no floor to check in {entry!r}"
        name, floor = found[1], found[2]
        installed = version(name)
        print(f"{name} {installed}, declared floor {floor}")
        if re.sub(r"(\.0)+$", "", installed) != re.sub(r"(\.0)+$", "", floor):
            wrong.append(name)
    if wrong:
        sys.exit(f"FAILED: not installed at the declared floor: {', '.join(wrong)}")


async def _model(
    messages: list[ModelMessage], info: AgentInfo
) -> AsyncIterator[str | dict[int, DeltaToolCall]]:
    """Read the groups through the admin tool, and answer in words once it has returned."""
    if any(isinstance(part, ToolReturnPart) for message in messages for part in message.parts):
        yield "answered"
    else:
        args = '{"app_label": "auth", "model": "group", "fields": ["name"]}'
        yield {0: DeltaToolCall(name="query_model", json_args=args, tool_call_id="c1")}


def _mount() -> None:
    # These reach models, so they wait for ``django.setup()``.
    from django.contrib import admin  # noqa: PLC0415 - needs the app registry

    from django_admin_agent import AdminAgentServer  # noqa: PLC0415 - needs the app registry

    server = AdminAgentServer(model=FunctionModel(stream_function=_model))
    urlpatterns.append(path("admin/", admin.site.urls))
    urlpatterns.append(path("admin-agent/", server.urls))


def _client(username: str, *, is_staff: bool) -> AsyncClient:
    """A logged-in client whose user may view groups, so ``is_staff`` alone tells two apart."""
    from django.contrib.auth.models import Permission, User  # noqa: PLC0415 - needs the app registry

    user = User.objects.create(username=username, is_staff=is_staff)
    user.user_permissions.add(Permission.objects.get(codename="view_group"))
    client = AsyncClient()
    client.force_login(user)
    return client


async def _post(client: AsyncClient) -> Any:
    body = {
        "threadId": "floor",
        "runId": "run-floor",
        "state": {},
        "messages": [{"id": "user-floor", "role": "user", "content": "which groups are there?"}],
        "tools": [],
        "context": [],
        "forwardedProps": {},
    }
    return await client.post("/admin-agent/", json.dumps(body), content_type="application/json")


async def _serve(staff: AsyncClient, visitor: AsyncClient) -> None:
    response = await _post(staff)
    assert response.status_code == 200, (response.status_code, response.content)
    stream = b"".join([chunk async for chunk in response.streaming_content]).decode()
    frames = [json.loads(line[6:]) for line in stream.splitlines() if line.startswith("data: ")]
    errors = [frame for frame in frames if frame["type"] == "RUN_ERROR"]
    assert not errors and frames[-1]["type"] == "RUN_FINISHED", errors or frames
    (result,) = [frame for frame in frames if frame["type"] == "TOOL_CALL_RESULT"]
    assert _GROUP in result["content"], result
    print(f"SERVED query_model to a staff user: {result['content']}")

    refused = await _post(visitor)
    assert refused.status_code == 403, (refused.status_code, refused)
    print("REFUSED a user who is not staff with 403")


def main() -> None:
    _check_the_floors()
    with tempfile.TemporaryDirectory() as directory:
        database = {
            "ENGINE": "django.db.backends.sqlite3",
            "NAME": str(Path(directory) / "floor.sqlite3"),
        }
        settings.configure(
            SECRET_KEY="x",
            ALLOWED_HOSTS=["testserver"],
            USE_TZ=True,
            ROOT_URLCONF=__name__,
            STATIC_URL="static/",
            INSTALLED_APPS=[
                "django.contrib.contenttypes",
                "django.contrib.auth",
                "django.contrib.admin",
                "django.contrib.messages",
                "django.contrib.sessions",
                "django_admin_agent",
            ],
            MIDDLEWARE=[
                "django.contrib.sessions.middleware.SessionMiddleware",
                "django.contrib.auth.middleware.AuthenticationMiddleware",
                "django.contrib.messages.middleware.MessageMiddleware",
            ],
            TEMPLATES=[
                {
                    "BACKEND": "django.template.backends.django.DjangoTemplates",
                    "APP_DIRS": True,
                    "OPTIONS": {
                        "context_processors": [
                            "django.contrib.auth.context_processors.auth",
                            "django.contrib.messages.context_processors.messages",
                            "django.template.context_processors.request",
                        ]
                    },
                }
            ],
            DATABASES={"default": database},
            # So a failed run names its exception in the output of the job.
            DJANGO_AG_UI={"TOOL_FAILURE": {"INCLUDE_DETAIL": True}},
        )
        django.setup()
        call_command("migrate", verbosity=0)
        _mount()
        from django.contrib.auth.models import Group  # noqa: PLC0415 - needs the app registry

        Group.objects.create(name=_GROUP)
        staff, visitor = _client("staff", is_staff=True), _client("visitor", is_staff=False)
        asyncio.run(_serve(staff, visitor))


if __name__ == "__main__":
    main()
