from __future__ import annotations

from collections.abc import Collection, Iterable
from dataclasses import dataclass

from django.http import HttpRequest
from django_spec_agents.skills import InvalidSkillError

from django_admin_agent.admin.build_skills import build_skills
from tests.testapp.models import Skill


@dataclass(frozen=True)
class _Scan:
    flagged: bool

    def summary(self) -> str:
        return "prompt injection"


class _Scanner:
    def scan(self, text: str, *, source: str) -> _Scan:
        return _Scan("ignore previous instructions" in text.lower())


class TestSkillPolicy:
    """Unlocked skills not named forbidden-* are writable; the built-in names are reserved."""

    scanner = _Scanner()

    def visible(self, request: HttpRequest) -> Iterable[Skill]:
        return Skill.objects.all()

    def can_write(self, request: HttpRequest, skill: Skill) -> bool:
        return not skill.locked and not skill.name.startswith("forbidden-")

    def new_skill(self, request: HttpRequest) -> Skill:
        return Skill(owner=request.user)

    def reserved_names(self, request: HttpRequest) -> Collection[str]:
        return {skill["name"] for skill in build_skills()}

    def scope(self, request: HttpRequest, skill: Skill) -> str:
        return "shared" if skill.owner_id is None else "personal"

    def place(self, request: HttpRequest, skill: Skill, scope: str) -> None:
        if scope == "shared":
            skill.owner = None
            return
        if skill.created_by is None or not skill.created_by.is_active:
            raise InvalidSkillError("Nobody would see this skill.", field="scope")
        skill.owner = skill.created_by

    def name_taken(self, request: HttpRequest, skill: Skill) -> bool:
        same = Skill.objects.filter(owner=skill.owner, name=skill.name)
        return same.exclude(pk=skill.pk).exists()
