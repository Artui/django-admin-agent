# django-admin-agent

[![CI](https://github.com/Artui/django-admin-agent/workflows/tests/badge.svg)](https://github.com/Artui/django-admin-agent/actions/workflows/tests.yml)
[![PyPI](https://img.shields.io/pypi/v/django-admin-agent.svg)](https://pypi.org/project/django-admin-agent/)
[![Python versions](https://img.shields.io/pypi/pyversions/django-admin-agent.svg)](https://pypi.org/project/django-admin-agent/)
[![Django versions](https://img.shields.io/pypi/djversions/django-admin-agent.svg)](https://pypi.org/project/django-admin-agent/)
[![Docs](https://img.shields.io/badge/docs-artui.github.io-blue.svg)](https://artui.github.io/django-admin-agent/)
[![Coverage](https://img.shields.io/endpoint?url=https://raw.githubusercontent.com/Artui/django-admin-agent/gh-pages/coverage.json)](https://github.com/Artui/django-admin-agent/actions/workflows/tests.yml)
[![Ruff](https://img.shields.io/endpoint?url=https://raw.githubusercontent.com/astral-sh/ruff/main/assets/badge/v2.json)](https://github.com/astral-sh/ruff)
[![License](https://img.shields.io/pypi/l/django-admin-agent.svg)](LICENSE)

A chat agent inside the Django admin. Ask it a question and it looks the answer up in your
models. Ask it to do something and it fills the form or applies the filter on the page in
front of you, and stops to ask before anything destructive.

![Asked to rename an event, the agent opens its admin form, asks before typing the new title, and asks again before saving](https://raw.githubusercontent.com/Artui/django-admin-agent/main/docs/images/rename-a-record.gif)

- **Adds to your admin, does not replace it.** One app, one URL and one template tag. It also
  works with [Django Unfold](https://github.com/unfoldadmin/django-unfold).
- **The server tools only read**, and only models the signed-in staff user may view.
- **Writes happen through the admin's own pages**, where the user can see them.
- **Nothing to build.** The chat panel ships in the package.

Your data goes to the model provider you configure. Alpha: the API may change between minor
releases.

**Full documentation:** <https://artui.github.io/django-admin-agent/>

```bash
pip install django-admin-agent
# offer the agent a django-spec-mcp server's tools, AdminAgentServer(mcp_server=...):
pip install "django-admin-agent[mcp]"
```

> **ASGI required.** The agent endpoint streams Server-Sent Events, which the
> sync WSGI worker can't serve — deploy the admin under Daphne / Uvicorn.

---

## Quick start

```python
# settings.py
INSTALLED_APPS = [
    # ...
    "django.contrib.admin",
    "django_admin_agent",
]
```

```python
# urls.py
from django.contrib import admin
from django.urls import path

from django_admin_agent import AdminAgentServer

urlpatterns = [
    path("admin/", admin.site.urls),
    # Mounts the agent server over the default shell.* + introspect.* registry.
    path("admin-agent/", AdminAgentServer(model="anthropic:claude-sonnet-5-6").urls),
]
```

```django
{# templates/admin/base_site.html — override so it wins over the admin app's copy #}
{% extends "admin/base.html" %}
{% load django_admin_agent %}

{% block branding %}
  <h1 id="site-name"><a href="{% url 'admin:index' %}">My admin</a></h1>
  {% django_admin_agent_sidebar %}
{% endblock %}
```

That's the whole wiring: the template tag computes its own context (endpoint
URL, title, auto-confirm flag, bootstrap module, route map), so the admin site
doesn't need swapping. Serve it over ASGI:

```bash
uvicorn myproject.asgi:application
```

The model can be set per-mount (`AdminAgentServer(model=...)`) or globally via
`DJANGO_AG_UI["MODEL"]`. See the
[docs](https://artui.github.io/django-admin-agent/) for the full tool surface,
configuration reference, the `SidebarAdminSite` path, Unfold support, and an
MCP server's tools through the `[mcp]` extra.

## Features

- **Server-side admin tools** — a default registry of read-only `shell.*`
  (query / count / fetch instances) and `introspect.*` (model schema, admin
  registration) tools, derived from your installed models. Every call is typed
  and audited through `django-ag-ui`'s `AuditLogger`.
- **Frontend tool handlers** — `nav.*` and DOM-driving tools (fill a field,
  click, apply a changelist filter) execute in the browser against the live
  admin page, with animations so the user sees what the agent is doing.
- **Destructive-action gating** — tools flagged `x-destructive` in their JSON
  Schema are intercepted by a confirmation modal before they run.
- **Drop-in sidebar** — a `{% django_admin_agent_sidebar %}` template tag (no
  admin-site swap) or a `SidebarAdminSite` for those who prefer to subclass.
- **Themeable, with skills** — the panel takes the admin's own accent and font;
  configure the theme (Quiet / Soft / Ledger / Classic; light / dark / auto),
  density, placement, text animation, and tool-call display mode from
  `DJANGO_ADMIN_AGENT`, and surface a catalog of one-click skills as composer
  chips and a `/`-command palette. Built on `django-ag-ui>=0.134.0` and the matching
  `@artooi/agents-web-components`.
- **Mentions** — a person types `@`, picks a record they may view, and the agent is told
  which one. Off until you list the models in `MENTION_MODELS`.
- **Voice & model thoughts** — set `DJANGO_AG_UI["TRANSCRIPTION_BACKEND"]` to add a
  mic to the composer (server-side transcription), and a reasoning model's
  streamed chain-of-thought renders in a collapsible "thoughts" region. Both ride
  on the re-vendored web component; voice is off until a backend is configured.
- **Unfold-aware** — a runtime JS shim adapts the sidebar to Unfold's chrome;
  any Python Unfold introspection is lazy and guarded, so Unfold stays optional.
- **100% test coverage**, type-checked, Python 3.11–3.14, Django 4.2–6.1.

It builds on [`django-ag-ui`](https://github.com/Artui/django-ag-ui), which serves a
[Pydantic AI](https://ai.pydantic.dev) agent over [AG-UI](https://docs.ag-ui.com), and on the
`<ag-ui-chat>` element of
[`@artooi/agents-web-components`](https://github.com/Artui/agents-web-components).

## License

MIT — see [LICENSE](LICENSE).
