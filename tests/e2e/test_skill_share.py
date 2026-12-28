from __future__ import annotations

from typing import Any

import pytest
from django.contrib.auth.models import User
from django.test import override_settings
from playwright.sync_api import expect

from tests.e2e.conftest import open_sidebar
from tests.testapp.models import Skill
from tests.testapp.skill_policy import TestSkillPolicy

pytestmark = [
    pytest.mark.e2e,
    pytest.mark.django_db(transaction=True),
    pytest.mark.urls("tests.e2e.urls_skills"),
]

ON = override_settings(DJANGO_ADMIN_AGENT={"SKILL_EDITOR": True})
NAME = "triage-orders"


def _part(chat: Any, part: str) -> Any:
    return chat.locator(f'[part~="{part}"]')


def _stored(owner: User | None, creator: User | None) -> Skill:
    return Skill.objects.create(
        name=NAME, description="Group.", body="Group them.", owner=owner, created_by=creator
    )


def _open_editor(page: Any, live_server: Any) -> Any:
    page.goto(f"{live_server.url}/admin/")
    chat = open_sidebar(page)
    chat.locator(".input").fill("/")
    _part(chat, "skill-manage").click()
    return chat


def _open_skill(chat: Any) -> None:
    _part(chat, "skill-row-button").filter(has_text=NAME).click()
    expect(_part(chat, "skill-form")).to_be_visible()


def _agree(page: Any, chat: Any) -> int:
    with page.expect_response(lambda answer: answer.request.method == "PATCH") as moved:
        _part(chat, "skill-share-agree").click()
    return moved.value.status


@ON
def test_a_skill_is_shared_from_the_editor_and_taken_back(admin_page, live_server) -> None:  # noqa: ANN001
    admin = User.objects.get()
    _stored(owner=admin, creator=admin)
    chat = _open_editor(admin_page, live_server)
    _open_skill(chat)

    share = _part(chat, "skill-share")
    expect(share).to_have_text("Share")
    share.click()
    expect(_part(chat, "skill-share-prompt")).to_have_text(f"Share /{NAME}?")
    assert _agree(admin_page, chat) == 200
    expect(_part(chat, "skill-row-button")).to_contain_text("Company")
    assert Skill.objects.get().owner is None

    _open_skill(chat)
    expect(share).to_have_text("Stop sharing")
    share.click()
    assert _agree(admin_page, chat) == 200
    expect(_part(chat, "skill-row-button")).to_contain_text("Personal")
    assert Skill.objects.get().owner == admin


@ON
def test_a_colleagues_skill_goes_back_to_the_colleague(admin_page, live_server) -> None:  # noqa: ANN001
    colleague = User.objects.create_user("ana")
    _stored(owner=None, creator=colleague)
    chat = _open_editor(admin_page, live_server)
    _open_skill(chat)
    _part(chat, "skill-share").click()
    assert _agree(admin_page, chat) == 200
    assert Skill.objects.get().owner == colleague


@ON
@pytest.mark.parametrize("deactivated", [True, False])
def test_a_shared_skill_with_nobody_to_return_to_cannot_be_taken_back(  # noqa: ANN201
    deactivated,  # noqa: ANN001
    admin_page,  # noqa: ANN001
    live_server,  # noqa: ANN001
):
    creator = User.objects.create_user("ana", is_active=False) if deactivated else None
    _stored(owner=None, creator=creator)
    chat = _open_editor(admin_page, live_server)
    _open_skill(chat)
    expect(_part(chat, "skill-form")).to_contain_text("Company")
    expect(_part(chat, "skill-share")).to_have_count(0)


@ON
def test_a_name_taken_in_the_other_scope_stays_on_the_form(admin_page, live_server) -> None:  # noqa: ANN001
    admin = User.objects.get()
    mine = _stored(owner=admin, creator=admin)
    chat = _open_editor(admin_page, live_server)
    _open_skill(chat)
    _stored(owner=None, creator=admin)

    _part(chat, "skill-share").click()
    assert _agree(admin_page, chat) == 400
    expect(_part(chat, "skill-form")).to_contain_text("already named")
    mine.refresh_from_db()
    assert mine.owner == admin


@ON
def test_a_new_skill_can_be_created_shared(admin_page, live_server) -> None:  # noqa: ANN001
    chat = _open_editor(admin_page, live_server)
    _part(chat, "skill-write").click()
    choices = _part(chat, "skill-create-scope")
    expect(choices).to_have_text(["Personal", "Company"])
    expect(choices.first.locator("input")).to_be_checked()
    choices.last.click()
    _part(chat, "skill-name-input").fill(NAME)
    _part(chat, "skill-description-input").fill("Group.")
    _part(chat, "skill-body-input").fill("Group them.")
    _part(chat, "skill-save").click()

    expect(_part(chat, "skill-row-button")).to_contain_text("Company")
    assert Skill.objects.get().owner is None


@ON
@pytest.mark.parametrize("missing", ["scope", "place"])
def test_a_policy_that_cannot_place_a_skill_offers_neither(  # noqa: ANN201
    missing,  # noqa: ANN001
    admin_page,  # noqa: ANN001
    live_server,  # noqa: ANN001
    monkeypatch,  # noqa: ANN001
):
    monkeypatch.setattr(TestSkillPolicy, missing, None)
    admin = User.objects.get()
    _stored(owner=admin, creator=admin)
    chat = _open_editor(admin_page, live_server)
    _open_skill(chat)
    expect(_part(chat, "skill-share")).to_have_count(0)

    _part(chat, "skill-cancel").click()
    chat.get_by_role("button", name="New skill").click()
    expect(_part(chat, "skill-form")).to_be_visible()
    expect(_part(chat, "skill-create-scopes")).to_have_count(0)
