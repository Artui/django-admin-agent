from __future__ import annotations

from typing import Any

from django_admin_agent.tools.model_not_readable_error import ModelNotReadableError
from django_admin_agent.tools.utils import resolve_model, visible_model_admin


def authorized_model_admin(app_label: str, model: str) -> Any:
    """The ``ModelAdmin`` the acting staff user may read this model through.

    The single gate in front of every tool that reads a model's rows or its
    field-level shape. It refuses in exactly the cases the admin itself would show
    the user nothing: a model the project never registered, a model ``MODEL_SCOPE``
    excludes, and a model whose ``ModelAdmin`` denies the acting user view permission.

    The message names all three causes and commits to none of them, on purpose:
    *which* one held is the fact worth withholding.

    Raised in a tool, the refusal is a failed result: the agent reads the message,
    whatever ``TOOL_FAILURE["INCLUDE_DETAIL"]`` says, and the run goes on. The check
    is on the model, before any row is read, so the answer is the same for every id.

    Raises:
        LookupError: when the model is not installed at all.
        ModelNotReadableError: when it is installed but not readable by this user. It is
            a ``PermissionDenied`` too.
    """
    model_cls = resolve_model(app_label, model)
    model_admin = visible_model_admin(model_cls)
    if model_admin is None:
        raise ModelNotReadableError(
            f"{app_label}.{model} is not readable by this user: it is either not "
            f"registered with the admin site, outside the sidebar's MODEL_SCOPE, "
            f"or one this user has no view permission for."
        )
    return model_admin


__all__ = ["authorized_model_admin"]
