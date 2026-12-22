from __future__ import annotations

from django_ag_ui import ToolRegistry

from django_admin_agent.tools.register_admin_tools import register_admin_tools


def build_default_registry() -> ToolRegistry:
    """Build a fresh registry with the default server-side admin tools."""
    registry = ToolRegistry()
    register_admin_tools(registry)
    return registry


__all__ = ["build_default_registry"]
