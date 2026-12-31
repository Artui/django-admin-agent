# Configuration

The sidebar reads two settings dicts: its own `DJANGO_ADMIN_AGENT` (admin
sidebar presentation + endpoint wiring) and the inherited `DJANGO_AG_UI` from
[`django-ag-ui`](https://github.com/Artui/django-ag-ui) (the agent model, the
conversation store, the optional MCP bridge, …). Both are read fresh on every
access, so test overrides and runtime changes take effect immediately.

## `DJANGO_ADMIN_AGENT`

Read by `django_admin_agent.conf.get_settings()` into a frozen
`AdminAgentSettings` snapshot. All keys are optional.

| Key | Default | Purpose |
| --- | --- | --- |
| `TITLE` | `"Admin Copilot"` | Header text shown on the sidebar chat panel. |
| `AUTO_CONFIRM` | `False` | When `True`, destructive frontend tools run without the confirmation modal. Passed to the Web Component as `autoConfirm`. |
| `TOOL_DISPLAY` | `"grouped"` | How tool calls are drawn: `"grouped"`, `"inline"`, `"minimal"`, `"compact"`, or `"full"`. Rendered as the `data-tool-display` attribute. `"grouped"` folds a run's consecutive calls into one "Worked through N steps" row, with the calls one click down, drawn as `TOOL_GROUP_DISPLAY` says; `"full"` keeps a card per call. |
| `TOOL_GROUP_DISPLAY` | `"compact"` | How an opened step group draws its calls under `TOOL_DISPLAY = "grouped"`: `"compact"`, `"full"`, `"minimal"`, or `"inline"`. Rendered as the `data-tool-group-display` attribute. `"compact"` draws one row per call, with its arguments and result behind the row's own toggle; `"full"` draws the full card per call that an opened group drew before 0.61.0. A confirmation is a card of its own outside the group, so it keeps its arguments and buttons in every mode. Ignored under the other four values of `TOOL_DISPLAY`. |
| `MESSAGE_ACTIONS` | `"copy,retry"` | Which per-message actions the sidebar offers, from `copy` / `retry` / `feedback`. Rendered as `data-message-actions`. Matches the component's own default from 0.31.0. The rating buttons fire an `ag-ui-feedback` event and store nothing by design, and nothing here listens for it. **Set `"copy,retry,feedback"` once you have wired your own listener on the sidebar element** — that is what this setting is for. The event's detail carries `content`, `rating`, `messageId` (the rated message's AG-UI id), `threadId`, `runId` on a message that streamed live (absent on one restored from history), and `withdrawn`, which is `true` when the press took the rating back: remove the stored rating then, rather than store a new one. Key ratings by `threadId` and `messageId` together, never by `messageId` alone: from django-ag-ui 0.72.0 a fork keeps its source's message ids, and the sidebar mounts `fork/<run_id>/` whenever a step store is configured (see [Continuing a run](#continuing-a-run)), so one id can name a message in two threads and a rating keyed by it alone merges the fork's ratings with its source's. The pair holds across a reload with the browser's per-tab storage, and with a `conversation_store` from django-ag-ui 0.68.3 or later, which stores messages under the ids the run streamed. |
| `THEME` | _unset_ | Web Component theme: up to two words, a theme name (`"quiet"`, the default, `"soft"`, `"ledger"`, `"classic"`) and/or a scheme (`"light"`, `"dark"`, `"auto"`), such as `"soft dark"`. Rendered as the `theme` attribute; left off (Quiet) when unset. Without `"light"` or `"dark"` the panel follows the admin's light and dark, its system preference and its theme toggle; either word pins the panel to that scheme. `"auto"` follows the admin too where it writes `html[data-theme]`, and the system where it does not. The accent is not part of it: see [Colours](#colours). |
| `DENSITY` | _unset_ | Layout density: `"comfortable"` or `"compact"`. Rendered as the `density` attribute; left off when unset. |
| `PLACEMENT` | _unset_ | Where the panel sits: `"sidebar"`, `"embedded"`, `"page"`, or the older `"bottom-left"`, `"side"` and `"full"`. Rendered as the `placement` attribute; left off for the default floating bottom-right. `"sidebar"` is a full-height docked panel that collapses to an icon rail (pair it with `SIDE`); `"page"` is a full-screen route with no collapsed state at all, and greets the signed-in user by name over an empty conversation, with the composer centred beneath (the name is the one the admin header welcomes them by; see [Admin wiring](admin-wiring.md)). The last three are no longer in the component's own documented four but still parse and still work. |
| `TEXT_ANIMATION` | _unset_ | Incoming-text animation: `"none"`, `"fade"`, or `"word"`. Rendered as the `data-text-animation` attribute; left off (default `none`) when unset. |
| `SIDE` | _unset_ | For `PLACEMENT="sidebar"`: which edge it docks to — `"left"` or `"right"`. Rendered as the `data-side` attribute; left off (component default, right) when unset. |
| `THEME_TOGGLE` | `False` | Show the Web Component's built-in light⇄dark header toggle (it flips only the scheme word of `theme`, so `"soft"` becomes `"soft dark"`, and saves only that word). Rendered as the `data-theme-toggle` attribute. The saved word pins the panel as a `THEME` scheme word does: see [Colours](#colours). Off by default, since the panel already follows the admin's own toggle. |
| `CHAT_SURFACE_TOOLS` | `True` | Whether the agent may move, minimise and restore its own panel -- four tools it calls to get out of the way of the page it is being asked about. Every move it makes is written into the transcript with an undo beside it. On by default, unlike `render_chart`: these reach the sidebar and nothing else, so the only cost is four tool definitions per request. `False` renders `data-chat-surface-tools="false"` and registers none of them, which is worth doing for a placement that owns its position and has no collapsed state. |
| `START_OPEN` | `False` | Whether a corner placement opens on a first visit rather than resting at its launcher. Rendered as the `data-start-open` attribute. From web component 0.35.0 the panel rests as a bubble on a first visit; before that it opened itself, so set this to `True` to keep the old behaviour. A user's own collapse or expand outlives it -- this decides only the first visit, and the stored preference wins after. Does nothing under `"sidebar"`, `"embedded"` or `"page"`, which have no collapsed state to rest in. |
| `COLLAPSE_TO` | _unset_ | What a collapsed panel becomes. `"bar"` draws a strip along the bottom of the window in place of the round launcher, and the page makes room for it. Rendered as the `collapse-to` attribute; left off when unset, which leaves every placement as it is. `"bar"` is the only value, and any other reads as unset with no error. See [The bottom bar](#the-bottom-bar). |
| `LAUNCHER_DRAG` | `True` | Whether users may move the sidebar: drag the collapsed bubble around the screen, and drag the open panel by its header. `False` renders `data-launcher-drag="false"` and pins it where your CSS puts it. A docked `PLACEMENT` already fixes the position, so this is for the floating one and for the panel above `COLLAPSE_TO`'s bar: see [The bottom bar](#the-bottom-bar). |
| `ICON_URL` | _unset_ | URL of a header/launcher icon image. Rendered as the `data-icon-url` attribute; left off (icon-less) when unset. |
| `STRINGS` | _unset_ | Localized UI-string overrides for the Web Component (a partial dict merged over its English defaults). Rendered as the `data-strings` attribute (serialized JSON). Wrap values in `gettext_lazy` so the sidebar follows the admin's active language; left off when unset. |
| `SKILLS` | _unset_ | Override for the slash-command / chip catalog (a list of `Skill` dicts). Leave unset to use the built-in admin catalog. See [Skills](#skills). |
| `SKILL_EDITOR` | `False` | Offer the editor for the caller's stored skills: `True` renders `data-skill-editor-url` and `data-skill-editor-button` when the mount serves the editor (`AdminAgentServer(skill_policy=..., skill_editor=True)`), and nothing without it. See [Stored skills](#stored-skills). |
| `SAVED_WIDGETS` | `False` | Saved widgets in the admin. The sidebar offers to save what the agent draws, and `{% django_admin_agent_widgets %}` [lists them](saved-widgets.md#showing-widgets-on-an-admin-page). `True` renders `data-widgets-url` when the mount serves saved widgets (`AdminAgentServer(widgets=..., step_store=...)`), and nothing without it. The agent draws only with `DJANGO_AG_UI["A2UI"]` on, which never turns this on by itself. See [Saved widgets](saved-widgets.md#turning-it-on) for what it costs. |
| `SAVED_WIDGETS_STRINGS` | _unset_ | Words for the saved-widget controls (a partial dict merged over the component's English). Rendered as the `data-widgets-strings` attribute (serialized JSON), only while `SAVED_WIDGETS` offers saving, and on the list. Wrap values in `gettext_lazy`, as in `STRINGS`. See [Saved widgets](saved-widgets.md#saving-from-the-sidebar). |
| `SHELL_FIELD_REDACTION` | `True` | Mask sensitive-*named* fields in `shell.*` output, and refuse to filter or order on them. `True` uses the built-in denylist; `False` disables both halves; a regex `str` replaces the pattern. See [Sensitive-field redaction](#sensitive-field-redaction). |
| `MCP_APPS_SANDBOX_PROXY_URL` | _unset_ | URL of the MCP Apps sandbox proxy page, on an origin other than the admin's. Set, the sidebar frames the view a bridged `mcp_server=` tool links, inside that proxy; unset, the component draws a notice in its place. See [MCP Apps views](#mcp-apps-views). |
| `MODEL_SCOPE` | _unset_ | Narrow which models the tools may touch, below what the admin already allows. A list of `"app_label"` / `"app_label.ModelName"` entries. Unset means the admin registry is the scope. See [Access control](#access-control). |
| `MENTION_MODELS` | _unset_ | The models whose records a person may name in the sidebar with `@`, a list of `"app_label.ModelName"` entries. Unset or empty means no mention menu. Each model needs a `ModelAdmin` with `search_fields`, and a person finds only what they may view in the admin. See [Mentions](mentions.md). |

```python title="settings.py"
DJANGO_ADMIN_AGENT = {
    "TITLE": "Acme Copilot",
    "AUTO_CONFIRM": False,
    "TOOL_DISPLAY": "grouped",
    "TOOL_GROUP_DISPLAY": "full",
    "THEME": "soft auto",
    "DENSITY": "compact",
}
```

!!! warning "AUTO_CONFIRM is the autopilot toggle"
    With `AUTO_CONFIRM = True`, the agent can fill and submit forms, run bulk
    actions, and apply filters without pausing for a confirmation click. Leave
    it `False` (the default) unless you trust the agent to act unattended.

    It removes the card from the two fallback tools as well —
    `ui_generic.fill_dom_element` and `ui_generic.click_dom_element` — and those
    two reach anything a CSS selector matches, rather than the opaque handles
    their `ui_write.*` siblings hand out. An agent steered by injected row
    content can use one to press "Yes, I'm sure" on Django's own delete
    interstitial, which is the step the confirmation card otherwise stands in
    front of.

### Presentation

`TOOL_DISPLAY`, `TOOL_GROUP_DISPLAY`, `THEME`, `DENSITY`, `PLACEMENT`,
`TEXT_ANIMATION`, and `COLLAPSE_TO` all flow straight through `build_sidebar_context()` onto the `<ag-ui-chat>` element as
attributes; the Web Component reads them. Their accepted values mirror the
component's own attribute values:

| Setting | Attribute | Values | Default |
| --- | --- | --- | --- |
| `TOOL_DISPLAY` | `data-tool-display` | `grouped` · `inline` · `minimal` · `compact` · `full` | `grouped` |
| `TOOL_GROUP_DISPLAY` | `data-tool-group-display` | `compact` · `full` · `minimal` · `inline` | `compact` |
| `THEME` | `theme` | a name `quiet` · `soft` · `ledger` · `classic`, a scheme `light` · `dark` · `auto`, or one of each | _component default (Quiet), in the admin's scheme_ |
| `DENSITY` | `density` | `comfortable` · `compact` | _component default_ |
| `PLACEMENT` | `placement` | `sidebar` · `embedded` · `page` · `bottom-left` · `side` · `full` | _floating bottom-right_ |
| `TEXT_ANIMATION` | `data-text-animation` | `none` · `fade` · `word` | `none` |
| `THEME_TOGGLE` | `data-theme-toggle` | `True` · `False` | `False` |
| `LAUNCHER_DRAG` | `data-launcher-drag` | `True` · `False` | `True` |
| `START_OPEN` | `data-start-open` | `True` · `False` | `False` |
| `CHAT_SURFACE_TOOLS` | `data-chat-surface-tools` | `True` · `False` | `True` |
| `COLLAPSE_TO` | `collapse-to` | `bar` | _component default, the round launcher_ |

`THEME_TOGGLE` adds the Web Component's built-in light⇄dark header toggle (it
flips only the scheme word of `theme` and saves only that word) — off by default,
since the panel already follows the admin's own toggle.

`LAUNCHER_DRAG` is the one that reads inverted: it is `True` by default, and
setting it to `False` is what emits an attribute. It governs **both** ways the
sidebar can be moved — dragging the collapsed bubble anywhere on screen, and
dragging the open panel by its header — so a layout that places the sidebar
deliberately turns off one setting rather than fighting two gestures. A docked
`PLACEMENT` fixes the position on its own; this is for the floating default.

`TOOL_DISPLAY` and `TOOL_GROUP_DISPLAY` always render, since each has a default
of its own (`"grouped"` and `"compact"`). `THEME`, `DENSITY`, `PLACEMENT`,
`TEXT_ANIMATION` and `COLLAPSE_TO` render only when set, so leaving them unset
keeps the component's own defaults. `data-slash-commands="true"` is always
emitted, enabling the skill palette.

### The bottom bar

`COLLAPSE_TO = "bar"` replaces the round launcher with a strip along the bottom of
the window, showing the title, the unread badge, a running mark and the history
button. The title button opens the panel; the rest of the strip is not a control.
The panel rises from the bar's right end, or its left end under `"bottom-left"`, and
`"side"` and `"full"` keep their own shape and stop at the bar. It replaces the
launcher only, so it applies to the default corner placement, `"bottom-left"`,
`"side"` and `"full"`; `"sidebar"` keeps its rail, `"embedded"` its header, and
`"page"` has no collapsed state, so under those three it does nothing, to the panel
or to the page.

The component's other value, `"none"`, is not offered: it hides the collapsed
panel for a control of the host's to bring back, and the admin has no such
control, so the panel could not be reopened.

The bar is fixed over the page, and the component writes no CSS of the host's, so
the sidebar makes the room. `admin_agent.js` writes the height to
`--django-admin-agent-bar-height` on the root element, along with a
`data-django-admin-agent-bar` attribute, and `admin_agent.css` uses them to:

- give `#content` a bottom margin, so the page's last row scrolls clear of the bar;
- give the nav a bottom padding, so its last row does too;
- under Django Unfold, lift the rows it pins to the window's foot. See
  [Unfold & vanilla support](unfold.md#the-bottom-bar-under-unfold).

These rules are wrapped in `:where()`, like the rest of the sheet, so any unlayered
rule of your own beats them. A rule in a cascade layer loses to them whatever its
specificity, which is how the cascade treats every unlayered rule. A rule wrapped in
`:where()` too has no weight either, so it wins only if it comes after the sheet, which
is linked from the body. Without `COLLAPSE_TO`, and under a placement that draws no bar, neither
the attribute nor the property is written, and the page keeps its own margins.

The height goes to 0 when nothing of the bar is left to clear: on a phone's width
while the open panel covers it, and while a project's CSS sizes the panel to fill
the window. The page gets the room back, and in the filled case the header's
minimise control is the way back to the bar.

A footer of your own below `#content` stays under the bar, since the sheet does not
know it is there. Pad it with the same property, which is unset without the bar:

```css title="static/admin/css/custom.css"
#my-footer {
  padding-bottom: var(--django-admin-agent-bar-height, 0px);
}
```

`LAUNCHER_DRAG` decides what the open panel does above the bar. With it on, the
default, the panel moves by its header and remembers its spot. With it off, the
panel stays on its dock at the bar's end. The bar itself never moves.

### Colours

The sidebar links one stylesheet of its own,
`django_admin_agent/admin_agent.css`, which maps four of the component's tokens
onto Django admin's:

| Token | Set to | Why |
| --- | --- | --- |
| `--ag-ui-accent` | `var(--primary)` | The panel takes the admin's brand colour. |
| `--ag-ui-accent-ink` | the accent, darker on a light panel and lighter on a dark one | The accent written as text: what waits for you, *New chat*, a `/` command, and a link in an answer under `soft` and `ledger`. The primaries themselves are 2.41:1 (light) and 1.93:1 (dark) there. |
| `--ag-ui-highlight-ring-color` | `var(--link-fg)` | The rings the agent draws around page elements sit on the page, where the light `--primary` is 2.41:1 against white; `--link-fg` is Django's colour for text on that background (4.85:1 light, 11.36:1 dark). |
| `--ag-ui-font` | `var(--font-family-primary)` | The admin's font rather than the theme's own stack. |

Each `var()` resolves at the element, so the colours follow Django's own light
and dark styles, both the `prefers-color-scheme` ones and the admin's theme
toggle (`html[data-theme]`), with no script involved. Text on the accent is left
to the component, which picks black or white by the accent's luminance: black on
the light primary (8.70:1), white on the dark one (9.35:1).

The panel's own light and dark follow the admin's too: Django's
`prefers-color-scheme` styles and its theme toggle, again with no script. The
same stylesheet sets the element's `color-scheme` from the `html[data-theme]`
that Django's theme script writes, `"dark"`, or `"auto"` under a dark system
preference. An admin that empties its `dark-mode-vars` block has no theme
script and no `data-theme`, so it keeps a light panel, as its pages stay light.
The exception is `THEME = "auto"`: with nothing to follow it means the system
preference, as it did before 0.61.0, so on a dark system that admin gets a dark
panel on a light page.

A scheme word pins the panel. With `THEME = "light"` the panel stays light on
a dark admin page, in the dark primary, which is how this package behaved
before 0.61.0; `"dark"` keeps it dark on a light one. `"auto"` is not a pin:
the component reads it as the system preference alone, and wherever the admin
writes `html[data-theme]` the sidebar makes it follow the admin, toggle included.
On Django 4.2 and 5.0 the admin's theme
script writes `html[data-theme]` once the window has loaded, so on a dark admin
the panel draws light until then; from 5.1 it is dark from the first paint.

`THEME_TOGGLE`'s button pins in the same way. Its first press saves a scheme
word, so from then on that user's panel stops following the admin's toggle,
on every page and visit, for good in that browser. The button only ever writes
`light` or `dark`: pressing it again changes which word is saved, and the panel
stays pinned to it. Turning `THEME_TOGGLE` off stops the pin, because the saved
word is read only while the button is on.

To use colours of your own, target the element in your admin CSS. The
stylesheet's rule is wrapped in `:where()`, so it has no specificity and any
rule naming the element wins:

```css title="static/admin/css/custom.css"
ag-ui-chat#django-admin-agent {
  --ag-ui-accent: #0b6e4f;
  --ag-ui-highlight-ring-color: #0b6e4f;
}
```

The accent as text is made from the accent, so it follows yours. Set
`--ag-ui-accent-ink` as well to choose it yourself.

Set them on the element, not on `:root` or a wrapper. A value set on the element
always beats one it would inherit, so an accent themed on an ancestor no longer
reaches the sidebar. Set the ring token there too: the rings read the chat's
`--ag-ui-highlight-ring-color` ahead of a page element's own `--ag-ui-accent`.

Django Unfold defines none of `--primary`, `--link-fg` or
`--font-family-primary`. There those declarations are invalid when the
browser computes them and the component keeps its own Quiet colours and font
(*New chat*, a `/` command, *Undo* and *Details* take the text's colour);
set the tokens on the element as above to give it Unfold's. Unfold's dark mode
writes no `html[data-theme]` either, since it keeps its theme in Alpine. So there
the panel stays light with `THEME` unset or naming only a theme, `"auto"` follows
the system rather than Unfold's own toggle, and `"dark"` pins it dark.

### Skills

The sidebar ships a small catalog of pre-defined prompts surfaced as **chips**
above the composer and in the `/`-command **palette**. They are embedded into
the page as a `json_script` block (`#django-admin-agent-skills`) and read by the
bootstrap module, which calls `el.setSkills(...)`. The built-in catalog needs no
server-side Skills endpoint; the skills your users write are served by one, and
the palette merges the two (see [Stored skills](#stored-skills)).

Each skill is a plain dict in the client `Skill` shape (camelCase-free here —
the keys are `name`, `title`, `description`, `prompt`):

```python
{
    "name": "summarize-page",
    "title": "Summarize this page",
    "description": "Recap what's currently shown.",
    "prompt": "Summarize what's shown on the current admin page.",
}
```

Without `SKILLS` the sidebar ships four placeholder-free built-in skills:
**Summarize this page**, **Summarize this changelist**, **Draft a description**,
and **Explain this model**. `django_admin_agent.admin.build_skills.build_skills()`
returns the catalog the sidebar embeds: the `SKILLS` setting when it is set,
else those four.

A skill `prompt` may contain `{placeholder}` tokens. The bootstrap module
supplies a `skillContext` provider derived from the current admin page —
`{path}` (the current pathname) and `{selected_ids}` (the comma-joined pks of
ticked changelist rows) — which the Web Component substitutes before sending.
The built-in skills are placeholder-free so they work on any page.

Override the whole catalog with the `SKILLS` setting:

```python title="settings.py"
DJANGO_ADMIN_AGENT = {
    "SKILLS": [
        {
            "name": "triage-orders",
            "title": "Triage open orders",
            "description": "Group the visible orders by status.",
            "prompt": "On {path}, group the visible orders by status and flag any stuck ones.",
        },
    ],
}
```

Setting `SKILLS` to an empty list (`[]`) ships no skills; leaving it unset uses
the built-in catalog.

### Stored skills

Skills your users write are rows of your own model, a subclass of
django-spec-agents' `AbstractSkill` whose `skill_policy()` says who sees and
writes which (see django-ag-ui's User skills page for the model and the
policy). Pass the policy to the mount, and `skill_editor=True` to serve the
editor as well:

```python title="urls.py"
from django_admin_agent import AdminAgentServer
from myapp.models import Skill

urlpatterns = [
    path("admin/", admin.site.urls),
    path(
        "admin-agent/",
        AdminAgentServer(skill_policy=Skill.skill_policy(), skill_editor=True).urls,
    ),
]
```

With the `skills/` catalog mounted, the sidebar renders `data-skills-url` and
the `/` palette lists each caller's stored skills beside the built-ins. A pick
sends `/name`, and the body loads on the server. The component merges its
catalogs later winning by `name`: the stored catalog first, then the embedded
one. A stored skill named like a built-in is therefore hidden by it, so
reserve the built-in names in your policy:

```python title="myapp/skill_policy.py"
from django_admin_agent.admin.build_skills import build_skills


class SkillPolicy:
    ...

    def reserved_names(self, request):
        return {skill["name"] for skill in build_skills()}
```

The editor is opt-in twice: the mount serves it and `SKILL_EDITOR` offers it.

```python title="settings.py"
DJANGO_ADMIN_AGENT = {"SKILL_EDITOR": True}
```

It opens in the sidebar's panel, from a Skills button in the header and a
Manage skills row at the foot of the `/` palette. Its writes carry the
sidebar's `X-CSRFToken` header, so the editor's CSRF check passes without a
`csrf_exempt`. An editor mounted for another client stays out of the admin
while `SKILL_EDITOR` is unset.

A policy that defines `scope(request, skill)`, answering `"personal"` or
`"shared"`, gives each editor row a *Personal* or *Company* badge. A scope of
your own draws a badge only once `STRINGS` names it with a `skillScope:<value>`
key, which also renames the two built-in labels.

#### Sharing a skill from the editor

Two more optional methods on the same policy let people share a skill they
have and take it back. The sidebar needs no setting for it beyond
`SKILL_EDITOR`:

- **`place(request, skill, scope)`**, beside `scope`, sets your own columns on
  an unsaved copy, or raises `InvalidSkillError(..., field="scope")` to refuse.
  With both, a stored skill's form has a **Share** or **Stop sharing** button
  where the caller may make that move, and a new skill's form has a choice of
  *Personal* or *Company* where the caller may create in either.
- **`name_taken(request, skill)`** answers whether another row holds the name in
  the scope `skill` is in. The person then reads that beside the name. Without
  it, a clash is whatever your `can_write` or a database constraint makes of it.

```python title="myapp/skill_policy.py"
from django_spec_agents.skills import InvalidSkillError

from myapp.models import Skill


class SkillPolicy:
    ...

    def scope(self, request, skill):
        return "shared" if skill.owner_id is None else "personal"

    def place(self, request, skill, scope):
        if scope == "shared":
            skill.owner = None
            return
        if skill.created_by is None or not skill.created_by.is_active:
            raise InvalidSkillError(
                "Nobody would see this skill, so turn it off instead.", field="scope"
            )
        skill.owner = skill.created_by

    def name_taken(self, request, skill):
        same = Skill.objects.filter(owner=skill.owner, name=skill.name)
        return same.exclude(pk=skill.pk).exists()
```

Here a skill taken back returns to the person who made it, whoever takes it
back. The editor asks `place` about every skill it lists, and this one reads
`created_by`, so add `select_related("created_by")` to the queryset `visible`
returns. Without `scope` and `place` the editor shows neither the button nor the
choice. `can_write` decides who may share: it is asked about the stored skill,
and about the shared one before a share. See django-ag-ui's
[Sharing a skill and taking it back](https://artui.github.io/django-ag-ui/user-skills/#sharing-a-skill-and-taking-it-back)
for the rules, and for the constraint that stops two requests taking one name
at once.

#### A ModelAdmin for the skill model

[`SkillModelAdmin`][django_admin_agent.admin.skill_model_admin.SkillModelAdmin]
gives operators the rows in the admin with every write going through the
model's policy, as the editor and the agent's tools do:

```python title="myapp/admin.py"
from django.contrib import admin
from django_admin_agent.admin.skill_model_admin import SkillModelAdmin

from myapp.models import Skill

admin.site.register(Skill, SkillModelAdmin)
```

An add or change runs django-spec-agents' `create_skill` or `update_skill`,
then `enable_skill` or `disable_skill` when the Enabled box changed, in one
transaction. A broken rule (a name that is not kebab-case, an empty body, a
name the policy reserves or says is taken, a description or body its scanner
flags) is an error on its field; a write `can_write` refuses is an error on the
form, and nothing
is saved. An add takes its scope (tenant, owner) from `policy.new_skill(request)`,
so the form shows only the skill's own fields. There is no share action here:
to share a skill or take it back, use
[the sidebar's editor](#sharing-a-skill-from-the-editor). A row `can_write` refuses is
read-only and cannot be deleted, one at a time or in a bulk delete. A row
that someone deletes while it is being saved is an error on the form too. The
changelist lists every row of the model; override `get_queryset` to narrow it.
The skill is written while the form validates, so in a subclass with inlines a
failing inline leaves the skill saved.

## Access control

There are **two gates**, and they answer different questions. The endpoint gate
decides who may talk to the agent at all. The permission gate decides what the
agent may then read on their behalf. Neither one substitutes for the other.

### The endpoint gate: who may drive the sidebar

Every mounted route (the agent endpoint, the tool catalog, and — when
configured — the thread index, uploads, and transcription) requires an
authenticated, active **staff** user, and the agent endpoint is CSRF-protected.

- `require_authenticated=True` (default) → an anonymous request gets **401**.
- `authorize=staff_required` (default) → a non-staff user gets **403**. Both are
  JSON, not an HTML login redirect (which would corrupt an SSE stream or a JSON
  fetch), so `admin_view()` is deliberately *not* used.
- `csrf_exempt=False` (default) → the agent POST is CSRF-checked; the sidebar
  bootstrap already sends the token.

```python
from django_admin_agent import AdminAgentServer

urlpatterns = [
    path("admin/", admin.site.urls),
    # Locked to staff by default; tighten or relax deliberately:
    path(
        "admin-agent/", AdminAgentServer(authorize=lambda r: r.user.is_superuser).urls
    ),  # superusers only
    # path("admin-agent/", AdminAgentServer(require_authenticated=False, authorize=None).urls),  # fully open (not advised)
]
```

The default `authorize` gate is [`staff_required`](reference.md), importable from
`django_admin_agent` if you want to compose it. Without it an unauthenticated
visitor could drive the agent and stream model rows back over SSE.

!!! note "`is_staff` is a door, not a permission"
    Django documents `is_staff` as "designates whether the user can log into
    this admin site" — it conveys no rights over any model. A site that hands
    `is_staff` to thirty support agents and then scopes each of them with
    per-model permissions has, at this gate, thirty users who all pass. What
    separates them is the second gate.

### The permission gate: what the agent may read

Every tool that reads a model asks the acting user's **own admin** and takes its
answer. For `shell.query_model`, `shell.get_model_instance`, `shell.count_model`,
`shell.inspect_model_schema`, `introspect.inspect_modeladmin`,
`introspect.list_models` and `introspect.list_admin_models`, a model is readable
only when all three hold:

1. it is **registered with the admin site** — a model no `ModelAdmin` covers is
   one no staff user can open in the admin, so the agent does not open it
   either (`django.contrib.sessions.Session` and most third-party tables land
   here);
2. `MODEL_SCOPE` admits it, if you set one;
3. the registered `ModelAdmin` grants this user **view permission** —
   `has_view_permission(request)`, which is Django's `view_` / `change_`
   `has_perm` check plus whatever your `ModelAdmin` overrode.

Rows then come from that **`ModelAdmin.get_queryset(request)`**, not the model's
default manager. Per-tenant, per-owner and per-region scoping is written as a
`get_queryset` override, so reading through it is what keeps the agent's answers
and the changelist's rows the same set.

!!! warning "Three kinds of project will see paths refused"
    - **A related model that is not registered with the admin site**, or is edited only as an inline. The agent
      reads no path into it, for superusers too. Reading `user_permissions__codename` on a
      user needs `Permission` registered, and a many-to-many with its own `through` model needs that model
      registered as well.
    - **An admin that scopes rows per person.** If `AuthorAdmin.get_queryset` shows each person their own
      authors, the agent can no longer read `author__name` on a book for them.
    - **A default manager that filters**, as soft delete does. Nobody reads a path into that model, superusers
      included, because `ModelAdmin` builds its rows from that manager.

    For the first, register the model. To keep it off the admin's home page, let its `ModelAdmin` return `False`
    from `has_module_permission`. In the other two the agent can still query the related model on its own, and
    it is told to. To give it the value in one call,
    annotate it in the admin of the model that is asked, for example
    `super().get_queryset(request).annotate(author_name=F("author__name"))` in `BookAdmin`. An annotation
    of yours is always read, for everyone who may view books, so add only what they may all see. The agent
    has to be told its name, for example in `AdminAgentServer(instructions=...)`.

The same holds for every model a path reaches. A path in `fields`, `filter`,
`exclude` or `order_by` can lead from the model a call names into a related one, as
`author__name` does on a book. Each path is checked before the query runs, and each
related model has to pass two tests:

| The related model | If not |
| --- | --- |
| is readable by the three rules above | the call is refused like one that names the model itself, and the run goes on. The refusal does not say why |
| has a `ModelAdmin.get_queryset(request)` that shows this user **every row** | the call fails and the run goes on. The agent is told to query that model on its own, and your log says which model it was |

The second test is there because a join reads the table and not the queryset your
`ModelAdmin` returns. It looks at how that queryset is built. One that filters,
slices, or calls `distinct()` or `union()` counts as hiding rows, and so does a
default manager that filters, for superusers too. One that only adds
`select_related`, an ordering or an annotation does not, unless the annotation reads
through a foreign key with `db_constraint=False` or a `FilteredRelation` that filters.

Some paths look as if they leave the model and do not:

- **A foreign key as the last step** is the model's own value, so `author`,
  `author_id`, `author__in` and `author__isnull` read. Write `author_id`, not
  `author__id` or `author__pk`, which count as paths into `Author`. A many-to-many field or a
  *reverse* relation (`tags`, `books__isnull`) is the other model's, since the
  ids it gives are of that model's rows. One with a `through` model of its own
  reaches that model too.
- **In `order_by`, use the column name.** `author` sorts by `Author`'s own
  `Meta.ordering`, so it needs `Author` and every model that ordering names.
  `author_id` does not. A subquery, a condition or raw SQL in such an ordering
  cannot be followed, so sorting through it is refused, for superusers too.
- **The fields of a parent model** are the child's, with multi-table inheritance.
  The way down, from a parent to a child, is checked.
- **An annotation your `get_queryset` adds** is yours, and reads, whatever it was
  computed from. A path that goes on past one, where the annotation holds a foreign
  key, is checked like any other, and so is a `FilteredRelation`.

The net effect is the rule to hold in your head:

> **The agent is exactly as capable as the staff user it is acting for.** Not
> more, not less.

Establishing *who* that is happens on the endpoint's per-run hook: the mounted
`AdminAgentServer` binds the acting request for the run before the agent starts.
Passing your own `deps_factory` cannot switch that off — yours still decides
what the deps are, and the binding happens either way. What yours must carry
itself is the request for `service_specs=`: a spec callable is handed
`call_context["request"]`, so build the deps with
`call_context={"request": request}` as the default factory does, or every spec
behind the sidebar sees `request=None`. A Validator declaring `call_context` is
also read with `request` `None` when the toolset is built (django-spec-agents
0.12.0 and later), so guard `call_context["request"] is not None` before reading
it, or the endpoint raises as a run starts. If you drive the tools
from somewhere other than the endpoint (a management command, a bespoke agent
loop, a test), bind it yourself, because a tool with no acting request refuses
rather than guessing:

```python
from django_admin_agent import bind_acting_request
from django_admin_agent.tools.shell.query_model import query_model

with bind_acting_request(request):
    rows = query_model("shop", "Order", limit=10)
```

### `MODEL_SCOPE`

The admin registry is the default scope, which suits a site whose admin *is* the
surface you want the sidebar to have. When the admin is broader than that,
`MODEL_SCOPE` narrows it — and only narrows it; it can never grant a user a
model their permissions deny:

```python title="settings.py"
DJANGO_ADMIN_AGENT = {
    # Everything in the shop app, plus auth.User, and nothing else.
    "MODEL_SCOPE": ["shop", "auth.User"],
}
```

It narrows the records a person may [mention](mentions.md) in the same way.

### Sensitive-field redaction

Redaction is **data minimisation, not access control**. What a user may read at
all is settled by the permission gate above; this then keeps values they *are*
entitled to see from being shipped to a third-party model for no good reason —
an `auth.User` password hash is readable by anyone with change permission on
users, and the sidebar still should not stream it.

With `SHELL_FIELD_REDACTION` on (the default), any field whose **name** matches
the built-in denylist is masked in `shell.*` output, and a `filter`, `exclude`
or `order_by` that reads such a field is **refused**. The refusal is the other
half of the same protection: masking a value only closes the direct route, while
`filter={"password__startswith": "pbkdf2_sha256$1"}` reads it back through the
row count instead, roughly six calls per character with `__gt` / `__lt`.

Set it to `False` to turn off both halves, or to a regex `str` to use your own
pattern.

!!! warning "A name denylist is a heuristic, and it is incomplete by design"
    It matches field *names*, so it cannot see what it is not named after: a
    secret in a column called `pw`, a token inside a JSON field called
    `profile`, or a field declared `name="pw"` over `db_column="password"`. Nor
    can it read a value to decide.

    Treat it as a courtesy, not a boundary. For anything that must never leave
    the database, the control is **reach**: leave the model out of the admin, or
    out of `MODEL_SCOPE`, so the sidebar cannot query it at all.

### Prompt injection is part of the threat model

The agent reads rows, and rows are written by people — a ticket body, a product
review, a username. Text in a row that the agent reads can try to steer it, so
treat every tool the agent can call as callable by whoever wrote the data it
just read. Three things follow:

- The confirmation card on destructive frontend tools is the human checkpoint;
  `AUTO_CONFIRM = True` removes it (see the warning above).
- `nav.navigate_to` will only open **http(s) pages on the admin's own origin**.
  A `javascript:` URL handed to `location.assign` runs in the admin's origin
  under the staff session, and an off-origin URL carries whatever the agent put
  in its query string somewhere else; both are refused.
- The permission gate bounds the blast radius: injected instructions cannot read
  a model the acting user could not have read themselves.

!!! note "Where a refusal's reason goes — it depends which refusal"
    **A model the user may not view is a failed result, and the run goes on.**
    That holds for a model a built-in tool names and for one a path reaches
    (`author__name`). The agent reads the refusal's own sentence, whatever
    `INCLUDE_DETAIL` says, so it can explain it or try another way. The sentence
    names the model or the path the agent asked for, and lists three possible
    causes without saying which one held. The check is on the model, before any
    row is read, so asking again with other ids teaches the agent nothing. The
    refusal is in your audit trail as well.

    The same goes for a tool of your own, a spec's service included, that calls
    `authorized_model_admin` or `admin_queryset`: they raise
    `ModelNotReadableError`, which is both a Django `PermissionDenied` and
    pydantic-ai's `ToolFailed`.

    **Any other `PermissionDenied` ends the run**: one your own tool raises, and
    a call with no acting request bound. A refusal about a row, passed on as a
    failed result, would let the agent sweep ids to learn which rows exist. It
    leaves by `RUN_ERROR`, redacted under the same `INCLUDE_DETAIL` setting: with
    detail off the user is told the run failed, and the reason stays in your
    audit trail.

    **A spec tool behind `service_specs=` differs for its own spec.** From
    django-spec-agents 0.29.0 a caller- or scope-stage permission denial returns
    to the model as a failed tool result and the run goes on; a target-stage
    denial, a bare `NotPermitted`, any other Django `PermissionDenied` and a
    permission check refused by an `mcp_server=` server still end it. What the model reads is
    `The <tool> tool refused the call: <message>`, carrying the refusal's own
    message whatever `INCLUDE_DETAIL` says.

    A spec's docstring is not the tool description unless you opt in: pass
    `spec_docstring_descriptions=True` to `AdminAgentServer` (django-ag-ui 0.92.0), which forwards it.

    **Every other refusal still reaches the model as a failure**, and by default
    the *reason* is not part of it — `TOOL_FAILURE.INCLUDE_DETAIL` is `False`,
    on the grounds that an exception message is written for an operator. (A
    refusal a tool bridged from `mcp_server=` raises in its service is the
    exception: it is the server's answer rather than an exception here, and
    [carries its own sentence](#mcp_server-and-the-mcp-extra). That server's
    *permission* refusal is not: from django-spec-agents 0.6.2 the bridge raises
    it as `PermissionDenied`, so it ends the run.) A
    redacted-field lookup is the one you are most likely to meet: it raises
    `ValueError`, so the full explanation goes to your log and audit trail and
    the user sees only that the tool failed. If you would rather the agent could
    say *"that filter reads a redacted field"*, turn it on:

    ```python title="settings.py"
    DJANGO_AG_UI = {"TOOL_FAILURE": {"INCLUDE_DETAIL": True}}
    ```

## Inherited `DJANGO_AG_UI`

The agent model, persistence, and toolset composition are configured on
`django-ag-ui`'s settings dict. The sidebar inherits all of it. The keys most
relevant to the admin sidebar:

| Key | Default | Purpose |
| --- | --- | --- |
| `MODEL` | _unset_ | Pydantic-AI model string, e.g. `"anthropic:claude-sonnet-5-6"`. Can instead be passed per-mount as `AdminAgentServer(model=...)`. |
| `AUTO_CONFIRM` | `False` | The `django-ag-ui`-level destructive-confirmation flag surfaced to the frontend. |
| `ATTACHMENT_MAX_BYTES` / `ATTACHMENT_ALLOWED_TYPES` | 10 MiB / any | Server-side upload size cap and content-type allowlist (enforced by `AttachmentsView`). |
| `MODEL_SETTINGS`, `RETRIES` | — | Advanced Pydantic-AI configuration; see the `django-ag-ui` docs. |

```python title="settings.py"
DJANGO_AG_UI = {
    "MODEL": "anthropic:claude-sonnet-5-6",
}
```

!!! warning "Collaborators are constructor arguments, not settings"
    Stores, backends, loggers, toolsets and the MCP server are **passed to
    `AdminAgentServer(...)` in `urls.py`** — a settings dict can't hold a live
    object, and `urls.py` can. django-ag-ui 0.19 removed the dotted-path keys
    that used to name them, and **raises `ImproperlyConfigured` if one is still
    present** rather than silently ignoring it: `CONVERSATION_STORE`,
    `ATTACHMENT_STORE`, `TRANSCRIPTION_BACKEND`, `AUDIT_LOGGER`,
    `DRF_MCP_SERVER`, `SERVICE_SPECS`, `AGENT_FACTORY`, `TOOLSETS`,
    `CAPABILITIES`, `PROVIDER`. If an older guide had you set any of these,
    move them to the constructor:

    ```python title="urls.py"
    AdminAgentServer(conversation_store=DjangoSessionConversationStore())
    ```

### Conversation persistence and the reload model

Because the Django admin reloads the whole page on every save, filter, and
navigation, the agent's run loop must survive reloads. The Web Component's
client-side store (per-tab `sessionStorage`) keeps the conversation continuous
out of the box. Passing a `conversation_store` adds **server-side** persistence on
top — keyed by AG-UI `thread_id`, owner-scoped per user — so a conversation
durably survives across tabs and devices, and the resume checkpoint becomes
derivable from the stored history.

The client store is scoped to the signed-in principal from 0.30.0. `sessionStorage`
is scoped to the *tab*, not to the session, so it survives the navigation a logout
is — and on a shared admin workstation that meant the next person to sign in
landed on the previous one's transcript. The sidebar now renders the acting
user's primary key as `user-key`, and the component purges the transcript, the
history-drawer index and any navigation checkpoint whenever that value changes.
Nothing to configure, and nothing changes for a single-user deployment.

For admin deployments — where [`AdminAgentServer`](#access-control) requires an
authenticated staff user, so sessions always exist —
`DjangoSessionConversationStore` is the natural choice (no migration, per-user
durability). Passing no store keeps the server stateless; the client store still
provides single-tab continuity.

```python title="urls.py"
from django_spec_agents import DjangoSessionConversationStore

AdminAgentServer(conversation_store=DjangoSessionConversationStore())
```

For **durable, cross-device** history, opt into the reference store instead: add
`"django_spec_agents.contrib.store"` to `INSTALLED_APPS`, run `migrate`, and
pass `DefaultConversationStore`.

### The chat-history drawer

When a conversation store is configured, `AdminAgentServer` mounts an
owner-scoped **thread index** at `<prefix>threads/` (list) and
`<prefix>threads/<id>/` (load / rename / delete), and the sidebar passes its URL
to the Web Component as `data-threads-url` — the data behind a chat-history drawer
of the admin user's past conversations. The index uses whatever
the store passed to `AdminAgentServer(conversation_store=...)`. **Without a store the
sub-view isn't mounted** and the drawer falls back to the client's per-tab
`sessionStorage` threads; configure a durable store to list server-backed threads.

### Continuing a run

When a **step store** is configured, `AdminAgentServer` also mounts an
owner-scoped run index at `<prefix>runs/` beside `resume/<run_id>/` and
`fork/<run_id>/`. With a **conversation store** configured as well, the sidebar
passes the index's URL to the Web Component as `data-runs-url`, and its header
gains a ⭯ *Continue a run* panel.
With `THEME_TOGGLE` on as well the header holds six controls, and from web
component 0.11.0 the theme toggle and *Continue a run* move into its More menu
(the three dots), even on a wide panel.

A run that stopped part-way (a crash, a closed tab) can then be picked up from
its last server-side checkpoint rather than restarted: type the next turn, then
**Resume** to carry on or **Fork** to branch without touching the original.
**Resume** is offered only on the newest run of the conversation on screen, and
**Fork** opens a conversation of its own. Only runs the server marks continuable
are offered — one that never reached a provider-valid boundary has no snapshot to
seed from.

```python title="urls.py"
from django_spec_agents import DjangoSessionConversationStore
from django_spec_agents.contrib.store.default_step_store import DefaultStepStore

AdminAgentServer(
    step_store=DefaultStepStore,
    conversation_store=DjangoSessionConversationStore(),
)
```

`DefaultStepStore`'s constructor *is* the `request -> StepStore` factory the
capability needs, so pass the class itself. Requires django-ag-ui's `[harness]`
extra. **Without a step store the sub-views aren't mounted** and no panel
appears.

**Without a conversation store no panel appears either**, though `resume/` and
`fork/` stay mounted. The component reads a fork's earlier turns from the thread
index, which takes a `conversation_store` (see above): without it, the fork shows,
and later sends, only what was said since the fork.

### Delegated tasks

When the agent delegates to a sub-agent that django-ag-ui observes, and the server has a
`run_store` and the chat-history drawer is mounted (`data-threads-url`), the row has a
**Stop** while the sub-agent runs. It stops that delegation and the agent goes on. The admin
turns nothing on. The words `subAgentStop` and `subAgentControlStopping` go in `STRINGS`.
Keep `{agent}` in the first. See
[Stopping a delegation](https://artui.github.io/django-ag-ui/subagents/#stopping-a-delegation).

When the delegation goes through django-ag-ui's task control
(0.90.0 and later), the sidebar draws the task's life on its row. With the
chat-history drawer mounted (`data-threads-url`), a live task's row also offers
**Steer**, **Answer** and **Cancel**. They post to the task routes django-ag-ui
0.91.0 mounts when the server has a `run_store`, which `AdminAgentServer` passes
through to it like any other `AGUIServer` argument. On an older server, or
without a `run_store`, the controls and the task's Stop still show and every press is
refused, so hide them there:

```css
ag-ui-chat#django-admin-agent::part(subagent-controls),
ag-ui-chat#django-admin-agent::part(tool-group-stop) {
  display: none;
}
```

### Routines

When `AdminAgentServer(routine_model=..., id=...)` is given a django-spec-agents
`AbstractRoutine` subclass, django-ag-ui (0.86.0 or later) mounts its routines
editor at `<prefix>routines/`, and the sidebar passes its URL to the Web
Component as `data-routines-url`: the header gains a Routines view of the staff
user's scheduled prompts, and *Make this a routine* starts one from the
conversation. The editor's writes carry the sidebar's CSRF header. **Without a
routine model the route isn't mounted** and no Routines control appears. See
django-ag-ui's [Routines](https://artui.github.io/django-ag-ui/routines/).

The list says how each routine's last run ended. It says *Failed*, *Cancelled*, *Timed out* or
*Waiting for an answer* only when the queue your model's `routine_sweep()` names has the optional
`outcome` method. Without it, every run that ended reads *Finished*. Copy the method from
django-spec-agents'
[Queuing a headless run](https://artui.github.io/django-spec-agents/spec-tools/background-runs/#queuing-a-headless-run).
*Waiting for an answer* also needs the model's `thread_waits`, which answers `False` until you
write it. **While it answers `True`, the sweep also skips the routine's next firing.** The words are
`routineLastFailed`, `routineLastCancelled`, `routineLastTimedOut` and `routineLastWaiting` in
`STRINGS`.

A routine the server refuses says why under the field at fault. To word a refusal yourself, add
`routineRefused:<code>` to `STRINGS`. The codes are in the component's
[A refusal and its field](https://artui.github.io/agents-web-components/contract/routines/#a-refusal-and-its-field).

Add `routine_authoring=True` to let the agent write the staff user's own routines
when they ask for one in the chat, each write asking them first; it is off by
default, and a `deps_factory` of your own must keep the request in
`call_context["request"]`, as the default one does. See
[Let the agent write routines](https://artui.github.io/django-ag-ui/routines/#let-the-agent-write-routines).

### File uploads

When an attachment store is configured, `AdminAgentServer` mounts an owner-scoped
**upload endpoint** at `<prefix>attachments/` (`POST` upload) and
`<prefix>attachments/<id>/` (`GET` download, `DELETE`), and the sidebar passes its
URL to the Web Component as `data-attachments-url` — so the composer gains a
picker + drag-and-drop. Files upload out-of-band and travel as lightweight refs;
the agent reads their contents server-side via the built-in `read_attachment` tool
(the AG-UI message stream stays free of file bytes).

Uploads are **off by default** — with no attachment store the sub-view isn't
mounted (no affordance). Turn them on by passing one. For **durable,
per-admin-user** files, opt into the reference store: add
`"django_spec_agents.contrib.store"` to `INSTALLED_APPS`, run `migrate`, then

```python title="urls.py"
from django_spec_agents.contrib.store.default_attachment_store import (
    DefaultAttachmentStore,
)

AdminAgentServer(attachment_store=DefaultAttachmentStore())
```

```python title="settings.py"
DJANGO_AG_UI = {
    # Optional server-side guards. When uploads are mounted the admin sidebar
    # forwards these to the composer (data-attachment-max-bytes /
    # data-attachment-accept) so oversized or wrong-type files are rejected
    # before upload — the server stays authoritative:
    "ATTACHMENT_MAX_BYTES": 10 * 1024 * 1024,
    "ATTACHMENT_ALLOWED_TYPES": ["image/png", "image/jpeg", "application/pdf", "text/plain"],
}
```

The reference store keeps bytes in Django `Storage` (filesystem by default; point
`STORAGES`/`DEFAULT_FILE_STORAGE` at S3/GCS for production) and metadata in a row,
scoped to the admin user — one admin never sees another's files. Pass an explicit
store with `AdminAgentServer(attachment_store=...)` to override. Validation is
server-authoritative: oversize → `413`, disallowed type → `415`, and downloads
stream through the owner-checked `GET` (never a guessable public URL).

### Voice input

When a transcription backend is configured, `AdminAgentServer` mounts a
**transcription endpoint** at `<prefix>transcribe/` (`POST` an audio clip →
`{"text": ...}`), and the sidebar passes its URL as `data-transcribe-url` — so the
composer gains a mic button (record, then drop the transcript into the input).
Voice is **off by default** — with no `TRANSCRIPTION_BACKEND` the sub-view isn't
mounted (no mic affordance); enable it by pointing
`DJANGO_AG_UI["TRANSCRIPTION_BACKEND"]` at a backend — django-ag-ui ships an opt-in
`OpenAITranscriptionBackend` over any OpenAI-compatible endpoint (the `[openai]`
extra):

```python title="settings.py"
DJANGO_AG_UI = {
    "TRANSCRIPTION_BACKEND": (
        "django_ag_ui.contrib.transcription.openai_transcription_backend.OpenAITranscriptionBackend"
    ),
}
```

Pass an explicit backend with `AdminAgentServer(transcription_backend=...)` to override.
Model **reasoning** needs no admin wiring: the sidebar renders a streamed
chain-of-thought in a collapsible "thoughts" region automatically, whenever the
model produces one.

!!! warning "Not the same as: whenever you configure one"

    This page used to say the thoughts region appears once
    `DJANGO_AG_UI["MODEL_SETTINGS"]` enables a thinking budget, which invites the
    reading that a staff member cannot see a chain-of-thought you did not ask
    for. Several models reason by default and cannot be told not to — Pydantic-AI
    marks `deepseek-reasoner` `thinking_always_enabled` for exactly that reason,
    and builds a thinking part out of an OpenAI-compatible provider's
    `reasoning_content` without consulting any setting. Point `MODEL` at one of
    those and the sidebar renders its reasoning with `MODEL_SETTINGS` empty.

    A model's private reasoning is written for nobody: it restates the system
    prompt, reasons aloud about the user, and discusses tools it chose not to
    call. The admin sidebar shows it to every staff member who can open the
    changelist, which is a wider audience than "you". If that is not what you
    want, set [`FORWARD_REASONING`](https://artui.github.io/django-ag-ui/configuration/#forward_reasoning)
    to `False` in `DJANGO_AG_UI` — the events are then stripped server-side and
    never reach the browser.

### `mcp_server=` and the `[mcp]` extra

Installing `django-admin-agent[mcp]` and passing a
[django-spec-mcp](https://artui.github.io/django-spec-mcp/) `MCPServer` as
`AdminAgentServer(mcp_server=...)` exposes that server's tools to the agent
in-process — no network MCP hop — alongside the built-in `shell.*` /
`introspect.*` tools. The agent acts as the request's user, and the server's
advertised schemas, argument validation and permissions are the ones its HTTP
transport applies. The argument is forwarded to django-ag-ui's
[`mcp_server=`](https://artui.github.io/django-ag-ui/configuration/#mcp_server),
which imports the bridge lazily, so the dependency is never loaded unless the
argument is given. It is that direction only: nothing here serves the admin's
own tools over MCP.

```python title="urls.py"
from django_admin_agent import AdminAgentServer
from myproject.mcp import mcp_server  # your django-spec-mcp MCPServer

urlpatterns = [
    path("admin-agent/", AdminAgentServer(mcp_server=mcp_server).urls),
]
```

It is a constructor argument rather than a setting, like every other
collaborator: `DRF_MCP_SERVER` in `DJANGO_AG_UI` is refused with
`ImproperlyConfigured` (see the warning under
[Inherited `DJANGO_AG_UI`](#inherited-django_ag_ui)).

!!! warning "`drf_mcp_server=` and the `[drf-mcp]` extra are gone"
    Until 0.58 the `[mcp]` extra installed `djangorestframework-mcp-server`, and
    its server was passed as `drf_mcp_server=`; 0.58 kept both for one minor as
    a deprecated route. 0.59 removes them: `AdminAgentServer(drf_mcp_server=...)`
    raises `TypeError`, and there is no `[drf-mcp]` extra to install. Move to a
    django-spec-mcp server, `mcp_server=` and the `[mcp]` extra.

A call the server refuses reaches the sidebar as a **failed** call, never as
the tool's value, so the card does not settle it to done. What the sidebar reads
depends on where the refusal came from:

- **A refusal the service raises** (a `ServiceError`, an `ActionUnavailable`, a
  row not found) is the server's own error sentence, followed by the refusal's
  `code` where it has one -- `The books are closed. (code: books_closed)` --
  which is what the server would send any MCP client that made the call.
  `TOOL_FAILURE.INCLUDE_DETAIL` does not redact it, because nothing was raised
  on this side to redact. The server has already decided what its caller may
  read, so word a `ServiceError` for whoever calls the tool, a staff member
  reading the sidebar included.
- **A permission refusal** (a permission check refusing the acting user,
  JSON-RPC `-32006`) **ends the run**. From
  django-spec-agents 0.6.2 the bridge raises it as `PermissionDenied`, which the
  `TOOL_FAILURE` policy passes through, so it leaves by `RUN_ERROR`, redacted
  under the same `INCLUDE_DETAIL` setting (see
  [where a refusal's reason goes](#prompt-injection-is-part-of-the-threat-model)).
  Carried on as a failed call, it would leave the model free to try the next
  id and learn which rows exist from how the refusals differ. A service that calls
  `authorized_model_admin` or `admin_queryset` is the exception: their refusal of a
  model is a failed call with its own sentence, and the run carries on.
- **Any other protocol refusal** (an authentication or rate-limit answer, an
  internal error) is raised here by the bridge, so it follows the
  `TOOL_FAILURE` policy like any other failure: redacted unless
  `INCLUDE_DETAIL` is on, and the run carries on.

Arguments the server rejects are neither: they are a retry, and the model is
told which fields to fix and calls again.

A tool an **operation-scope affordance** refuses right now is not offered at
all, and the agent is told why. The bridge django-spec-agents carries asks
the server on every model step which of its tools a listing would leave out, so
a condition that closes part-way through a conversation takes its tool away and
one that clears brings it back, without the conversation restarting. Each
missing tool is named in that step's instructions with the condition's own
`reason`, so a staff member who asks for the operation is answered with the
sentence whoever wrote the rule chose -- *"the books are closed for the
quarter"* -- rather than with the model's guess at why a tool it cannot see is
absent.

Nothing there is a weaker gate than the call itself: the affordance is enforced
when the tool runs, so a call made from a listing a moment out of date is still
refused, with the `code`, as above.

### MCP Apps views

A tool on the bridged server can come with a view: an HTML resource the
[MCP Apps](https://github.com/modelcontextprotocol/ext-apps) extension draws
beside the tool's result. Every `AdminAgentServer` mounts django-ag-ui's
`<prefix>mcp-apps/` relay, through which a view reads its HTML and calls its
server's tools as the request's user, and the sidebar vendors the web
component's `./mcp-apps` entry beside its main bundle. **The views stay off
until you serve a sandbox proxy**, because the alternative, a `srcdoc` frame,
inherits the admin's CSP and a strict `script-src` leaves it blank:

1. Serve the vendored `django_admin_agent/static/django_admin_agent/sandbox-proxy.html`,
   unchanged, on a second origin (one the admin's own origin is not), with no CSP
   header of its own.
2. Let the admin's `frame-src` reach that origin.
3. Name the page's URL in the setting:

```python title="settings.py"
DJANGO_ADMIN_AGENT = {
    "MCP_APPS_SANDBOX_PROXY_URL": "https://sandbox.example.com/sandbox-proxy.html",
}
```

A view never acts unseen: each `tools/call` and `ui/message` it sends waits for a
confirmation card under its frame, worded by the component's `mcpAppConfirmTool`
and `mcpAppConfirmMessage` strings, which `STRINGS` translates. A URL on the
admin's own origin is refused in the browser with a console warning, and the
notice stays. A remote pydantic-ai `MCPToolset` among `toolsets=` needs an
explicit `id=` for its views to reach it; see django-ag-ui's
[MCP Apps views](https://artui.github.io/django-ag-ui/mcp-apps/).
