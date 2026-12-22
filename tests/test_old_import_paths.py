from __future__ import annotations

import importlib

import pytest

import django_admin_agent


@pytest.mark.parametrize(
    ("module", "name"),
    [
        ("django_admin_agent.tools.register", "build_default_registry"),
        ("django_admin_agent.tools.register", "register_admin_tools"),
        ("django_admin_agent.tools.introspect.register", "register_introspect_tools"),
        ("django_admin_agent.tools.shell.register", "register_shell_tools"),
    ],
)
def test_the_released_path_still_gives_the_name(module: str, name: str) -> None:
    released = importlib.import_module(module)
    assert getattr(released, name) is getattr(django_admin_agent, name)
    assert name in released.__all__
