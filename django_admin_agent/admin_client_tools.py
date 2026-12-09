from __future__ import annotations

# What admin_tools.js registers in the browser: a guide may name these, the server cannot see them.
ADMIN_CLIENT_TOOLS = frozenset(
    {
        "get_form_state",
        "get_changelist_state",
        "get_visible_buttons",
        "get_page_snapshot",
        "fill_field",
        "select_option",
        "toggle_checkbox",
        "click_button",
        "submit_form",
        "apply_filter",
        "select_changelist_rows",
        "run_admin_action",
        "fill_dom_element",
        "click_dom_element",
        "read_dom_element",
        "open_changelist",
        "open_changeform",
        "navigate_to",
    }
)

__all__ = ["ADMIN_CLIENT_TOOLS"]
