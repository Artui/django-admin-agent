from __future__ import annotations

import dataclasses
import functools
from collections.abc import Callable, Collection, Sequence
from typing import Any

from django.http import HttpRequest
from django_ag_ui import AGUIServer, MentionSource, ToolRegistry

from django_admin_agent.admin_client_tools import ADMIN_CLIENT_TOOLS
from django_admin_agent.bundled_guides import bundled_guides as load_bundled_guides
from django_admin_agent.conf import get_settings
from django_admin_agent.mentions.admin_mention_source import admin_mention_source
from django_admin_agent.staff_required import staff_required
from django_admin_agent.tools.build_admin_deps import build_admin_deps
from django_admin_agent.tools.build_default_registry import build_default_registry

DEFAULT_URL_NAMESPACE = "admin_agent"


class AdminAgentServer(AGUIServer):
    """The admin sidebar's mount object — a ``django_ag_ui.AGUIServer``
    pre-configured for the Django admin.

    Construct it once and mount its namespaced ``urls`` the ``admin.site.urls``
    way, alongside the admin:

        from django.contrib import admin
        from django.urls import path
        from django_admin_agent import AdminAgentServer

        urlpatterns = [
            path("admin/", admin.site.urls),
            path("admin-agent/", AdminAgentServer().urls),
        ]
        # reverse("admin_agent:endpoint") · "admin_agent:tools" · "admin_agent:threads" · …

    It mounts the agent endpoint and its tool catalog, plus the thread /
    attachment / transcription sub-views when their stores are passed (the same
    conditional mounting as ``AGUIServer``).

    **Two gates, and they answer different questions.** Every mounted route
    requires an authenticated, active **staff** user — without that an
    unauthenticated visitor could drive the agent and stream model data back
    over SSE. But ``is_staff`` is Django's flag for *may enter the admin*, not a
    permission over anything inside it, so it is only the door. Past it, every
    tool that reads a model consults the acting user's own admin permissions and
    the registered ``ModelAdmin.get_queryset(request)``, which is what keeps the
    agent exactly as capable as the person driving it: a staff user with no
    permission on a model gets nothing for it here, just as in the admin.

    That second gate needs to know who is asking, which is what this class's
    ``deps_factory`` default
    ([`build_admin_deps`][django_admin_agent.tools.build_admin_deps.build_admin_deps])
    is for. It binds the acting request for the run and then defers to any
    ``deps_factory`` you pass, so supplying your own cannot switch the gate off.

    **Every keyword below this class's own passes straight through** to
    ``django_ag_ui.AGUIServer`` via ``**kwargs`` — the model, the stores,
    the toolsets and capabilities, the per-request model and instructions hooks,
    the throttle, and anything added there later. They are deliberately not
    enumerated here; the ones below are re-declared because this package
    overrides their defaults, merges them with its own (``guides``,
    ``guide_client_tools``, ``widgets``, ``mentions``) or adds them (``bundled_guides``), and a test
    asserts the rest keep flowing through. Construct it once the app registry
    is ready, as ``urls.py`` is: it reads the bundled guides when built.

    Args:
        registry: The server-side tool registry. ``None`` uses the built-in admin
            tools
            ([`build_default_registry`][django_admin_agent.tools.build_default_registry.build_default_registry]).
        require_authenticated: Answer ``401`` to an anonymous request.
        authorize: Per-request gate answering ``403`` when it returns ``False``,
            as JSON rather than an HTML login redirect. The default admits active
            staff; pass ``lambda r: r.user.is_superuser`` to tighten.
        csrf_exempt: Drop CSRF protection from the agent endpoint. Left off — the
            sidebar bootstrap already sends the token.
        deps_factory: Per-run ``request -> AgentDeps`` hook. Re-declared only so
            the acting request is bound whether or not you pass one; yours still
            decides what the deps are.
        namespace: The URL namespace the mounted routes live under, which the
            sidebar reverses against. Pass the same value to the template tag
            when it is not the default:

                {% django_admin_agent_sidebar namespace="internal-agent" %}
        mcp_server: A django-spec-mcp ``MCPServer`` whose tools the agent is
            offered in process, beside the built-in ones, acting as the
            request's user. Requires the ``django-admin-agent[mcp]`` extra.
        guides: Your own django-spec-agents ``Guide``s, offered beside the
            bundled ones. A guide of yours named as a bundled one replaces it.
            Yours come first, in your order, then the bundled ones you did not
            replace, so yours fill ``guide_budget`` first. See
            [Guides](guides.md).
        bundled_guides: Offer the admin's own guides, ``admin-changelist`` on a
            changelist and ``admin-change-form`` on an add or change form.
            ``False`` offers only yours.
        guide_client_tools: Browser tools a guide may name beyond the ones the
            sidebar registers, which are always counted.
        widgets: A django-ag-ui ``WidgetMount``, which serves the widgets people
            save from the chat. A live widget reads its data again only through
            tools known to read, so this package's own ORM and introspection
            tools are added to the mount's ``read_only_tools``, beside the names
            you gave. A tool is added when ``registry`` holds this package's own
            function, whatever its name there: one of yours that is called
            ``query_model`` is not. Needs ``step_store=`` and the
            ``django-admin-agent[widgets]`` extra. See
            [Saved widgets](saved-widgets.md).
        mentions: Your own django-ag-ui ``MentionSource``s, offered beside the admin's
            records, which ``DJANGO_ADMIN_AGENT["MENTION_MODELS"]`` turns on. That
            source takes the trigger ``@`` and the name ``records``, and no two sources
            may share either. See [Mentions](mentions.md).
    """

    def __init__(
        self,
        registry: ToolRegistry | None = None,
        *,
        require_authenticated: bool = True,
        authorize: Callable[[HttpRequest], bool] | None = staff_required,
        csrf_exempt: bool = False,
        namespace: str = DEFAULT_URL_NAMESPACE,
        deps_factory: Callable[[HttpRequest], Any] | None = None,
        mcp_server: Any = None,
        guides: Sequence[Any] = (),
        bundled_guides: bool = True,
        guide_client_tools: Collection[str] = (),
        widgets: Any = None,
        mentions: Sequence[MentionSource] = (),
        **kwargs: Any,
    ) -> None:
        listed = get_settings().mention_models
        tools = registry if registry is not None else build_default_registry()
        super().__init__(
            tools,
            require_authenticated=require_authenticated,
            authorize=authorize,
            csrf_exempt=csrf_exempt,
            namespace=namespace,
            deps_factory=functools.partial(build_admin_deps, factory=deps_factory),
            mcp_server=mcp_server,
            guides=_with_bundled(guides) if bundled_guides else tuple(guides),
            guide_client_tools=ADMIN_CLIENT_TOOLS | frozenset(guide_client_tools),
            widgets=None if widgets is None else _reading_through(widgets, tools),
            mentions=(*mentions, admin_mention_source(listed)) if listed else mentions,
            **kwargs,
        )


def _with_bundled(guides: Sequence[Any]) -> tuple[Any, ...]:
    """The host's guides, then each bundled guide the host did not name."""
    names = {guide.name for guide in guides}
    return (*guides, *(guide for guide in load_bundled_guides() if guide.name not in names))


def _reading_through(mount: Any, registry: ToolRegistry) -> Any:
    """``mount``, with the tools of ``registry`` that are this package's own named read-only."""
    own = [binding.spec.fn for binding in build_default_registry()]
    names = {b.spec.name for b in registry if any(b.spec.fn is fn for fn in own)}
    return dataclasses.replace(mount, read_only_tools={*mount.read_only_tools, *names})


__all__ = ["DEFAULT_URL_NAMESPACE", "AdminAgentServer"]
