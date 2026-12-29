from __future__ import annotations

import json

from django.test import override_settings
from django.utils.translation import gettext_lazy

from django_admin_agent.admin.build_sidebar_context import build_sidebar_context


def test_context_keys_and_values() -> None:
    context = build_sidebar_context()
    # AdminAgentServer mounts at "admin-agent/"; the endpoint sits at the root.
    assert context["endpoint"] == "/admin-agent/"
    assert context["title"] == "Admin Copilot"
    assert context["auto_confirm"] is False
    assert context["tool_display"] == "grouped"
    assert context["tool_group_display"] == "compact"
    assert context["collapse_to"] is None
    assert context["message_actions"] == "copy,retry"
    assert {s["name"] for s in context["skills"]} >= {"summarize-changelist"}
    assert context["tools_url"] == "/admin-agent/tools/"
    assert context["threads_url"] is None
    assert context["runs_url"] is None
    assert context["attachments_url"] is None
    assert context["attachment_max_bytes"] is None
    assert context["attachment_accept"] is None
    assert context["transcribe_url"] is None
    assert context["mentions_url"] is None
    assert context["theme_toggle"] is False
    assert context["launcher_drag"] is True
    assert context["start_open"] is False
    assert context["chat_surface_tools"] is True
    assert context["theme"] is None
    assert context["density"] is None
    assert context["placement"] is None
    assert context["text_animation"] is None
    assert context["strings_json"] is None
    assert context["icon_url"] is None
    assert context["side"] is None
    assert context["user_name"] is None
    assert context["bootstrap_url"].endswith("django_admin_agent/admin_agent.js")
    assert context["admin_base_url"] == "/admin/"
    route_ids = {r["id"] for r in context["route_map"]}
    assert "testapp.author.changelist" in route_ids


@override_settings(DJANGO_ADMIN_AGENT={"TITLE": "Helper", "AUTO_CONFIRM": True})
def test_context_reflects_settings() -> None:
    context = build_sidebar_context()
    assert context["title"] == "Helper"
    assert context["auto_confirm"] is True


@override_settings(
    DJANGO_ADMIN_AGENT={"SKILLS": [{"name": "only", "title": "Only", "prompt": "p"}]},
)
def test_skills_override_replaces_the_default_catalog() -> None:
    assert build_sidebar_context()["skills"] == [{"name": "only", "title": "Only", "prompt": "p"}]


@override_settings(
    DJANGO_ADMIN_AGENT={
        "PLACEMENT": "sidebar",
        "SIDE": "left",
        "ICON_URL": "/static/logo.png",
        "STRINGS": {"send": "Senden"},
        "THEME_TOGGLE": True,
    },
)
def test_context_surfaces_customization_seams() -> None:
    context = build_sidebar_context()
    assert context["placement"] == "sidebar"
    assert context["side"] == "left"
    assert context["icon_url"] == "/static/logo.png"
    # data-strings is serialized JSON the Web Component parses.
    assert json.loads(context["strings_json"]) == {"send": "Senden"}
    assert context["theme_toggle"] is True


@override_settings(DJANGO_ADMIN_AGENT={"STRINGS": {"send": gettext_lazy("Send")}})
def test_strings_json_resolves_lazy_translations() -> None:
    # gettext_lazy proxies serialize via default=str (the active language).
    assert json.loads(build_sidebar_context()["strings_json"]) == {"send": "Send"}


@override_settings(ROOT_URLCONF="tests.admin.urls_no_admin")
def test_admin_base_url_falls_back_without_admin() -> None:
    assert build_sidebar_context()["admin_base_url"] == "/"


@override_settings(ROOT_URLCONF="tests.admin.urls_full")
def test_store_backed_urls_resolve_when_the_sub_views_are_mounted() -> None:
    # A fully-configured AdminAgentServer mounts the thread / upload / mic sub-views.
    context = build_sidebar_context()
    assert context["threads_url"] == "/admin-agent/threads/"
    assert context["attachments_url"] == "/admin-agent/attachments/"
    assert context["transcribe_url"] == "/admin-agent/transcribe/"


@override_settings(ROOT_URLCONF="tests.admin.urls_steps_and_threads")
def test_runs_url_resolves_when_a_step_store_and_a_conversation_store_are_configured() -> None:
    # A step store mounts resume/fork *and* the run index; the thread index comes with the store.
    context = build_sidebar_context()
    assert context["runs_url"] == "/admin-agent/runs/"
    assert context["threads_url"] == "/admin-agent/threads/"


@override_settings(ROOT_URLCONF="tests.admin.urls_steps")
def test_runs_url_is_none_when_the_threads_url_is_not_mounted() -> None:
    # The component asks a host that sets data-runs-url to set data-threads-url as well.
    context = build_sidebar_context()
    assert context["threads_url"] is None
    assert context["runs_url"] is None


@override_settings(ROOT_URLCONF="tests.admin.urls_endpoint_only")
def test_tools_url_is_none_when_the_catalog_is_not_mounted() -> None:
    # Only the endpoint mounted by hand (not via AdminAgentServer) → no catalog route to reverse.
    assert build_sidebar_context()["tools_url"] is None


@override_settings(ROOT_URLCONF="tests.admin.urls_endpoint_only")
def test_threads_url_is_none_when_not_mounted() -> None:
    # Endpoint mounted by hand → no thread-index route to reverse.
    assert build_sidebar_context()["threads_url"] is None


@override_settings(ROOT_URLCONF="tests.admin.urls_endpoint_only")
def test_attachments_url_is_none_when_not_mounted() -> None:
    # Endpoint mounted by hand → no upload route to reverse.
    assert build_sidebar_context()["attachments_url"] is None


