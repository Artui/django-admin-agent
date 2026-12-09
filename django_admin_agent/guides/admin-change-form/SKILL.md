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

Save only with `submit_form`: a generic click on a save button also reloads the page, and
the run does not continue after it. A save reloads the page. The run continues on the
page it lands on, and the tool's result describes that page with any validation errors, each
as `{field, message}`: `field` is the name `fill_field` takes (an inline row's carries its
prefix, such as `books-0-title`), and `null` means an error about the whole form or row. When
it lists errors, the form came back unsaved, so fix those fields and submit again. Say it
saved only when the result shows no errors.
