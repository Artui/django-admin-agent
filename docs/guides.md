# Guides

A guide is a short procedure the agent is given on the page it applies to, an Agent Skills
`SKILL.md` that django-spec-agents reads and django-ag-ui offers on each run
([django-ag-ui's Guides page](https://artui.github.io/django-ag-ui/guides/)). The sidebar
ships two of its own, so the agent knows how an admin page behaves without anything in your
`instructions=`:

| Guide | Routes | Needs the browser tools |
| --- | --- | --- |
| `admin-changelist` | `*.*.changelist` | `get_changelist_state`, `apply_filter`, `select_changelist_rows`, `run_admin_action` |
| `admin-change-form` | `*.*.add`, `*.*.change` | `get_form_state`, `fill_field`, `select_option`, `toggle_checkbox`, `submit_form` |

Both say the same three things for their page: read the page with its state tool before
acting, prefer the typed admin tools over the generic DOM ones, and a save, a filter or a
bulk action reloads the page, so read the page the run lands on (and, after a save, its
validation errors) before the next step. A failed save's result lists each error as
`{"field": "email", "message": "Enter a valid email address."}` in page order: `field` is the
name the form tools take (an inline row's with its prefix, such as `books-0-title`), and `null`
marks an error about the whole form or an inline row.

## When they load

The sidebar sends the page's route id with every run: it sets the component's route map
from the admin registry (`app.model.changelist`, `app.model.add`, `app.model.change`), and
the component fills the `place` entry's `route_id` from the route matching the URL. On a
changelist the changelist guide goes into the instructions; on an add or change form, the
form guide. Any other admin page (the index, an object's history or delete page) matches
neither, and neither loads. A bulk action's confirmation page (Django's "Are you sure?" for
a bulk delete) is served at the changelist's address, so the changelist guide covers it, and
says nothing is deleted until it is confirmed.

Two cases send no route id, so no guide loads: a model registered on an `AdminSite` other
than `admin.site` (the route map reads only `admin.site`), and a page whose place the user
has stopped sharing from the place chip.

A guide is offered only to a run that declares every tool it names. The sidebar registers
the admin browser tools on every page, so its runs always do; a client of your own that posts
to the endpoint without them is offered neither guide.

Construct `AdminAgentServer` after the app registry is ready (in `urls.py`, as the
installation steps do): it reads the bundled guides when it is built.

## Your own guides

Pass yours as `guides=`; they are offered beside the bundled ones:

```python
from django_spec_agents.guides import load_app_guides

agent = AdminAgentServer(guides=load_app_guides())
```

- **Replace one** by naming yours as it is named. A guide of yours called `admin-changelist`
  is offered in place of the bundled one, whatever its routes.
- **Order:** yours come first, in your order, then the bundled ones you did not replace, so
  yours fill the auto-load budget (`guide_budget`) first.
- **Turn them off** with `bundled_guides=False`.
- **Change one** with `dataclasses.replace` over `bundled_guides()`, passing the result as
  `guides=`; for example, to keep them in the catalog rather than loaded:

  ```python
  import dataclasses

  from django_admin_agent import AdminAgentServer, bundled_guides

  agent = AdminAgentServer(
      guides=[dataclasses.replace(g, auto_load=False) for g in bundled_guides()],
  )
  ```

## Checking guides at startup

`AdminAgentServer` counts the browser tools the sidebar registers as offered, so
`check_guides()` passes for the bundled guides and for yours when they name those tools. A
guide naming a browser tool of your own needs it in `guide_client_tools=`. Register the
check as django-ag-ui describes:

```python
from django.core import checks


@checks.register()
def admin_agent_guides(app_configs, **kwargs):
    return agent.check_guides()
```
