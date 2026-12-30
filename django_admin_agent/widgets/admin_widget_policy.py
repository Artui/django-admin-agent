from __future__ import annotations

from typing import Any, TypeVar

from django.contrib.auth import get_permission_codename
from django.db import models
from django.db.models import Q, QuerySet
from django.http import HttpRequest
from django_spec_agents.widgets.types.widget_policy import WidgetPolicy
from django_spec_agents.widgets.types.widget_scope import WidgetScope

# Not ``AbstractWidget``: importing a model here would need the app registry.
_WidgetT = TypeVar("_WidgetT", bound=models.Model)


class AdminWidgetPolicy(WidgetPolicy[_WidgetT]):
    """Who sees and who writes the widgets saved from the admin's sidebar.

    Return it from your widget model's ``widget_policy()``, and declare the share
    permission in the model's ``Meta``:

        class Widget(AbstractWidget):
            class Meta:
                permissions = [("share_widget", "Can share widgets")]

            @classmethod
            def widget_policy(cls):
                return AdminWidgetPolicy(cls)

    A personal widget belongs to the person who saved it. Everyone this policy is
    asked about sees every shared widget, and writing one, which is saving it,
    updating it from the chat, sharing it later, taking it back or deleting it, takes
    the ``share_<model name>`` permission. A superuser has that permission even where
    the model does not declare it.

    It does not ask for ``is_staff``, which is the mount's own gate, so it fits a
    mount you gave another ``authorize``. Someone who is signed out, or whose
    account is inactive, sees and writes nothing. Subclass it to change an answer,
    such as ``refresh_interval``.

    Args:
        model: Your widget model, a subclass of django-spec-agents'
            ``AbstractWidget``.
    """

    def __init__(self, model: type[_WidgetT]) -> None:
        self._model = model

    def visible(self, request: HttpRequest) -> QuerySet[_WidgetT]:
        """The caller's own personal widgets, and all shared ones."""
        widgets = self._model._default_manager.all()
        user = _active_user(request)
        if user is None:
            return widgets.none()
        # `test_the_caller_sees_their_own_widgets_and_every_shared_one` needs both halves.
        return widgets.filter(Q(scope=WidgetScope.SHARED) | Q(saved_by=user.pk))

    def can_write(self, request: HttpRequest, widget: _WidgetT) -> bool:
        """Whether the caller may save, update, share, take back or delete ``widget``.

        The saver, for a personal one. For a shared one, whoever has the share
        permission, whether or not they saved it.
        """
        user = _active_user(request)
        if user is None:
            return False
        held: Any = widget
        if held.scope == WidgetScope.PERSONAL:
            return held.saved_by_id == user.pk
        meta = self._model._meta
        return user.has_perm(f"{meta.app_label}.{get_permission_codename('share', meta)}")

    def new_widget(self, request: HttpRequest) -> _WidgetT:
        """An empty widget: saving it records the saver, and there is no other owner."""
        return self._model()

    def allows_shared_snapshot(self, request: HttpRequest, widget: _WidgetT) -> bool:
        """``False`` for everyone: a shared snapshot shows all viewers the saver's own data."""
        return False

    def keeps_viewer(self, request: HttpRequest, widget: _WidgetT) -> bool:
        """Whether ``widget`` still has its saver, the only person who sees it once personal.

        ``False`` once that account is deleted: the widget cannot be taken back, only deleted.
        """
        held: Any = widget
        return held.saved_by_id is not None


def _active_user(request: HttpRequest) -> Any:
    """The signed-in, active user, else ``None``: ``AnonymousUser`` is never active."""
    user = getattr(request, "user", None)
    return user if getattr(user, "is_active", False) else None


__all__ = ["AdminWidgetPolicy"]
