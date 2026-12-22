from __future__ import annotations

from django_ag_ui import ToolRegistry

from django_admin_agent.tools.introspect.register_introspect_tools import register_introspect_tools
from django_admin_agent.tools.shell.register_shell_tools import register_shell_tools


def register_admin_tools(registry: ToolRegistry) -> None:
    """Register the full server-side admin tool set on ``registry``.

    Combines the read-only ``shell.*`` (ORM) and ``introspect.*``
    (Django + admin introspection) tools.
    """
    register_shell_tools(registry)
    register_introspect_tools(registry)


__all__ = ["register_admin_tools"]
