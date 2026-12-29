from __future__ import annotations

from dataclasses import dataclass
from typing import Any

from django.conf import settings

_SETTING_NAME = "DJANGO_ADMIN_AGENT"


@dataclass(frozen=True)
class AdminAgentSettings:
    """Snapshot of the user-configurable ``DJANGO_ADMIN_AGENT`` settings.

    Built fresh on every read so test overrides take effect immediately.
    The agent model itself is configured separately via ``django-ag-ui``'s
    ``DJANGO_AG_UI["MODEL"]``.
    """

    title: str
    """Header text shown on the sidebar chat panel."""

    auto_confirm: bool
    """When ``True``, destructive UI tools run without a confirmation modal.
    Passed to the Web Component as ``autoConfirm``."""

    tool_display: str
    """How tool calls are drawn: ``"grouped"``, ``"inline"``, ``"minimal"``,
    ``"compact"`` or ``"full"``. Passed to the Web Component as the
    ``data-tool-display`` attribute. Defaults to ``"grouped"``, which folds a
    run's consecutive calls into one "Worked through N steps" row with the calls
    one click down, drawn as
    [`tool_group_display`][django_admin_agent.conf.AdminAgentSettings.tool_group_display]
    says; ``"full"`` keeps a card per call."""

    tool_group_display: str
    """How an opened step group draws its calls under ``tool_display="grouped"``:
    ``"compact"``, ``"full"``, ``"minimal"`` or ``"inline"``. Passed to the Web
    Component as the ``data-tool-group-display`` attribute. Defaults to
    ``"compact"``, one row per call; ``"full"`` draws a full card per call, which
    is what an opened group drew before 0.61.0. The component reads an unknown
    value as ``"compact"`` and ignores this under the four card modes of
    ``tool_display``."""

    message_actions: str
    """Which per-message actions the sidebar offers, as a comma-separated list of
    ``copy`` / ``retry`` / ``feedback``. Passed through as
    ``data-message-actions``.

    Defaults to ``"copy,retry"``, which is also the component's own default from
    0.31.0 -- this states it rather than subtracting from it. The rating buttons
    fire an ``ag-ui-feedback`` event and store nothing by design, because a
    rating belongs to whatever a project already uses for product signal, and
    nothing here listens for it.

    **The setting exists for the other direction.** A project that wires its own
    listener on the sidebar element sets ``"copy,retry,feedback"`` and gets the
    thumbs back; without this it would have no way to ask. Setting it explicitly
    also means the admin's row does not move if the component's default does.

    The event's detail names the rated message: ``messageId`` (its AG-UI id),
    ``threadId``, and ``runId`` on a message that streamed live (absent on one
    restored from history), beside ``content`` and ``rating``. Key ratings by
    ``threadId`` and ``messageId`` together, never by ``messageId`` alone: from
    django-ag-ui 0.72.0 a fork keeps its source's message ids, and the sidebar
    mounts ``fork/<run_id>/`` whenever a step store is configured, so one id can
    name a message in two threads. A rating keyed by the id alone merges the
    fork's ratings with its source's. The pair matches a rating made after a
    reload to one made live where the stored conversation keeps the ids the run
    streamed: with a ``conversation_store`` that is django-ag-ui 0.68.3 or
    later, and without one the browser's per-tab storage keeps them already."""

    skills: list[dict[str, Any]] | None
    """Optional override for the skill catalog (client ``Skill`` dicts). ``None``
    uses the built-in admin catalog
    ([`build_skills`][django_admin_agent.admin.build_skills.build_skills])."""

    skill_editor: bool
    """Whether the sidebar offers the editor for the caller's stored skills.

    ``True`` renders ``data-skill-editor-url`` and ``data-skill-editor-button``
    when the mount serves the editor, which is
    ``AdminAgentServer(skill_policy=..., skill_editor=True)``; without that
    route this renders nothing. Defaults to ``False``: an editor mounted for
    another client stays out of the admin until a project asks for it here."""

    saved_widgets: bool
    """Whether the sidebar offers to save what the agent draws as a widget, and
    whether the ``django_admin_agent_widgets`` tag lists what is saved.

    ``True`` renders ``data-widgets-url`` when the mount serves saved widgets,
    which is ``AdminAgentServer(widgets=..., step_store=...)``, and the sidebar's
    script then loads the renderer of drawn surfaces; without that route this does
    nothing. The agent draws only with ``DJANGO_AG_UI["A2UI"]`` on, which never
    turns this on by itself. Defaults to ``False``: every admin page loads the
    renderer, and every chat request carries its catalog."""

    saved_widgets_strings: dict[str, Any] | None
    """Words of the saved-widget controls in the user's language, a partial
    override merged over the component's English (its ``A2uiStrings`` and
    ``WidgetStrings``, whose keys do not overlap). Wrap values in
    ``gettext_lazy``. ``None`` leaves the English, and without
    [`saved_widgets`][django_admin_agent.conf.AdminAgentSettings.saved_widgets]
    this does nothing."""

    theme: str | None
    """Web Component theme: up to two words, in any order, a theme name and a
    scheme. The names are ``"quiet"`` (the default), ``"soft"``, ``"ledger"``
    and ``"classic"`` (the look before this package's 0.60.0); the schemes are
    ``"light"``, ``"dark"`` and ``"auto"``. So ``"soft dark"``, or ``"dark"``
    alone for Quiet in the dark scheme. ``None`` leaves the component default
    (Quiet).

    Without ``"light"`` or ``"dark"`` (unset, a name alone, or ``"auto"``) the
    panel's light and dark follow the admin's, both its ``prefers-color-scheme``
    styles and its ``html[data-theme]`` toggle, through the sidebar's
    stylesheet. ``"light"`` or ``"dark"`` pins the panel to that scheme. An admin
    writing no ``html[data-theme]``, as under Unfold or with its dark mode taken
    out, has nothing to follow: there the panel is light, and ``"auto"`` means the
    system's preference. The accent is not set here either: it follows Django
    admin's ``--primary``."""

    density: str | None
    """``"comfortable"`` / ``"compact"``. ``None`` leaves the default."""

    placement: str | None
    """``"bottom-left"`` / ``"side"`` / ``"sidebar"`` / ``"full"`` / ``"embedded"``
    (or unset for the default floating bottom-right). ``"sidebar"`` is a
    full-height docked panel that collapses to an icon rail; pair it with
    [`side`][django_admin_agent.conf.AdminAgentSettings.side]."""

    text_animation: str | None
    """Incoming-text animation: ``"none"`` / ``"fade"`` / ``"word"``. ``None``
    leaves the default (none)."""

    strings: dict[str, Any] | None
    """Localized UI strings for the Web Component, passed through as its
    ``data-strings`` table (a partial override merged over the English defaults).
    Wrap values in ``gettext_lazy`` so the sidebar follows the admin's active
    language. ``None`` leaves the component's English defaults."""

    icon_url: str | None
    """URL of a header/launcher icon image, passed through as ``data-icon-url``.
    ``None`` leaves the sidebar icon-less."""

    side: str | None
    """For ``placement="sidebar"``: which edge it docks to — ``"left"`` /
    ``"right"`` (``data-side``). ``None`` leaves the component default (right)."""

    chat_surface_tools: bool
    """Whether the agent may move, minimise and restore its own panel.

    On by default, which is a departure from how this package treats a new
    agent capability -- ``enableCharts(["tool"])`` is left to the project
    because it widens what the agent can do. The difference is what the widened
    surface reaches: these four tools can move the sidebar and nothing else.
    They read no model, change no row and touch no data, so the only cost is
    four tool definitions in each request, and the thing they buy is the one
    problem a chat pinned to its own tab never has -- this one sits on top of
    the changelist it is being asked about.

    ``False`` registers none of them. Worth turning off for a placement that
    owns its own position and has no collapsed state, since there the tools can
    only ever answer that they did nothing."""

    start_open: bool
    """Whether a corner placement opens on a first visit, rather than resting
    at its launcher.

    ``False`` is the component's own behaviour from 0.35.0 and the default
    here: an admin page arrives with the chat as a bubble in the corner, not
    with a panel over the changelist somebody came to read. Before that the
    panel opened itself, so a site that wants the old behaviour back sets this
    to ``True``.

    Only the corner placements have a collapsed state to rest in, so this does
    nothing under ``"sidebar"``, ``"embedded"`` or ``"page"``. A choice the
    user makes by collapsing or expanding outlives this: it is the *first*
    visit this decides, and the stored preference wins afterwards."""

    collapse_to: str | None
    """What a collapsed panel becomes. ``"bar"`` replaces the round launcher with
    a strip along the bottom edge of the window, showing the title and the unread
    badge, and rendered as the ``collapse-to`` attribute. It applies to the corner
    placements, ``"side"`` and ``"full"``. ``None`` (the default) renders nothing,
    and every placement stays as it is.

    ``"bar"`` is the only value: any other is treated as unset, with no error, as
    the component treats a value it does not know. The component's ``"none"``
    hides the collapsed panel for a host control to bring back, and the admin has
    no such control, so a project setting it would have a panel it cannot reopen.

    The bar is fixed over the page, so the sidebar makes room for it: its script
    publishes the height as ``--django-admin-agent-bar-height`` on the root, and
    its stylesheet keeps the page's last row clear of the bar.

    With [`launcher_drag`][django_admin_agent.conf.AdminAgentSettings.launcher_drag]
    on, the open panel moves by its header and remembers its spot, above the bar;
    with it off, the panel stays on its dock at the bar's end: the right, or the
    left under ``"bottom-left"``."""

    launcher_drag: bool
    """When ``False``, the sidebar stays where your CSS puts it: the collapsed
    bubble cannot be dragged around the screen and the open panel cannot be
    moved by its header (``data-launcher-drag="false"``).

    Defaults to ``True``, which is the component's own default. Reach for
    ``False`` when the sidebar's position is part of a designed admin layout
    rather than something each user should arrange -- and note that a docked
    ``placement`` already fixes the position on its own, so this is for the
    floating one."""

    theme_toggle: bool
    """When ``True``, show the Web Component's built-in light/dark header toggle
    (``data-theme-toggle``), which flips only the scheme word of
    [`theme`][django_admin_agent.conf.AdminAgentSettings.theme] (``"soft"`` to
    ``"soft dark"``) and saves only that word. The saved word pins the panel as
    a scheme word in ``theme`` does, so a user who presses it stops following
    the admin's own toggle for good in that browser: pressing it again only
    changes the word. Setting this back to ``False`` stops the pin, because the
    word is read only while the button is on. Defaults to ``False``: the panel
    already follows the admin's toggle."""

    shell_field_redaction: bool | str
    """Sensitive-field redaction for the ``shell.*`` tools. ``True`` (default)
    redacts any field whose name matches the built-in denylist pattern before
    the row reaches the LLM, and refuses to filter or order on such a field —
    even legitimate staff use shouldn't stream ``auth.User`` password hashes to
    a third-party model. ``False`` disables both; a regex ``str`` replaces the
    built-in pattern with your own. This is data minimisation, not access
    control: what the acting user may read at all is decided by their admin
    permissions."""

    model_scope: list[str] | None
    """Optional narrowing of which models the sidebar's tools may touch at all.

    ``None`` (default) means the admin site's own registry is the scope: the
    tools reach a model when it is registered with the admin and the acting user
    has view permission for it. A list narrows that further and can only ever
    narrow — an entry is an ``"app_label"`` or an ``"app_label.ModelName"``,
    matched case-insensitively:

        DJANGO_ADMIN_AGENT = {"MODEL_SCOPE": ["shop", "auth.User"]}

    Reach for it when the admin is broad but the sidebar should not be."""

    mention_models: list[str]
    """The models whose records a person may name in the sidebar with ``@``, each an
    ``"app_label.ModelName"``, matched case-insensitively:

        DJANGO_ADMIN_AGENT = {"MENTION_MODELS": ["shop.Order", "auth.User"]}

    The list is the switch: unset or empty (the default), the sidebar has no mention
    menu. Each model needs a ``ModelAdmin`` with ``search_fields``, and
    [`AdminAgentServer`][django_admin_agent.admin_agent_server.AdminAgentServer] raises
    ``ImproperlyConfigured`` for one without when it is built, which is when the list is
    read. A person finds only what they may view in the admin, and
    [`model_scope`][django_admin_agent.conf.AdminAgentSettings.model_scope] narrows this
    as it narrows the tools."""

    mcp_apps_sandbox_proxy_url: str | None
    """The URL of the MCP Apps sandbox proxy page, on an origin other than the
    admin's. Set, the sidebar shows the view a bridged ``mcp_server=`` tool links
    (``data-mcp-apps-proxy-url``), framed in that proxy. ``None`` (default) keeps
    the notice the component draws in its place.

    The proxy is required, not a preference: the component would otherwise frame
    the view as ``srcdoc``, which inherits the admin's CSP, and a strict
    ``script-src`` leaves it blank. Serve the vendored
    ``django_admin_agent/sandbox-proxy.html`` as is on the second origin, with no
    CSP header of its own, and let the admin's ``frame-src`` reach it. A URL on
    the admin's own origin is refused in the browser, with a console warning."""


