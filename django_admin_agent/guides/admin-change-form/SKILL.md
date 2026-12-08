---
name: admin-change-form
description: Filling and saving a Django admin add or change form.
metadata:
  django-spec-agents.routes: "*.*.add *.*.change"
  django-spec-agents.tools: get_form_state fill_field select_option toggle_checkbox submit_form
  django-spec-agents.auto-load: true
---
Read the form with `get_form_state` before changing it, and address fields by the names it
reports. Prefer the typed admin tools (`fill_field`, `select_option`, `toggle_checkbox`,
`submit_form`) over the generic DOM ones, which are for a custom widget the typed tools
cannot reach.

Nothing is saved until `submit_form`, and a save reloads the page. The run continues on the
page it lands on, and the tool's result describes that page with any validation errors: when
it lists errors, the form came back unsaved, so fix those fields and submit again. Say it
saved only when the result shows no errors.
