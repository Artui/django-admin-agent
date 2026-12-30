# Saved widgets

In a chat, the agent can draw a small interface, such as a table or a card. A **saved widget** is
such a drawing, kept after the chat ends. Opened tomorrow, it reads its data again as the person who
is looking, and no model runs.

[`AdminAgentServer`](reference.md) serves the routes that save, list, refresh, pin, share
and delete widgets when you pass it `widgets=`. The routes and their bodies are django-ag-ui's, on its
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
| Share, or take back | who saved it, with the share permission | who has the share permission, whoever saved it |
| Delete | who saved it | who has the share permission, whoever saved it |
| Update from the chat | who saved it | who has the share permission, whoever saved it |
| Save as a snapshot | allowed | refused to everyone, superusers too |

A superuser has the share permission, but does not see other people's personal widgets. When a user is
deleted, their personal widgets stay in the table and nobody sees them. A widget they shared stays shared,
and can be deleted but not taken back, until someone [updates it from the chat](#updating-it-from-the-chat)
and becomes its saver.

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

Each widget in [a list on an admin page](#showing-widgets-on-an-admin-page) has a **Chat about this** button.
It opens the sidebar with a chip that names the widget, and sends nothing until the person writes. On the chip
they choose what the agent looks at: the widget, its data or both. The conversation in the sidebar goes on, and
the chip stays until they remove it, move to another conversation or load the page again.

While the chip is there, the agent has a `read_widget` tool. The tool takes no arguments, reads only that
widget, and returns it as that person may see it. The [policy](#who-sees-and-may-do-what) is asked at each
read. If the widget was deleted, or is no longer shared with them, the agent is told only that it is not
available.

The button needs the sidebar on the same page, from the same mount as the list. Without it there is no button.
See [What the tag takes](#what-the-tag-takes).

A chat of your own can ask about a widget too. django-ag-ui's page says
[how a page names the widget](https://artui.github.io/django-ag-ui/widgets/#asking-the-chat-about-a-widget).

#### Updating it from the chat

In that chat a person can also ask to change the widget: another title, another column, a chart in place of
a table. The agent reads the widget, reads the data again and draws the new one, then asks to put it in place of
the old one. Nothing changes until the person presses **Approve** on the card. The widget keeps its place in
every list, its pins and who can see it. There is nothing to turn on.

- **Who may.** The person who saved a personal widget, and anyone with the share permission for a shared one.
  For anyone else the agent can read the widget and has no tool to update it. The [policy](#who-sees-and-may-do-what)
  is asked again when they approve. With **Data only** chosen on the chip, nobody is offered it.
- **The old one is not kept.** The card says so, and says when the widget is shared, since everyone then gets the
  new one.
- **A shared widget goes to the person who updated it.** They count as its saver from then on. If it is
  [taken back](#sharing-a-widget-later) later, it is theirs alone, and the person who first saved it no longer sees it.
  The card says so before they approve.
- **An open page shows the new one at its next refresh**, by the Refresh button or when the page is loaded again.
  A snapshot is never refreshed, so it changes only when the page is loaded again.
- **A live widget asks a model again**, as a [live save](#what-it-costs) does, and counts against
  `WidgetMount(throttle=)`. If a value or a button that worked would stop working where it is, nothing is written
  and the agent says why. A value the agent moves elsewhere in the drawing can still stop refreshing, and the
  agent is told which.

To let a card wait while the person loads the page again, give the mount a `conversation_store=` and a
`run_store=`. Without both, the call ends as "not finished" and the widget stays as it was.
The chip is gone too, so the person presses **Chat about this** and asks again.
Add `thread_activity_source=`, as in [After a reload](#after-a-reload), so that they still see the drawing they
approve.

django-ag-ui's page lists
[what is refused, and when](https://artui.github.io/django-ag-ui/widgets/#updating-from-the-chat).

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

The mount serves the routes as soon as it has `widgets=`. The sidebar offers to save only when you ask for
it as well:

```python title="settings.py"
DJANGO_ADMIN_AGENT = {"SAVED_WIDGETS": True}
```

Both are needed. With the setting on and no `widgets=` on the mount, nothing changes. With `widgets=` and
no setting, the sidebar's HTML is what it was, and the browser fetches nothing more.

`DJANGO_AG_UI["A2UI"]` does not turn this on, and this does not turn on `A2UI`. With `SAVED_WIDGETS` on and
`A2UI` off, you pay the cost below and the agent draws nothing.

### What it costs

- **Each admin page with the sidebar** loads one more script, 63 KB gzipped. The sidebar appears once it has
  loaded. If it fails to load, the browser console says so and the chat works without drawings.
- **Each chat request** carries the list of components the agent may draw with: 12,143 characters. The
  agent reads at most 20,000 characters of what the page sends, the map of its fields and buttons included.
- **Each live save**, and each update of a live widget, asks a model. See [What you add](#what-you-add) to choose and limit it.

This fits at the default limit, on long forms too. The whole came to 12,645 characters on the list of users,
14,465 on the form of one user and 17,997 on a form of 200 fields.

To stay inside the limit, the map of the page stops at 6,000 characters, which is about 80 fields with short
names. On a longer form the agent gets the first fields and buttons, and is told how many were left out and
which tools read them all. It can still read and fill every field.

Raise the limit only if your project sends the agent more of its own, or people attach many files to a
message:

```python title="settings.py"
DJANGO_AG_UI = {"RUN_CONTEXT": {"MAX_CHARS": 40_000}}
```

A higher limit does not make the map of the page longer.

### A script of yours that talks to the sidebar

With the setting on, the sidebar is ready a little later. If your script calls it as the page loads, wait
for it first:

```js
await customElements.whenDefined("ag-ui-chat");
document.querySelector("ag-ui-chat#django-admin-agent").enableCharts(["tool"]);
```

## Saving from the sidebar

Each surface the agent draws has a **Save as a widget** button under it. It asks for a title, who can see
the widget, and whether it keeps up to date or stays as it is now. It offers only what the
[policy](#who-sees-and-may-do-what) allows that person.

`SAVED_WIDGETS_STRINGS` changes the words. Name only those you want to replace:

```python title="settings.py"
from django.utils.translation import gettext_lazy as _

DJANGO_ADMIN_AGENT = {
    "SAVED_WIDGETS": True,
    "SAVED_WIDGETS_STRINGS": {"saveOpen": _("Keep this"), "savePersonal": _("Just me")},
}
```

The keys are those of the component's
[`A2uiStrings`](https://artui.github.io/agents-web-components/server-pushed-ui/#saving-a-surface-as-a-widget).
A key it does not know is ignored.

### After a reload

Without a `conversation_store=`, the browser tab keeps the conversation. A reload shows the drawing again,
and it can still be saved.

With a `conversation_store=`, a reload brings back the messages and not the drawings: the store keeps what
the model said and read, and a drawing is neither. One line brings the drawings back too,
`thread_activity_source=`:

```python title="urls.py"
from django_ag_ui import DrawnSurfaces
from django_spec_agents.contrib.store.default_conversation_store import DefaultConversationStore
from django_spec_agents.contrib.store.default_step_store import DefaultStepStore

agent = AdminAgentServer(
    conversation_store=DefaultConversationStore(),
    step_store=DefaultStepStore,
    thread_activity_source=DrawnSurfaces(DefaultStepStore),
    widgets=WidgetMount(model=Widget, pins=WidgetPin),
)
```

Give `DrawnSurfaces` the same step store as `step_store=`. A drawing brought back this way can be saved.

A forked conversation keeps the drawings made before the fork, as long as the runs that made them are still
in the step store. See
[Saving after a reload](https://artui.github.io/django-ag-ui/widgets/#saving-after-a-reload) in django-ag-ui
for the limits, and for a mount that already has a source of its own.

### Images from other sites

A drawn image from another site is not loaded. The address of an image can carry data, and text that
someone planted in a record can tell the agent to draw one. Loading it would send that data away with no
click. Images from the admin's own address still load, and you cannot turn this off.

It does not cover:

- **A redirect or an image proxy on your own site.** The address is yours, so the browser asks for it.
  If it fetches whatever it is given, the data still leaves.
- **Links.** They go where the agent says, but only when a person clicks.

A `Content-Security-Policy` with an `img-src` of the sites you trust covers the whole page, redirects
included. It does not cover an image proxy, since your own server makes that request.

## Showing widgets on an admin page

`{% django_admin_agent_widgets %}` lists a person's saved widgets on any admin page. Put it on the admin's
home page with a template of your own, in a folder of `TEMPLATES["DIRS"]`:

```django title="templates/admin/index.html"
{% extends "admin/index.html" %}
{% load django_admin_agent %}

{% block content %}
{% if not app_label %}{% django_admin_agent_widgets %}{% endif %}
{{ block.super }}
{% endblock %}
```

The `if` keeps the list off the page of each app, which in Django's admin extends this same template. Django
Unfold's does not, so it has [a template of its own](unfold.md#showing-saved-widgets).

The tag lists the widgets **this person pinned**, newest first. On each one they can press Pin again to
take it off the list, and Refresh to read its data again. A live widget also refreshes when the page opens.

### Where a person pins a widget

Pin is a button on a widget in a list, and the chat has none. So a person also needs a list of all the
widgets they may see, to pin from. That is `pinned=False`. This puts it on the page of one app:

```django title="templates/admin/myapp/app_index.html"
{% extends "admin/app_index.html" %}
{% load django_admin_agent %}

{% block content %}
{% django_admin_agent_widgets pinned=False %}
{{ block.super }}
{% endblock %}
```

Django shows that page only to someone with a permission on a model of the app. A widget saved in the
sidebar of a page that has a list appears there once the page is loaded again.

Each widget in a list also has a **Delete** button. It asks first, and says so when the widget is shared,
since deleting it takes it away from everyone. The [policy](#who-sees-and-may-do-what) decides who may: the
person who saved a personal widget, and anyone with the share permission for a shared one. Nobody else has the
button. A page opened before someone lost the permission still shows it: pressing it leaves the widget, and the
list says "You may not delete this widget."

To have no Delete button, copy the package's `django_admin_agent/widgets.html` into a folder of
`TEMPLATES["DIRS"]` and add `data-delete-button="false"` to its `<ag-ui-widgets>`.

### Sharing a widget later

A person can save a widget for themselves, try it, and share it afterwards. Where the
[policy](#who-sees-and-may-do-what) lets them, the widget has a **Share** button in a list, or **Stop sharing**
once it is shared. Each asks first. The widget is moved, not copied, so it keeps its saver and everyone's pins.

- **Sharing needs the share permission, and so does everything after it.** Someone who shared a widget and then
  lost the permission has no Stop sharing and no Delete button on it. They can no longer take it back or delete it.
- **Anyone with the share permission may take a widget back**, whoever saved it. It is then its saver's alone,
  so it leaves everyone else's list, that of the person who took it back included. The saver is the person who
  last [updated it from the chat](#updating-it-from-the-chat), if anyone did.
- **A shared widget is listed, not pinned.** The others find it in a list with `pinned=False` and pin it for
  themselves. A page that lists only pinned widgets, such as the home page above, does not show it to them
  before that.
- **A widget whose saver's account was deleted has no Stop sharing button**, since nobody would see it as a
  personal one. A page opened before the account went still has the button, and pressing it says to delete the
  widget instead. Once someone updates it from the chat, they are its saver and the button is back. A deactivated
  account still counts as the saver.
- **A viewer needs the permissions of the tools behind it.** A widget that reads through the admin's own tools
  does not refresh for someone who may not view those models, on this mount or on
  [another](#another-mount). See [What a viewer gets](#what-a-viewer-gets).
- **A button can stop the share.** When one of the widget's buttons would not work for the others, the press is
  refused and the answer names the button. Saving the widget again as shared, from the chat, may bind it another
  way.
- **A live widget that keeps some data as it was saved cannot be shared.** The card says so where the button would
  be: "It cannot be shared: some of its data stays as it was saved."
- **The question is the only review.** Nobody is shown which tools a widget calls. A snapshot has no Share
  button, unless your policy [allows one](#what-a-viewer-gets).

To have no such button, copy the package's `django_admin_agent/widgets.html` into a folder of
`TEMPLATES["DIRS"]` and add `data-share-button="false"` to its `<ag-ui-widgets>`. The route still answers, and
the policy still decides.

A shared widget has the word "Shared" beside its title. An empty `sharedMark` in `SAVED_WIDGETS_STRINGS` takes the
word off. To show something of your own instead, such as an icon, have a script add an element to the
`<ag-ui-widgets>` with `slot="shared-mark-<widget id>"`, and style it in your own CSS. The list's `widgets` property
has the `id`, `title` and `shared` of each widget, once its `ag-ui-widgets-loaded` event has fired:

```js
const list = document.querySelector("ag-ui-widgets");
list.addEventListener("ag-ui-widgets-loaded", () => {
  for (const { id, shared } of list.widgets) {
    const slot = `shared-mark-${id}`;
    if (!shared || list.querySelector(`[slot="${slot}"]`)) continue;
    const mark = document.createElement("span");
    mark.slot = slot;
    mark.textContent = "Team";
    list.append(mark);
  }
});
```

`SAVED_WIDGETS_STRINGS` holds the words: `share`, `sharePrompt`, `shareWho`, `shareCheck`, `shareSnapshot`,
`shareFrozenPath`, `sharing`, `shared`, `sharedMark`, `shareForbidden` and `shareFailed` for sharing, `unshare`, `unsharePrompt`, `unshareWho`,
`unsharing`, `unshared`, `unshareForbidden` and `unshareFailed` for taking back, and `shareCancel` and
`shareGone` for both. Keep `{title}` where the English has it.

### What the tag takes

| Argument | Default | What it does |
| --- | --- | --- |
| `namespace` | `"admin_agent"` | The mount whose widgets to list, as for the sidebar's tag. |
| `pinned` | `True` | `False` lists every widget the person may see. |

The tag renders nothing, not even a script, when:

- the person is signed out, not staff or not active;
- `SAVED_WIDGETS` is off;
- the mount has no `widgets=`.

It needs the request in the template's context, as every admin page has it. It works with `CSRF_USE_SESSIONS`.

The list does not need the sidebar on the page, but its **Chat about this** button does. The button appears
once the sidebar has loaded, and only if the sidebar has the same `namespace` as the list. The agent of another
mount is never asked. Like Pin, the button has no argument. To hide it, add a rule to your own CSS:

```css
ag-ui-widgets::part(chat-about) { display: none; }
```

Have the list on the page when it loads. One that a script adds later gets no **Chat about this** button, and
none of the words in `SAVED_WIDGETS_STRINGS`.

[Who sees what](#who-sees-and-may-do-what) is the same here as in the chat. Images from other sites are
[blocked](#images-from-other-sites) here too. `SAVED_WIDGETS_STRINGS` holds the words of the list as well,
with the keys of the component's
[`WidgetStrings`](https://artui.github.io/agents-web-components/widget/#text-and-styling), such as `refresh`,
`chatAbout` or `noPinnedWidgets`. The words of the chip are the sidebar's, so they go in `STRINGS`, with the
keys that start with `reference`.

### What a button asks first

Before a button on a widget runs its action, the list asks, and shows each argument under its own label. **View
raw** shows the exact call. The words around the arguments are the `toolPayload` keys of
`SAVED_WIDGETS_STRINGS`. The sidebar has keys of the same names in `STRINGS`, so a site in another language sets
both.

A script of yours can set two properties on the `<ag-ui-widgets>`: `argumentDisplays`, a `Map` of tool name to the
labels and formats of its arguments, and `formatToolPayload`, a function that draws the arguments itself. The
component's [docs](https://artui.github.io/agents-web-components/widget/) describe them.

### Printing and retrying

Each widget has a **Print** button, which prints that widget alone, dark on white in either theme. Above the
list, **Print all** prints every widget the list shows as one report, in the list's order. On a page that
lists only pinned widgets, that is the pinned ones. A widget that could not be loaded is named in the report,
with the reason.

To have either button gone, copy the package's `django_admin_agent/widgets.html` into a folder of
`TEMPLATES["DIRS"]` and add `data-print-button="false"` or `data-print-all-button="false"` to its
`<ag-ui-widgets>`. Each takes off its own button only.

When the list, a widget or a refresh gets no answer, a 502, 503 or 504, it is asked for again up to four
times. A viewer whose session has ended is told to sign in again.

`SAVED_WIDGETS_STRINGS` holds the words for all of this: `print`, `readAt`, `printedAt`, `printAll`, `report`,
`reportPinned` and `notReady` for printing, and `retrying`, `refreshRetrying`, `listRetrying`,
`signInExpired`, `refreshSignInExpired` and `listSignInExpired` for the rest. Keep `{time}` in `readAt` and
`printedAt`.

### What a list costs

A page with the tag loads 82 KB more, gzipped, beside what the sidebar loads. Every other page loads what it
did. Each widget sends its own requests, so a long list is many of them. If the script that draws the
widgets fails to load, the browser console says so and the rest of the page works.

### How it looks

Pin is beside a widget's title, and its other buttons are in a row under what the agent drew. To choose which
buttons stand beside the title, copy the package's `django_admin_agent/widgets.html` as
[above](#printing-and-retrying) and name them in `data-header-buttons` on its `<ag-ui-widgets>`. This puts all
of them there:

```html
data-header-buttons="pin refresh print chat-about share delete"
```

The list takes the admin's accent and font, and follows its light and dark theme. It has as many columns as
fit, each at least 320 pixels wide where there is room. That is one on the home page of Django's admin, whose
content is 600 pixels wide. Any plain rule in your own CSS wins over the package's:

```css
ag-ui-widgets { --ag-ui-accent: #6d28d9; }
```