@override_settings(ROOT_URLCONF="tests.admin.urls_endpoint_only")
def test_attachment_limits_absent_when_uploads_are_not_mounted() -> None:
    # No upload route → no client guards to mirror.
    context = build_sidebar_context()
    assert context["attachment_max_bytes"] is None
    assert context["attachment_accept"] is None


@override_settings(
    ROOT_URLCONF="tests.admin.urls_full",
    DJANGO_AG_UI={
        "ATTACHMENT_MAX_BYTES": 2 * 1024 * 1024,
        "ATTACHMENT_ALLOWED_TYPES": ["image/png", "application/pdf"],
    },
)
def test_attachment_limits_mirror_the_server_side_guards() -> None:
    # With uploads mounted, the server's cap and type allowlist reach the composer.
    context = build_sidebar_context()
    assert context["attachment_max_bytes"] == 2 * 1024 * 1024
    assert context["attachment_accept"] == "image/png,application/pdf"


@override_settings(
    ROOT_URLCONF="tests.admin.urls_full",
    DJANGO_AG_UI={"ATTACHMENT_MAX_BYTES": 0, "ATTACHMENT_ALLOWED_TYPES": []},
)
def test_attachment_limits_are_none_when_unset() -> None:
    # An unset cap (0) and an empty allowlist mean no client-side guard at all.
    context = build_sidebar_context()
    assert context["attachment_max_bytes"] is None
    assert context["attachment_accept"] is None


@override_settings(ROOT_URLCONF="tests.admin.urls_endpoint_only")
def test_transcribe_url_is_none_when_not_mounted() -> None:
    # Endpoint mounted by hand → no transcription route to reverse.
    assert build_sidebar_context()["transcribe_url"] is None


@override_settings(ROOT_URLCONF="tests.testapp.two_sidebars_urls")
def test_each_sidebar_reverses_against_its_own_server() -> None:
    """The namespace is an argument, so two mounts each get their own URLs."""
    internal = build_sidebar_context("internal-agent")
    public = build_sidebar_context("public-agent")

    assert internal["endpoint"] == "/internal-agent/"
    assert public["endpoint"] == "/public-agent/"
    assert internal["tools_url"] == "/internal-agent/tools/"
    assert public["tools_url"] == "/public-agent/tools/"


@override_settings(ROOT_URLCONF="tests.testapp.two_sidebars_urls")
def test_an_unmounted_namespace_degrades_rather_than_raising() -> None:
    """A namespace that does not resolve leaves the optional URLs None."""
    context = build_sidebar_context("internal-agent")
    assert context["threads_url"] is None


def test_no_skill_urls_without_a_skill_policy_on_the_mount() -> None:
    context = build_sidebar_context()
    assert context["skills_url"] is None
    assert context["skill_editor_url"] is None


@override_settings(ROOT_URLCONF="tests.admin.urls_skills")
def test_stored_skills_reach_the_palette_once_the_catalog_is_mounted() -> None:
    assert build_sidebar_context()["skills_url"] == "/admin-agent/skills/"


@override_settings(ROOT_URLCONF="tests.admin.urls_skills")
def test_a_mounted_editor_stays_hidden_without_the_setting() -> None:
    assert build_sidebar_context()["skill_editor_url"] is None


@override_settings(
    ROOT_URLCONF="tests.admin.urls_skills", DJANGO_ADMIN_AGENT={"SKILL_EDITOR": True}
)
def test_the_setting_offers_the_mounted_editor() -> None:
    assert build_sidebar_context()["skill_editor_url"] == "/admin-agent/skills/editor/"


@override_settings(DJANGO_ADMIN_AGENT={"SKILL_EDITOR": True})
def test_the_setting_offers_nothing_when_the_editor_is_not_mounted() -> None:
    assert build_sidebar_context()["skill_editor_url"] is None


@override_settings(ROOT_URLCONF="tests.admin.urls_widgets")
def test_mounted_widgets_stay_out_of_the_sidebar_without_the_setting() -> None:
    assert build_sidebar_context()["widgets_url"] is None


@override_settings(
    ROOT_URLCONF="tests.admin.urls_widgets", DJANGO_ADMIN_AGENT={"SAVED_WIDGETS": True}
)
def test_the_setting_offers_saving_on_the_mount_that_serves_widgets() -> None:
    assert build_sidebar_context()["widgets_url"] == "/admin-agent/widgets/"
    assert build_sidebar_context("plain-agent")["widgets_url"] is None


def test_routines_url_is_none_without_a_routine_model() -> None:
    assert build_sidebar_context()["routines_url"] is None


@override_settings(ROOT_URLCONF="tests.admin.urls_routines")
def test_routines_url_resolves_when_the_routines_editor_is_mounted() -> None:
    assert build_sidebar_context()["routines_url"] == "/admin-agent/routines/"


def test_mcp_apps_url_resolves_on_every_mount() -> None:
    assert build_sidebar_context()["mcp_apps_url"] == "/admin-agent/mcp-apps/"


@override_settings(ROOT_URLCONF="tests.admin.urls_endpoint_only")
def test_mcp_apps_url_is_none_when_the_relay_is_not_mounted() -> None:
    assert build_sidebar_context()["mcp_apps_url"] is None


def test_mcp_apps_proxy_url_is_none_by_default() -> None:
    assert build_sidebar_context()["mcp_apps_proxy_url"] is None


@override_settings(
    DJANGO_ADMIN_AGENT={"MCP_APPS_SANDBOX_PROXY_URL": "https://sandbox.example/proxy.html"}
)
def test_mcp_apps_proxy_url_comes_from_the_setting() -> None:
    assert build_sidebar_context()["mcp_apps_proxy_url"] == "https://sandbox.example/proxy.html"
