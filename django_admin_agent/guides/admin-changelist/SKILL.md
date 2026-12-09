---
name: admin-changelist
description: Working a Django admin changelist (filters, selected rows, bulk actions).
metadata:
  django-spec-agents.routes: "*.*.changelist"
  django-spec-agents.tools: get_changelist_state apply_filter select_changelist_rows run_admin_action
  django-spec-agents.auto-load: true
---
Read the changelist with `get_changelist_state` before acting on it: the rows shown, the
filters in force and the rows selected. Prefer the typed admin tools (`apply_filter`,
`select_changelist_rows`, `run_admin_action`, `open_changeform`) over the generic DOM ones,
which are for a custom widget the typed tools cannot reach.

A filter and a bulk action reload the page. The run continues on the page it lands on, and
the tool's result describes that page: read it, then `get_changelist_state` again, before the
next step. Rows you selected before a reload are no longer selected. A bulk delete lands on
an "Are you sure?" page at the same address, where `get_changelist_state` reads no rows:
nothing is deleted until that page is confirmed, so do not report it done before then. To answer a question
about many records, the server-side query tools read the database without changing the page.
