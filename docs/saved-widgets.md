# Saved widgets

In a chat, the agent can draw a small interface, such as a table or a card. A **saved widget** is
such a drawing, kept after the chat ends. Opened tomorrow, it reads its data again as the person who
is looking, and no model runs.

[`AdminAgentServer`](reference.md) serves the routes that save, list, refresh, pin and delete
widgets when you pass it `widgets=`. The routes and their bodies are django-ag-ui's, on its
[Saved widgets](https://artui.github.io/django-ag-ui/widgets/) page. This page covers what the admin
adds and what you set up.

## What you add

**1. The extra.** It installs what draws a surface, and the step store a widget is saved from:

```bash
pip install "django-admin-agent[widgets]"
```

If your project compacts long chats, read [Upgrading a project that compacts](#upgrading-a-project-that-compacts)
first.

**2. Two models**, in an app of yours, then `makemigrations` and `migrate`:

```python title="myapp/models.py"
from django.db import models
from django_spec_agents.widgets.abstract_widget import AbstractWidget
from django_spec_agents.widgets.abstract_widget_pin import AbstractWidgetPin

from django_admin_agent.widgets.admin_widget_policy import AdminWidgetPolicy


class Widget(AbstractWidget):
    class Meta:
        permissions = [("share_widget", "Can share widgets")]

    @classmethod
    def widget_policy(cls):
        return AdminWidgetPolicy(cls)


class WidgetPin(AbstractWidgetPin):
    widget = models.ForeignKey(Widget, on_delete=models.CASCADE)
```

The permission is `share_` and the model's name in lower case. Grant it, like any other, to the people
who may share. Until you do, only superusers can. A proxy or a subclass that you pass to the mount
declares its own, `share_<name>`, in its own `Meta`.

**3. The settings:**

```python title="settings.py"
INSTALLED_APPS = [
    # ...
    "django_admin_agent",
    "django_spec_agents.contrib.store",  # the tables of DefaultStepStore, below
    "myapp",
]

DJANGO_AG_UI = {
    "MODEL": "anthropic:claude-opus-5-5",
    "A2UI": {"ENABLED": True},  # only a surface drawn through A2UI can be saved
}

CACHES = {
    "default": {
        "BACKEND": "django.core.cache.backends.redis.RedisCache",
        "LOCATION": "redis://127.0.0.1:6379",
    }
}
```

The cache must be one that all your processes share. It holds the time of each viewer's last refresh,
the values it read, and the keys that stop a save sent twice from making two widgets. With `LocMemCache`
each process has its own.

**4. The mount:**

```python title="urls.py"
from django.contrib import admin
from django.urls import path
from django_ag_ui.widgets import WidgetMount
from django_spec_agents.contrib.store.default_step_store import DefaultStepStore

from django_admin_agent import AdminAgentServer
from myapp.models import Widget, WidgetPin

urlpatterns = [
    path("admin/", admin.site.urls),
    path(
        "admin-agent/",
        AdminAgentServer(
            step_store=DefaultStepStore,
            widgets=WidgetMount(model=Widget, pins=WidgetPin),
        ).urls,
    ),
]
```

A mount with `widgets=` and no `step_store=` is refused when it is built.

A live save asks a model how to read the data again. `DJANGO_AG_UI["WIDGET_COMPILER_MODEL"]` names a
cheaper one, and `WidgetMount(throttle=)` limits how often one person may ask. See
[The model that writes recipes](https://artui.github.io/django-ag-ui/widgets/#the-model-that-writes-recipes).

## Which tools a live widget reads through

A refresh calls only tools that are known to read. The admin's own `shell.*` and `introspect.*` tools
only read, so `AdminAgentServer` names them for you. Name your own in
`WidgetMount(read_only_tools=[...])`, and both lists count.

- **It goes by the function, not the name.** With a `registry=` of yours, a tool of yours called
  `query_model` is not added. Name it yourself if it only reads.
- **A tool held for approval does not refresh.** With `TOOL_GUARD` on, a tool it holds is never called
  by a refresh, even where `read_only_tools` names it. That includes the admin's own: with
  `query_model` in `REQUIRE_APPROVAL`, a widget that reads through it answers `refused`.
- **A capability of yours may stop a refresh.** If you pass `capabilities=`, a tool that one of them hides
  or holds in the chat is refused on a refresh too. From django-spec-agents 0.50.0 that includes a rule a
  capability adds by wrapping the agent's tools. See
  [The hooks of a capability](https://artui.github.io/django-spec-agents/widgets/#the-hooks-of-a-capability).
- **The sidebar's browser tools feed no widget**, as `client_tools` is empty unless you fill it. Leave
  it so: on another page, such a tool would read that page instead.

## Who sees and may do what

Every widget route asks for an active staff user first, as the chat does. Someone who is signed out, or
whose account is inactive, gets a `401`, and someone who is not staff a `403`. Then [`AdminWidgetPolicy`][django_admin_agent.widgets.admin_widget_policy.AdminWidgetPolicy] decides:

| | Personal widget | Shared widget |
| --- | --- | --- |
| See, refresh and pin | who saved it | all staff |
| Save | yourself | who has the share permission |
| Delete | who saved it | who has the share permission, whoever saved it |
| Save as a snapshot | allowed | refused to everyone, superusers too |

A superuser has the share permission, but does not see other people's personal widgets. When a user is
deleted, their personal widgets stay in the table and nobody sees them.

### What a viewer gets

**A live widget** reads its data as the viewer. Each read of a model goes through the same
[permission gate](configuration.md#the-permission-gate-what-the-agent-may-read) as the chat: their view
permission, your `ModelAdmin.get_queryset`, `MODEL_SCOPE` and redaction. So does each related model a
read reaches. A value they may not read is left empty, and the saver's value never takes its place.

Four tools read no model and ask for no permission: `get_settings_summary`, `list_urls`, `list_signals`
and `list_installed_apps`. They answer any staff user, in a widget as in the chat.

A widget that reads a related model answers `refused` to a viewer who may not view that model. It
answers `failed` to one whose admin shows only some of that model's rows, so do not share it where
your `ModelAdmin.get_queryset` scopes each person.

**A snapshot** never changes. It shows the data the saver had, past every admin permission, which is why
it cannot be shared. If that suits your staff, say so in a subclass:

```python
class OpenWidgetPolicy(AdminWidgetPolicy):
    def allows_shared_snapshot(self, request, widget):
        return True
```

Three things are less obvious:

- **A title reaches every viewer** of a shared widget, and so does a label inside it. The agent may have
  written a record's value into either. Share only what you would show to all staff.
- **Savers keep what they saved.** When someone loses a view permission, a refresh of their live widget
  is refused and the widget empties. But opening it first sends the values from when they saved it, unless
  they refreshed within the last minute. Their personal snapshots keep those values for good.
- **A button's tool must check the permission itself.** Buttons do nothing unless you name tools for
  them in the mount, with `action_tools` or `actions`. Such a tool is yours, and no `ModelAdmin` stands
  before it. It runs for any staff user who can see the widget, so call `has_perm` inside it.

### Asking the chat about a widget

When a person asks the chat about one saved widget, the agent can read it: a mount with `widgets=` offers
it a `read_widget` tool for that run. The tool takes no arguments, reads only the widget asked about, and
returns it as that person may see it. django-ag-ui's page says
[how a page names the widget](https://artui.github.io/django-ag-ui/widgets/#asking-the-chat-about-a-widget).

### Another mount

The policy does not ask for `is_staff`, since the admin's mount already did. If you give the same model to
another `AGUIServer`, everyone that mount lets in sees every shared widget.

## Do not register the widget model in the admin

Register neither the widget model nor a `ModelAdmin` that hides its fields. A widget's row holds the data
its saver saw and the calls that read it. In the admin, anyone with view permission on the model could
open every row, other people's personal widgets included. The agent could as well, for that person, and
hidden fields do not stop it: `query_model` returns every column.

**Leave the pin model out too.** Its rows say who pinned which widget, everybody's, with the widget given
by its id. The agent reads that and no more: it follows the link into a widget only where the widget model
is registered and the person may view it.

**The same goes for any registered model with a link to the widget model.** The agent reads the widget's
id there. The admin's own page for such a row, or for a pin, also prints the widget, and its form lists
all of them to whoever may change the row. Each is printed as `Widget object (7)` unless your model
defines `__str__`, so do not let `__str__` return the title: other people's personal widgets have titles
too.

## Upgrading a project that compacts

The `[widgets]` extra brings pydantic-ai-harness 0.81 or later. From that version a compaction strategy
decides what to keep, and no longer when. If you pass it `max_messages`, `max_tokens` or `max_fraction`,
it raises a `TypeError` while your server is being built, so the project does not start. Move the limit to
pydantic-ai's `CompactionThreshold`:

```python
from pydantic_ai.capabilities import CompactionThreshold
from pydantic_ai_harness.compaction import SlidingWindowCompaction

AdminAgentServer(
    capabilities=[
        CompactionThreshold(tokens=100_000),
        SlidingWindowCompaction(keep_messages=40),
    ],
)
```

There is no limit in messages any more, so `max_messages` becomes a number of `tokens`, or a `fraction`
of the model's context window. See django-ag-ui's
[Compaction](https://artui.github.io/django-ag-ui/compaction/) page.

## Turning it on

There is no setting to turn on yet. The routes are served as soon as the mount has `widgets=`.

## Saving from the sidebar

The sidebar does not offer to save a widget yet.

## Showing widgets on an admin page

No admin page shows saved widgets yet.
