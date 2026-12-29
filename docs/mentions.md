# Mentions

With mentions on, a person types `@` in the sidebar, picks a record from a menu, and the agent is told
exactly which one. Without them they describe the record in words, and the agent has to guess.

## Turning it on

List the models whose records people may mention:

```python title="settings.py"
DJANGO_ADMIN_AGENT = {
    "MENTION_MODELS": ["shop.Order", "auth.User"],
}
```

The list is the only switch. Without it, or with an empty one, the sidebar has no menu and serves no search.
To turn mentions off again, take the setting out.

Each entry is an `"app_label.ModelName"`, whatever its case. The list is read when `AdminAgentServer` is built,
so restart the server after a change. An entry that could never offer a record raises `ImproperlyConfigured`
there, and the message names it:

- it names no installed model. An app label alone is not enough here, unlike in `MODEL_SCOPE`;
- its model is not registered with the admin site;
- its `ModelAdmin` has no `search_fields`.

The setting applies to every `AdminAgentServer` in the project.

## What a search covers

The menu searches as the model's own changelist does, with the `search_fields` and any `get_search_results` of
its `ModelAdmin`. It offers a record only when all of this holds for the person typing:

1. `MODEL_SCOPE` admits the model, if you set one;
2. the `ModelAdmin` grants them view permission on the model;
3. `ModelAdmin.get_queryset(request)` has the record;
4. `has_view_permission(request, obj)` allows the record itself.

A model they may not view is left out, and nothing says so.

The query ends at a space, so a person types one word of what they look for. Right after `@` the menu suggests
the first records in the admin's order, or the newest where neither the `ModelAdmin` nor the model sets one.
One search offers up to 10 records of each model and 50 in all, shared evenly when you list more than five
models. Each entry shows the record's name, which is its `__str__`, and the model.

If the search of one model raises, the menu still offers the records of the others. The error is logged with the
model's name.

!!! note "What a search costs"
    The menu searches while the person types, with one query for each listed model that they may view. Each reads
    at most 50 rows. List the models people talk about, not all of them. To limit how often one person
    searches, pass `AdminAgentServer(mentions_throttle=...)`, a django-ag-ui `Throttle`. A `__str__` that reads
    a related record costs a query for each entry in the menu, unless `get_queryset` selects it.

## What the agent gets

For each mention the agent is told the model, the primary key and the name:

```text
shop.Order, primary key 1042, named Order 1042 for Ada Lovelace
```

That is enough to call `shell.get_model_instance` for the rest, under the rules of every other tool. No field
of the record is sent on its own.

!!! warning "The name goes to the model provider as it is"
    `SHELL_FIELD_REDACTION` works on field names, and a `__str__` has none. If yours holds a value that must not
    reach the provider, do not list that model.

**An id that comes back from the browser is checked again**, on every run and as the person whose run it is.
If the record is gone, never existed, or is one they may not view, the agent is told "not found or not permitted"
in each case, so a forged id does not reveal whether a record exists.

The mention is kept with the message. After a reload the agent is told of the record again, with the name and the
permissions as they are then.

## Sources of your own

`AdminAgentServer(mentions=[...])` takes django-ag-ui `MentionSource`s, for anything that is not a record of a
listed model. The sidebar offers them beside the admin's records, and without `MENTION_MODELS` too:

```python title="urls.py"
from django_ag_ui import MentionMatch, MentionSource


def search_reports(request, query):
    return [
        MentionMatch(id=name, kind="report", label=name)
        for name in ("Daily", "Weekly")
        if query.lower() in name.lower()
    ]


def resolve_reports(request, refs):
    return {("report", name): f"the {name} report" for name in ("Daily", "Weekly")}


AdminAgentServer(
    mentions=[
        MentionSource(
            name="reports",
            trigger="#",
            label="Reports",
            kinds=("report",),
            search=search_reports,
            resolve=resolve_reports,
        )
    ]
)
```

Your `search` and `resolve` decide on their own what the request's user may see. With `MENTION_MODELS` set, the
trigger `@`, the name `records` and the kinds of the listed models (`shop.order`) are taken: a source of yours that uses
one of them is refused when the server is built. Give yours another character, or leave `MENTION_MODELS` out and
search the records in your own source.
