from __future__ import annotations

from django.core.exceptions import PermissionDenied
from pydantic_ai import ToolFailed


class ModelNotReadableError(ToolFailed, PermissionDenied):
    """The acting user may not read a model that a tool call names or reaches.

    A ``ToolFailed``, so the agent reads the message and the run goes on. It answers
    the same for every row, so an agent that goes on learns nothing about which exist.

    A ``PermissionDenied`` as well, so whatever else handles a denial still sees one: a
    saved widget's refresh records ``refused``, and an MCP server answers as it does
    for any other.
    """


__all__ = ["ModelNotReadableError"]