def get_settings() -> AdminAgentSettings:
    """Read the active ``DJANGO_ADMIN_AGENT`` settings dict."""
    raw: dict[str, Any] = getattr(settings, _SETTING_NAME, {}) or {}
    return AdminAgentSettings(
        title=raw.get("TITLE", "Admin Copilot"),
        auto_confirm=bool(raw.get("AUTO_CONFIRM", False)),
        tool_display=raw.get("TOOL_DISPLAY", "grouped"),
        tool_group_display=raw.get("TOOL_GROUP_DISPLAY", "compact"),
        message_actions=raw.get("MESSAGE_ACTIONS", "copy,retry"),
        skills=raw.get("SKILLS"),
        skill_editor=bool(raw.get("SKILL_EDITOR", False)),
        saved_widgets=bool(raw.get("SAVED_WIDGETS", False)),
        saved_widgets_strings=raw.get("SAVED_WIDGETS_STRINGS"),
        theme=raw.get("THEME"),
        density=raw.get("DENSITY"),
        placement=raw.get("PLACEMENT"),
        text_animation=raw.get("TEXT_ANIMATION"),
        strings=raw.get("STRINGS"),
        icon_url=raw.get("ICON_URL"),
        side=raw.get("SIDE"),
        chat_surface_tools=bool(raw.get("CHAT_SURFACE_TOOLS", True)),
        start_open=bool(raw.get("START_OPEN", False)),
        collapse_to="bar" if raw.get("COLLAPSE_TO") == "bar" else None,
        launcher_drag=bool(raw.get("LAUNCHER_DRAG", True)),
        theme_toggle=bool(raw.get("THEME_TOGGLE", False)),
        shell_field_redaction=raw.get("SHELL_FIELD_REDACTION", True),
        model_scope=raw.get("MODEL_SCOPE"),
        mention_models=raw.get("MENTION_MODELS") or [],
        mcp_apps_sandbox_proxy_url=raw.get("MCP_APPS_SANDBOX_PROXY_URL") or None,
    )


__all__ = ["AdminAgentSettings", "get_settings"]
