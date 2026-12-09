from __future__ import annotations

import re
import sys
from pathlib import Path

import pytest
from django.core.exceptions import ImproperlyConfigured
from django_spec_agents.guides import Guide

from django_admin_agent import AdminAgentServer, bundled_guides
from django_admin_agent.admin_client_tools import ADMIN_CLIENT_TOOLS

_ADMIN_TOOLS_JS = (
    Path(__file__).resolve().parent.parent
    / "django_admin_agent/static/django_admin_agent/admin_tools.js"
)


def _registered_in_the_browser() -> set[str]:
    return set(re.findall(r'^\s+name: "([a-z_]+)",$', _ADMIN_TOOLS_JS.read_text(), re.M))


def test_the_bundled_guides_are_one_per_admin_page_kind() -> None:
    by_name = {guide.name: guide for guide in bundled_guides()}
    assert sorted(by_name) == ["admin-change-form", "admin-changelist"]
    assert by_name["admin-changelist"].routes == ("*.*.changelist",)
    assert by_name["admin-change-form"].routes == ("*.*.add", "*.*.change")
    assert all(guide.auto_load for guide in by_name.values())


def test_the_client_tools_are_the_ones_admin_tools_js_registers() -> None:
    assert _registered_in_the_browser() == ADMIN_CLIENT_TOOLS


def test_every_tool_a_bundled_guide_names_is_registered_in_the_browser() -> None:
    named = {tool for guide in bundled_guides() for tool in guide.tools}
    assert named
    assert named <= _registered_in_the_browser()


def test_the_bundled_guides_pass_the_mount_s_startup_check() -> None:
    assert AdminAgentServer().check_guides() == []


def test_a_host_client_tool_is_counted_beside_the_admin_s() -> None:
    host = Guide("host", "A host guide.", "Use it.", tools=("pick_colour",))
    assert AdminAgentServer(guides=[host]).check_guides() != []
    server = AdminAgentServer(guides=[host], guide_client_tools=["pick_colour"])
    assert server.check_guides() == []


def test_a_package_with_no_guides_refuses_rather_than_shipping_none(
    monkeypatch: pytest.MonkeyPatch, tmp_path: Path
) -> None:
    monkeypatch.setattr(sys.modules["django_admin_agent.bundled_guides"], "GUIDES_DIR", tmp_path)
    with pytest.raises(ImproperlyConfigured, match="ships no guides"):
        bundled_guides()
