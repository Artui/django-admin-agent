# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.84.0] — 2026-12-31

### Changed

- **When the agent asks for a model the user may not view, it now reads the refusal and the run goes on.** Before, the
  run ended with an error, and the user did not learn why. This holds for the five tools that read a model
  (`get_model_instance`, `query_model`, `count_model`, `inspect_model_schema` and `inspect_modeladmin`), and for a path
  into a related model, such as `author__name`. What a user may read has not changed. A saved widget still answers
  `refused` to a viewer without the permission, and an MCP client gets the same answer as before.
- **The refusal is a `ModelNotReadableError`.** It is still a Django `PermissionDenied`, so code of yours that catches
  that keeps working. It is also pydantic-ai's `ToolFailed`.

### Upgrading

Nothing has to change. Check these if they apply to you:

- **The refusal's sentence now reaches the model and the chat, whatever `TOOL_FAILURE["INCLUDE_DETAIL"]` says.** It
  names the model or the path the agent asked for. It says the model is not registered, outside `MODEL_SCOPE` or
  without view permission, and not which.
- **A tool of your own that calls `authorized_model_admin` or `admin_queryset` no longer ends the run either**, also as
  the service of a spec or behind `mcp_server=`. `ToolFailureConfig(reraise=...)` does not bring that back. To end the
  run, catch the refusal and raise a plain `PermissionDenied`.
- **In the audit trail, the refusal's `error` starts with `ToolFailedError:`** instead of `PermissionDenied:`, and there
  is no second record for a failed run. Change a filter or an alert that looks for either.

## [0.83.0] — 2026-12-30

### Added

- **In the sidebar's chat about a saved widget, the agent can change the widget, once the person approves.** The
  widget keeps its place, its pins and who can see it, so nobody saves and pins a second one. The old one is not kept,
  which the card says. There is nothing to turn on, and `AdminWidgetPolicy` decides as before: the person who saved a
  personal widget, and anyone with the share permission for a shared one. **A shared widget that a colleague updated is
  the colleague's once it is taken back**, and its first author no longer sees it. The card says so first. For a card
  that is still there after the page is loaded again, give the mount a `conversation_store=` and a `run_store=`. See
  [Updating it from the chat](https://artui.github.io/django-admin-agent/saved-widgets/#updating-it-from-the-chat).
- **Three new options of django-ag-ui work on `AdminAgentServer`.** All are off until you use them:
  - `before_run=` refuses a run a person starts, with a response of yours, such as a `402`.
  - `headless_throttle=` limits the runs that nobody posted, such as those of routines. `throttle=` never counted them.
  - `unavailable_reason(request, connector)` on your connector policy stops a connector from being used, and says why.

### Changed

- **The floor is `django-ag-ui>=0.140.0`**, for the `[mcp]` and `[widgets]` extras too. `django-spec-agents>=0.74.0`
  stays. No migration is needed. Before you upgrade, check what your project has:
  - **A tool of your own called `update_widget`.** Rename it if a wrapped toolset, a function that returns a toolset or
    a capability holds it. Otherwise a chat about a widget ends with an error. One in the registry or in a plain
    `FunctionToolset` keeps the name, and the agent then cannot update widgets.
  - **A policy of your own for widgets.** Its `can_write` now also decides who may update a widget from the chat.
    `saved_by` becomes the person who approved.

  For the rest, read the
  [django-ag-ui changelog](https://github.com/Artui/django-ag-ui/blob/main/CHANGELOG.md), 0.140.0.
- **The vendored web component is still 0.83.0.** It already loads an updated widget again at its next refresh.

## [0.82.0] — 2026-12-30

### Added

- **The sidebar's routines list can say that a last run failed. Opt in: add an `outcome` method to the queue your
  model's `routine_sweep()` names.** The list then reads *Failed*, *Cancelled*, *Timed out* or *Waiting for an answer*,
  where each read *Finished*. Without the method it reads as before. *Waiting for an answer* also needs the model's
  `thread_waits`, and while that answers `True` the sweep skips the routine's next firing. See
  [Routines](https://artui.github.io/django-admin-agent/configuration/#routines), which links the
  method to copy. **If you translate the sidebar, `STRINGS` takes four new keys**: `routineLastFailed`,
  `routineLastCancelled`, `routineLastTimedOut` and `routineLastWaiting`.
- **A refused routine says why under the field at fault.** To word a refusal yourself, add `routineRefused:<code>` to
  `STRINGS`, such as `"routineRefused:name_too_long": "Keep the name to {limit} characters."`.

### Changed

- **The floors are `django-ag-ui>=0.139.0` and `django-spec-agents>=0.74.0`.** The `[mcp]` and `[widgets]` extras need
  the same django-ag-ui. No migration is needed. Before you upgrade, check what your project has:
  - **Saved connectors, with several processes on one run store.** Bring django-spec-agents 0.71.0 or newer to every
    process first. An older one fails to read a thread that waits on a connector's call.
  - **Code that reads or saves a stored conversation.** It holds one more message, of the type `ag_ui.saved_run`. Leave
    it in place. With a `step_store`, each run saves the conversation once more.
  - **A `RunStore` of your own** has to load a waiting call's `connector` as a `WaitingConnector`.
  - **Code that parses the output of `run_due_routines`.** Each line now ends with `N failed, N skipped`.
  - **Code that parses the audit log.** The lines of `LoggingAuditLogger` have `user=` and `clearance=` before
    `answered_by=`. A connector call its server refused starts with `ToolFailedError:`, not `ToolRetryError:`.
    The `error` of an MCP Apps view's failed call names the exception's class and where it was raised, not its message.
  - **A tool of your own called `update_widget`.** A grant, a list of names or `"all"` no longer answers it: a person is
    asked. To have it answered again, give it another name.
  - **A test that deletes a conversation inside Django's `TestCase`** sees its files go only under
    `captureOnCommitCallbacks(execute=True)`.
  - **An `AnswersServer` beside the sidebar.** Its `threads/<id>/events/` route is off by default.

  For the rest, read the changelogs of
  [django-ag-ui](https://github.com/Artui/django-ag-ui/blob/main/CHANGELOG.md), 0.135.0 to 0.139.0, and
  [django-spec-agents](https://github.com/Artui/django-spec-agents/blob/main/CHANGELOG.md), 0.70.0 to 0.74.0.
- **The vendored web component is 0.83.0.** The entries below come with it. The admin's own script needed no change for
  the releases from 0.79.0 to 0.83.0.
- **The `soft`, `ledger`, `classic` and `code` themes are redrawn.** Each has one shape for its buttons, fields and
  cards: `soft` is round and tinted, `ledger` square with capitals in monospace, `code` has small corners. If you set
  `THEME`, look at the sidebar after you upgrade.
- **On a touch screen the buttons are 44 pixels tall.** To keep a size for a mouse only, set
  `--ag-ui-control-size-sm`, `-md` or `-lg` inside `@media (pointer: fine)`.
- **A listener of yours on `ag-ui-feedback` has to read `withdrawn`.** It is `true` when the press took the rating back,
  so remove the stored rating then. One that ignores it stores a withdrawn rating as a new one.
- **A listener of yours on `ag-ui-link` now hears links in a drawn surface and in a saved widget too**, and a button
  that opens a URL. If it cancels every event, those open nothing: cancel only the URLs you open yourself.

### Fixed

- **The title on the header is readable in the light `classic` theme.** It was white on the admin's pale blue, at
  2.41:1. It is black now.

## [0.81.0] — 2026-12-29

### Added

- **A person can point the agent at a record: type `@` in the sidebar and pick it from a menu.** The agent is told the
  model, the primary key and the name, also after a reload. It is off until you list the models in the new setting
  `MENTION_MODELS`, for example `["shop.Order", "auth.User"]`. Each needs a `ModelAdmin` with `search_fields`;
  without one, `AdminAgentServer` raises `ImproperlyConfigured`. A person finds only records they may view in the admin, and each run checks the picked
  record again. See [Mentions](https://artui.github.io/django-admin-agent/mentions/).
- **`AdminAgentServer(mentions=[...])` now reaches the sidebar.** The server already took django-ag-ui
  `MentionSource`s, but the sidebar offered no menu for them. If your project passes some, the menu appears when you
  upgrade.

## [0.80.0] — 2026-12-28

### Added

- **Docs: how to let people share a stored skill from the sidebar, and take it back.** The editor
  (`SKILL_EDITOR`) already has the control. It shows once your skill policy defines `scope` and `place`, with a
  choice of scope on a new skill, and `name_taken` tells the person that a name is in use. A policy without them
  keeps the editor as it was. `SkillModelAdmin` has no share action: its docs now point to the editor. See
  [Sharing a skill from the editor](https://artui.github.io/django-admin-agent/configuration/#sharing-a-skill-from-the-editor).

## [0.79.0] — 2026-12-27

### Changed

- **The floors are `django-ag-ui>=0.134.0` and `django-spec-agents>=0.69.0`.** The `[mcp]` and `[widgets]` extras
  need the same django-ag-ui. Before you upgrade, check what your project has:
  - **A routine model needs a migration written by hand.** `principal` is now `requester`, `actor` is new, and
    `can_run` takes `(chain, routine)`. A model for named agents or work items needs a migration too. See the
    [django-spec-agents changelog](https://github.com/Artui/django-spec-agents/blob/main/CHANGELOG.md), 0.59.0 and
    0.60.0.
  - **Your own calls to `update_skill`, `enable_skill` and `disable_skill`** should go on with the row they return.
    They raise `DoesNotExist` when the row was deleted.
  - **A saved connector refuses a change of its `url` or `shared_credential`.**
  - **A run log now holds a copy of its conversation.** If you set a `run_store`, schedule
    `agent_store_prune_run_logs`.

  - **Some names are now reserved in a spec you give to `service_specs=`.** A field of its Validator called `request`
    or `view`, and a parameter, filter, context argument or seed called `impersonator`, are refused. Rename them.
  - **A test of yours that patches a module of either package** may need the module's new path.

  For the rest, read the changelogs of
  [django-ag-ui](https://github.com/Artui/django-ag-ui/blob/main/CHANGELOG.md), 0.115.0 to 0.134.0, and
  [django-spec-agents](https://github.com/Artui/django-spec-agents/blob/main/CHANGELOG.md), 0.53.0 to 0.69.0.
- **The vendored web component is 0.78.0.** The entries below come with it. The admin itself needed no change for
  the releases from 0.53.0 to 0.78.0.
- **The question the sidebar asks before it changes the page lists the arguments**, each under its own label, and
  View raw shows the exact call. 0.78.0 of this package still showed them as JSON, and said so. The question a saved
  widget asks before an action does the same. If a script of yours sets `formatToolPayload`, it is now asked about
  these cards too, with `asked: true`. See
  [Destructive confirmation](https://artui.github.io/django-admin-agent/tools/#destructive-confirmation).
- **A card that asks a question no longer takes the keyboard focus**, so a second Enter after sending a message does
  not approve it.
- **A saved widget has a Delete button only for those who may delete it.** Everyone had the button, and was refused
  after pressing it.
- **A shared widget has the word "Shared" beside its title.** Set `sharedMark` to an empty string in
  `SAVED_WIDGETS_STRINGS` to take it off, or put your own mark there. See
  [Sharing a widget later](https://artui.github.io/django-admin-agent/saved-widgets/#sharing-a-widget-later).
- **Buttons have three common heights, 24, 30 and 36 pixels**, and icons replace the characters some of them had. A
  `::part()` rule of yours that made a button shorter with `padding` now needs `min-height` as well, or set
  `--ag-ui-control-size-sm`, `-md` or `-lg`. If your `--ag-ui-accent` is a gradient, set `--ag-ui-on-accent` too. If your
  `--ag-ui-danger` is light or a gradient, set `--ag-ui-on-danger`.
- **A browser test of yours that finds an element by its whole `part`**, as `[part="confirm-args"]`, needs
  `[part~="confirm-args"]`. `::part()` rules are not affected.
- **Dates and numbers follow the `lang` of the page.**
- **`STRINGS` takes new keys**, in English until you set them:
  - for the questions and their arguments, `announceAwaitingAnswer`, `approvalToolAsks`, `toolPayloadEmptyList`,
    `toolPayloadEmptyObject` and `toolPayloadEmptyText`;
  - for signing out of a shared connector, `connectorSignOutPrompt` and `connectorSignOutShared`;
  - for sharing a skill, `skillShare`, `skillShareAgent`, `skillShareCheck`, `skillShareFailed`, `skillSharePrompt`,
    `skillShareWho`, `skillShared`, `skillSharing`, `skillUnshare`, `skillUnshareFailed`, `skillUnsharePrompt`,
    `skillUnshareWho`, `skillUnshared`, `skillUnsharing` and `skillMoveUnsaved`.
- **`SAVED_WIDGETS_STRINGS` takes new keys**, in English until you set them:
  - for sharing, `sharedMark`, `shareFrozenPath` and `saveFrozenPath`;
  - for the arguments of a question, `toolPayloadEmpty`, `toolPayloadEmptyList`, `toolPayloadEmptyObject`,
    `toolPayloadEmptyText`, `toolPayloadFields`, `toolPayloadHideRaw`, `toolPayloadItemOf`, `toolPayloadItems`,
    `toolPayloadNo`, `toolPayloadViewRaw` and `toolPayloadYes`. `STRINGS` has keys of the same names for the
    sidebar, so a translated site sets both.

  Keep `{name}`, `{count}` and `{index}` where the English has them.

### Fixed

- **A skill that someone deletes while it is being saved is an error on the form.** With the new floor,
  `SkillModelAdmin` would have answered it with a server error.
- **View raw can be read in the admin's colours**, on every question, in the sidebar and in a list of saved widgets, and
  on a tool card under `quiet`, `soft` and `ledger`. It was drawn in the admin's accent, which is too close to the
  background as text.
- **More of what the sidebar writes in the accent can be read**, in light and dark: *1 waiting for you*, *New chat* in the
  conversation list, the commands of the `/` menu and its way to the skill editor, *Undo* on a moved panel, *Details*
  on a tool card, and the links of an answer under `soft` and `ledger`. They were 1.7:1 to 3.4:1, and are 4.5:1 or
  more. The stylesheet sets `--ag-ui-accent-ink` for it, made from `--ag-ui-accent`, so a project that sets its own
  accent has a readable one too. Set the token to choose the colour yourself. Buttons filled with the accent keep it.

  Under `classic` and `code` the links of an answer, the name on a tool card and its View raw can still be in the
  accent itself, as low as 1.6:1 with the admin's colours.

## [0.78.0] — 2026-12-23

### Added

- **A list of saved widgets has a Print all button, on by default.** It prints every widget the list shows as
  one report, or saves it as one PDF. To have none, override `django_admin_agent/widgets.html` and add
  `data-print-all-button="false"` to its `<ag-ui-widgets>`; `data-print-button="false"` takes off only the
  Print button of each widget. See
  [Printing and retrying](https://artui.github.io/django-admin-agent/saved-widgets/#printing-and-retrying).

### Changed

- **The vendored web component is 0.52.0.** The entries here come with it.
- **A tool call's nested arguments can be read in the chat.** The filter of a query was drawn as "Fields (2)".
  Now it is a labelled group, with each lookup and its value, and a list shows its items. This is also what a
  person reads before they approve a call that `TOOL_GUARD` holds. For a tool of your own, titles and choice
  labels inside a nested argument need django-spec-agents 0.54.0 or later. The question the sidebar asks before
  it changes the page still shows the arguments as JSON. See
  [Tools](https://artui.github.io/django-admin-agent/tools/#shell-orm-queries-read-only).
- **A saved widget keeps Pin beside its title, and its other buttons are in a row under it.** For the earlier
  layout, override `django_admin_agent/widgets.html` and add
  `data-header-buttons="pin refresh print chat-about share delete"` to its `<ag-ui-widgets>`. If your CSS styles
  the row of buttons with `::part(header)`, add `::part(footer)`.
- **If a script of yours gives the list a chart component**, through its `catalog`, each widget with a chart has
  an Export button, for CSV or TSV. `data-export-button="false"` on the `<ag-ui-widgets>` takes it off. Without
  such a script there is no Export button.
- **A list of saved widgets that gets no answer tries again by itself**, up to four times, as each widget in it
  does. If the viewer's session has ended, the list says so.
- **`SAVED_WIDGETS_STRINGS` takes new keys**, in English until you set them: `printAll`, `report`,
  `reportPinned`, `notReady`, `listRetrying` and `listSignInExpired`. `STRINGS` takes `toolPayloadItemOf`; keep
  `{index}` and `{count}` in it.

### Fixed

- **The `/` menu shows which row Enter takes.** The active row had no background of its own. It is drawn with
  `--ag-ui-hover`; if you coloured it through `--ag-ui-assistant-bg`, set that instead.
- **Enter no longer sends a message while an input method is composing**, as when writing Japanese or Chinese.
- **The choices in the Save as a widget form are level with their buttons.**

## [0.77.0] — 2026-12-23

### Added

- **A saved widget can be shared after it was made, and taken back.** Each widget in a list has a **Share**
  button, or **Stop sharing**, where the person may move it: sharing takes the `share_<model>` permission, and
  so does taking back, whoever saved it. It is on by default. To have none, override
  `django_admin_agent/widgets.html` and add `data-share-button="false"` to its `<ag-ui-widgets>`. A shared
  widget is listed for the others, not pinned. See
  [Sharing a widget later](https://artui.github.io/django-admin-agent/saved-widgets/#sharing-a-widget-later).
- **`AdminWidgetPolicy.keeps_viewer`** refuses to take back a widget whose saver's account was deleted, since
  nobody would see it as a personal one. Such a widget has no Stop sharing button, and can still be deleted.
- **A running sub-agent can be stopped from its row in the chat**, and the agent goes on. It needs a
  delegation that django-ag-ui observes, a `run_store` and the chat-history drawer; there is nothing to turn
  on. If you hide the task controls because your server has no `run_store`, hide `tool-group-stop` too. See
  [Delegated tasks](https://artui.github.io/django-admin-agent/configuration/#delegated-tasks).

### Changed

- **The floors are `django-ag-ui>=0.114.0` and `django-spec-agents>=0.52.0`**, the first with sharing and with
  the stop. **If you use `django_spec_agents.contrib.store`, run `migrate`**: django-spec-agents 0.52.0 adds
  migration `0015_widget_attachment`, and deleting an uploaded file fails without it.
- **The vendored web component is 0.50.0.** The entries below come with it.
- **`SAVED_WIDGETS_STRINGS` takes new keys**, in English until you set them: `share`, `sharePrompt`,
  `shareWho`, `shareCheck`, `shareSnapshot`, `sharing`, `shared`, `shareForbidden`, `shareFailed`,
  `shareCancel`, `shareGone`, `unshare`, `unsharePrompt`, `unshareWho`, `unsharing`, `unshared`,
  `unshareForbidden` and `unshareFailed`. `STRINGS` takes `subAgentStop` and `subAgentControlStopping`.
- **A question written on several lines is drawn on several lines** in the approval and confirmation cards.
- **The back and add buttons of the Skills, Routines and Connectors panels take the panel's ink.** If you set
  `--ag-ui-header-fg` to colour them, style their parts instead: `back-button`, `new-skill-button`,
  `new-routine-button` and `new-connector-button`.

## [0.76.0] — 2026-12-22

### Added

- **Each saved widget has a Print button, on by default.** It opens the browser's print dialog, or its PDF,
  with that widget alone, dark on white in either theme. To have none, override
  `django_admin_agent/widgets.html` and add `data-print-button="false"` to its `<ag-ui-widgets>`. It sends
  no request, so `AdminWidgetPolicy` does not decide it. See
  [Printing and retrying](https://artui.github.io/django-admin-agent/saved-widgets/#printing-and-retrying).

### Changed

- **The vendored web component is 0.49.0.** The entries below come with it.
- **A widget tries again by itself when the server does not answer.** A load or a refresh that gets no
  answer, a 502, 503 or 504 is sent up to four more times. A script of yours that listens to
  `ag-ui-widget-error` can hear it up to five times where it heard it once.
- **A widget whose viewer's session has ended says that the sign-in expired**, where it said they may not
  see it. If you put words for that into `forbidden`, move them to `signInExpired` and
  `refreshSignInExpired`.
- **`SAVED_WIDGETS_STRINGS` takes seven new keys**, in English until you set them: `print`, `readAt`,
  `printedAt`, `retrying`, `refreshRetrying`, `signInExpired` and `refreshSignInExpired`. Keep `{time}` in
  `readAt` and `printedAt`.
- **A child session's report in the chat is drawn as formatted text**, and a long one is cut behind
  **Show more**. `childReportMore` and `childReportLess` in `STRINGS` change the words. The links
  in and under the report take the text's colour, as the admin's accent is too faint to read there.
- **A file a model makes shows in the chat** if your project turns django-ag-ui's `PRESERVE_FILE_DATA` on
  (it is off by default). With a `Content-Security-Policy`, a picture then needs `data:` in `img-src`.
  `STRINGS` takes its words: `modelFileImage`, `modelFileDownload`, `modelFileDownloadLabel`,
  `modelFileUploaded`, `modelFileRemoved` and `modelFileUnreadable`.
- **The Pin button is centred on its label.**
- **Two features of the component are not turned on.** Charts in a saved widget (`chartComponent()`) are not
  offered to the agent, and the sidebar has no menu for mentioning a record in a message.

### Fixed

- **The documented model ID is one the Claude API serves.** The README and the docs now use
  `anthropic:claude-sonnet-5-6`. `anthropic:claude-sonnet-4.6` is not an Anthropic ID (theirs is
  hyphenated) and Pydantic-AI sends it as written.

## [0.75.0] — 2026-12-21

### Added

- **Chat about a saved widget.** Each widget that `{% django_admin_agent_widgets %}` lists has a **Chat about
  this** button. It opens the sidebar with a chip that names the widget, and the agent can then read that
  widget as the person asking may see it. A widget they may not see is refused. The button is there only when
  the sidebar on the page belongs to the same mount as the list. There is nothing to turn on. `chatAbout` in
  `SAVED_WIDGETS_STRINGS` changes its words, and one CSS rule hides it. Under Unfold the home page needs the
  sidebar's tag as well. See
  [Asking the chat about a widget](https://artui.github.io/django-admin-agent/saved-widgets/#asking-the-chat-about-a-widget).
- **Each widget in a list has a Delete button, on by default.** It asks first, and says so when the widget
  is shared. `AdminWidgetPolicy` decides who may delete: the person who saved a personal widget, and someone
  with the share permission for a shared one. Anyone else sees the button too, and is told they may not. To
  have none, override `django_admin_agent/widgets.html` and add `data-delete-button="false"` to its
  `<ag-ui-widgets>`. If you translate `SAVED_WIDGETS_STRINGS`, the new keys are `delete`, `deletePrompt`,
  `deleteShared`, `deleteCancel`, `deleting`, `deleteForbidden`, `deleteFailed` and `deleted`. See
  [Where a person pins a widget](https://artui.github.io/django-admin-agent/saved-widgets/#where-a-person-pins-a-widget).
- **One line brings drawings back after a reload.** With a `conversation_store=`, a reloaded sidebar showed
  the messages without what the agent drew. Pass
  `AdminAgentServer(thread_activity_source=DrawnSurfaces(DefaultStepStore))`, with the same step store as
  `step_store=`, and each drawing comes back and can be saved. A forked conversation keeps the drawings made
  before the fork. If you wrote a source of your own for this, you can drop it. See
  [After a reload](https://artui.github.io/django-admin-agent/saved-widgets/#after-a-reload).
- **The agent can write a staff user's routines when you allow it.** With `routine_model=`, pass
  `AdminAgentServer(routine_authoring=True)`. Each write asks the person first, and it is off by default. See
  [Routines](https://artui.github.io/django-admin-agent/configuration/#routines).

### Changed

- **A long form no longer crowds out the rest of what the agent reads.** The sidebar sends the agent a map
  of the page's fields and buttons with each message. With `SAVED_WIDGETS` on, a form of about 100 fields
  passed django-ag-ui's default limit, and the agent read a cut list of components and not the name of the
  page. The map now stops at 6,000 characters with `SAVED_WIDGETS` on and at 18,000 without it. Past that it
  keeps the first fields and buttons, cuts very long labels, says how many it left out, and names the tools
  that read them all. A smaller page sends what it sent before. If you raised `RUN_CONTEXT` `MAX_CHARS` only
  for long forms, you can remove it: the map stops at the same size either way.
- **The floors are `django-ag-ui>=0.113.0` (the base dependency and the `[mcp]` and `[widgets]` extras) and
  `django-spec-agents>=0.51.0`.** What a project notices, with no change of its own:
    - `DjangoSessionConversationStore` keeps a conversation's new name. The next save used to drop it.
    - With that store, an existing conversation that starts with a command such as `/weekly-recap` is now
      titled `Weekly recap`. `DefaultConversationStore` keeps the titles it has stored.
    - A conversation's preview is the latest text the person or the assistant wrote, never a tool's raw data.
    - If you pass `capabilities=` that wrap the agent's tools, a saved widget now follows them. A tool they
      hide or hold for approval is refused when the widget refreshes.
    - A client of your own that forks a conversation must send a new `threadId`. The sidebar already does.
    - `[mcp]` needs django-spec-mcp 0.22.0 and django-service-specs 0.45.0 through them. Read their
      changelogs before you upgrade.
- **The vendored web component is 0.47.0, up from 0.45.0.** Of what 0.46.0 and 0.47.0 let a page turn on,
  nothing is owed here: Delete, above, arrives on its own, and the rest needs no setting. What else changes:
    - The Routines view shows each routine's question and its next run in the viewer's own time. It follows a
      run that is under way, and its form offers only the tools that ask a person first. If you translate
      `STRINGS`, the new keys that show are `routineNextYours` and `routineSettled`.
    - Pin, Unpin and Delete count only the server's `204` as done, which this package's routes answer.
    - A widget that could not run one of the page's own tools says which in the browser console.
    - Sharing a widget from the list, mentions, and stopping one sub-agent are named in the component's
      contract only. It has no controls for them yet. Nor does it offer to delete a routine here, since
      django-ag-ui does not yet say who may.

## [0.74.0] — 2026-12-15

### Security

- **Three kinds of project will see the agent refused where it was answered before**, when it reads one
  model through another:
    - The related model is not registered with the admin site, or is edited only as an inline. The run ends,
      for superusers too. Register it. If its `ModelAdmin` returns `False` from `has_module_permission`, it
      stays off the admin's home page.
    - Its admin's `get_queryset` shows each person their own rows. The agent is told to query that model on
      its own, which works.
    - Its default manager filters, as soft delete does. The same holds, and superusers are refused too.

  To keep such a value in one call, annotate it in `get_queryset` of the admin that is asked. See
  [the permission gate](https://artui.github.io/django-admin-agent/configuration/#the-permission-gate-what-the-agent-may-read).
- **The model tools check every model a path reaches, not only the one the call names.** This holds
  for `query_model`, `get_model_instance` and `count_model`, in `fields`, `filter`, `exclude` and
  `order_by`, and for saved widgets that read through them. A related model must be registered with the
  admin site, inside `MODEL_SCOPE`, and viewable by the acting user. Otherwise the call is refused as if
  it had named that model, and the run ends. A path through a model that is unregistered or out of scope
  is refused for superusers too. Releases from 0.28.0 checked only the model the call names.
- **A path into a model whose admin hides rows from the user is refused.** A join does not respect
  `ModelAdmin.get_queryset`, so where that queryset filters, slices or is otherwise not the whole table,
  the call fails and the run goes on. The log says which model it was.
- **`filter` and `exclude` take lookups alone, and `fields` takes names alone.** Newer Django releases refuse
  the rest themselves. The tools now do so on every supported Django.

### Added

- **The sidebar can offer to save what the agent draws.** Set `DJANGO_ADMIN_AGENT["SAVED_WIDGETS"] = True`
  on a mount that has `widgets=`, and each drawn surface gets a "Save as a widget" button. It is off by
  default, and the sidebar's HTML is then unchanged. `DJANGO_AG_UI["A2UI"]` must be on as well, and does
  not turn this on. When on, each admin page loads 57 KB more, gzipped, and each chat request carries
  12,143 characters more. A form of about 100 fields then passes the server's limit of 20,000: see
  [What it costs](https://artui.github.io/django-admin-agent/saved-widgets/#what-it-costs). With a
  `conversation_store=`, a reload does not bring a drawing back, so save it first.
- **A template tag lists saved widgets on an admin page.** `{% django_admin_agent_widgets %}` shows the
  widgets a person pinned, and `pinned=False` all they may see. `namespace=` picks the mount, as for the
  sidebar. It renders nothing for someone who is not active staff, while `SAVED_WIDGETS` is off, or on a
  mount without `widgets=`. Only a page with the tag loads its files, 62 KB gzipped, and it does not need
  the sidebar. See
  [Showing widgets on an admin page](https://artui.github.io/django-admin-agent/saved-widgets/#showing-widgets-on-an-admin-page),
  with templates for Django's admin and for Unfold.
- **Images from other sites are blocked in a drawn surface and in the list**, since the address of an image can carry data
  out of the admin with no click.
- **`SAVED_WIDGETS_STRINGS`** replaces the words of the saved-widget controls, in the chat and in the list.
- **A live widget can read through the admin's own tools.** `AdminAgentServer(widgets=WidgetMount(...))`
  now adds this package's `shell.*` and `introspect.*` tools to the mount's `read_only_tools`, beside
  the names you give. Before, saving a live widget over `query_model` was a `400` unless you named the
  tool yourself. A tool is added because it is this package's own function, so a tool of yours that is
  called `query_model` is not. With `TOOL_GUARD` on, a tool it holds for approval still does not refresh.
- **`AdminWidgetPolicy` says who sees and writes saved widgets.** Return `AdminWidgetPolicy(cls)` from
  your widget model's `widget_policy()`. A personal widget belongs to the person who saved it. All staff
  see a shared one, and saving or deleting it takes the `share_<model name>` permission, which you declare
  in the model's `Meta.permissions`. Until you grant it, only superusers share. Nobody shares a snapshot,
  since it shows the saver's own data past every admin permission.
- **A `[widgets]` extra** installs what saved widgets need: what draws a surface, and the step store a
  widget is saved from.

### Changed

- **`order_by` a relation's name needs permission on the related model**, because Django sorts by that
  model's own ordering, and on every model that ordering names. Order by the column, `author_id`, to sort
  by the id. Where such an ordering holds a subquery, a condition or raw SQL, sorting by it is refused, for
  superusers too. A foreign key as the last step of a path still reads, and so do a parent model's fields and
  the annotations your `get_queryset` adds.
- **A many-to-many field needs permission on the related model, and an admin there that shows every row**,
  also as the last step of a path, where it gives the related ids. One with a `through` model of its own needs
  the same of that model.
- **The vendored web component is 0.45.0, up from 0.43.1.** It brings two files for saved widgets, which a
  page loads only when it needs them, and a `NOTICE` for what they embed. The chat's files are built from
  zod 4.6, which closes GHSA-mrhx-c7xc-m3w5: a large array that failed an event check could exhaust the
  tab's memory. They grow by about 31 KB before compression.
- **The floors are `django-ag-ui>=0.111.0` (the base dependency and the `[mcp]` extra) and
  `django-spec-agents>=0.49.0`.** A save sent twice now makes one widget. `[mcp]` needs django-spec-mcp
  0.20.0 through them.
- **A project that compacts must change its settings before it installs `[widgets]`.** The extra brings
  pydantic-ai-harness 0.81, where `max_messages`, `max_tokens` and `max_fraction` on a compaction strategy
  raise a `TypeError` while the server is built. Move the limit to pydantic-ai's `CompactionThreshold`. See
  [Upgrading a project that compacts](https://artui.github.io/django-admin-agent/saved-widgets/#upgrading-a-project-that-compacts).

### Documentation

- **A Saved widgets page** covers what you add, who sees and may do what, and why not to register the
  widget model in the admin.
- **Installation** says to wait for the sidebar before calling `enableCharts(["tool"])` when `SAVED_WIDGETS`
  is on, and **Admin wiring** lists the new context values.
- **The README opens with what the package does and a recording of it.** The feature list follows the quick start.

## [0.73.0] — 2026-12-15

### Changed

- **Fork and Resume on an earlier run no longer remove the later turns from the stored
  conversation.** The vendored web component is 0.43.1, up from 0.40.0. A fork now opens a
  conversation of its own, with its own entry in the history drawer, and the one it came from
  keeps every turn; Resume is offered on the newest run of the conversation on screen and on no
  other, and the index is asked again when it is pressed. The sidebar's scripts read neither
  `chat.threadId` nor the `ag-ui-thread` event, so no host script of this package follows the
  new thread; a project script that did must follow `ag-ui-thread`, whose reason is now also
  `fork`. A project that translates `DJANGO_ADMIN_AGENT["STRINGS"]` has two more strings to
  translate, `resumeUnavailable` and `conversationNotLoaded`. A resumed or forked run that calls
  a page tool or asks for an approval now gets its answer, where it used to fail and lose the
  turn.
- **The floors are `django-ag-ui>=0.109.0` (the base dependency and the `[mcp]` extra) and
  `django-spec-agents>=0.48.0`.** The first is what a resume or a fork needs to leave a stored
  thread whole: a resume or a fork now writes the client's inline files back to the stored
  thread (a run recorded before the upgrade has no digest of the files it was sent, so its
  images are still lost), two replies with the same text no longer cost the thread a turn, and a
  chat that reconnects mid-run keeps which model wrote each message.
- **If you use `django_spec_agents.contrib.store`, django-spec-agents 0.46.0 is breaking, and
  this release is the first to require it.** `StoredConversation.messages` is gone: each message
  is a `StoredMessage` row, and `DefaultConversationStore` writes only from the first message that
  changed. Migrations 0012 to 0014 copy every stored thread into rows and then drop the column.
  **Stop every process on the old version before you run `migrate`**: what an old process saves
  while the migrations run can be lost. `migrate django_spec_agents_store 0011` goes back. Code
  that read the column calls the store's `load`, or reads `conversation.message_rows` in
  `position` order. `DefaultStepStore` now keeps only a run's newest snapshot, which a resume or a
  fork reads as before; if you read `StoredSnapshot` rows as a history, copy them before you
  upgrade, and `agent_store_prune_snapshots` (with `--dry-run`) deletes the ones earlier releases
  left. `jsonata-python` is a new dependency of django-spec-agents, installed with it. A
  `conversation_store` that is not the default one is unaffected: the `ConversationStore`
  protocol and `ModelConversationStore` are unchanged. Back up and read
  [Upgrading to 0.46](https://artui.github.io/django-spec-agents/storage/#upgrading-to-046) first:
  the copy needs room for a second copy of the transcripts, and 0013 stops on a malformed row.
- **Every other change in django-ag-ui 0.101.0 to 0.109.0 and django-spec-agents 0.39.0 to
  0.48.0 asks something of a host only through a feature it opts into, or through one of these.**
  - Two mounts over one `StoredConversation` table that admit the same user listed each other's
    threads: give each mount on a default store its own `scope`
    (`DefaultConversationStore(scope=...)`). Migration `0011_conversation_scope` adds the nullable
    column; a store with no scope keeps reading and writing the rows it had. One sidebar needs
    nothing.
  - A project with `[specs]` or `[mcp]` resolves `django-service-specs>=0.43.0`, which
    django-spec-agents now floors. The leaf module
    `django_spec_agents.spec_tools.types.agent_transport` is gone, and `AGENT_TRANSPORT` is
    `django_spec_agents.types.agent_transport`, still exported from `spec_tools`; nothing here
    imports it.
  - Saved widgets (`AGUIServer(widgets=WidgetMount(...))`, `AbstractWidget`) and
    `AnswersServer` are not mounted by `AdminAgentServer`. A project that passes `widgets=`, with
    a widget model made on django-spec-agents 0.46 or earlier, runs `makemigrations` and
    `migrate` for the new `actions` column, and checks a `can_write` that reads what a widget
    holds against django-ag-ui 0.108.0's note.
  - The capabilities document gains `maxContextChars`, which the sidebar does not read.
- **The host opt-in pass over 0.41.0 to 0.43.1, each entry checked; nothing is owed:**
  - `registerA2ui` and its `catalog` (0.41.0, 0.43.0's save control and `data-widgets-url`): the
    sidebar never calls `registerA2ui`, so there is no A2UI catalog to post or to save. Saved
    widgets stay off and offering them is not part of this release;
  - the `maxContextChars` warning (0.41.0): it needs `data-capabilities-url`, which the sidebar
    does not set, and a catalog the sidebar does not post;
  - fork and resume (0.42.0), covered above: `CheckpointMenu.setRuns` is driven by the chat, not
    by a host script here, and `AgUiClient`'s `followUp` and `notLoadedMessage` are not used. The
    one thing asked of a host that sets `data-runs-url` is the next entry;
  - `<ag-ui-widget>`, `<ag-ui-widgets>`, `defineWidget()`, `ClientTool.refreshable` and
    `SurfaceScope.gate` (0.43.0): none is imported or set. The tools the sidebar registers are not
    `refreshable`, so none can be called by a saved widget;
  - the inbox, threads and answer elements drawing at 14px without `--ag-ui-font` (0.43.0): the
    sidebar's stylesheet sets `--ag-ui-font`, and none of the three is placed by this package;
  - the demo hosting, the bundle size ceiling, the pin, link, inbox footer and threads row
    styling, and everything in 0.43.1: nothing for a host.

### Fixed

- **The sidebar sets `data-runs-url` only when it sets `data-threads-url`.** Web component
  0.42.0 asks a host that sets the runs URL to set the threads URL as well, because a fork opens a
  conversation of its own and without the thread index shows, and later sends, only what was
  said since the fork. `AdminAgentServer(step_store=...)` without a `conversation_store` mounts the
  run index and not the thread index, so the sidebar used to set one without the other. It now
  leaves `data-runs-url` out then, and the checkpoint panel stays off; `resume/` and `fork/` are
  still mounted. Add a `conversation_store` to get the panel back.

## [0.72.0] — 2026-12-11

### Changed

- **The vendored web component is 0.40.0, up from 0.28.0, and is now a file set.** Since
  0.39.0 `agents-web-components.bundle.js` carries the chat element alone and imports its
  chunks from `agents-web-components.chunks/` beside it; every other export, and the version
  string, moved to `agents-web-components.root.bundle.js`. The sidebar's scripts import their
  helpers (`createChatSurfaceTools`, `BAR_HEIGHT_EVENT`, the `X_*_KEY` names and the DOM
  drivers) from the root file, and `make vendor-bundle-release` and `vendor-bundle-verify`
  copy and compare the whole set: the entry, the root file, every chunk (a chunk left from an
  older pin fails the verify) and the MCP Apps entry. The `sourceMappingURL` line is stripped
  from each file, so `collectstatic` under `ManifestStaticFilesStorage` collects the set with
  and without `support_js_module_import_aggregation`; a test runs both. `collectstatic` serves
  the folder, so a project changes nothing; a project script that imported a helper from
  `agents-web-components.bundle.js` imports it from `agents-web-components.root.bundle.js`. The
  skill editor and routines panels, the upload tray, the mic, the chart renderer and the skill
  chips now load on first use, so a project script that reads one right after the page loads
  waits for it.
- **No floor moves.** The re-vendored component asks nothing new of the server on any path
  the sidebar runs, so django-ag-ui stays at `>=0.100.0`. The development lock now resolves
  the newest family releases (django-ag-ui 0.105.0, django-spec-agents 0.42.0,
  django-service-specs 0.43.0), and both ends of the window pass. From django-ag-ui 0.101.0
  `AdminAgentServer().urls` also mounts django-ag-ui's `capabilities/` route.
- **The host opt-in pass over 0.29.0 to 0.40.0, each entry checked; nothing is owed:**
  - the capabilities document (`data-capabilities-url`): the sidebar renders each surface's
    attribute only when the server mounts it, which already says what the document would, and
    django-ag-ui serves `capabilities/` from 0.101.0, above this package's `>=0.100.0` floor,
    where the document would hide every optional surface;
  - message actions: the sidebar already passes `MESSAGE_ACTIONS` as `data-message-actions`;
    host buttons in the row (`messageActions`) and `<ag-ui-answer>`'s row need actions a
    project defines, and the answer element is not vendored here;
  - the bottom sheet (`data-small-viewport="sheet"`, its detents, `data-sheet-undimmed`,
    `collapse-to="peek"`) and its dimming recipe, `data-sheet-backdrop` included: the sidebar
    never sets `data-small-viewport`, so no sheet draws and the backdrop never shows;
  - `maxlength`: django-ag-ui caps no message length, so there is no limit to mirror;
  - link routing (`ag-ui-link`): a link in an answer keeps opening in a new tab, because an
    admin change form left in place would lose its unsaved edits;
  - `data-stall-seconds`: the limit has to outlast a project's slowest tool, so it is the
    project's to choose; the attribute is read per run, so a project script may set it on
    `ag-ui-chat#django-admin-agent`;
  - a refused run sent once more on `401` (`data-retry-unauthorized-run`): the sidebar
    authenticates by the admin session, not by headers it could refresh;
  - `formatRunError`, the `pending`, `subtitle`, avatar and theme-icon slots,
    `data-answer-note`, `renderMessageFooter`, `focusComposer()` and `data-autofocus`,
    `MemoryStore` and the activity renderer's `dispose`: presentation and storage hooks the
    sidebar has no use for;
  - the chat's own methods (`stop()`, `renameThread`, `draft`, `starters`, `scrollToLatest`)
    and `chat.focus()` now focusing the composer: the sidebar's scripts call none of them;
  - a server tool's list result drawn as titled rows: drawn from the `data-tools-url`
    catalog the sidebar already passes, with nothing to set;
  - the ui strings added in these releases (`composerCount`, `composerTooLong`,
    `runErrorStalled`, `sheetHandle` and others) show only behind the opt-ins above. A failed
    run now draws an icon beside its words rather than a leading emoji; the sidebar's
    stylesheet matched neither.

### Fixed

- **With `support_js_module_import_aggregation` on Django 6.1, the sidebar loads one copy of
  the component.** A comment at the top of `admin_agent.js` started Django's import match, so
  the bootstrap kept importing the unhashed chat entry while `admin_tools.js` imported hashed
  files, and the page loaded shared code twice. The comment is reworded, and a test now
  collects the set in that mode and requires every relative import to name a hashed file.

## [0.71.0] — 2026-12-09

### Changed

- **A failed save names the field of each error.** The result a navigating tool resumes with
  (`submit_form`'s, after the page reloads) listed its `errors` as bare messages, so on a form
  with two invalid fields the agent read two messages and could not tell which field each
  belonged to. Each error is now `{"field": ..., "message": ...}`, in page order: `field` is
  the name the form tools take as `#id_<name>`, an inline row's with its prefix (such as
  `books-0-title`), and `null` for an error about the whole form, an inline row or the formset.
  It names the first control in the error's field box (its `.fieldBox`, row or cell) whose
  `#id_<name>` exists, so the name always resolves, on every supported Django and under
  Unfold. A widget split over several inputs (a date and a time) is named by its first. This is a
  value the model reads: the bundled `admin-change-form` guide says the new shape, and a guide
  or `instructions=` of your own that quoted `errors` as a list of strings should say
  `{field, message}` instead.

### Fixed

- **Under Django Unfold, errors Unfold renders in its own markup reach the landed result.**
  Only Django's `.errorlist` was read, and Unfold renders many errors without one: a field
  error as a bare list through its `form_errors.html` helper (a `list_editable` cell on the
  changelist, the password change page, an action's dialog) or as bare text in a tabular
  inline cell, and every non-field error (the form's, an inline row's, an inline formset's)
  as a `messages/error.html` note. A save that failed only on such an error landed with
  `errors: []`, which the `admin-change-form` guide reads as saved. All now appear, in page
  order and by the same rule: a cell's error is named (`form-0-email`, `books-0-title`), an
  error in Unfold's own field box (the password and dialog forms) and every non-field note
  have `field: null`, and errors Unfold runs together in one box or note come back one
  each. Unfold's "Please correct the errors below." summary is still left out, as Django's
  is, and so is an error-level flash message, which Unfold renders as the same note.

## [0.70.0] — 2026-12-08

### Added

- **The sidebar ships guides for the admin's own pages.** Two bundled guides, offered through
  django-ag-ui's `guides=` and auto-loaded on the page they describe: `admin-changelist` on
  `*.*.changelist` and `admin-change-form` on `*.*.add` and `*.*.change`, the route ids
  `build_route_map()` names and the sidebar sends as the `place` entry's `route_id`. Each says
  to read the page with its state tool first, to prefer the typed admin tools over the generic
  DOM ones, and that a save, a filter or a bulk action reloads the page, so the landed page
  (and a save's validation errors) is read before the next step. Before, `AdminAgentServer`
  added no instructions of its own and each host wrote these into its prompt.
  `AdminAgentServer` gains `guides=` (yours, first, a guide named as a bundled one replacing
  it), `bundled_guides=` (`False` offers yours only) and `guide_client_tools=` (counted beside
  the browser tools the sidebar registers, which `check_guides()` now sees). `bundled_guides()`
  is exported for a host that changes one; it raises `ImproperlyConfigured` when the package
  carries none, so a packaging slip fails at startup instead of shipping no guides.
  `AdminAgentServer` reads them when built, so it is constructed once the app registry is
  ready, as `urls.py` is. A guide is withheld from a run that lacks a tool it
  names. A host already carrying these rules in `instructions=` can drop them. See
  [Guides](https://artui.github.io/django-admin-agent/guides/).

### Changed

- **Floors: django-ag-ui `>=0.100.0` (the `[mcp]` extra too) and django-spec-agents
  `>=0.38.0`**, the releases that offer guides by route.
- **The vendored web component is 0.28.0, up from 0.26.0.** The host opt-in pass over
  0.27.0 and 0.28.0, each entry checked; nothing is owed:
  - 0.27.0 is packaging: a smaller main bundle that reads AG-UI over SSE only (no family
    server sends the protobuf media type), comment-free stylesheets, a lighter `<ag-ui-answer>`
    (not vendored here), and no bundle source maps in the tarball, which this package
    already strips;
  - a `load_capability` call for a guide the run named in `ag_ui.guides_offered` draws as
    "Reading the guide" (ui string `readingGuide`, part `run-notice-guide`). The sidebar passes
    `STRINGS` through and overrides no ui string, and its stylesheet styles no
    `run-notice-*` part, so a host that translates `usingSkill` through `STRINGS` adds
    `readingGuide` beside it;
  - the page map's `alerts` and `pageAlertsFrom()`: the sidebar builds its own page map and
    reads Django's `.errorlist` in the landed-page result, so it uses neither;
  - a Connect row on each run that names the connector: no connectors panel here.

## [0.69.0] — 2026-12-08

### Changed

- **The vendored web component is 0.26.0, up from 0.24.0.** The host opt-in pass over
  0.25.0 and 0.26.0, each entry checked; nothing is owed:
  - the `place` context entry now carries `route_id`. The sidebar sets `routeMap`
    (`build_route_map()`) and a `getPlace` that returns no `routeId`, so the component fills
    it from the route matching `location.pathname`: a changelist, add or change page now
    sends its `app.model.changelist`, `app.model.add` or `app.model.change` id, and any other
    page (the index, history, delete) sends the entry as before. A server that scopes guides by route (django-spec-agents) can use it; nothing
    here reads it;
  - a Connect row for a connector the run left out needs a server that sends
    `ag_ui.connectors_need_connect` and, for the button, `data-connectors-url`. Admin mounts
    no connectors by default and the sidebar never renders `data-connectors-url`, so no row
    draws; a host that passes `connectors=` through `AdminAgentServer` gets the text alone
    until it renders that attribute. No django-ag-ui floor moves.

## [0.68.0] — 2026-12-08

### Changed

- **The vendored web component is 0.24.0, up from 0.23.0.** The host opt-in pass over
  0.24.0, each entry checked; nothing is owed by default:
  - a connector's MCP Apps view calls its own connector's tools, each call asked, which
    needs a connector view (`ConnectorMount(views=True)`) and the connectors panel
    (`data-connectors-url`). `AdminAgentServer` passes no `connectors=` by default and the
    sidebar never renders `data-connectors-url`, so by default no activity arrives stamped,
    the new panel section never draws, and `serverTools` is advertised to no view. A host
    that passes `connectors=ConnectorMount(..., views=True)` through `AdminAgentServer` now
    sees its connector views ask before each `tools/call`; without the connectors panel
    the user can turn no view tool on, so a confirmed call is refused by the route (and
    answered `-32601` below django-ag-ui 0.98.0). Its own `data-strings` table should
    translate `connectorViewConfirmTool`. A first-party view is unchanged;
  - `registerMcpApps` accepts a function for `url`. The sidebar passes a string
    (`admin_agent.js`, from `data-mcp-apps-url`), which behaves as before, and nothing
    here reassigns the element's `endpoint`: `sidebar.html` renders it once, so the string
    never goes stale. The bundle's `tools/call` for a connector view is the only use of
    django-ag-ui 0.98.0, so its floor stays `>=0.93.0`.

## [0.67.0] — 2026-12-07

### Changed

- **The vendored web component is 0.23.0, up from 0.22.0.** The host opt-in pass
  over 0.23.0, each entry checked; nothing is owed by default:
  - a connector's MCP Apps view needs the server to mount its connectors with
    `ConnectorMount(views=True)`, which stamps the activity, and a page that
    registers `registerMcpApps` with a `sandboxProxyUrl`. The sidebar registers
    the second already, and this package mounts no connectors, so by default no
    activity arrives stamped and a connector's provenance and withheld lines never
    draw. A host that passes `connectors=ConnectorMount(..., views=True)` through
    `AdminAgentServer` on django-ag-ui 0.96.0 or later, with a sandbox proxy URL
    set, gets connector views in the sidebar, and a `data-strings` table of its own
    should translate the five new `connectorView*` keys. The vendored sandbox proxy
    page changed with the release (the MCP Apps bundle now drops any source
    reaching the page's own host from a connector view's policy before it hands the
    policy to the page) and draws a view that carries no stamp as before;
  - the connectors panel's View changed and Sign in again states need
    `data-connectors-url`, which the sidebar never renders, so its five new
    strings stay unused here.

## [0.66.0] — 2026-12-02

### Added

- **A model tool's card names the model it read.** `query_model`,
  `get_model_instance`, `count_model`, `inspect_model_schema` and
  `inspect_modeladmin` pass `summary_template=`, so the card head and the step
  group's row read *Count testapp.Author* rather than *Count records*. The static
  label stays for a call whose template cannot be filled.

### Changed

- **The vendored web component is 0.22.0, up from 0.18.0.** The host opt-in pass
  over 0.19.0 to 0.22.0, each entry checked:
  - a tool card's arguments, and a result that parses to an object, read as a
    labelled list with a View raw control, and so does a confirmation card's
    arguments (`submit_form`, `run_admin_action`) in every display mode. No
    opt-in, nothing owed. A stylesheet or test that read a card's region as JSON
    reads the list now; the browser suite's full-card test asserts that list
    instead of a pixel height;
  - an opened step group draws compact rows by default, which was already this
    package's `TOOL_GROUP_DISPLAY` default, and an unknown value now reads as
    `compact` rather than `full`. Nothing owed;
  - a tool's summary template fills the card's label: the model tools above now
    pass one, which is optional. The admin's tool catalog carries no argument
    projection, so the list labels each argument by its name (`app_label` reads
    *App label*). A template's enumerated argument filling with its choice's
    title touches none of these templates. Nothing owed;
  - a client tool's `parameters.properties` titles, choices and formats, and its
    `x-summary-template`, are read now. The sidebar's frontend tools set none of
    them, so their cards label arguments by name: available, not taken. A filled
    template outranks a host's `toolSummaries`, which the sidebar does not set.
    Nothing owed;
  - the approval form for a gated call's arguments is shown only under
    `approveWithEdits`, which the sidebar leaves off on purpose, so it is owed by
    nobody. The approval card's actions row now wraps where Deny and Approve do
    not fit side by side, for every host;
  - the connectors panel, its header or More row and the approval card's *Always
    allow* box appear only with `data-connectors-url`, which the sidebar never
    renders: it configures no connectors. A connector's provenance line and its
    withheld-view line need a connector call, which no admin route makes. Nothing
    owed; the browser suite checks the control is absent;
  - `<ag-ui-answer>` ships in its own entry, which the sidebar does not vendor.
    Nothing owed;
  - a select draws its chevron inside the field and a full-panel view's footer
    wraps, for every host, the skills views included. The new theming variables
    (`--ag-ui-select-chevron`, and `--ag-ui-input-bg` and `--ag-ui-ring` on the
    form fields) are unset here and draw as before. Nothing owed;
  - team connectors (0.22.0): the connectors panel's read-only rows and shared
    credential, the provenance line's *a shared connector* and a read-only
    connector's *every call asks* line in place of *Always allow*. The panel needs
    `data-connectors-url`, which the sidebar never renders; the two lines need a
    connector's `metadata.connector` on a tool call or approval, which django-ag-ui
    stamps only on a server built with `connectors=`, and `AdminAgentServer` passes
    none (team connectors stay off). Nothing owed, nor the django-ag-ui 0.94.0
    the panel's list route needs. A project that passes `connectors=` itself
    through `AdminAgentServer`'s keywords and stays below django-ag-ui 0.94.0,
    which sends no `editable`, sees *a shared connector* on its connectors' calls;
    0.94.0 restores *your connector* for one the caller may edit;
  - the new UI strings (the readable list's, the approval form's and the
    connectors' keys) default to English; a project that sets `STRINGS`
    translates them there if it wants them in another language.
- **`django-ag-ui` is floored at 0.93.0, up from 0.92.0, and
  `django-spec-agents` at 0.31.0, up from 0.29.0.** 0.31.0 is where `@tool` takes
  `summary_template=` and the tool catalog serves it, which the model tools now
  pass; 0.93.0 is the django-ag-ui release on it.

## [0.65.0] — 2026-12-01

### Changed

- **`django-ag-ui` is floored at 0.92.0, up from 0.85.0, and
  `django-spec-agents` at 0.29.0, up from 0.24.0.** 0.92.0 is the release on
  django-spec-agents 0.29.0 and adds `spec_docstring_descriptions=` to the
  server, which `AdminAgentServer` forwards. A spec tool
  behind `service_specs=` whose own spec raises a caller- or scope-stage
  permission denial now returns to the model as a failed tool result and the
  run goes on. The built-in tools, a target-stage denial and a bridged
  `mcp_server=` refusal still end the run, so nothing changes for the built-in
  tools. A tool description no longer falls back to the
  spec's docstring unless the server opts in, so a spec handed in as a bare
  mapping with no `descriptions=` entry warns; hand a `SpecToolset` carrying its
  `descriptions=` instead.

## [0.64.0] — 2026-11-26

### Changed

- **The vendored web component is 0.18.0, up from 0.14.0.** The adoption pass
  over 0.15.0 to 0.18.0 is in the pull request; nothing in it needs a new
  setting here. What a staff user sees without any setting changed, most of it once the
  project runs django-ag-ui 0.90.0 or 0.91.0, which send what it draws:
  - an answer carrying citations (0.90.0) shows a collapsed *Sources (n)*
    list, and one a fallback model gave (0.91.0) reads *Answered by `<model>`*;
  - a child session's report (0.91.0) draws as a card naming the child, and
    the line that woke the parent is hidden;
  - a delegated task's row draws its steps and, with a thread store, offers
    Steer, Answer and Cancel, which only a django-ag-ui 0.91.0 server with a
    run store accepts; elsewhere every press is refused, so a project delegating
    on an older server hides them (Configuration, Delegated tasks);
  - on 0.91.0, a stored-skill editor row whose policy defines
    `scope(request, skill)` gains a *Personal* or *Company* badge, renamed with
    `skillScope:<value>` in `STRINGS`;
  - a thread never read shows as unread, so threads stored before the server
    kept read marks light up once, and count toward the launcher's badge, until
    each is opened;
  - `click_dom_element` can click an SVG link, which has no `click()`.

## [0.63.0] — 2026-11-24

### Added

- **Skills your users write reach the sidebar.** With a `skill_policy=` on
  `AdminAgentServer`, the sidebar renders `data-skills-url` and the `/` palette
  lists each caller's stored skills beside the built-in ones, which stay embedded
  and win a shared name. The new `SKILL_EDITOR` setting (off by default) offers
  the stored-skill editor in the panel, from a header Skills button and the
  palette's Manage skills row, when the mount also passes `skill_editor=True`; its
  writes carry the sidebar's CSRF header. See Configuration, Stored skills.
- **`SkillModelAdmin`, a `ModelAdmin` for the skill model**
  (`django_admin_agent.admin.skill_model_admin`). Every add and change goes through
  the model's `skill_policy()` with django-spec-agents' `create_skill`,
  `update_skill`, `enable_skill` and `disable_skill` in one transaction, so the
  name rules, reserved names and the content scanner hold in the admin too, each
  refusal shown on its field; a row the policy will not let the caller write is
  read-only and cannot be deleted.
- **MCP Apps views, framed in a sandbox proxy the project serves.** A tool on the
  bridged `mcp_server=` can come with an MCP Apps view, and the sidebar now
  vendors the web component's `./mcp-apps` entry and its proxy page
  (`django_admin_agent/sandbox-proxy.html`) beside the main bundle. The new
  `MCP_APPS_SANDBOX_PROXY_URL` setting names the proxy page, served unchanged on
  a second origin with no CSP header of its own. Set, the bootstrap registers the
  entry against the `mcp-apps/` relay every `AdminAgentServer` mounts, rendered as
  `data-mcp-apps-url` and `data-mcp-apps-proxy-url`. Unset, nothing is registered
  and the component draws its notice, as before. There is no fallback without a
  proxy, because a `srcdoc` frame inherits the admin's CSP and a strict
  `script-src` leaves it blank. Each `tools/call` and `ui/message` a view sends
  waits for a confirmation card, worded by the `mcpAppConfirmTool` and
  `mcpAppConfirmMessage` strings, which `STRINGS` translates.
- **Routines, when the mount has a routine model.** With
  `AdminAgentServer(routine_model=..., id=...)` (django-ag-ui 0.86.0 or later),
  the sidebar passes the routines editor's URL as `data-routines-url`. The header
  then gains a Routines view of the staff user's scheduled prompts, and *Make
  this a routine* is in its More menu. Without a routine model nothing changes.

### Changed

- **The vendored web component is 0.14.0, up from 0.2.1.** The adoption pass
  over every release in between is in the pull request. What a staff user sees
  without any setting changed:
  - a tool call a reviewer model or a routine approved is marked on its card;
  - from 0.11.0 the header folds the theme toggle, Skills, Continue a run and
    History into a More menu when they do not fit, and always when there are more
    than five controls, so `THEME_TOGGLE` with a step store puts the toggle and
    Continue a run in the menu even on a wide panel;
  - a run the server cancelled ends as a stop rather than a finish;
  - a failed run reads *The response failed. Try again in a moment.* where it read
    *The run failed*;
  - the activities pydantic-ai sends are drawn, or deliberately left blank,
    rather than counted as unknown.

  `vendor-bundle-release` and `vendor-bundle-verify` now write and compare the
  MCP Apps entry and the proxy page as well as the main bundle.
- **django-ag-ui is floored at 0.85.0 and django-spec-agents at 0.24.0**, up from
  0.74.0 and 0.6.2, and the `[mcp]` extra with them. 0.85.0 is the release whose
  skill editor names the invalid field and runs the policy scanner, and it
  requires django-spec-agents 0.24.0. The MCP Apps views need 0.80.0 or later,
  the release that mounts the `mcp-apps/` relay they call through.
- **`build_skills()` returns the catalog the sidebar embeds**: the `SKILLS` setting
  when it is set, else the four built-ins, where it used to return the built-ins
  whatever the setting said. It reads settings, so a `SKILLS` value can no longer
  be built from it in `settings.py`; copy the built-ins you want to keep.

## [0.62.0] — 2026-11-15

### Added

- **The composer's place chip names the admin page the user is on, and the
  agent is told the same.** `admin_agent.js` sets the component's `getPlace`
  from the admin's own breadcrumbs: the last crumb is the label and the one
  before it the detail, with the path as the href. A change form reads as the
  object over its model (`Ada Lovelace`, `Authors`), an add form as `Add author`,
  a changelist as the model over its app, and the index, which draws no
  breadcrumbs, as the site header. The same read goes out with every run as the
  component's `place` context entry, and the chip's eye toggle withholds it. It
  reads both Django 6's list and the earlier `›`-separated block. A page with
  neither breadcrumbs nor the index's dashboard (another admin skin, a custom
  template, and Django Unfold, which draws its own header) leaves `getPlace`
  unset, so the route map stands in there as before and names the page kind.
  Under `COLLAPSE_TO = "bar"` the collapsed bar shows the same place. **The
  object's name now reaches the model**, on any change form, `MODEL_SCOPE` or
  not, where the route map sent only `Edit <model>`. It is the text the staff
  user has on screen, and the chip's eye toggle withholds it for the page.

### Changed

- **The vendored web component is `@artooi/agents-web-components` 0.2.1, the
  successor of `@artooi/ag-ui-web-component` (was 0.50.2).** The bundle is now
  `django_admin_agent/static/django_admin_agent/agents-web-components.bundle.js`,
  `WEB_COMPONENT_PKG` and `WEB_COMPONENT_VERSION` in the `Makefile` name the new
  package, and `admin_agent.js` calls `defineChat()` where it called
  `defineAgUiChat()`. The markup keeps `<ag-ui-chat>`, its parts and the
  `--ag-ui-*` tokens, so a project's styles carry over. **A project script that
  imports `ag-ui-web-component.bundle.js` by its static path must import
  `agents-web-components.bundle.js`**, and one that called `defineAgUiChat`,
  `registerStateHook`, `createStateHookTools` or `annotatedMessages` uses
  `defineChat`, `registerPageState`, `createPageStateTools` or `messages`.
- **The first deploy forgets the open thread once.** The component's storage keys
  moved from `ag-ui-chat` to `agents-web-components`, so each user's open
  conversation in the tab and the saved collapsed state, theme, panel size and
  dock position start fresh after the upgrade. Server-backed threads under
  `THREADS_URL` are still listed.

  The host opt-in pass between the pins, the old package's 0.51.0 to 0.54.0 and
  the new one's 0.1.0 to 0.2.1, each checked:

  Adopted here:
  - **`getPlace`** (0.51.0), the entry above. Without it the route map would
    have stood in, naming only the page kind (`Edit author`).

  What reaches the sidebar with nothing owed:
  - **The place in the collapsed bar** (0.51.0) follows the chip. On a phone it
    takes the strip's right side, so the title button sits nearer the middle.
  - **A one-step tool group names its call once** (0.51.0): its row draws no
    second head, so a refused call's `error` mark is on the group's head
    (`1 failed`) and its reason one click down, as before.
  - **The conversation list groups rows by age and titles a thread from its first
    send** (0.51.0); the list shows both with no setting.
  - **A dragged size belongs to its placement and unseen answers are counted per
    thread** (0.52.0).
  - **A maximize control in the header** (0.53.0) on every corner, docked and
    column panel, `PLACEMENT = "sidebar"` included; a project hides it with
    `ag-ui-chat::part(maximize-button) { display: none }` and sizes it with
    `--ag-ui-maximized-width` and, for a corner panel, `--ag-ui-maximized-height`.
  - **A sidebar's collapse control points into its edge** (0.54.0) under
    `PLACEMENT = "sidebar"`, and the header glyphs are drawn rather than typed.
    The template passes no `data-collapse-icon`, so the old chevron is a
    project's own script away.
  - **A reasoning block reads `Thought for 4s`** (0.54.0).
  - **A failed run's bubble says what happened by the error's code** (0.2.0), and
    an over-long thread or run id, refused before the stream opens, offers a new
    conversation (0.2.0, 0.2.1). django-ag-ui sends the codes from 0.76.0; on an
    earlier release within the floor the bubble keeps the server's message. The
    admin sets nothing.
  - **A project's `STRINGS` table that translates the panel** has seventeen new
    keys to cover: `placeShared`, `placeWithheld`, `placeStopSharing`,
    `placeShareAgain`, `threadsToday`, `threadsPreviousWeek`, `threadsOlder`,
    `maximize`, `restore`, `thoughtFor`, `runErrorTimedOut`,
    `runErrorInterrupted`, `runErrorFailed`, `runErrorNewChat`, `usageBoth`,
    `usageInput` and `usageOutput`. It drops `noResult`, which the component
    removed (0.1.0) and nothing drew; a key it leaves out shows in English.
  - **`defineChat()` throws when another class holds `<ag-ui-chat>`** (0.1.0),
    so a page that also loads the old bundle's element fails loudly at load.
  - **A run the server cancelled ends as a stop** (0.2.1): no usage line, its
    tool calls not run. Nothing here listens to `ag-ui-run-finished`.
  - **`ag-ui-run-finished` reports an `outcome`** (0.51.0), and the page-moved
    refusal names `read_page` only in a round that offered it (0.51.0).

  Available and not adopted, a project's choice:
  - **`show-usage`** (0.2.0), the token line under a finished turn, needs
    django-ag-ui's `INCLUDE_USAGE` on the server as well. No setting here passes
    the attribute, so a project sets it from its own script.
  - **`data-threads-search`** (0.51.0), when the conversation list's search box
    shows; absent keeps the eight-conversation threshold.
  - **`title-text="auto"`** (0.51.0), the thread's own title in the header:
    `TITLE = "auto"` passes it through.
  - **`dockWidth` and `--ag-ui-min-page-width`** (0.51.0, 0.53.0), for a page
    pushed aside by a docked sidebar, and **`anchor-side` and `openThreads({
    anchor })`** (0.51.0, 0.53.0), for a panel opened from a host button the
    admin does not have.

## [0.61.1] — 2026-11-09

### Fixed

- **The transcript rests at its foot once a run ends, and on a restored thread.**
  The row of Retry and Copy under the last answer was added after the transcript
  had followed the answer, so a sidebar pinned to its foot stopped one row short
  of it: 32px in the admin, which left the last answer's Retry and Copy under the
  composer until the reader scrolled. This came when a run ended, when a run
  failed, and when a thread was restored, and also when a floating panel was
  restored while collapsed. The transcript now follows the row as well. A reader
  who has scrolled up stays where they are, and the jump-to-latest button behaves
  as before. The fix is in web component 0.50.2, which this release vendors in
  place of 0.50.1 (`WEB_COMPONENT_VERSION`); no setting, template or script here
  changed.

  The host opt-in pass between the two pins, checked rather than assumed: the
  component's changelog holds one entry between 0.50.1 and 0.50.2, a Fixed one
  that adds no attribute, event, method or setting and says a host has nothing to
  do. Nothing is owed.

## [0.61.0] — 2026-11-09

### Added

- **`COLLAPSE_TO = "bar"` collapses the sidebar into a strip along the bottom of
  the window**, in place of the round launcher, with the title, the unread badge,
  a running mark and the history button. Rendered as `collapse-to` only when set,
  so unset leaves every placement as it is. It applies to the default corner
  placement, `"bottom-left"`, `"side"` and `"full"`. `"bar"` is the only value and
  any other reads as unset, since the component's `"none"` needs a control of the
  host's to reopen the panel and the admin has none.

  The bar is fixed over the page, so the page makes room. `admin_agent.js`
  publishes the bar's height as `--django-admin-agent-bar-height` on the root, and
  `admin_agent.css` gives `#content` a bottom margin and the nav a bottom padding,
  in rules any unlayered project rule beats. It writes no component token, and under
  a placement that draws no bar it writes nothing at all. A project's own
  footer below `#content` stays under the bar, and pads itself with that property.
  `LAUNCHER_DRAG` decides what the open panel does above the bar: it moves by its
  header and remembers its spot, or with the setting off stays on its dock.

  **Under Django Unfold the sheet reaches further than a margin**, because no
  margin lifts the rows Unfold pins to the window's foot, and the page's margin only
  pushes down the rows that follow `#content` below its `lg` breakpoint. It sets
  `bottom` and, below 64rem, `margin-bottom` on selectors that read Unfold's Tailwind
  class names, so it depends on those names and on Unfold's sheet being in cascade
  layers. The suite runs 0.110.1 from Python 3.12 and 0.91.0 on 3.11. **What holds
  depends on the version**: every row is clear on 0.110.1, the bar covers the bulk
  actions below 64rem on 0.91.0 and 0.81.0, and it covers the Save button on 0.40.0.
  The Unfold guide has the table, and what was not run.

### Changed

- **An opened step group draws a row per call, not a full card.** The new
  `TOOL_GROUP_DISPLAY` setting defaults to `"compact"`, so every project on the
  grouped `TOOL_DISPLAY`, which is the default, sees this. A call's arguments move
  behind the toggle its result was already behind, so a row is one line, 27px where
  a card was 137px. `TOOL_GROUP_DISPLAY = "full"` is the way back. `"minimal"` and `"inline"` are there too, and the value is ignored
  under the other four `TOOL_DISPLAY` values. A refused call still reads as failed
  on the group's head and its row, with the reason one click further down. A
  confirmation is a card of its own outside the group, with its arguments and
  buttons on screen as before.
- **The panel follows the admin's light and dark.** With `THEME` unset, naming
  only a theme (`"soft"`), or `"auto"`, a dark admin page now gets a dark
  panel: the sidebar's stylesheet sets the element's `color-scheme` from
  Django's `prefers-color-scheme` styles and its theme toggle
  (`html[data-theme]`), with no script. Before, the panel stayed light on a
  dark admin. An explicit `"light"` or `"dark"` pins the panel, so
  `THEME = "light"` is the way back to the old behaviour. `THEME_TOGGLE`'s
  saved word pins in the same way: a user who presses it stops following the
  admin's toggle for good in that browser, since pressing it again only changes
  the word, and turning `THEME_TOGGLE` off stops the pin. An admin writing no
  `html[data-theme]`, which is one with its dark mode taken out (an empty
  `dark-mode-vars` block) and Django Unfold, has nothing to follow: it keeps a
  light panel, and `"auto"` still means the system's preference, so it does not
  follow Unfold's own toggle, and on a dark system it gives an admin with its
  dark mode taken out a dark panel on a light page, as before.
- **The step group's focus outline is the component's again.** The sidebar's
  stylesheet no longer sets `--ag-ui-ring: CanvasText`. From 0.48.0 the web
  component mixes the ring from the accent and the panel's ink, which measures
  7.44:1 to 13.97:1 against the panel on 0.50.1 with the admin's primaries in
  every pairing of `THEME` and the admin's scheme, over the 3:1 a focus indicator
  needs, and keeps the admin's brand tint where `CanvasText` drew black or white.
  The e2e test that measures it fails on the 0.47.0 bundle without the old line.
- **Vendors `@artooi/ag-ui-web-component` 0.50.1 (was 0.47.0).** One record of
  the host opt-ins across 0.48.0, 0.49.0, 0.50.0 and 0.50.1, each checked.

  What reaches the sidebar, with nothing owed:
  - **The theme toggle reads the drawn scheme** (0.48.0). Its first press on a
    panel following a dark admin now gives a light panel, where 0.47.0 wrote
    `dark` over a dark panel; an e2e test holds it and fails on the 0.47.0
    bundle. A `light` or `dark` word in `THEME` also now holds against a
    project rule that sets `color-scheme` on the element.
  - **The rings hold 3:1** (0.48.0). The focus outline is the entry above. The
    field highlight ring's new fallback applies only when no ring colour is
    set, and the stylesheet sets `--ag-ui-highlight-ring-color` to `--link-fg`,
    so on Django's admin the rings the agent draws in the page are unchanged.
    Unfold defines no `--link-fg`, so there the fallback applies and holds the
    ring to 3:1.
  - **The chat surface tools' answers**, which the sidebar turns on by default
    (`CHAT_SURFACE_TOOLS`). `minimise_chat` no longer promises a launcher and
    `read_chat_surface` reports `collapseTo` (0.48.0). `draggable` now reports
    the page's setting for every placement, whether this panel moves stays in
    `movable`, and a refused `move_chat` names the placement (0.50.0). No prompt
    or test here quotes the old text.
  - **A moved corner panel** (0.50.0, 0.50.1). A panel moved by its header, its
    launcher, `move_chat` or a resize grip now fills a phone's screen with no
    stray offset and gets its place back on a wider window, and it remembers the
    corner a grip moved. Under `LAUNCHER_DRAG = False`, a panel moved before the
    setting went on rests where the project's CSS puts it from the next window
    resize or reopen, which is what the setting promises.
  - **`--ag-ui-font: inherit` is no longer advised** (0.48.0). The stylesheet
    already sets `var(--font-family-primary)`, the route the component documents.

  What the two new settings above turn on:
  - **`data-tool-group-display`, the step group's inner mode** (0.48.0), by
    `TOOL_GROUP_DISPLAY`.
  - **`collapse-to="bar"`** (0.48.0), by `COLLAPSE_TO`. With it comes the docked
    panel that moves (0.49.0), and a filled docked panel losing its bar and grips
    (0.50.1), where the page gets the room back.

  What the sidebar still does not offer: **`collapse-to="none"`, `anchor` and
  `--ag-ui-anchor-gap`** (0.48.0), which need an admin control to anchor to.

  What needs a token the stylesheet does not set, so nothing changes. It sets
  `--ag-ui-accent`, `--ag-ui-font` and `--ag-ui-highlight-ring-color`, and no
  `::part()` rule:
  - **The header buttons and step group colours** (`--ag-ui-header-fg`,
    `--ag-ui-header-btn-hover`, `--ag-ui-tool-fg`; 0.49.0, 0.50.0). A project
    setting them in its own CSS sees them act: `--ag-ui-tool-fg` now colours
    grouped calls, the sidebar's default display, `--ag-ui-header-btn-hover` now
    works under Soft, Ledger, Classic and code, and a `::part(header-button):hover`
    tint of 18% of the text should go, since it holds the glyph at 3.75:1 on a
    mid-tone accent.
  - **A host's own size and insets** (`--ag-ui-width`, `--ag-ui-height`,
    `--ag-ui-inset`, the `--ag-ui-viewport-inset-*` tokens; 0.50.0, 0.50.1). A
    project that writes them in its own CSS gets the fixes and owes nothing.

  **The limits 0.50.1 records for a host.** Those about a fed bar height do not
  apply: the sidebar writes the bar's height only to its own property, never to a
  component token. Those about a filled box, a fixed `--ag-ui-inset` and
  `--ag-ui-edge-gutter` need a token the sidebar does not set. A reload of a filled
  panel reports the bar's height and then 0, and the page follows both. Those about
  a hidden host need the element hidden. The template mounts it shown, but a project
  that mounts it in Unfold's `branding` block gets it hidden at a 1280px window, so
  the Unfold guide now gives a mount that works. The one about a
  stored spot removed after a mount needs a script removing it, and nothing here
  writes the component's storage.

  One limit the sidebar does reach: **a keyboard press can leave focus on the page's
  body** once the panel opens. On the round launcher that holds at a phone's width
  and a desktop's, measured in Chromium with the same result on the 0.47.0 bundle.
  On the bar it holds at a phone's width and while a project's CSS fills the window;
  at a desktop's width with no fill, focus stays on the bar's launcher.

  On the component's own path, owing nothing: the `@ag-ui` 1.0.4 refresh, the
  `newChat()` and `switchThread()` fixes (nothing here calls either), the
  collapsed embedded slot, the dragged size, the history drawer's rejection, the
  empty arguments box, and the undo after a surface change.

  **The browser floor holds** at Chrome 123, Firefox 120 and Safari 17.5. The one
  newer feature in 0.50.1 is relative colour syntax in the header button's hover
  square, behind its own `@supports`, with a fallback the component documents for
  Firefox 120 to 127 and Safari 17.5 and 17.6. `:has()`, already in 0.47.0, needs
  Firefox 121, which the installation guide now says.
- **The lock holds the family's current releases**: django-spec-agents 0.12.0,
  django-spec-mcp 0.11.0 and django-service-specs 0.30.0 (0.60.0 shipped with
  0.10.0, 0.9.0 and 0.27.0), with django-ag-ui still 0.74.0. No floor moves:
  nothing here needs what they add, and nothing here read
  `RegisteredSpec.agent_contract`, which the kernel removed in 0.28.0. A project
  whose `service_specs=` Validator declares `call_context` has one thing to check
  when it installs these. From django-spec-agents 0.12.0 the Validator is also
  read with `request` `None` when the toolset is built, so reading
  `call_context["request"].user` past a `None` check makes the sidebar's endpoint
  raise as a run starts. Guard the request too; a guarded Validator still gets the
  real request at the call.

### Documentation

- **The installation guide names the browser floor.** Its "Compatibility floor"
  note now lists Chrome 123, Firefox 120 and Safari 17.5, the versions 0.60.0
  raised the supported browsers to, and what Firefox 120 draws without `:has()`.
- **The configuration guide names the moment of light on older Django.** On 4.2
  and 5.0 Django's theme script writes `html[data-theme]` once the window has
  loaded, so on a dark admin the panel draws light until then.

## [0.60.0] — 2026-11-07

### Changed

- **Tool calls fold into one step group by default.** `TOOL_DISPLAY` defaults
  to `"grouped"` (was `"compact"`). A run's consecutive tool calls fold into one
  row, "Worked through 5 steps", with a note such as "1 failed", and the full
  card for each call one click down. The group opens itself while a step waits
  on an approval, so the Approve button is in view as it was. Set `"compact"` to
  keep the previous look, or `"full"` for a card per call. The documented values
  are now `grouped`, `inline`, `minimal`, `compact` and `full`. `grouped` needs
  web component 0.46.0 or later; an older bundle reads it as `full`.
- **The sidebar takes Django admin's own accent and font.** A new stylesheet,
  `django_admin_agent/admin_agent.css`, is linked by the sidebar tag ahead of
  the element, for a signed-in visitor only, like the rest of the tag. It sets
  `--ag-ui-accent` to the admin's `--primary`, `--ag-ui-highlight-ring-color`
  to `--link-fg`, `--ag-ui-font` to `--font-family-primary`, and the step
  group's keyboard focus outline, `--ag-ui-ring`, to `CanvasText` (see the
  opt-in record below). Each resolves at the element, so the sidebar follows Django's light and dark styles and the
  admin's theme toggle with no script. Text on the accent is left to the
  component, which picks black on the light primary (8.70:1, where white would
  be 2.41:1) and white on the dark one (9.35:1). The rings the agent draws in
  the page take `--link-fg` rather than the accent, which is 2.41:1 on the
  admin's white page: `--link-fg` is 4.85:1 there and 11.36:1 on the dark page.
  The rule is wrapped in `:where()`, so any rule a project writes for
  `ag-ui-chat#django-admin-agent` (or plain `ag-ui-chat`) wins. **A project
  that themed `--ag-ui-accent` on `:root` or on a wrapper must move it onto the
  element**: the element's own value now beats the one it would inherit. Set
  `--ag-ui-highlight-ring-color` there as well, since from web component
  0.47.0 the chat's ring token is read ahead of a page element's accent. Under
  Django Unfold, which defines none of the three admin tokens, those
  declarations are invalid when the browser computes them and the panel keeps
  the component's own colours and font; the focus outline still takes
  `CanvasText`. Being a linked sheet, it loads under a
  strict `style-src` CSP that admits the admin's static files.
- **`THEME` takes the component's two-word grammar.** Up to two words in any
  order, a theme name (`quiet`, the default, `soft`, `ledger`, `classic`) and a
  scheme (`light`, the default, `dark`, `auto`), such as `"soft dark"`, passed
  whole to the `theme` attribute. Unset leaves the component's default, Quiet
  in the light scheme. `classic` is the look before web component 0.45.0, and
  `code` still parses but is no longer documented. The panel's scheme stays on
  `THEME` and does not follow the admin's theme toggle. The `THEME_TOGGLE`
  documentation now says the toggle flips and saves only the scheme word.
- **The supported browsers rise to Chrome 123, Firefox 120 and Safari 17.5**
  (from Chrome 120 and Safari 17), with the web component this release vendors.
  Its themes declare their colours with `light-dark()`, which those versions are
  the first to support; below them the sidebar draws without its colours.
- **Vendors `@artooi/ag-ui-web-component` 0.47.0 (was 0.44.0).**

  The host opt-ins in 0.47.0, each checked:
  - **The highlight rings take the stylesheet's `--link-fg`.** From 0.47.0 the
    rings read `--ag-ui-highlight-ring-color` on the chat, ahead of a target's
    `--ag-ui-accent`, which is what the stylesheet's ring line sets. The press
    and toggle halo is that colour at 40%. No ring call passes `chat`, so the
    rings read the most recently connected sidebar; every sidebar on a page
    carries the same stylesheet, so which one does not change the colour. The
    overlay paragraph in `docs/installation.md` now names the chat's ring
    token. An e2e test reads the drawn outline: `--link-fg` in both schemes,
    where the 0.44.0 bundle drew the package indigo.
  - **The thread API is not needed.** Nothing in the package switches threads,
    observes the running state or reads `conversationStore.threadId()`; the
    drawer and `newChat()` stay the component's own.
  - **The dragged size owes nothing.** The sidebar has no sized state of its
    own and sets no `--ag-ui-width` or `--ag-ui-height`, so it never calls
    `resetSize()` and reads no size back from the element.
  - **The status parts and the `above-composer` slot are unused.** Nothing
    here styles `::part(tool-card)` or slots content into the element; a
    project can do either in its own CSS and template.

  The host opt-ins in 0.45.0 and 0.46.0, each checked:
  - **Quiet, the new default look, is wanted.** The sidebar renders no `theme`
    attribute unless `THEME` is set, so it takes Quiet. Quiet draws the header,
    launcher and tool names in the panel's colours even with an accent set;
    that is the look chosen, so `--ag-ui-header-bg` and the rest stay unset.
    `THEME="classic"` gives a project the old look back.
  - **The page's font is kept**, by `--ag-ui-font: var(--font-family-primary)`.
    The component's own advice, `--ag-ui-font: inherit`, does not do it: a
    CSS-wide keyword in a custom property inherits the property itself, which
    nothing above the element sets, so the token computes to nothing and the
    panel falls back to Quiet's stack. The e2e test fails on `inherit`.
  - **`extraStyles` is not used.** Nothing in the package, its templates or
    its scripts adopts a stylesheet into the component; the tokens are enough.
  - **Text on the accent is left to the component.** `--ag-ui-on-accent` is
    not set. Firefox 120 to 127 and Safari 17.5 and 17.6 cannot compute the
    luminance pick and keep white under Quiet light, 2.41:1 on the light
    primary. A fixed colour cannot fix it, since black on the dark primary is
    2.25:1.
  - **The theme toggle saves only the scheme word.** `THEME_TOGGLE` is off by
    default, so the sidebar is unaffected unless a project turned it on.
  - **The step group's strings** (`toolGroupSteps`, `toolGroupWorking`,
    `toolGroupWorked`, `toolGroupWaiting`, `toolGroupFailed`,
    `toolGroupDeclined`, `toolStepRepeat`) need nothing here: the package ships
    no strings table of its own, and `STRINGS` passes a project's table through
    whole. A project that translates the sidebar adds these keys to its table.
  - **The step group's focus outline, `--ag-ui-ring`, is set to
    `CanvasText`.** The component draws it from the accent at 55%, which with
    the admin's primary as the accent is 1.58:1 on the default light panel,
    2.86:1 with the dark primary a dark admin page brings, and 1.38:1 with
    `THEME="dark"` on a dark admin page, under the 3:1 a focus indicator needs
    (Quiet's own outline gave 3.63:1 and 5.52:1). `CanvasText` follows the
    panel's scheme, so the outline is black on a light panel and white on a
    dark one, in every pairing of `THEME` and the admin's scheme. An e2e test
    measures the drawn outline against the panel in all four. Once the
    component holds its ring at 3:1 for any accent, this line can go.
  - **Charts read the theme's palette** for their first two series; the
    sidebar sets no `--ag-ui-chart-*`, and the charts it turns on take them.
  - **One chip row per answer**: the skill chips show on the empty state and,
    after the first message, in the slash palette, which the sidebar always
    turns on (`data-slash-commands="true"`).
  - The 0.46.0 wheel-scroll fix and the 0.45.0 internal restructuring are on
    the default path and owe nothing.
- **The lock holds the family's current releases**: django-spec-agents 0.10.0,
  django-spec-mcp 0.9.0 and django-service-specs 0.27.0 (0.59.0 shipped with
  0.6.2, 0.6.0 and 0.23.0), with django-ag-ui still 0.74.0. No floor moves.
  django-spec-agents 0.10.0 and django-spec-mcp 0.9.0 return a list result as
  `{"items": [...]}`; nothing in the package reads a tool result as an array,
  and the sidebar's own MCP test tool returns one object.

## [0.59.0] — 2026-11-03

### Removed

- **`AdminAgentServer(drf_mcp_server=)` and the `[drf-mcp]` extra**, deprecated
  in 0.58.0. Passing `drf_mcp_server=` now raises `TypeError`, and there is no
  `django-admin-agent[drf-mcp]` to install. Move a djangorestframework-mcp-server
  setup to a django-spec-mcp `MCPServer` passed as `mcp_server=`, with the
  `[mcp]` extra. The lock no longer holds djangorestframework-mcp-server or
  djangorestframework-services.

### Changed

- **A permission refusal from a server passed as `mcp_server=` ends the run.**
  From django-spec-agents 0.6.2 the bridge raises `PermissionDenied` when the
  server refuses the acting user (JSON-RPC `-32006`), so the run ends with a
  `RUN_ERROR`, redacted under `TOOL_FAILURE.INCLUDE_DETAIL` as a built-in
  tool's permission refusal is. Until now it was a failed call and the run went
  on, which left the model free to try the next id and learn which rows exist
  from how the refusals differ. Authentication, rate-limit and internal faults
  are still failed calls, and the run carries on.
- **`django-ag-ui` is floored at 0.74.0 and `django-spec-agents` at 0.6.2**,
  with the `[mcp]` extra's `django-ag-ui[mcp]>=0.74.0`. The two move together:
  0.74.0 is the transport that removed its own `drf_mcp_server=` alias, and it
  requires django-spec-agents 0.6.2, the bridge that ends the run on a
  permission refusal. The lock now holds django-ag-ui 0.74.0 and
  django-spec-agents 0.6.2.
- **The classifiers name Django 6.1**, which the test matrix already ran.

### Fixed

- **The `MESSAGE_ACTIONS` docs told a host to key `ag-ui-feedback` ratings by
  `messageId`.** From django-ag-ui 0.72.0 a fork keeps its source's message
  ids, and the sidebar mounts `fork/<run_id>/` whenever a step store is
  configured, so one id can name a message in two threads and a listener keying
  by it alone merges a fork's ratings with its source's. The setting's docs and
  the `AdminAgentSettings.message_actions` docstring now say to key by
  `threadId` and `messageId` together; the event detail carries both.

## [0.58.0] — 2026-11-03

### Changed

- **The `[mcp]` extra now installs the django-spec-mcp route, and
  `AdminAgentServer` takes `mcp_server=`.** Pass a django-spec-mcp `MCPServer`
  as `AdminAgentServer(mcp_server=...)` and the agent is offered its tools in
  process, beside the built-in ones, acting as the request's user. `[mcp]` is
  `django-ag-ui[mcp]>=0.73.0`, which installs django-spec-agents' `MCPToolset`
  and django-spec-mcp; it **no longer installs
  `djangorestframework-mcp-server`**. A project on a drf-mcp server installs
  `django-admin-agent[drf-mcp]` instead, which carries the line `[mcp]` had.
- **`django-ag-ui` is floored at 0.73.0 and `django-spec-agents` at 0.6.0.**
  0.73.0 is the first transport taking `mcp_server=`, which `AdminAgentServer`
  now names and forwards, and it requires django-spec-agents 0.6.0. The lock
  now holds django-ag-ui 0.73.0, django-spec-agents 0.6.0 and django-spec-mcp
  0.6.0.

### Deprecated

- **`AdminAgentServer(drf_mcp_server=)` and the `[drf-mcp]` extra**, removed in
  the next minor. The keyword still bridges a djangorestframework-mcp-server
  server as before, and warns `DeprecationWarning` when the server is built, at
  the caller's line and naming `AdminAgentServer`; forwarded untouched,
  django-ag-ui's own warning blamed this package's constructor and named
  `AGUIServer`. The drf-mcp bridge django-spec-agents builds for each request
  warns as well, naming `DRFMCPToolset`. Passing both `mcp_server=` and
  `drf_mcp_server=` raises `TypeError`.

### Fixed

- **The README and the installation guide said `[mcp]` served the admin's
  tools over HTTP.** It never has: the extra brings another server's tools to
  the agent, and nothing here serves the admin's own tools over MCP.

## [0.57.0] — 2026-11-02

### Security

- **Every install now resolves pydantic-ai 2.58 or later (GHSA-5pfm-2g3g-gh85).**
  On the sidebar's resumed or forked runs, the AG-UI adapter below 2.58 could
  let a client arrange its history so that a tool call it wrote ran with its
  own arguments, before any model request. The detail is in django-ag-ui
  0.71.0's changelog. A project that stays on 0.56.x for Python 3.10 remains
  exposed, and the advisory's mitigations apply there: authorize inside each
  tool against the acting user, and put tool guardrails in
  `before_tool_execute`.

### Changed

- **Python 3.11 is the floor; `django-ag-ui` is floored at 0.71.0 and
  `django-spec-agents` at 0.5.0.** pydantic-ai 2.55 and later require Python
  3.11, so a version marker would have kept 3.10 on the vulnerable releases,
  and 3.10 is dropped instead. The lock now holds django-ag-ui 0.72.0,
  django-spec-agents 0.5.0, djangorestframework-mcp-server 0.54.1,
  django-service-specs 0.23.0 and pydantic-ai-slim 2.64.0.

## [0.56.0] — 2026-10-26

### Changed

- **`django-ag-ui` is floored at 0.70.0 and `django-spec-agents` at 0.2.0.** The
  two move together: 0.70.0 is the transport release that runs on
  django-spec-agents 0.2.0, whose spec toolset serves django-service-specs
  specs on `service_specs=`; django-ag-ui 0.70.0's changelog lists what that
  changes for a project passing them. Its `[spec-tools]` extra is gone, which
  this package never named.

### Fixed

- **A spec tool behind the sidebar is handed the acting request.** The
  sidebar's deps replace django-ag-ui's default, which from 0.70 carries the
  run's request in `AgentDeps.call_context` for the spec toolset, so a project
  passing `service_specs=` to `AdminAgentServer` gave a spec callable declaring
  `request` `None` where any other mount gave it the request. The admin's
  deps now carry it the same way. A project passing its own `deps_factory`
  decides its deps and carries it itself, as `docs/configuration.md` now says
  beside the `deps_factory` paragraph.

## [0.55.0] — 2026-10-22

### Changed

- **The agent runtime is django-spec-agents.** The dependency on
  `django-pydantic-agent>=0.28` becomes `django-spec-agents>=0.1.0`, the package
  that merges it with `djangorestframework-pydantic-ai`, and `django-ag-ui` is
  floored at 0.69.0, the release that runs on it; the two move together, because
  this package hands `django-ag-ui` the `AgentDeps` it builds. 0.1.0 carries
  django-pydantic-agent 0.28.2's host and its tests across under a new import
  root; django-ag-ui 0.69.0's changelog lists what a run can see change.
  A project that installs the reference store app changes its `INSTALLED_APPS`
  entry to `"django_spec_agents.contrib.store"` and runs `migrate` once, which
  renames the store's tables in place; it needs django-pydantic-agent's own store
  migrations applied first, which any project on 0.54 that has migrated already
  has. A project importing the old package
  directly moves those imports to `django_spec_agents`. A tool registered with
  `@tool(registry, name="...")` under a name other than its function's is now
  offered, gated and audited under that name, so a `TOOL_GUARD` entry naming it
  by its function name must use the registered name. The admin registers no
  such tool of its own.
- **The `[mcp]` extra requires `djangorestframework-mcp-server>=0.53.1`**, where
  a list selector raising `Http404` through the bridge is a failed call reading
  not found rather than a successful empty list.
- Two tests hold the new floors where the lowest-declared-versions job resolves
  them: one drives a bridged list selector raising `Http404`, and one asserts
  neither replaced runtime is installed.

## [0.54.0] — 2026-10-20

### Fixed

- **The `ag-ui-feedback` event now names the message that was rated.**
  Vendors `@artooi/ag-ui-web-component` 0.44.0 (was 0.43.0). Its detail carried
  only the rated text and the rating, so a listener could not tell two answers
  that read the same apart, or find a rated message again after a reload. It now
  also carries `messageId`, the rated assistant message's AG-UI id, `threadId`,
  and `runId` on a message that streamed live (absent on one restored from
  history). Additive: `content` and `rating` are unchanged. The sidebar still
  offers no rating pair by default (`MESSAGE_ACTIONS` is `"copy,retry"`) and
  listens for nothing, so an install that has not opted in sees no change. A
  project that has wired its own listener and set `"copy,retry,feedback"` reads
  the new fields from the same event. Keying ratings by `messageId` holds across
  a reload with the browser's per-tab storage, and with a
  `conversation_store` from django-ag-ui 0.68.3 or later, which stores a
  completed run's messages under the ids it streamed; below it a restored
  message carries an id the live one did not. The `django-ag-ui` floor stays
  where it is, because nothing in this package stores or reads a rating. The
  `MESSAGE_ACTIONS` documentation now lists the detail's fields. The same bundle
  corrects the component's own README, which said all three message actions are
  on by default. The development lock moves to django-ag-ui 0.68.3.

## [0.53.1] — 2026-10-19

### Changed

- **The `[mcp]` extra now requires `djangorestframework-mcp-server>=0.53`**
  (was `>=0.52`). The floor admitted 0.52.0, which has no ceiling on
  `djangorestframework-services`, so it resolved beside 0.58.0, a pair in which
  a tool declaring the retired `SPREAD_CALLER_WINS` argument binding or the
  retired `UnknownArguments.PASSTHROUGH` policy registers and then fails on every
  call. 0.53 is built for 0.58 and raises `ImproperlyConfigured` naming the
  tool when the `MCPServer` is constructed, so a project handing one in to
  `AdminAgentServer(drf_mcp_server=...)` finds out at startup. It also floors
  `djangorestframework-services` at 0.58.0 and `django-service-specs` at 0.9.0,
  so an `[mcp]` install now brings both. Nothing in this package's own tests
  calls a bridged tool, which is why the previous floor passed its resolution
  job. No code in this package changes, and an install without the extra is
  unaffected. The development lock moves to the 0.58 line, with
  `django-pydantic-agent` 0.28.1.

## [0.53.0] — 2026-10-11

### Fixed

- **A message sent while the sidebar is still loading its stored conversation
  no longer goes out without it.** Vendors `@artooi/ag-ui-web-component`
  0.43.0 (was 0.42.0). This applies when the server keeps conversations, that
  is `AdminAgentServer(conversation_store=...)`: the sidebar then sets
  `data-threads-url`, so every page load, thread pick and change of signed-in
  staff user first asks the server for the conversation. A send made in that
  window carried only its own turn, the agent answered without the history, and
  its save replaced the stored conversation with the new exchange. The
  composer now holds until the conversation is drawn: what is typed meanwhile
  shows as "Waiting to send" and goes out afterwards. The load has no timeout
  of its own, so a slow conversation request keeps the composer queueing until
  it answers or fails. With the default `AdminAgentServer()` there is no server
  store, the sidebar keeps the browser's per-tab storage, and this changes
  nothing. A checkpoint pick during the load is refused with a hint to wait,
  which also needs a step store. A project that translates the sidebar through
  `STRINGS` can translate the hint, `continueWhileLoading`; without a
  translation it shows in English. The same bundle closes three smaller gaps:
  - With a transcription backend configured (the sidebar shows no microphone
    otherwise), a second click on the microphone while the browser's
    permission prompt is open no longer leaves a recording nothing can stop.
    The latest click wins and the earlier grant is released.
  - With a transcription backend configured, a microphone the browser grants
    but cannot record now shows "Transcription failed" and releases the
    stream, instead of failing silently with the recording indicator left on.
  - Clearing the conversation (New chat, picking another thread, deleting the
    active thread) while one of the sidebar's browser-side tools is still
    running, or its confirmation card is still open, no longer leaves a
    "thinking" indicator in the next conversation. Server-side tools never
    triggered it.

## [0.52.0] — 2026-10-08

### Fixed

- **A run resumed or forked from the checkpoint panel shows the turn it was
  sent with.** Vendors `@artooi/ag-ui-web-component` 0.42.0 (was 0.41.2).
  Picking Resume or Fork sent what the composer held and streamed the answer
  under no question, while the save held the turn, so a reload showed a
  question the live transcript never had. The turn is now drawn ahead of its
  answer, as Send draws one. The same bundle closes the gaps around a send
  that the sidebar meets on its default path:
  - A reload that resumes a navigating tool's run no longer lets a second run
    start beside it while the conversation store answers. A send made then
    queues behind the resumed answer.
  - New chat pressed while a stored conversation is still loading no longer
    draws the conversation being left into the new one.
  - A change of the signed-in staff user in the same tab clears the composer.
    A run that change stops no longer saves the previous user's turn into the
    next user's storage.
  - A tool call whose run is stopped while it waits on its confirmation card
    no longer acts afterwards; it settles as not finished.
  - ArrowUp recalls a turn queued behind a run, and one sent with Resume or
    Fork.
  - DOMPurify 3.4.16 and marked 18.0.14 are inlined.
- **Each run in the checkpoint panel is named by the prompt it answered.**
  Floors `django-ag-ui>=0.68.1` (was `>=0.68`). The panel is mounted when a
  step store is configured, and it named every run in a conversation by the
  conversation's opening line, because a run's snapshot holds the whole
  thread. So a staff user choosing which run to resume or fork had nothing to
  tell the runs apart by. The name is computed when the panel reads the run
  index, so runs recorded before the upgrade are named correctly too.

  Nothing else is owed on upgrade. Neither component release adds a host
  opt-in, and the sidebar wires the component through attributes, so every fix
  is on the default path.

## [0.51.0] — 2026-10-07

### Changed

- **A call that leaves out a required argument is worded the same way
  whichever route serves the tool, and a tool that could never serve a call is
  refused at startup.** Floors `django-ag-ui` at `>=0.68` (was `>=0.67`),
  `django-pydantic-agent` at `>=0.28` (was `>=0.27`) and the `[mcp]` extra at
  `djangorestframework-mcp-server>=0.52` (was `>=0.50`), which move together.
  On a sidebar given `drf_mcp_server=`, a call that left out the argument naming
  a row was refused with `Invalid arguments` and a field detail; it is now
  refused with ``Missing required argument(s): `pk`.``, once, where the bridge
  used to append the server's field detail as JSON after a sentence already
  saying the same thing. A refusal whose message does not name everything in its
  detail keeps the detail whole. More refusals reach the model as a retry rather
  than a failed call with its text withheld: a chain step's DRF
  `ValidationError`, an argument a service tool with no input serializer does not
  declare, and a required parameter nothing filled. A spec permission reading
  `view.kwargs` now sees the route the call names. The `[mcp]` floor is the one
  that decides which drf-mcp an `[mcp]` install gets, and drf-mcp 0.52 floors
  `djangorestframework-services` at 0.56.
- **An `MCPServer` handed to `drf_mcp_server=` that registers a tool no call
  could be served through now fails when the project starts.** drf-mcp 0.52 raises
  `ImproperlyConfigured` naming the tool and the parameter for a list selector
  taking `page` or `limit`, a required `data` with no `input_serializer`, a
  reserved pool seed such as `instance` that nothing fills, and a required
  positional-only parameter. Each used to register and then raise `TypeError`, or
  serve the wrong page, on every call the model made. The admin declares no tool
  of its own that does any of these; a project that passes one in will see the
  error on its next start.

## [0.50.0] — 2026-10-06

### Changed

- **A call that leaves out the argument naming a row is now one retry the
  model can correct, not a failed call.** Floors the `[mcp]` extra at
  `djangorestframework-mcp-server>=0.50` (was `>=0.49`), `django-ag-ui>=0.67`
  (was `>=0.65`) and `django-pydantic-agent>=0.27` (was `>=0.26`), which move
  together. On a sidebar given `drf_mcp_server=`, a bridged tool's input schema
  now requires what a call needs: the lookup a service tool resolves its row
  through, typically `pk`, and a selector parameter with no default. Below the
  floor a call that left the argument out raised the lookup's `TypeError`.
  Under the default `TOOL_FAILURE` policy that reached the sidebar as a failed
  call with its text withheld, and the model was told not to retry. It is now a
  retry naming the argument, and the next call reaches the row. drf-mcp 0.50
  floors `djangorestframework-services` at 0.55. The retry's text reaches the
  browser, as every argument-validation retry's already does; it names only the
  arguments the model left out, never a value it sent.
- **A capability or audit logger forwarded to the server sees the tool's own
  exception.** `django-pydantic-agent` 0.27 pins its tool-failure policy
  outermost and its audit capability innermost. The admin uses neither
  directly; it forwards `capabilities=` and `audit_logger=` to `AGUIServer`
  through its keyword arguments, so two things change for what a project
  forwards. A capability passed through is handed the tool's own exception in
  its error hook, where it was handed the policy's redacted copy, unless it
  pins itself innermost. And a call the tool guard held is recorded by
  `audit_logger=` only once it is resumed and runs; a tool that defers itself
  is no longer recorded as a failure. 0.27 also raises that package's own
  extras onto drf-mcp 0.50 and `djangorestframework-pydantic-ai` 0.33, the
  paired band.
- **An install now reaches the current pydantic-ai.** `django-ag-ui` 0.67
  depends on `pydantic-ai-slim[ui]` where it had `[ag-ui]`. From 2.47 the
  `[ag-ui]` extra caps `ag-ui-protocol` below 1.0 while `django-ag-ui` has needed
  1.0 since 0.63, so below 0.67 a resolver settled on `pydantic-ai-slim` 2.46 at
  most and said nothing; this repository's lock was on 2.43. 0.67 is the floor at
  which an admin install reaches the pydantic-ai that `django-pydantic-agent`
  0.27's work targets. **The floor alone does not move an already-resolved
  `pydantic-ai-slim`**, because 2.46 still satisfies `django-ag-ui`'s own floor
  on it. Upgrade it by name: `uv lock --upgrade-package django-admin-agent
  --upgrade-package pydantic-ai-slim`, or `pip install -U django-admin-agent
  pydantic-ai-slim`. A project that depends on `pydantic-ai-slim[ag-ui]` or
  `pydantic-ai[ag-ui]` itself should switch it to `[ui]`, since either one
  brings the cap back. `uv.lock` here now resolves `pydantic-ai-slim` 2.54.0
  (was 2.43.0).

  Nothing else is owed on upgrade. No web component change ships in this
  release, and the sidebar needs no code change for any of the three floors.

## [0.49.0] — 2026-09-24

### Fixed

- **A field selection a bridged tool refuses while rendering is now one retry
  the model can correct, not a failed call.** Floors the `[mcp]` extra at
  `djangorestframework-mcp-server>=0.49` (was `>=0.48`), `django-ag-ui>=0.65`
  (was `>=0.64`) and `django-pydantic-agent>=0.26` (was `>=0.25`), which move
  together. On a sidebar given `drf_mcp_server=`, a read-shaping argument the
  tool's serializer rejected while rendering its result -- most often a
  selection written against a paged changelist's envelope rather than its rows
  -- escaped the tool, so the call failed with its reason withheld and the
  model could not tell what to change. It now comes back as a retry that names
  the argument and quotes the serializer, and the next call returns the page.
  The retry's text reaches the browser, as every argument-validation retry's
  already does; it is the serializer's own client-facing wording, and it is
  produced only for a value the model sent.

## [0.48.0] — 2026-09-23

### Fixed

- **A tool that opens another admin page now reads done once it has, instead
  of "not finished".** Vendors `@artooi/ag-ui-web-component` 0.41.2 (was
  0.41.1). The navigating tools -- opening a changelist or a change form,
  applying a filter -- reload the page, and the sidebar on the landed page
  answers the call and carries on the run. The answer always reached the
  agent, but the call's card was never told: it spun through the rest of the
  run, and when the run ended it was marked "not finished" on the one call
  known to have finished.
- **A tool call the server refused still reads as refused after a page load.**
  Floors `django-ag-ui>=0.64` (was `>=0.63`). A project that mounts a
  conversation store gets a thread index in the sidebar, and each page load
  then replays the server's copy of the conversation rather than the tab's.
  Before 0.64 that copy lost each call's outcome, so a refused call shown as
  an error came back from the next click as done. A project with no
  conversation store was not affected. Conversations stored before the server
  is upgraded are not rewritten, so a refused call in one of those still
  reloads as done.

  Nothing else is owed on upgrade. The component adds no host opt-in between
  the two pins, and both fixes are on the default path.

## [0.47.0] — 2026-09-22

### Changed

- **Vendors `@artooi/ag-ui-web-component` 0.41.1 (was 0.40.0) and floors
  `django-ag-ui>=0.63` (was `>=0.62`). The two move together, because neither
  is safe without the other.** The component now runs on the AG-UI 1.0 client,
  which deletes every field its schema does not declare, both from an event it
  receives and from a request it sends. Two of the sidebar's fields were
  exactly that: the `outcome` that settles a refused or declined tool call's
  card as an error instead of done, and the refs to files a user attached,
  which the next message carries to the server. django-ag-ui 0.63 moves both
  into the `metadata` the 1.0 schema does declare, and the vendored component
  reads them there.

  Against an older server this bundle would render every refused tool call as
  a success, and an attached file would never reach the agent -- the upload
  succeeds, the chip shows, and the model is asked about a document it was
  never given. The floor is what rules that pairing out.

  Nothing else is owed on upgrade. The component adds no host opt-in, and the
  one API it deprecates, `AgUiClient.annotatedMessages`, is not called by this
  package's scripts. A conversation stored before the upgrade keeps its tool
  outcomes and attachment chips: the component reads the older top-level
  fields as a fallback.

  The bundle every admin page loads is about a tenth larger than the one it
  replaces rather than nearly half as large again: 1.0 made it import zod in a
  way no bundler can tree-shake, which carried every locale zod has, and the
  component's own build now resolves that before it is vendored here.

## [0.46.0] — 2026-09-21

### Changed

- **Floored at `django-pydantic-agent>=0.25` (was `>=0.24`), and the `[mcp]`
  extra at `djangorestframework-mcp-server>=0.48` (was `>=0.46`). The two move
  together, because the first is built on the second.** These are the floors an
  `AdminAgentServer(drf_mcp_server=...)` installation feels; an admin wiring no
  `MCPServer` is unaffected.

  django-pydantic-agent's bridge used to list a drf-mcp registry once per run
  and memoise it. A tool an operation-scope affordance refused when the
  conversation started was therefore missing until it ended, and one whose
  condition closed part-way through stayed on offer until a call came back
  refused. From 0.25 the bridge builds every tool definition once and asks only
  availability on each model step, so the agent's tools track the registry as a
  fresh `tools/list` would.

  It also says what is missing. Each tool an unmet condition left out is named
  in that step's instructions with the condition's own `reason`, so a staff user
  asking the chat beside a changelist for an operation that cannot run right now
  is answered in the sentence whoever wrote the rule chose, instead of with
  whatever the model infers from a tool's absence.

  drf-mcp 0.48 is what makes that possible: a server answers in process which
  tools a listing leaves out and why, and lists every tool the caller may see on
  request, whether or not a condition refuses it right now. The second exists
  because a bridge memoising definitions from a filtered listing has no
  definition for a tool that becomes available later. Neither is a wire change,
  and nothing about the admin's own tools changed.

- **Floored at `django-ag-ui>=0.62` (was `>=0.61`).** That release carries the
  same two floors for the transport itself, so stating it here keeps this
  package's row answering which version works rather than which one would
  arrive transitively.

## [0.45.0] — 2026-09-18

### Changed

- **The vendored web component is `@artooi/ag-ui-web-component@0.40.0` (was
  `0.39.0`).** The committed bundle is byte-identical to the published package,
  which `vendor-bundle-verify` asserts on every run.

  Most of what it brings is repair rather than new surface. A tool card called
  with no arguments stops drawing an empty ARGUMENTS region, and an empty row of
  skill chips stops taking space above the composer. A checkpoint continuation
  now waits for the run in flight, is let go of when its first save fails, keeps
  the continued exchange with its conversation, and parks a turn typed between
  picking a checkpoint and its run starting. An element removed from the document
  and inserted again is treated as one element rather than two.

  Two changes are visible on a phone, which is where the admin sidebar is
  hardest to use. A full-screen panel stays on the visible screen when a keyboard
  opens under it, and no longer runs under Safari's bars when there is no
  keyboard. On a viewport 600px wide or narrower the composer now stays at the
  foot of the panel with the greeting over the space above it, instead of being
  centred halfway up with an empty band under it -- which matters for
  `PLACEMENT = "page"`, the one placement that shows a greeting by default.

- **The adoption pass found no host wiring owed, which is a result rather than a
  skipped step.** 0.40.0 has no `Added` section at all: both of its changes are
  on by default. `askUserRenderer` falling back to the built-in question card on
  a throw needs no call here, because this package sets no renderer; and the
  small-viewport composer is the default shape, with `data-small-viewport="off"`
  available as an opt-out that no setting surfaces, because the docked shape is
  the one an admin on a phone wants.

- **Floored at `django-ag-ui>=0.61` (was `>=0.60`).** 0.61's SSE response carries
  a heartbeat, so the silence while a model thinks or a slow admin tool runs
  stops reading as a dead connection to the proxies in front of a Django
  deployment -- an AWS Application Load Balancer and nginx each cut an idle
  stream at 60 seconds by default, and a sidebar answering a real question is
  regularly quieter than that. Below the floor the connection closes mid-run and
  the answer never arrives, which is indistinguishable from the agent failing.
  0.61 also stops a delegated sub-agent running on after the client that asked
  for it has gone, which in an admin is the ordinary case rather than an edge
  one: the sidebar lives on a changelist and a user clicks through mid-run.

- **The `[mcp]` extra is floored at `djangorestframework-mcp-server>=0.46` (was
  `>=0.45`).** A `ServiceSpec` declaring `many=True` now registers as a tool
  taking its list under one named argument, so an `MCPServer` carrying a bulk
  spec reaches the agent as a tool whose result the card renders as a list, where
  registration below this floor refused the spec and offered the agent nothing
  for it. 0.46 also stops a `many=True` chain step collapsing its list to one
  row, and refuses a chain inheriting such a step's `input_serializer`. It floors
  `djangorestframework-services` at 0.53.0 in turn, and hard: below it a bridged
  tool call raises `TypeError` while the package still imports.

- **Floored at `django-pydantic-agent>=0.24` (was `>=0.23`), which buys this
  package no behaviour.** That release changes no code in
  `django-pydantic-agent`; it raises that package's own extras onto the drf-mcp
  band the `[mcp]` extra now declares. It is stated for the reason the whole
  dependency is stated rather than left transitive: `django-ag-ui` 0.61 requires
  it anyway, and the row answers which version works rather than which one would
  arrive on its own.

## [0.44.0] — 2026-09-17

### Changed

- **Vendors `@artooi/ag-ui-web-component` 0.39.0, and renders the signed-in
  user's name as `user-name`.** Under `PLACEMENT="page"`, an empty conversation
  now greets the user as *Hello, {name}* with the composer centred beneath it,
  and the composer slides to its usual place when the first message is sent.
  The name is the one the admin's own header welcomes them by --
  `get_short_name()`, else `get_username()` -- so the page never greets
  somebody differently from the header above it. It is presentation only: the
  component never sends it and scopes nothing by it, unlike `user-key`. The
  default floating panel, `"sidebar"` and `"embedded"` show no greeting, so for
  them the attribute changes nothing.

  What else 0.39.0 changes in the admin, with nothing to configure:

  - Every tool call gets an answer before the next request. A call cut off by
    Stop, or naming a tool the page does not have, used to go out with no
    result, which some model providers refuse; it is now answered as *not
    finished*, and its card says so rather than claiming it was done. (A call
    cut off by a run error was already answered by django-ag-ui.)
  - A reload while a tool call waits for approval restores that card as not
    finished, where it showed a spinner that never stopped.
  - The conversation list slides over the transcript at every width, where a
    wide `"page"` panel used to dock it beside the transcript and push the
    conversation sideways.
  - Under `"sidebar"` and `"page"`, the corners inside the panel stay round
    while its frame stays square.
  - Focus moves into the composer on *New chat*, and into the conversation list
    or the checkpoints panel when either opens.

  **A project overriding `noResult` in `STRINGS` should move that text to
  `callNotFinished`.** 0.39.0 no longer draws `noResult`, so the override is
  silently unused; `toolInterrupted` and `interruptedLabel` label the new card
  status.

- **`django-ag-ui` is floored at `>=0.60` (was `>=0.59`) and
  `django-pydantic-agent` at `>=0.23` (was `>=0.21`), so a refused tool from
  `AdminAgentServer(drf_mcp_server=...)` renders as failed.** That server's tools
  reach the agent through django-pydantic-agent's in-process bridge, and below
  0.23 the bridge returned a refused call as the tool's value, which pydantic-ai
  records as a success: `TOOL_CALL_RESULT` carried no `outcome`, and the vendored
  card settled the call to done. 0.23 raises `ToolFailed` with the server's
  sentence and the refusal's code, so the card shows it failed. django-ag-ui
  0.60 floors django-pydantic-agent at 0.23 and holds this with a test. The
  configuration page now says that the failed call's text is the server's own
  and that `TOOL_FAILURE.INCLUDE_DETAIL` does not redact it, where its note on
  refusal reasons had said every non-permission refusal withholds its reason by
  default. The floor stated in `README.md`, `CLAUDE.md`, `docs/installation.md`
  and the upstream-drift workflow moves with it.

- **The `[mcp]` extra is floored at `djangorestframework-mcp-server>=0.45` (was
  `>=0.37`).** Below 0.44, once a bridged server's specs declared drf-services
  affordances, a chain tool ran a step whose service's own affordances refuse it
  and reported success, and the `outputSchema` handed to the model as its return
  schema left out the `affordances` object each rendered item carries. 0.45
  serves a refusal's `code`, which the bridge appends to the failed call's text,
  and resolves a chain tool's `RETRIEVE` step to its row before the object-level
  permission judges it: below it a selector returning a queryset skipped that
  check, and a chain step rendered without an output serializer answered with
  the text of the row the rule refuses. It also refuses a `many=True` service
  spec at registration. 0.45 floors `djangorestframework-services` at 0.52.1 in
  turn. The floor stated in `CLAUDE.md`, `docs/installation.md` and the
  upstream-drift workflow moves with it.

## [0.43.0] — 2026-09-14

### Changed

- **Vendors `@artooi/ag-ui-web-component` 0.38.0, and floors
  `django-ag-ui>=0.59`.** Both halves of one change, so the admin surface and
  any frontend built beside it run the same component.

  0.38.0 stops the sidebar drawing an empty message bubble above every tool
  call. pydantic-ai 2.37 opens and closes an empty text message there so that
  the `parentMessageId` on `TOOL_CALL_START` names a message the stream
  announced; the component rendered it, at 16px, between the question and the
  card. It was also present live and absent after a reload, since the restore
  path had always skipped such a message.

  The `django-ag-ui` floor is the server half: 0.59.0 floors pydantic-ai at the
  version that emits the announced id. Raised as currency rather than
  necessity -- with the new bundle the sidebar renders correctly either way --
  but a floor a release behind means the admin and the component disagree about
  which wire they are for.

  **The adoption pass found nothing else owed, which is a result rather than a
  skipped step.** 0.38.0's other entries are an internal regrouping of `src/ui/`
  and the event detail shapes moving into their own modules; the exported symbol
  set is identical across the two tags (173 either side, none added or removed)
  and no `data-` attribute changed, so there is no host opt-in to wire. That is
  the opposite of the 0.29 to 0.30 hop, where all four additions needed one.

## [0.42.0] — 2026-09-06

### Changed

- **The vendored web component is `@artooi/ag-ui-web-component@0.37.0`**, which
  reports a send that would otherwise vanish. An element with no `endpoint`
  swallowed every message *after* the two visible halves of a working send had
  already happened — the bubble was in the transcript and the submit event had
  fired — so the composer cleared, the message appeared to go, and nothing was
  ever requested. It now names the missing attribute on the console and says so
  in the transcript.

  Not an inert re-vendor, and checked rather than assumed: the bundle grows 779
  bytes and first differs at char 246266, well before the embedded version
  string. Two smaller silent failures ride along — a checkpoint resumed with an
  empty composer, and a `data-strings` or `data-skills` value that will not
  parse.

  **Nothing is owed on the host side**, which is a result rather than a step
  skipped. The three changed rows in the component's own reference are
  modifications, not additions: no new attribute, property or method, and the
  only new public surface is a CSS part. The check that mattered was the last
  one — this package hands the component `data-strings` verbatim, so a key
  allowlist here would have silently dropped the two new string keys. There is
  none; `_strings_json` is a bare `json.dumps`.

- **The `django-ag-ui` floor is `>=0.58`.** That release floors
  `djangorestframework-pydantic-ai` at 0.27, which stops a spec dispatch leaving
  a database connection open on asgiref's shared thread — a leak that survives
  an HTTP request, because `request_finished` closes the connection belonging to
  the *request's* thread and `django.db.connections` is thread-local.

  The `[mcp]` extra's `djangorestframework-mcp-server>=0.37` deliberately does
  not move, though 0.41 is published: its work is the OAuth surface the
  in-process bridge never reaches, so raising the floor would narrow what a
  consumer may resolve in exchange for nothing. The **lockfile** was moved to
  0.41.0 all the same — a stale lock and a load-bearing floor are different
  claims, and the manual sibling audit is what catches the first, because
  Dependabot's `uv` group has never once proposed a first-party bump.

### Fixed

- **`SidebarAdminSite` no longer hands a signed-out visitor the route manifest.**
  `each_context` runs for the admin's login page like every other admin page, and
  it was building a full sidebar context there. That context carries
  `build_route_map()`, which takes no user and walks `admin.site._registry`
  **unfiltered** — so a template rendering it unconditionally published an
  inventory of every registered model, its label and its admin URL to anyone who
  could reach the login page.

  An anonymous request now gets an empty `django_admin_agent`. It is falsy, so
  `{% if django_admin_agent %}` is the natural guard and a host that already
  wrote one is unaffected; `{{ django_admin_agent.endpoint }}` resolves to the
  empty string either way, so a host rendering unconditionally is no worse off
  than before — its launcher was already inert for a visitor the endpoint
  refuses. It loses only the manifest it should not have had.

  This completes the previous release's fix, which covered the template tag and
  deliberately left this path alone on the grounds that the render decision is
  the host's. That remains true of the *markup* and is not true of the *content*.

  Two states here, not the tag's three: `AdminSite.each_context` reads
  `request.user` itself and raises first, so "no user to judge" cannot be
  reached — pinned by a test, so nobody adds a conjunct no test could hold.

- **The sidebar rendered on the admin login page**, where nobody is signed in and
  the endpoint behind the launcher would refuse them. `{% django_admin_agent_sidebar %}`
  is installed in `admin/base_site.html`, and the login page renders that
  template's branding block like every other admin page — so the one page reached
  before signing in offered a chat that could only ever answer 401, and loaded the
  bootstrap module, the route manifest and the skill catalog to do it.

  **The route manifest is the part worth upgrading for.** `build_route_map()`
  takes no user and walks `admin.site._registry` unfiltered, so the login page
  served an unauthenticated visitor a JSON inventory of **every registered
  model** — app label, verbose name and admin URL apiece. Nothing there is a
  credential and admin URLs are guessable one at a time, but the complete list is
  not something a signed-out visitor should be handed, and it was being handed
  over by default. Reported as a cosmetic oddity; it is not one.

  The tag now renders nothing when the request carries an anonymous user. It is
  not a styling choice a host might want either way: the agent view requires an
  active staff user, so a launcher offered to a signed-out visitor is dead UI.

  Two states are deliberately unchanged. A signed-in principal renders exactly as
  before, and a context with **no** `request` — or a request that never met
  `AuthenticationMiddleware` — still renders, because "nobody to refuse" is not
  the same answer as "refused": a template rendered outside a request cycle has no
  visitor to gate on, which is the degradation the tag already documented.

  `SidebarAdminSite.each_context` is unchanged. That path hands the context to
  your own template, which is where the decision belongs there; `each_context`
  runs for the login page too, so guard your markup with
  `{% if user.is_authenticated %}`. Both docs pages now say so.

## [0.41.0] — 2026-09-05

### Changed

- **The `django-ag-ui` floor is `>=0.57`**, adopted for what it documents rather
  than for anything it does. That release corrects the same `FORWARD_REASONING`
  claim fixed here, on the page this package's docs now send a reader to. A floor
  is the only way to say "the page you will land on is the corrected one", and
  landing on the old one is how the misunderstanding survives a fix.

  Nothing in this package's behaviour depends on it: 0.57.0 changes no behaviour,
  and its other change is a `[spec-tools]` floor under an extra this package does
  not take.

### Fixed

- **The reasoning docs said the thoughts region needs a thinking budget**, which
  reads as a promise that a staff member cannot see a chain-of-thought you did
  not ask for. It is not one. Several models reason by default and cannot be told
  not to — Pydantic-AI marks `deepseek-reasoner` `thinking_always_enabled` for
  that reason, and builds a thinking part out of an OpenAI-compatible provider's
  `reasoning_content` without consulting any setting — so pointing `MODEL` at one
  of those renders its reasoning in the sidebar with `MODEL_SETTINGS` empty.

  That is worth stating here rather than only upstream, because this package
  decides the audience. A model's private reasoning restates the system prompt,
  reasons aloud about the user, and discusses tools it chose not to call, and the
  sidebar shows it to every staff member who can open a changelist. The page now
  says so and names `FORWARD_REASONING` as the way to turn it off.

  Nothing here changed behaviour; the correction is upstream's in
  `django-ag-ui` 0.57.0, and this is the half that inherited the claim.

## [0.40.0] — 2026-09-05

### Changed

- **The vendored web component is `@artooi/ag-ui-web-component@0.36.0`**, which
  settles a tool card to *error* or *declined* when `TOOL_CALL_RESULT` carries
  an `outcome` saying the call failed or was refused. Until now every result
  settled *done*, so a refused tool call rendered as a successful one with the
  reason folded inside it.

- **The `django-ag-ui` floor is `>=0.56`**, and it moves in the same release for
  a reason worth stating: 0.56 is what puts that `outcome` on the wire. Below it
  this package would ship a client watching for something its own server never
  sends, and every refused tool call would go on rendering as a success. The two
  halves are only right together.

  The previous floor's reason is subsumed, not dropped: 0.55 is where an
  endpoint with no model is refused at the mount rather than one request later.

### Notes

- **The adoption pass found nothing else owed**, which is recorded because it is
  a result rather than a step that was skipped. All three of 0.36.0's entries
  are automatic -- the rendering is read by the component itself, and this
  package's own registered tools signal failure by throwing, which the component
  already maps to a failed outcome without being asked. Verified by grepping the
  vendored bundle for the new symbols and the host script for the calls, not by
  reading the changelog and assuming.

## [0.39.0] — 2026-09-05

### Changed

- **The `django-ag-ui` floor is `>=0.55`**, for a refusal this package is the
  reason to want. From 0.55 an endpoint with no model is refused at the mount
  rather than one request later, and the sidebar is mounted by
  `AdminAgentServer` inside `admin.site.urls` -- so a project that installs it
  and forgets `DJANGO_AG_UI["MODEL"]` used to get a working admin and a chat
  that failed on its first message, in a stream, with the panel already open. It
  now fails where every other Django misconfiguration fails.

- **The vendored web component is `@artooi/ag-ui-web-component@0.35.2`**, two
  releases on from 0.35.0 and neither of them behavioural. The changelog read
  across both found nothing to wire up, and the bundles confirm it: all three
  are the same 556830 bytes, and each hop differs in one region at the same
  offset, the embedded version string. 0.35.1 names the symptom of forgetting
  `defineAgUiChat()`; 0.35.2 makes that note render, since it had been written
  in a syntax the README is not processed by.

  The re-vendor keeps the pin honest rather than adopting a capability, and the
  browser suite was rerun against it because a re-vendor that is asserted to be
  inert and not driven is just an assertion.

## [0.38.0] — 2026-09-05

### Added

- **The agent can move the panel it is speaking from.** Four tools -- read the
  surface, send it to a corner, minimise it to the launcher, restore it -- so
  "let me move this aside so you can see that row" is a sentence it can act on
  rather than apologise for. This sidebar sits on top of the changelist it is
  being asked about, which is the one problem a chat pinned to its own tab
  never has. Every move is written into the transcript with an undo beside it,
  because a panel that rearranges itself silently is worse than one that stays
  in the way.

  **On by default**, and that is the opposite of the call made for the
  agent-facing chart route, which stays off. The difference is what the widened
  surface can reach: `render_chart` draws whatever the agent decides to draw,
  while these four move this sidebar and nothing else -- they read no model,
  change no row and touch no data. What is left is four tool definitions in
  each request, and `CHAT_SURFACE_TOOLS = False` is how a project declines to
  pay it. Worth declining for a placement that owns its own position and has no
  collapsed state, since there the tools can only ever answer that they did
  nothing.

## [0.37.0] — 2026-09-04

### Added

- **`START_OPEN`**, the way back to the behaviour the vendored component just
  changed. From web component 0.35.0 a corner placement rests at its launcher
  on a first visit rather than opening itself, and the default placement here
  *is* a corner one -- so every project that has not set `PLACEMENT` sees the
  change. `False` by default, because a changelist nobody asked to have covered
  is the better arrival, and `True` restores what 0.36.0 did. It decides the
  first visit only: a user's own collapse or expand is stored and wins after.

### Changed

- **Vendored web component 0.35.0** (from 0.34.0). What reaches the sidebar
  without anyone opting in:

  - **A phone-sized layout.** At 600px and below the panel is full-bleed
    instead of a floating box scaled down, sized to the part of the screen the
    on-screen keyboard leaves rather than to a `100dvh` that ignores it, and
    every control is a thumb-sized target under a coarse pointer. An admin
    driven from a phone was the case this did worst.
  - **A composer that keeps what you typed.** Enter during a run queues the
    message and sends it when the run settles, instead of doing nothing at all
    and silently; Up and Down walk back through what you have already sent; and
    a paste over 5000 characters becomes an attachment, which this sidebar
    already has somewhere to put because it configures `data-attachments-url`.
  - **A conversation list that can be narrowed** once there are eight or more,
    and that docks beside the transcript instead of over it on a wide panel.
  - **Geometry that agrees with itself.** A dragged panel, a resized one and a
    restored one now stop on the same line, 8px inside the screen -- one of
    them used to weld itself to the boundary and then jump a whole gutter
    inward the next time the window changed.

  Two capabilities in it are **not** switched on here, for the reason
  `enableCharts(["tool"])` is not: each is a new thing the *agent* can do
  rather than a fix, so it is the project's call. `createChatSurfaceTools`
  lets the agent move or minimise the panel it is speaking from -- the
  strongest fit this component has for a chat sitting over a changelist -- and
  `showHighlightOverlay` rings an element on the admin page from outside it,
  with a scrim or a travelling gradient. Both are exported from the vendored
  bundle and documented under "Opting in to more" in the configuration guide.

  Nothing is owed on the reserved-edge tokens: Django's own admin stylesheet
  has no sticky or fixed chrome for the widget to sit under, so the four
  `--ag-ui-viewport-inset-*` tokens are a knob for projects with their own
  header rather than something this package should set.

## [0.36.0] — 2026-09-03

### Added

- **`LAUNCHER_DRAG`**, a setting that decides whether users may move the sidebar
  at all. `True` by default -- the component's own default, and what every
  project gets today. `False` renders `data-launcher-drag="false"` and pins the
  sidebar where your CSS puts it.

  It governs **both** gestures, which is why it is worth a setting rather than a
  note. The component's attribute stopped only the collapsed bubble being
  dragged around the screen until web component 0.34.0; it now stops the open
  panel being dragged by its header as well. An admin layout that places the
  sidebar deliberately had no way to say so, and would have had two gestures to
  fight rather than one.

  A docked `PLACEMENT` already fixes the position on its own, so this is for the
  floating default. The browser suite asserts the panel actually stays put,
  because a passthrough that renders the attribute and reaches nothing is the
  failure worth catching.

## [0.35.0] — 2026-09-03

### Changed

- **Vendored web component 0.34.0** (from 0.33.1). Two things reach the sidebar
  with it:

  - **The open panel moves by its header**, the way a window moves by its title
    bar. Until now a chat sitting over the changelist it was being asked about
    could only be moved by collapsing it and dragging the bubble, which is the
    affordance an admin reaches for least when the panel is in the way of the
    row they are reading. The bubble travels exactly as far as the panel, so
    collapsing afterwards leaves it where the panel was, and a position dragged
    this way survives collapsing, reopening and reloading.
  - **A chart no longer grows with the panel.** It was drawn into a fixed
    480x220 frame and scaled to whatever width its block had, while the block
    stretched to the transcript's full width -- so an admin who dragged the
    panel wider got the chart magnified with it: 3.25x type in a 1100px panel,
    and a figure tall enough to push the answer it belonged to off the screen.
    It now takes the width it needs and stops, at `--ag-ui-chart-max-width`
    (480px), and is drawn one unit per CSS pixel so a 10px axis label is 10px at
    every panel size. This one lands squarely on this package, which turns
    pushed charts on for the surface in `admin_agent.js`.

  **Nothing needed a host opt-in.** Checked rather than assumed: the component's
  public exports are unchanged between the two releases, and its one new
  host-facing name is the `--ag-ui-chart-max-width` token, which has a default
  this package has no reason to override. The header drag is on by default for
  the floating placement the sidebar leaves in place unless a project sets
  `PLACEMENT`.

  `tests/e2e/test_vendored_capabilities.py` grows three assertions that measure
  both capabilities where admins actually meet them. Against the 0.33.1 bundle
  the panel does not move at all and the chart renders 1066px wide instead of
  480.

  **One gap this pass surfaced, unchanged by the release but widened by it:**
  the component's `data-launcher-drag="false"` opt-out has no settings
  passthrough here, and from 0.34.0 that attribute governs the header drag as
  well as the launcher's. A project that wants the sidebar to stay where its CSS
  puts it currently has no way to say so.

## [0.34.1] — 2026-09-03

### Fixed

- **Vendored web component 0.33.1** (from 0.33.0), where a markdown table in an
  answer finally scrolls inside its own box instead of shredding its columns.

  The component's stylesheet always said a wide table should scroll. It could
  not: `.message` set `word-break: break-word`, the legacy spelling of "break
  anywhere", which drops the **min-content width** of every descendant to a
  single character. A table's column algorithm takes min-content as an input, so
  the table always fitted and the `overflow-x: auto` beneath it had nothing to
  scroll — the columns absorbed the pressure by rendering one letter per line
  instead. A seven-column header row came out 162px tall. Reported against
  0.32.0 and present at least as far back as 0.27.0.

  **Nothing needed a host opt-in, and this time that is trivially so** — the
  release is one CSS declaration. Checked rather than assumed: the bundle's
  count of `data-`, `enable`, `offer` and `register` occurrences is identical
  either side of the bump, so no new host-facing surface arrived with it.

  `tests/e2e/test_vendored_capabilities.py` grows an assertion that measures a
  seven-column table where admins actually meet it, in the sidebar. It fails
  against the 0.33.0 bundle.

## [0.34.0] — 2026-09-02

### Changed

- **Vendored web component 0.33.0** (from 0.32.0). Four things reach the
  sidebar with it:

  - **The panel resizes from every edge and corner**, not one grip. The rule is
    that the edge a grip does not drag is the one that stays put, and a drag on
    the edge the layout was *holding still* moves the panel as well as resizing
    it -- a floating panel pinned bottom-right could not grow rightward at all
    before.
  - **The collapsed launcher can be dragged anywhere**, and the panel opens into
    whichever side of it has the most room. Where the panel fits on neither
    side, it is clamped into the viewport and the launcher keeps its position.
  - **Files can be pasted into the composer**, wherever `ATTACHMENTS` are
    configured -- the same condition drag-and-drop already had. Text pastes are
    untouched.
  - **Copy puts a table on the clipboard as a table.** It read the bubble's
    `textContent`, which welds a table into one run of cells; it now offers
    `text/html` alongside a structurally serialised plain flavour. The action
    buttons also grew to a reliable tap target and gained a label that shows on
    keyboard focus, which a `title` attribute never does.

  **Nothing here needed a host opt-in, and that is the finding rather than the
  absence of one.** Every addition is on by default or an opt-out, where 0.29 to
  0.30 was four host opt-ins in a row that would have shipped invisibly.
  Confirmed by reading the component's changelog between the pins, grepping the
  vendored bundle for each new symbol, and checking that `data-launcher-drag`
  reads as an opt-out rather than an opt-in.

  What changes without a line of Python moving is what every admin sees. The
  sidebar leaves `placement` unset unless a project sets `PLACEMENT`, so the
  default admin is the floating panel -- which is exactly the placement the
  grips and the draggable launcher apply to. A project that docks the sidebar
  gets neither, by the component's own rules.

### Added

- **An end-to-end test for what a re-vendor actually adopted.** A re-vendor is
  not an adoption: the bundle is a build artefact from another repository, and
  swapping it changes what every admin sees. `tests/e2e/test_vendored_capabilities.py`
  asserts the placement this package defaults to, that all eight grips reach the
  sidebar, and that a real mouse drag moves the launcher and opens the panel
  where it lands. Two of the three fail against the 0.32.0 bundle; the third is
  about this package's own template and correctly passes either way.

## [0.33.0] — 2026-08-31

### Changed

- **Vendored web component 0.32.0** (from 0.31.1), where the delegation panel
  learned to read AG-UI's own `SUBAGENT_STARTED` / `SUBAGENT_FINISHED` /
  `SUBAGENT_ERROR` events. A delegated sub-agent's lifetime now arrives on the
  protocol's vocabulary instead of a `CUSTOM` convention; the child's individual
  tool calls still ride `ag_ui.subagent`.

  **Nothing here needed a host opt-in, and that is the finding rather than the
  absence of one.** The three new handlers are wired inside the element, so the
  panel works on the vendored bytes alone — unlike `enableCharts()`, `user-key`
  or the four additions in 0.30.0, each of which sat inert until `admin_agent.js`
  called them. Checked the way that rule asks: the component's changelog read
  between the pins, then the bundle grepped for the new symbols and the host
  script for calls it does not make.

  This package configures no delegation of its own, so the sidebar shows nothing
  new by default. It reaches consumers who wire one through the `**kwargs`
  passthrough to `AGUIServer` — `capabilities=[SubAgentObserver(SubAgents(...))]`
  — and for them the vendored bundle is what renders it.

- **The `django-ag-ui` floor stays at `>=0.53`**, deliberately, and the contrast
  with 0.31.0 is the reason to say so. That release raised it *because* the
  component could not draw a delegation the server never streamed. This one does
  not, because web component 0.32.0 still narrows the five-phase `CUSTOM` shape a
  0.53 server sends — a tested back-compat path in that package rather than an
  accident of how the config next door happens to be written. Both server
  versions render the panel fully, so requiring 0.54 would buy a consumer
  nothing.

## [0.32.1] — 2026-08-31

### Changed

- **Vendored web component 0.31.1** (from 0.31.0). Currency rather than a fix:
  0.31.1 stops a collapsed widget keeping its box inside a flex or grid parent,
  and this sidebar is `position: fixed` on the component's floating default, so
  it was never affected -- the panel hides, a launcher appears, and the page does
  not reflow, which is what floating is for.

  It is taken anyway so the bundle here stays level with what other consumers of
  the component run. A gallery or a project showing this sidebar beside its own
  embedded chat should not be demonstrating two builds of one component.

  No host opt-in rides along: 0.31.1 is a CSS-only change to the in-flow
  placements, so there is nothing for `admin_agent.js` or the template to call.


## [0.32.0] — 2026-08-30

### Changed

- **Vendored web component 0.31.0** (from 0.30.0), where the rating pair became
  opt-in rather than default-on.

  0.31.0 exists because of what this package found one release earlier. The
  thumbs fire `ag-ui-feedback` and store nothing by design, and nothing here
  listens -- so 0.30.0's default put two controls in the sidebar that latched
  `aria-pressed` on click and recorded nothing, telling a reader their rating had
  been taken. That was not an admin quirk: neither this package nor any of the
  four gallery frontends listens for the event, so every known consumer was
  shipping it. The component now asks.

- **`MESSAGE_ACTIONS` now states the component's default rather than subtracting
  from it.** Its value is unchanged at `"copy,retry"`. What changed is why: it is
  no longer correcting a wrong default, it is how a project that wires its own
  `ag-ui-feedback` listener asks for the thumbs back, and insurance against the
  admin's row moving if the component's default ever does.


## [0.31.0] — 2026-08-30

### Added

- **`MESSAGE_ACTIONS`, defaulting to `"copy,retry"`.** Web component 0.30.0 puts
  a copy / retry / thumbs row under every finished answer. The rating buttons
  fire an `ag-ui-feedback` event and deliberately store nothing, because a rating
  belongs to whatever a project already uses for product signal — and this
  package listens for no such event. Shipping the default would have put two
  controls in the admin that visibly do nothing. A project that wires its own
  listener sets `"copy,retry,feedback"`.

  This is what a re-vendor does not do on its own. The bundle carries
  `formatToolPayload`, `data-max-tool-rounds`, `data-message-actions` and the
  sub-agent panel whether or not the host asks for any of them, and only one of
  the four needed a decision here. Adopting is reading the component's changelog
  and then grepping both the bundle and the host script.

### Changed

- **Vendored web component 0.30.0** (from 0.29.0) — the sub-agent progress panel,
  a presentation hook for the tool-card body, a tool-round budget, and a README
  whose claims are now checked rather than only its symbol names.
- **Floors raised** to `django-ag-ui>=0.53`, `django-pydantic-agent>=0.21` and
  `djangorestframework-mcp-server>=0.37` (the `[mcp]` extra). 0.53 is what routes
  a delegated sub-agent's progress onto the SSE stream, which the vendored
  component now draws; below it the panel would have nothing to render.

### Fixed

- **The compatibility table stated its floor twice and only one was checked.**
  Each row carries a version column and a `(>=X, no ceiling)` parenthetical, and
  the gate read only the column — so a sweep could leave a row saying
  `| 0.53 | from PyPI (>=0.49) |`, a table contradicting itself while CI stayed
  green. Found by walking into it. A claim stated twice is now checked twice.

## [0.30.0] — 2026-08-29

### Added

- **Quote a selection from the admin page into the chat.** Web component 0.29.0
  offers to quote a selection in its own transcript with no host involvement.
  The half that matters here is the other one: this sidebar's whole premise is a
  chat sitting beside a changelist or a change form, so the text worth asking
  about is almost always on the *page*. Selecting a cell, a validation error or a
  paragraph of a long text field now floats a **Quote** offer beside it, and
  taking it drops the selection into the composer as a markdown blockquote.
  Nothing is sent -- a quotation narrows a question, it is not one.

  **Scoped to `#content`, which is a decision rather than tidiness.** Unscoped,
  the offer follows a selection made in the breadcrumbs, the module list or the
  user-tools bar, and every drag made to *read* becomes an offer. A project whose
  `base_site.html` renames that container gets the transcript-only behaviour
  rather than a silent fallback to the whole document.

  Driven in a browser rather than asserted off the DOM, because the gesture is a
  selection settled by a pointer and neither is something a static render has.
  All three tests were falsified: remove the opt-in and two fail; widen the scope
  to `document.body` and the third does.

- **The sidebar conversation is scoped to the signed-in principal.** `user-key`
  is rendered from `request.user.pk`, and the component purges the transcript,
  the history-drawer index and any navigation checkpoint when it changes.

  The component keeps a conversation in `sessionStorage`, which is scoped to the
  **tab** and not to the session -- so it survives the navigation a logout is. On
  a shared admin workstation that meant the next person to sign in landed on the
  previous one's transcript, and naming the principal is the only signal there
  is. `pk` rather than `username`, because a renamed account is the same
  principal and a rename should not purge anything.

  Nothing to configure. `build_sidebar_context` takes an optional `user=`, the
  template tag reads it off the request, and `SidebarAdminSite.each_context`
  passes the one it already has -- so an anonymous or absent user leaves the
  attribute off the element entirely and reproduces the previous behaviour rather
  than inventing a shared bucket.

### Changed

- **The vendored web-component bundle moves from 0.27.0 to 0.29.0.** Byte-identical
  to the published artefact, as the release gate requires.

  Two capabilities in that range needed this package to opt in, and both are
  above. The rest arrive on their own: `approveWithEdits` on the approval card
  (off by default, and deliberately -- it is an assertion about what the server
  does with `editedArgs` rather than a negotiation, so it stays the project's
  call), `data-threads-cache` for a deployment that pointed history at a server
  and did not want a second copy in the browser, and `trustedOrigins`.


## [0.29.0] — 2026-08-28

### Upgrading

**A staff user refused by the permission gate now sees the run end, rather than
the agent carrying on around a failed tool.** This follows from the
`django-pydantic-agent` floor: from 0.18 a `PermissionDenied` is re-raised
rather than converted into a tool failure.

The conversion was the problem. A denied call came back to the model as a
generic, retryable failure that spends no retry budget and does not end the run,
so a model asked to try a range of ids could tell a denied row from a missing
one — an existence oracle over rows the acting user cannot read. Refusing to run
is the answer to a denied call.

**Where the reason goes is unchanged, but the route is not.** The refusal no
longer travels the `TOOL_FAILURE` path, so
`DJANGO_AG_UI["TOOL_FAILURE"]["INCLUDE_DETAIL"]` does not govern it there. It
travels `RUN_ERROR`, which django-ag-ui 0.49 redacts under the **same** setting
— so with detail off the user is still told only that the run failed, and the
message still reaches your log and audit trail alone.

**Every other refusal is unchanged** — a redacted-field lookup still raises
`ValueError`, still reaches the model as a failure, and still withholds its
reason unless `INCLUDE_DETAIL` is on.

`ToolFailureConfig(reraise=())` restores the old conversion. Reopening the
oracle to do it is not recommended.

### Security

- **Raised the `django-ag-ui` floor to `>=0.49`, and it has to move with the one
  below it.** django-ag-ui 0.49 redacts the `RUN_ERROR` event under
  `TOOL_FAILURE["INCLUDE_DETAIL"]`; 0.48 did not. That was harmless here until
  the `django-pydantic-agent` floor moved to 0.18 and started routing a
  `PermissionDenied` down the `RUN_ERROR` path — the one path no failure policy
  ever covered. On the two floors as they stood, the permission gate's own
  message was streamed to the browser verbatim with `INCLUDE_DETAIL` off:

  ```text
  ag-ui 0.48: RUN_ERROR "testapp.Author is not readable by this user: ..."
  ag-ui 0.49: RUN_ERROR "The run failed. The failure has been recorded."
  ```

  A project pinning the transport below 0.49 while taking the newer substrate
  re-opens it. **A floor is not a private matter between one package and one
  dependency** — this pair is only wrong together.

- **Raised the `django-pydantic-agent` floor to `>=0.18`.** This package has
  surfaced django-ag-ui's server-side `TOOL_GUARD` since 0.13.0, and below that
  floor the guard did not gate a drf-services spec attached **in process**
  through `service_specs=`. It read one vocabulary — the destructive metadata
  key the drf-mcp bridge stamps — while a `SpecToolset` writes
  `metadata["annotations"]["readOnlyHint"]` instead. The *same* spec was gated
  over the MCP bridge and ungated in process, so a deployment that turned the
  guard on and attached its own specs had a gate that read as on and caught
  nothing arriving by that route.

  The sidebar's own tools are unaffected: they are **frontend** tools, gated by
  the web component's confirmation card, and the server-side guard never claimed
  them. This is about the specs a project adds alongside them.

  The fix shipped in django-pydantic-agent 0.18.0; raising the floor is what
  makes an install of *this* package get it. The floor is deliberately ahead of
  the one django-ag-ui 0.48 declares — waiting for it to arrive transitively
  would mean shipping a release that resolves the broken guard.

## [0.28.0] — 2026-08-26

### Upgrading

**A staff user without model permissions will now get less from the sidebar
than they did before, and that is the point.** If your project grants `is_staff`
broadly and relies on per-model permissions — or on a `ModelAdmin.get_queryset`
override — to scope what each person sees, the agent was previously ignoring
both and is now bound by them. Expect these changes in behaviour:

- A model that is **not registered with the admin site** is no longer reachable
  by any user, superusers included. `django.contrib.sessions.Session`,
  `contenttypes.ContentType` and most third-party tables fall into this group.
  Register a `ModelAdmin` for anything you want the sidebar to reach.
- `introspect.list_models` and `introspect.list_admin_models` now list only what
  the acting user could open in the admin, rather than every installed model.
- A `filter` or `order_by` naming a redacted field is refused rather than run.
  If your project filters on a field whose name happens to match the denylist
  (`keywords` matches `key`, for instance), set `SHELL_FIELD_REDACTION` to a
  regex of your own.
- A tool driven **outside** the mounted endpoint now raises `PermissionDenied`
  unless the call is wrapped in `bind_acting_request(request)`. Nothing mounted
  through `AdminAgentServer` is affected.

### Added

- **CI runs the browser suite, and a bundle that does not work now fails a
  build.** `tests/e2e` is the only suite that loads the vendored web component in
  a real browser, and no workflow ran it — every other job is Python, so a bundle
  that fails to mount left the unit tests, the version check, the size floor and
  the element-marker check all green while the sidebar was dead on every admin
  page. The new `e2e` job runs it on each pull request and blocks the merge gate,
  alongside a `bundle` job that checks the committed bundle byte-for-byte against
  the pinned published component.

  The suite gained the case that gap allowed: a tool pushes a chart, and the test
  asserts it is drawn *and* that the assistant's claim about it matches the
  screen. Plus one for the new-chat button, asserting the conversation it leaves
  is still in the history drawer.


- **`MODEL_SCOPE`** — an optional list of `"app_label"` / `"app_label.ModelName"`
  entries narrowing which models the tools may touch, below what the admin
  already allows. Unset (the default) leaves the admin registry as the scope. It
  can only ever narrow: it never grants a user a model their permissions deny.

- **`bind_acting_request(request)`** — binds the acting admin request for a
  block, for anything driving the tools outside the mounted endpoint (a
  management command, a bespoke agent loop, a test). The endpoint binds it for
  you on every run via its `deps_factory` default, `build_admin_deps`, which
  still defers to a `deps_factory` you pass.

### Changed

- **The vendored web component moves 0.25.0 to 0.27.0**, and two of the releases
  in between change what a user of this sidebar sees.

  **Charts draw.** A tool returning a `ToolReturn` whose `metadata` carries
  `django_ag_ui.chart_activity(spec)` now renders in the transcript, as SVG the
  component builds itself from the numbers. Before, the activity reached the
  browser and was discarded without a warning — while the tool call settled
  successfully, so the model went on to tell the user about a chart that was not
  on screen. The sidebar opts in to that pushed route on your behalf; it adds
  nothing the agent can call, since your own server-side code decides whether
  there is a chart at all. The other route — a `render_chart` tool the *agent*
  may call — widens what the agent can do, so it is left to you:
  `document.querySelector("ag-ui-chat#django-admin-agent").enableCharts(["tool"])`.

  **Starting a new chat no longer deletes the conversation it leaves.** The
  header's new-chat button cleared the active thread from the store on its way to
  minting the next id — the same call the history drawer's own delete action
  makes. The conversation vanished from the drawer, and because the sidebar sets
  `data-threads-url` whenever a conversation store is mounted, the remote store
  answered that `clear` with a `DELETE`: the press that starts a second
  conversation destroyed the first one, on the server. If you mount a
  conversation store, assume some history was lost this way and that upgrading is
  what stops it. A chat nothing was ever sent in is still dropped; it was never
  listed.

  **A deliberate stop is no longer also reported as an error.** Pressing Stop
  could put a warning bubble carrying the browser's own abort text directly above
  the muted stopped note — one cancellation, described twice, once as a failure.

  **Nothing in a project needs adopting.** `newChat()` kept its name and changed
  its meaning: a host calling it as a deliberate wipe must now clear the store
  itself. Nothing in this package calls it, and the built-in button is the only
  caller here. A custom `ClientConversationStore` may implement the new optional
  `newThread()`; without it the element mints the id and hands it over, so an
  existing store keeps working unchanged.

- **Requires `django-ag-ui>=0.48`**, up from `>=0.46`, because the browser half
  of this package now draws charts and the server half of that lives there. 0.47
  is where `chart_activity` first exists; 0.48 is where the server refuses a
  chart payload the browser would silently discard. The second half is the
  load-bearing one — a discarded chart still settles its tool call successfully,
  so the model reports a visual the user cannot see, which is precisely the
  failure this release exists to end rather than move one layer up.

- **The release verifies the vendored bundle instead of re-vendoring it.** Both
  release targets used to run `make vendor-bundle-release` immediately before the
  wheel was built, overwriting the bundle inside the release runner. The tree a
  reviewer read and the suite exercised could therefore be a local build of a
  sibling checkout while the wheel shipped npm's bytes, and neither artefact was
  ever compared with the other — the only guard was a grep for the version
  string, which a local build satisfies because its own source says the same
  version. The committed file is now the artefact: `make vendor-bundle-verify`
  compares the bytes and the release refuses to publish on a mismatch. Adopting a
  version is still `make vendor-bundle-release`, and its result is committed.

- **`shell.*` redaction is documented as what it is: data minimisation, not
  access control.** `redact_sensitive_fields` used to promise that a field like
  `auth.User.password` "never streams to a third-party model"; the value took a
  different route out, and a name-shaped denylist cannot see a secret in a
  column called `pw` or inside a JSON blob either way. The docstring and the
  configuration docs now say what the pass does and what it cannot do, and point
  at reach — leaving a model out of the admin or out of `MODEL_SCOPE` — as the
  control for data that must not leave. The built-in denylist gains `passwd`,
  `passphrase`, `credential`, `salt`, `signature`, `ssn` and `session_data`;
  `otp` and `pin` were deliberately left out, since they ride inside ordinary
  words and a match now blocks a query as well as masking a value.

- **`register_shell_tools`'s docstring says plainly that "shell" names the
  ORM.** The four tools build and read QuerySets and nothing else — no `eval`,
  no `exec`, no subprocess — and the category label comes from an upstream
  vocabulary this package consumes. Renaming it was considered and declined; the
  cost was a reader's time, and it is paid where the reader first lands.

### Security

- **The agent no longer out-privileges the admin it sits in.** Every tool that
  reads a model now asks the acting staff user's own admin and takes its answer:
  the model has to be registered with the admin site, in `MODEL_SCOPE` if you
  set one, and one the registered `ModelAdmin` grants that user view permission
  for — and the rows come from that `ModelAdmin.get_queryset(request)` rather
  than the model's default manager. Previously the only gate was `is_staff`,
  which Django documents as *may enter the admin* and which conveys no rights
  over any model, and the queryset came straight off `_default_manager`. A
  support agent with no model permissions could ask the sidebar for "every user"
  and get every row of every table; a per-tenant `get_queryset` override scoped
  the changelist and not the sidebar. Applies to `shell.query_model`,
  `shell.get_model_instance`, `shell.count_model`, `shell.inspect_model_schema`,
  `introspect.inspect_modeladmin`, `introspect.list_models` and
  `introspect.list_admin_models`.

- **`shell.count_model` was an unredacted oracle over the fields
  `shell.query_model` redacts.** Masking a value on the way out closed only the
  direct route: `filter={"password__startswith": "pbkdf2_sha256$1"}` answered
  yes-or-no through the count, and because a `CharField` also takes `__gt` /
  `__lt`, the answers binary-searched a hash out at roughly six calls per
  character. Every `filter`, `exclude` and `order_by` on every `shell.*` tool is
  now checked against the same pattern the output path uses, segment by segment
  so a relation walk is covered too, and a lookup that reads a redacted field is
  refused with an explanation. `SHELL_FIELD_REDACTION = False` turns both halves
  off together.

- **`nav.navigate_to` handed a model-supplied URL to `window.location.assign`
  with no scheme or origin check**, and is registered non-destructive, so no
  confirmation card stood in front of it. A `javascript:` URL evaluates in the
  admin's own origin under the staff session, and an off-origin `https:` URL
  carries whatever the agent put in the query string to somebody else's server —
  both one step away wherever injected row content can reach the model. It now
  opens only http(s) pages on the admin's own origin, and refuses anything else
  with a message the agent can act on.

- **`ui_generic.click_dom_element` threw an uncaught `SyntaxError` on a value
  containing a double quote.** The `querySelector` attempt was guarded, but the
  `[aria-label="…"]` lookup after it interpolated the model's value into a
  selector string outside that guard. The aria-label match is now done in JS
  with no selector to break, so a miss reports "no element matched" and the
  agent can correct itself. The tool was already `destructive=true`; it and
  `ui_generic.fill_dom_element` now also carry their own confirmation prompt.


### Fixed

- **The admin-URL reverser is defined once.** Two byte-identical private copies
  existed, one per producer of admin URLs, and the agent navigates by whichever it
  happened to ask -- so a drift between them would have meant two tools reporting
  different URLs for the same action, with nothing to notice. Both now import the
  shared helper, and the guard against a third copy covers the whole package rather
  than one sub-package of it.

- **The sidebar imported `django_ag_ui.conf`, the one reach past django-ag-ui's
  public surface.** `get_setting` is not re-exported from `django_ag_ui` and is
  not in its documentation, and this package declares no upper bound on it — so a
  rename in a minor release would not have degraded the chat panel, it would have
  raised `ImportError` from the template tag and `each_context` and answered 500
  on every admin page. The attachment limits now come from
  `build_ag_ui_config()`, which is public and is the same call `AGUIServer` makes
  itself. Behaviour is unchanged.

- **The docs, the README and the drift workflow stated dependency floors that
  `pyproject.toml` had left behind.** Installation and the workflow's reasoning
  both said `django-ag-ui>=0.39` across two floor raises, the compatibility table
  in the contributor guide said the same, and the README was nine minors behind
  *and* still advertising a ceiling this package deliberately dropped. A reader
  pinning their own stack from any of them held a version below a floor that
  exists for a specific defect, and was told that defect was optional. All four
  now agree with the declaration, and a test keeps them agreeing.

- **Two copies of the same admin-URL helper.** The route manifest and the admin
  model listing each carried a byte-identical private reverser, so a change to
  one would have left the agent with two tools reporting different URLs for the
  same action and nothing to notice. There is now one, in the admin package's
  `utils.py`.

- **The floor gate's second resolution was still reading the runner's cache.**
  The previous release refreshed the floor *lock* but left the bare-install check
  — the one that installs the package alone, with no extras, which is the shape
  that catches a floor a fuller install papers over — resolving against whatever
  package list the shared uv cache happened to hold. Both now use `--refresh`.

## [0.27.0] — 2026-08-25

### Changed

- **Requires `django-ag-ui>=0.46`**, up from `>=0.45`, which carries
  `django-pydantic-agent>=0.17`. Below that pair, an attached file's tool result
  told the model *"its contents are attached"* in later turns where the bytes had
  not survived, so it answered confidently about a document it had never read
  with no error surfaced anywhere; and the read-back budget could not be
  configured alongside the upload cap, leaving a band of files that uploaded
  successfully and could never be read.

### Fixed

- **The floor-resolution CI gate could resolve against a stale package index.**
  Its purpose is to answer "what would a consumer installing from scratch get",
  but it read the runner's shared uv cache, so the answer came from whatever
  listing that cache held rather than from the index. A sibling's gate failed a
  floor raise as unsatisfiable while the index had been serving the release for
  some time. Now resolved with `--refresh`, so the gate measures what it claims
  to.

## [0.26.0] — 2026-08-25

### Changed

- **Requires `django-ag-ui>=0.45`**, up from `>=0.39`, so the substrate release
  it carries reaches this package's consumers rather than depending on how their
  resolver happens to land. Below that floor, an attachment whose bytes had left
  storage was unreadable and unrepairable: the store raised where its contract
  says it returns `None`, so the agent got an opaque tool failure instead of a
  sentence it could relay, and the content-hash dedup adopted a missing blob
  without checking — which meant re-uploading the same file matched the same dead
  row and wrote nothing.

  The floor moves here rather than a dependency being added: this package
  imports the substrate nowhere and reaches it entirely through `django-ag-ui`.

### Fixed

- **The locked development stack had drifted three and five minors behind.** It
  pinned `django-ag-ui` 0.39.0 and the substrate 0.13.0 while consumers resolved
  0.44 and 0.16 — nothing constrained it, the lock had simply not been refreshed
  — so every local run and CI job validated a stack no consumer would get.
  Refreshed onto the current pair; the suite passes unchanged against it.

## [0.25.0] — 2026-08-14

### Changed

- **The vendored web component moves 0.24.0 to 0.25.0**, and the sidebar's share
  of it is the approval path. A run that defers **several** calls now asks about
  each one inside that call's own tool card, above its arguments, with every
  question on screen at once — where before they were identical anonymous prompts
  asked one at a time, below the calls they gated. A batch write is the shape the
  admin takes, and a gate you can only answer blind is not a gate.

  A deferred call also stops claiming to run: it reads `waiting for you` rather
  than `running…`, with no spinner, because nothing is running while the browser
  waits on a person. A frontend tool keeps saying `running…`, correctly.

  Three smaller ones arrive with it. The checkpoint panel — reachable here
  whenever a `step_store` is configured — can now be closed by the button that
  opened it, no longer sits open beneath the thread drawer, and its rows lead with
  the run's first message instead of a bare timestamp (django-ag-ui 0.44.0 sends
  it). The composer no longer paints a paperclip that cannot upload anything,
  which is what an admin mount without an attachment store used to show. And every
  part the panel exposes is documented, so a project restyling the sidebar can
  reach them.

## [0.24.0] — 2026-08-13

### Changed

- **The vendored web component moves 0.23.1 to 0.24.0**, which is where the
  sidebar's own share of the gallery fix wave lives. A tool card whose call was
  approved no longer breaks its name across three lines — the decision badge used
  to crush it to 37px in a panel this width, which is exactly the shape the admin
  sidebar is. A gated call can ask a readable question rather than the serialized
  call, when the server supplies one (`APPROVAL_PROMPTS`, django-ag-ui 0.43.0). A
  first visit stops logging a `404` for a conversation that cannot exist yet. And
  the element gains an `ag-ui-run-finished` event, which matters here for anyone
  driving admin pages of their own: a server-side tool writes without the page
  knowing, and this is the signal that says so.

### Added

- **The weekly drift job now watches npm as well.** The vendored web-component
  bundle is pinned in the `Makefile` and fetched from npm, so **no Python resolve
  can see it**: `uv lock --upgrade` runs perfectly green while the component this
  package actually ships is months old. `tests/test_vendored_bundle.py` does not
  close that gap either — it asserts the pin and the committed bundle agree *with
  each other*, which a stale-but-consistent pair does happily. That is how the pin
  reached four minors behind unnoticed, and then two more after it. A `bundle-pin`
  job asks npm for the current release, fails when this repo is behind, and opens
  an issue under its own label saying how to adopt it or how to decline
  deliberately.

### Documentation

- **Following the install page gave you an admin with no agent.** It said to
  deploy under ASGI, and separately that with `INSTALLED_APPS` and `collectstatic`
  "no further static wiring is needed" — two halves that cannot both be satisfied
  in development. A bare ASGI server serves no static files; `runserver` serves
  them and cannot stream SSE. The sidebar's bootstrap module *is* a static file, so
  following the ASGI half yields
  `GET /static/django_admin_agent/admin_agent.js → 404`, an unstyled admin and no
  agent at all, with nothing on screen to explain it. Reproduced from a clean
  project: eleven 404s, one of them the component.

  The page now names three dev recipes that stream *and* serve static files
  (`staticfiles_urlpatterns()` under `DEBUG`, WhiteNoise, or `daphne` first in
  `INSTALLED_APPS`), says outright that `runserver` cannot stream — the instinct
  the old text left in place — and marks the `collectstatic` sentence as being
  about production only.

## [0.23.0] — 2026-08-13

### Added

- **A weekly `upstream-drift.yml` — the newest-end measurement 0.22.0 shipped
  without.** It ignores `uv.lock`, resolves the newest versions
  `pyproject.toml` admits, installs every group *and every extra*, and runs the
  suite on the newest supported Python; a failure opens (or comments on) an
  issue labelled `upstream-drift`, and the `git diff --stat uv.lock` step in
  that run names what moved. The sibling repos have run this job for a while;
  this one did not, which is exactly what the 0.22.0 note flagged when the
  ceilings came off. ⇒ *The two measurements that replace a ceiling are now
  both in place: `floor` resolves lowest-direct per PR (the oldest end), and
  this resolves unpinned weekly (the newest end).*

  A ceiling is a guess about which future versions will break; these are a
  measurement of which ones do. Until now this repo had only the oldest end, so
  a breaking upstream minor was caught here only when a human happened to sync
  — which is a schedule, not a control.

  **The first run is not hypothetical.** Resolving unpinned today already
  moves both open windows past the bounds that were removed —
  `django-ag-ui` 0.39.0 → 0.40.0 and `djangorestframework-mcp-server`
  0.30.0 → 0.31.0, on Django 6.1 — and the suite passes against all three. That
  is the newest end being measured rather than assumed, on day one.

  Two local notes for whoever edits this job. `--all-extras` is load-bearing
  rather than tidy: `djangorestframework-mcp-server` is reachable only through
  the `[mcp]` extra, so a base install would leave half of the open windows
  unmeasured. And the default `addopts` already carry `--ignore=tests/e2e`, so
  this measures the unit suite and needs no browser install — the e2e-only
  dependencies are outside it.

### Changed

- **The vendored bundle moves 0.21.0 → 0.23.1, three releases at once**, so the
  sidebar's chrome changes along with the fix above. From 0.22.0: the composer is
  one surface rather than four boxes, collapsing goes to a round floating launcher
  with an unread badge, the history and checkpoint panels slide instead of
  appearing, the chrome's glyphs are inline SVG, and there are new motion and
  launcher CSS tokens. From 0.23.0: attachment-chip fixes, including a filename
  that was invisible on the stock light theme. Nothing in this package's own API
  changes; a project that themes the sidebar through `--ag-ui-*` variables should
  look at it once after upgrading.

  Note that the pin had drifted two minors before this, and the guard that exists
  could not have caught it: `tests/test_vendored_bundle.py` asserts the **pin and the
  bundle agree with each other**, which a stale-but-consistent pair does. Nothing
  compares either against what is published.

### Fixed

- **A sidebar conversation abandoned its next multi-step task once it had
  answered anything.** The vendored web component restored stored history by
  iterating an assistant turn's `toolCalls` behind an `!== undefined` check, and
  `django-ag-ui` serialises that field as `null` for a turn that called no tool.
  Iterating the `null` threw inside the replay, so the replay stopped at the first
  plain answer.

  In a single-page host that costs a short transcript. In the admin it costs the
  run: every navigating tool (`open_changelist`, `submit_form`, `apply_filter`)
  reloads the page, and the loop continues only because the component rehydrates
  and completes the pending call from the page it lands on. With the replay
  throwing, a thread that had answered once stopped silently at its first
  navigation — the agent would open a change form and never type into it.
  Reproduced and then re-verified across two reloads: find a row, open its form,
  fill a field, save.

  Fixed upstream in `@artooi/ag-ui-web-component` 0.23.1 and vendored here. It
  only ever affected a mount with a `conversation_store` configured, which is the
  setup [Configuration](https://artui.github.io/django-admin-agent/configuration/)
  recommends: without one there is no server-backed history to restore.

- **The reST literal-block marker no longer reaches the page.** Sphinx reads a
  trailing `::` as "an indented literal block follows" and prints one colon;
  Markdown has no such rule, so the second colon rendered verbatim. The indented
  block was already coming out as a code block either way, so this drops the
  stray character and nothing else.

- **Docstring cross-references now render as links instead of raw markup.** The
  docstrings carried Sphinx roles — ``:class:`~django_admin_agent.AdminAgentServer` ``
  — but the docs build is mkdocstrings, which renders docstring bodies as
  Markdown and has no such syntax, so each one reached the published page
  verbatim, `:class:` prefix and Sphinx's abbreviating `~` included. They are now
  mkdocstrings autorefs links. References to `django-ag-ui`'s `AGUIServer` became
  plain code spans: no inventory for sibling packages is configured, so a link
  there could not resolve.

- **The installation docs advertised a `django-ag-ui` window that had not
  existed for two releases.** The "Compatibility floor" admonition still read
  `>=0.17,<0.19` while the package declares `>=0.39` with no upper bound —
  wrong at *both* ends. It could not break an install, because `pyproject.toml`
  is what a resolver reads; what it could do is answer the question the page
  exists to answer, wrongly and in the discouraging direction. Someone holding
  `django-ag-ui` 0.40 and checking whether this package works with it read a
  documented ceiling of `<0.19` and had every reason to conclude it does not.

  The same admonition omitted Django 6.1, which the matrix has been testing,
  and never mentioned the `[mcp]` extra's `djangorestframework-mcp-server>=0.30`
  at all, though the extra is installed a few lines above it.

  **The claim lived in two places with nothing tying them.** `CLAUDE.md`
  carried its own copy and was right about `django-ag-ui`: the release that
  moved the pin updated the table a contributor reads and not the page a user
  reads, which is why the drift ran two releases without being noticed. Both
  now cover the same five components, and `CLAUDE.md` says outright that the
  two are one claim to two audiences and move together. ⇒ *Nothing here changes
  what resolves — only what the docs say resolves.*

## [0.22.0] — 2026-08-11

### Changed

- **The upper bound came off both sibling windows: `django-ag-ui>=0.39` and the
  `[mcp]` extra's `djangorestframework-mcp-server>=0.30`.** Both were one-minor
  windows over a package we ship ourselves, which is not a compatibility
  statement but a *schedule*: every upstream release made this package
  unresolvable until someone re-cut it, whether or not anything broke. This repo
  sat at the end of the chain and paid for it most often — a large share of its
  recent releases were pin refreshes carrying no behaviour. Against that there
  is no recorded case of a ceiling here catching a real incompatibility, while
  they caused four incidents in this ecosystem, including a **Security** release
  published-and-unreachable, and two disjoint windows that resolved
  *successfully* by silently downgrading a consumer past every fix. ⇒ *A project
  can now install this package alongside the current `django-ag-ui` on the day
  it ships, instead of waiting for a release here that exists only to move a
  number.*

  Both siblings are ours, so the external-0.x risk that applies upstream does
  not apply to this pair directly — but it reaches here transitively, since
  `django-ag-ui` now admits any `ag-ui-protocol` and `pydantic-ai-harness` 0.x
  minor. The floors themselves are unchanged; nothing older resolves than did
  before.

### Added

- **A `floor` job in `tests.yml`, wired into the `tests` aggregate gate.** It
  resolves every *declared* dependency at `--resolution lowest-direct` and runs
  the suite, then installs the package **alone** — no extras, no dev group — and
  imports it plus a few public symbols, with `django.contrib.admin` and the two
  apps it needs to register its models configured first. An all-extras install
  cannot check a floor on its own, because one extra can hold a shared
  dependency above the floor being claimed.

  **This repo has the oldest-end measurement but not yet the newest-end one.**
  The sibling repos also run a weekly `upstream-drift.yml` that ignores the lock
  and resolves the newest versions `pyproject.toml` admits; this repo has no
  such job, so a breaking upstream minor is currently caught here only when a
  human syncs. ⇒ *Worth adding before the open windows are relied on heavily.*

## [0.21.0] — 2026-08-11

### Fixed

- **`placement="side"` is full-height again.** The vendored bundle was pinned
  to web component 0.20.0, which shipped with a regression: a dragged size is
  written as a custom property on the host, and an inline custom property
  outranks the `:host([placement="side"])` rule setting the same property — so
  one resize collapsed the docked panel's height, and the size persists per tab,
  so it stayed collapsed on every later visit. Fixed upstream in 0.20.1 and
  carried here by this re-vendor.

  **It has been live in 0.20.0 for the whole of the host-integration wave**, a
  deliberate trade to re-vendor once at the end rather than twice — recorded
  rather than discovered.

### Changed

- **Vendored web component 0.20.0 → 0.21.0**, which brings the whole
  host-integration wave to the admin sidebar: CSS custom properties now work
  from an ancestor, the flash ring is an `outline` that an `overflow: hidden`
  ancestor cannot clip and lasts long enough to be seen, `getHeaders` and
  `credentials` reach every request rather than only the agent run,
  `openThreads()` / `openCheckpoints()` / `reload()` are callable from a host's
  own chrome, and the resize grip sits on the corner that actually moves.

- **Upstream windows moved to `django-ag-ui>=0.39,<0.40` and
  `djangorestframework-mcp-server>=0.30,<0.31`** — the releases where a
  `FilterSet`'s `OrderingFilter` owns ordering end to end, and where
  `AGUIServer(service_specs=...)` is typed for the shapes it accepts.

### Added

- **A test that the vendored bundle carries the version the Makefile pins.**
  The bundle is a build artefact with no other check: the tests are Python, the
  bundle is JavaScript, and `vendor-bundle-release` is a *release-time* action
  nobody re-runs when reviewing a change.

  **That gap is not hypothetical** — the pin sat four minors behind the
  published component before anyone noticed, and a `make vendor-bundle` run
  against a sibling checkout leaves a bundle that looks fine and is whatever
  happened to be built locally. The release target now asserts the same thing
  before it builds a wheel, so a mis-fetch fails there rather than shipping.

## [0.20.0] — 2026-08-11

### Changed

- **Ecosystem refresh: `django-ag-ui>=0.38,<0.39`, `[mcp]` to
  `djangorestframework-mcp-server>=0.29,<0.30`, and the vendored web-component
  bundle re-cut from `@artooi/ag-ui-web-component@0.20.0`** (was 0.18.0).

  **Everything from the chat-surface wave reaches the admin sidebar only
  here.** Until this release the pins excluded all of it: a restored transcript
  still lost every tool call and tool result on reload (the server was serving
  `tool_calls` to a client reading `toolCalls`), a failing tool still ended the
  whole run, and a paginated MCP tool still advertised a `limit.maximum` five
  times its own dispatch default.

  What the new bundle brings to the sidebar: tool cards that separate
  **Arguments** from **Result** with a display mode that applies live, a
  confirmation card that sits inside the turn and leaves once answered while the
  tool card keeps the decision, a resizable panel, per-control header icon
  slots, and skills that can send a `/name` token instead of publishing their
  prompt to the browser.

  **This package is why the wave needed a ninth release.** Refreshing it
  resolved `pydantic-ai-slim` **2.9.1** — the oldest end of a range every
  upstream repo only ever tested at its newest — and `django-pydantic-agent`
  0.12.0 could not import there at all. Fixed upstream in 0.12.1; the floor is
  now `>=2.16`. A downstream consumer resolving from scratch is the only thing
  in this stack that exercises that end of the range.

## [0.19.0] — 2026-08-10

### Changed

- **`django-ag-ui` floor raised to `>=0.35,<0.36`, `[mcp]` to
  `djangorestframework-mcp-server>=0.28,<0.29`, and the vendored web-component
  bundle to `0.18.0`** (was ag-ui `>=0.30,<0.31`, drf-mcp `>=0.27,<0.28`, bundle
  `0.15.0`).

  **Two published fixes were unreachable from here, and one of them is the
  sidebar's own front door.**

  **The agent endpoint's authentication default flipped closed in ag-ui
  0.31.0** — every route now refuses anonymous callers — and this package's
  `<0.31` ceiling excluded it. The sidebar was never *open*, because
  `AdminAgentServer` has always passed `require_authenticated=True`,
  `csrf_exempt=False` and a staff predicate of its own. But a project mounting
  its own `AGUIServer` alongside kept the old open default, and the sub-views
  the flip also covers — the thread drawer, the attachment routes, the tool
  catalog — were reachable without it.

  **drf-mcp 0.28.0 refuses an authenticated caller with no `pk`** instead of
  collapsing every such caller onto the shared `"anonymous"` principal, where
  any two of them can present each other's sessions. The `<0.28` ceiling
  excluded that too. It reaches the bridge, not only the MCP endpoint:
  `DRFMCPToolset` runs the same principal resolution.

  **The bundle jump is three web-component releases in one step** (0.16.0 →
  0.18.0): the stale-page guard on frontend tool calls and the
  run-interrupted-by-navigation notice, then `sendMessage` / `attachFile` and
  the attachment event, the connect-time-config warning, checkpoint-panel
  theming and focus management, styled markdown tables, the code-block copy
  button, and the send-time notice for uploads still in flight. Verified in a
  real browser by the Playwright suite, which drives the vendored bundle rather
  than a build of it.

### Added

- **A test asserting `AdminAgentServer` still forwards every `AGUIServer`
  option.** It re-declares four arguments deliberately — the ones this package
  overrides to secure defaults — and passes the rest through `**kwargs`.

  **A wrapper that re-declares a wrapped constructor is a second place every
  new option has to be added, and nothing in lint, types or coverage can see the
  omission** — the wrapper compiles, the suite passes, the option is simply
  absent. That has already happened once in this ecosystem, where nine keywords
  added to `SpecToolset` reached `SpecCapability` not at all, including the one
  escape hatch its own upgrade notes pointed people at. This is the last of the
  three wrappers to get a guard.

  The class docstring stopped enumerating what it forwards, for the same reason.

## [0.18.0] — 2026-08-10

### Changed

- **`django-ag-ui>=0.30`** (was `>=0.29,<0.30`). Pins only; nothing here uses
  `service_specs=`, so 0.30's pre-built-toolset support does not reach the
  sidebar. Full suite green against it.

  **Released promptly on purpose, though nothing is broken.** An exclusive
  ceiling stops being correct the moment the dependency's minor moves, and a
  release that is *published but unreachable* is the quieter half of shipping —
  the announcement reads as completion while every consumer still resolves the
  old version. Tracking that gap costs less than rediscovering it.

  **Structurally, every `django-ag-ui` minor obsoletes this pin by
  construction.** That is scheduled, not accidental, so the follow-up release is
  part of the cost of an ag-ui minor rather than a surprise.

## [0.17.0] — 2026-08-10

### Changed

- **Floors raised: `django-ag-ui>=0.29`, and the `[mcp]` extra to
  `djangorestframework-mcp-server>=0.27`.** Pins only — no source change, full
  suite green against both.

  **The `[mcp]` move is what keeps this package co-installable.** drf-mcp
  0.26 required `djangorestframework-services>=0.34.0,<0.35` while
  `djangorestframework-pydantic-ai` 0.13 requires `>=0.35,<0.36`. Disjoint — so
  `django-admin-agent[mcp]` installed **alongside**
  `django-ag-ui[spec-tools]` could not resolve at all, even though this package
  on its own resolved fine. *A conflict that only appears in combination is
  invisible to any per-package check*, which is why the floor moves here rather
  than waiting for someone to hit it.

### Upgrading

- **If you pass `service_specs=` to an `AGUIServer` of your own**, django-ag-ui
  0.29 refuses a spec with no `permission_classes` at construction rather than
  exposing an ungated tool — `permission_classes=None` means *inherit* over
  HTTP, and off HTTP there is nothing to inherit from. Nothing in this package
  uses `service_specs=`, so the sidebar itself is unaffected; see django-ag-ui's
  0.29.0 notes for the migration path.

## [0.16.2] — 2026-08-10

### Security

- **The `[mcp]` extra now requires `djangorestframework-mcp-server>=0.26`**
  (was `>=0.25,<0.26`), which closes a fail-open authentication defect.

  **Take this one promptly if you serve the admin tools over MCP.** An
  `async def authenticate` on a backend mounted under `server.urls` returned an
  un-awaited coroutine, which is truthy — so the `token is None` check that
  produces the `401` passed and every caller was served as authenticated. The
  upstream release refuses the configuration instead, and sweeps the same shape
  across four more hooks (permissions, list-time visibility, rate limiters, and
  the sync transport's session store) where an `async def` was likewise read as
  a yes. See its [0.26.0 notes][drf-mcp-0.26.0] for the full table.

  Nothing in this package supplies any of those hooks, so the upgrade needs no
  code change here — the exposure was only ever in a project's own backend or
  permission classes. The ceiling was excluding the fix, which is the whole
  reason for this release.

[drf-mcp-0.26.0]: https://github.com/Artui/djangorestframework-mcp-server/blob/main/CHANGELOG.md

## [0.16.1] — 2026-08-08

### Security

- **Re-vendored `@artooi/ag-ui-web-component` 0.14.0 → 0.15.0**, which raises
  the **DOMPurify bundled into the shipped chat asset from 3.4.7 to 3.4.13** and
  closes the five advisories the old exact pin was holding open (three LOW, two
  MEDIUM).

  **DOMPurify ships *inside* the bundle**, not as a peer dependency — so
  until now every install of `django-admin-agent` served 3.4.7 to the browser
  regardless of anything in this repo. Only a re-vendor moves it.

  **The pin it lifts was never the protection it looked like.** It was
  holding 3.4.7 because 3.4.8+ appeared not to sanitise — a symptom that turned
  out to be happy-dom's DOM emulation, reproducible only in that test
  environment. Verified in real Chromium: 3.4.13 sanitises correctly, so
  consumers of this package were never exposed, and the upstream component now
  runs its sanitisation tests in a real browser on every CI run.

## [0.16.0] — 2026-08-07

### Changed

- **Floors raised**: `django-ag-ui>=0.28`, and the `[mcp]` extra to
  `djangorestframework-mcp-server>=0.25`.

  **Floors rather than widened ceilings.** drf-mcp 0.25 changes behaviour
  rather than adding surface — an unguarded tool now *raises* at registration
  instead of warning, and a request with no `Mcp-Session-Id` returns `400`
  rather than `404`. Admitting 0.24 beside 0.25 is a pairing that resolves
  cleanly and behaves differently, which no resolver can see.

- **Tested against Django 6.1**, with the lock moved to
  `djangorestframework>=3.18`. Django 6.1 removed
  `django.utils.cache.cc_delim_re`, which DRF 3.17.x imports at module level, so
  that pairing fails at `import rest_framework` rather than at runtime.

### Security

- **`pymdown-extensions` → 11.0.1**, closing the repo's one open advisory
  (MEDIUM — path traversal in the `b64` extension). Docs-only, so it never
  reached the served surface.

## [0.15.2] — 2026-08-02

### Changed

- **`[mcp]` extra floor raised to `djangorestframework-mcp-server>=0.24.1`.**

  These are **floor** moves, not ceiling widenings — the previous ranges already
  admitted the patched releases, so nothing was unresolvable. What they did not
  do is *guarantee* them, and the versions below the new floor carry an
  authorization bypass in their transitive `djangorestframework-services`
  dependency: nested target resolution built its kwarg pool without stripping the
  reserved dispatcher seeds, so a caller-supplied `user` key outranked the
  authenticated one in the pool that decides which row gets mutated and which set
  gets bulk-deleted. Fixed in drf-services 0.33.0.

  A version pair that resolves cleanly and leaves the bypass live is exactly
  what a resolver cannot see, which is why the floor moves rather than the
  ceiling. Installing this extra now gets the fix, rather than merely permitting
  it.

  No source changes; the full suite passes against the updated chain untouched.

## [0.15.1] — 2026-07-31

### Changed

- **Re-vendored `@artooi/ag-ui-web-component` 0.12.0 → 0.14.0**
  (`WEB_COMPONENT_VERSION`), closing the last stale pin in the stack. The
  sidebar picks up 0.13's shared-state surface (`registerPageState`) and 0.14's
  skill chip and compaction observer.

  **A refresh, not an adoption.** Unlike previous re-vendors, no Python or
  template change rides along: this package wires none of the new capabilities,
  and every attribute `sidebar.html` sets on `<ag-ui-chat>` — `endpoint`,
  `title-text`, `data-auto-confirm`, `data-tool-display`, `data-slash-commands`,
  `theme`, `density`, `placement`, `data-side` — is handled by the new bundle
  exactly as by the old one.

  **The new surfaces are not inert, though.** With django-ag-ui 0.27 behind
  it, an agent that loads a deferred capability will now show a skill chip that
  0.12.0 did not render. Nothing needs configuring for that to appear.

## [0.15.0] — 2026-07-31

### Changed

- **`django-ag-ui` moves to `>=0.27,<0.28`** (was `>=0.23,<0.24`), and the
  `[mcp]` extra gains a ceiling: **`djangorestframework-mcp-server>=0.17,<0.25`**
  (was an unbounded `>=0.6.1`).

  This closes out a stack-wide bump — drf-services 0.32, drf-mcp 0.24,
  djangorestframework-pydantic-ai 0.11, django-pydantic-agent 0.5, django-ag-ui
  0.27 — that started from a genuine conflict further upstream (drf-mcp 0.24 and
  PAI `<0.11` required disjoint drf-services ranges). This package was never
  part of that conflict; its own pin was simply four minors behind, which meant
  installing it quietly held the whole stack at old releases.

  **No adaptation was needed.** The roadmap expected an adoption pass across
  ag-ui 0.24/0.25/0.26 — 0.24 made `AgentSession`'s `deps` keyword-only and
  required, and 0.25 moved the harness floor. Neither reaches here: this package
  touches `AGUIServer`, `ToolRegistry`, `ToolCategory`, `tool` and one
  `get_setting`, and never constructs an `AgentSession` itself. Full suite green
  against the new versions with no source change.

  **The unbounded `[mcp]` floor was a latent version of the bug this wave was
  about.** A floor with no ceiling silently admits any future major of a package
  whose wire behaviour has changed under it — which is exactly how a resolvable
  install ends up behaving wrongly. It now matches every other extra in the
  stack.

### Upgrading

- **Run `migrate`.** `django-pydantic-agent` 0.4.0 added a `state` column and
  migration `0002` to `DefaultStepStore`, and this release crosses that version.
  Only relevant if you use step persistence; harmless otherwise.

## [0.14.0] — 2026-07-27

### Added

- **Continue a run from the sidebar.** With a `step_store` configured,
  `AdminAgentServer` mounts django-ag-ui's run index and the sidebar passes it to
  the Web Component as `data-runs-url`, giving the header a ⭯ *Continue a run*
  panel: a run that stopped part-way resumes from its last server-side
  checkpoint, or forks without touching the original. Self-gating — no step
  store, no attribute, no panel — the same rule the thread / upload / mic URLs
  follow.

### Changed

- **Re-vendored `@artooi/ag-ui-web-component` 0.11.0 → 0.12.0** (the checkpoint
  panel).
- **`django-ag-ui` pin `>=0.19,<0.20` → `>=0.23,<0.24`**, adopting four releases
  at once: durable step persistence (0.20), the agent-host substrate extraction
  (0.21), spec-registry support (0.22) and the run index (0.23). No code change
  was needed — every symbol this package imports is permanently re-exported by
  django-ag-ui after the 0.21 extraction.

### Fixed

- **The configuration docs told readers to set settings keys that now refuse to
  start.** `CONVERSATION_STORE`, `ATTACHMENT_STORE` and friends were removed in
  django-ag-ui 0.19 — the release this package already depended on — and
  `check_removed_settings` raises `ImproperlyConfigured` at URL-conf import if
  one is still present, deliberately, so a silently-dropped collaborator can't
  go unnoticed. A project following the old guidance would fail to boot. The
  docs now show the constructor arguments that replaced them, with a migration
  note naming all ten removed keys.
- **They also pointed at a module that moved.** `django_ag_ui.contrib.store`
  became `django_pydantic_agent.contrib.store` in the 0.21 extraction, so the
  `INSTALLED_APPS` and store-path instructions raised `ModuleNotFoundError`.
  Repointed, along with `DjangoSessionConversationStore`'s import path.


## [0.13.0] — 2026-07-17

Adopts **django-ag-ui 0.19**, whose configuration is now per-endpoint, and
retires `URL_NAMESPACE` — the last piece of this package that assumed exactly
one mounted sidebar.

**Breaking** only if you set `DJANGO_ADMIN_AGENT["URL_NAMESPACE"]`. Everything
else in `DJANGO_ADMIN_AGENT` is unchanged: it is presentation config for a
singleton sidebar, consumed by a template tag, and stays exactly where it is.

### Changed

- **Requires `django-ag-ui>=0.19,<0.20`** (was `>=0.17,<0.19`), picking up
  per-endpoint configuration, collaborators-as-objects, and
  `ScopedConversationStore`. `AdminAgentServer` passes every extra keyword
  through to `AGUIServer`, so its new arguments (`toolsets=`, `capabilities=`,
  `drf_mcp_server=`, `config=`, …) are available on the admin sidebar too.

  If your project set any of the ten dotted-path settings ag-ui removed
  (`TOOLSETS`, `CONVERSATION_STORE`, `AUDIT_LOGGER`, …), they now raise
  `ImproperlyConfigured` naming the replacement. See
  [django-ag-ui 0.19.0](https://github.com/Artui/django-ag-ui/blob/main/CHANGELOG.md).

- The composer's upload-cap hint reads `DJANGO_AG_UI["ATTACHMENT_MAX_BYTES"]` /
  `["ATTACHMENT_ALLOWED_TYPES"]` directly (ag-ui's `get_settings` is gone). It is
  a **hint**: those are per-endpoint in 0.19, so a server built with an explicit
  `config=` could hold different values. Cosmetic only — `AttachmentsView`
  enforces its own config server-side and still rejects the upload.

### Removed

- **`DJANGO_ADMIN_AGENT["URL_NAMESPACE"]`.** The namespace is now an argument:

  ```django
  {# before: the setting named the one server #}
  {% django_admin_agent_sidebar %}

  {# after: name the server this sidebar belongs to #}
  {% django_admin_agent_sidebar namespace="internal-agent" %}
  ```

  A single-sidebar project passes nothing — the tag defaults to the same
  `"admin_agent"` the server does. `SidebarAdminSite` gains a matching
  `sidebar_namespace` class attribute.

  The setting duplicated state the server already held (you stated it twice and
  kept the two in step) and, being one global, could name only **one** server —
  though this package has always intended to support more than one sidebar. The
  installation docs even claimed you could "set it *and* `namespace=` together to
  mount two sidebars", which one global value cannot do.

### Added

- Docs: [Two sidebars in one project](https://artui.github.io/django-admin-agent/installation/#two-sidebars-in-one-project).

## [0.12.0] — 2026-07-14

### Changed

- **Adopted `django-ag-ui` 0.17+ — the human-in-the-loop tool-approval gate is
  now live in the admin.** The pin moves from `>=0.12,<0.13` to `>=0.17,<0.19`,
  bringing the server-side `TOOL_GUARD` gate (0.17) and the CodeMode `[harness]`
  extra (0.18). A project can now set `DJANGO_AG_UI["TOOL_GUARD"] = {"ENABLED":
  True}` so destructive admin tools defer for approval — the re-vendored sidebar
  (below) renders the approve/deny card and resumes the run. Off by default. No
  admin code change; the intervening `django-ag-ui` releases (0.13–0.16 —
  namespaced `.urls`, the capability-based audit / session split, and
  `SpecCapability`) are additive to the admin's usage, so the existing suite
  passes unchanged against both 0.17 and 0.18.
- **Re-vendored the 0.11.0 web-component bundle** (`WEB_COMPONENT_VERSION`),
  bringing the human-in-the-loop client UI and a customization pass to the admin
  sidebar:
  - **Server-side tool-approval card** — when the agent gates a destructive tool,
    the sidebar renders an inline approve/deny card and resumes the run with the
    decision (the AG-UI interrupt/resume loop). Now active end-to-end with the
    `django-ag-ui` bump above.
  - **`ask_user`** — an opt-in built-in typed-question tool (`chat.askUser`).
  - **Full `::part()` customization** of every widget (approval / question cards,
    attachment chips, skills UI, drawer rows) plus `approvalRenderer` /
    `askUserRenderer` hooks. No admin code change — the bundle is a drop-in.

## [0.11.0] — 2026-07-08

### Added

- **`AdminAgentServer` — the sidebar's mount object.** A
  `django_ag_ui.AGUIServer` subclass pre-configured for the admin (the default
  admin tool registry + the fail-closed staff gate). Construct it once and mount
  its namespaced `.urls` the `admin.site.urls` way:

  ```python
  from django_admin_agent import AdminAgentServer

  urlpatterns = [
      path("admin/", admin.site.urls),
      path("admin-agent/", AdminAgentServer().urls),
  ]
  ```

  Extra keyword arguments (`model`, `conversation_store`, `attachment_store`,
  `transcription_backend`, `authorize`, …) pass through to `AGUIServer`. Requires
  `django-ag-ui>=0.12`.

### Removed (breaking)

- **`get_urls` is removed** in favour of `AdminAgentServer` (upstream dropped its
  own `get_urls` in 0.12). Migrate the root URLconf from
  `*get_urls(model=...)` to `path("admin-agent/", AdminAgentServer(model=...).urls)`.
  `staff_required` is still exported (now from `django_admin_agent` directly, not
  `django_admin_agent.urls`).
- **Endpoint URL names are now namespaced.** The flat global names
  (`django_admin_agent_endpoint` / `_tools` / `_threads` / …) are replaced by the
  `admin_agent` namespace — `reverse("admin_agent:endpoint")`, `"admin_agent:tools"`,
  …. The `ENDPOINT_URL_NAME` setting is replaced by **`URL_NAMESPACE`** (default
  `"admin_agent"`); set it if you mount the server with a non-default `namespace=`.
  The agent endpoint also moves from `<prefix>agent/` to `<prefix>` (the sidebar
  reverses by name, so this is transparent).

### Changed (breaking)

- **The thread / upload / transcription sub-views mount only when their store is
  configured** (the `AGUIServer` conditional-mounting contract), instead of always
  mounting `Null`-backed endpoints. With no `CONVERSATION_STORE` / `ATTACHMENT_STORE`
  / `TRANSCRIPTION_BACKEND`, those `data-*-url` attributes are absent and the
  sidebar shows no upload / mic affordance (the history drawer falls back to the
  client's per-tab threads, as before).
- Bumped the `django-ag-ui` floor to `>=0.12,<0.13`.

## [0.10.1] — 2026-07-03

### Changed

- **The admin sidebar now forwards the configured upload guards to the browser.**
  When uploads are mounted, `build_sidebar_context()` mirrors django-ag-ui's
  server-side `ATTACHMENT_MAX_BYTES` / `ATTACHMENT_ALLOWED_TYPES` onto the
  `<ag-ui-chat>` element as `data-attachment-max-bytes` / `data-attachment-accept`,
  so the composer can reject oversized or wrong-type files before upload. The
  server stays authoritative; this is instant client-side feedback only.
- **Documentation:** documented the sidebar customization settings the code
  already reads (`STRINGS`, `ICON_URL`, `SIDE`, `THEME_TOGGLE`) and the
  `sidebar` placement value; refreshed the admin-wiring context table; and
  corrected the stale `django-ag-ui` version floor in the README and docs to the
  current `>=0.10,<0.12` pin.
- **Vendored bundle:** stripped the trailing `sourceMappingURL` pointer from the
  vendored web-component bundle (the `.map` is not shipped), so admin pages no
  longer 404 for a missing source map; the `Makefile` re-vendor targets strip it
  on every refresh.
- **Dependency:** widened the `django-ag-ui` pin to `>=0.10,<0.12` to allow the
  published 0.11.x line (CI-validated against 0.11.x).

## [0.10.0] — 2026-07-02

### Changed

- **Re-vendored the 0.10.0 web-component bundle** (`WEB_COMPONENT_VERSION`),
  adopting its client-lifecycle hardening — no new admin settings and no
  `django-ag-ui` pin change. The sidebar now: ignores Enter while a run is
  streaming (no second concurrent run); on teardown (sidebar removed / route
  swapped) cancels the run, aborts in-flight uploads, and releases the mic;
  presents the chat-history drawer as a focus-trapped, Escape-closable modal
  dialog; scopes its stored collapsed/theme/thread state per instance so two
  sidebars on one origin no longer clobber each other (existing state migrates
  automatically); and hardens history replay against a thread-switch race, a
  malformed thread response, unparseable timestamps, and corrupt attachment
  refs.

## [0.9.0] — 2026-07-02

### Security

- **The mounted routes are now fail-closed (breaking: anonymous access
  removed).** `get_urls` previously mounted the agent endpoint and its
  companions (tool catalog, thread index, uploads, transcription) **open** — an
  unauthenticated visitor could drive the agent and, via `shell.query_model`,
  stream model rows including `auth.User` password hashes back over SSE. Every
  route now defaults to `require_authenticated=True` (401 for anonymous) **and**
  `authorize=staff_required` (403 for a non-staff user), returning JSON rather
  than an HTML login redirect (so `admin_view()` is not used), and the agent
  endpoint defaults to `csrf_exempt=False` (the sidebar bootstrap already sends
  the token). Relax deliberately via `get_urls(require_authenticated=..., authorize=..., csrf_exempt=...)`.
  Pins `django-ag-ui>=0.10,<0.11` (the release that added the `authorize=` seam).
- **Sensitive fields are redacted from the shell tools.** `shell.query_model` /
  `shell.get_model_instance` now redact any field whose name matches
  `DJANGO_ADMIN_AGENT["SHELL_FIELD_REDACTION"]` (default
  `password|token|secret|key|hash`, case-insensitive) before the row reaches the
  model — even a legitimate staff query shouldn't ship a password hash to a
  third-party LLM. Set `False` to disable, or a regex `str` to override the
  denylist. New export: `django_admin_agent.urls.staff_required`.

## [0.8.0] — 2026-06-30

### Added

- **Re-vendored the 0.9.0 web-component bundle** (`WEB_COMPONENT_VERSION`) and
  bumped the `django-ag-ui` pin to `>=0.8,<0.9`, adopting the rich-turn UI:
  the per-turn answer well, inline tool-display mode + themeable status icons, and
  — for a reasoning model — a collapsible streamed **thoughts** region (no admin
  wiring needed; it appears whenever `DJANGO_AG_UI["MODEL_SETTINGS"]` enables
  thinking).
- **Voice input.** `get_urls` now also mounts a transcription endpoint at
  `<prefix>agent/transcribe/` (named `django_admin_agent_transcribe`) and the
  sidebar passes its URL as `data-transcribe-url`, so the composer gains a mic
  button. Voice is off until `DJANGO_AG_UI["TRANSCRIPTION_BACKEND"]` is set (or a
  backend is passed via `get_urls(transcription_backend=...)`); django-ag-ui's
  opt-in `OpenAITranscriptionBackend` is the batteries-included option.
- **`THEME_TOGGLE` setting** → `data-theme-toggle`: opt into the web component's
  built-in light⇄dark header toggle (off by default).

## [0.7.0] — 2026-06-26

### Changed
- **Re-vendored the `@artooi/ag-ui-web-component` bundle to 0.7.0**
  (`WEB_COMPONENT_VERSION`), activating its UI-customization, localization, and
  page-action features in the admin sidebar, plus the mid-run "connection lost"
  reliability fix.

### Added
- **Localized sidebar strings.** `DJANGO_ADMIN_AGENT["STRINGS"]` is passed
  through to the Web Component as its `data-strings` table (a partial override of
  the English defaults). Wrap values in `gettext_lazy` and the sidebar follows
  the admin's active language.
- **Sidebar branding & docking.** `ICON_URL` surfaces a header/launcher icon
  (`data-icon-url`); `SIDE` (`"left"` / `"right"`) sets the dock edge
  (`data-side`) for the new `PLACEMENT = "sidebar"` (a full-height docked panel
  that collapses to an icon rail).

## [0.6.0] — 2026-06-25

### Added
- **File uploads in the sidebar.** `get_urls` now mounts django-ag-ui's
  `AttachmentsView` at `<prefix>agent/attachments/[<id>/]` (named
  `django_admin_agent_attachments` / `django_admin_agent_attachment`), and
  `build_sidebar_context` passes its URL to the Web Component as
  `data-attachments-url` — so an admin can attach files to a message (+
  drag-and-drop) and the agent reads them via the `read_attachment` tool.
  Owner-scoped to the admin user; CSRF rides the bootstrap's existing
  `el.headers`. Uploads are disabled by default (a `NullAttachmentStore` → `410`)
  until `DJANGO_AG_UI["ATTACHMENT_STORE"]` is set (e.g. the opt-in
  `DefaultAttachmentStore`), or an `attachment_store=` is passed to `get_urls`.

### Changed
- **Bumped the `django-ag-ui` pin to `>=0.7,<0.8`** (for `AttachmentStore` /
  `AttachmentsView` / `read_attachment`) and re-vendored the
  `@artooi/ag-ui-web-component@0.6.0` bundle (the upload tray + `uploadHandler`).

## [0.5.0] — 2026-06-24

### Added
- **Chat-history drawer in the sidebar.** The chat header gains a history toggle
  (☰) that opens a slide-over listing past conversations (title · relative time ·
  preview) with select · new chat · inline rename · delete-with-confirm. Riding
  the vendored web-component 0.5.0, it is wired to the server thread index below,
  so an admin user sees their durable history and can switch between threads.
- **Server-side thread index for the chat-history drawer.** `get_urls` now mounts
  the owner-scoped thread endpoints at `<prefix>agent/threads/` (list) and
  `<prefix>agent/threads/<id>/` (load / rename / delete), and the sidebar passes
  their URL to the Web Component as `data-threads-url`. They use the same
  `CONVERSATION_STORE` the agent endpoint persists to (override with the new
  `get_urls(conversation_store=...)` argument). To get **durable, cross-device,
  per-admin-user history**, set `DJANGO_AG_UI["CONVERSATION_STORE"]` to
  django-ag-ui's reference store (`django_ag_ui.contrib.store`); without one, the
  drawer falls back to the client's per-tab threads.

### Changed
- Vendored bundle → **`@artooi/ag-ui-web-component` 0.5.0** (the chat-history
  drawer, `RemoteConversationStore`, and the `data-threads-url` wiring).
- Bumped the `django-ag-ui` pin to `>=0.6,<0.7` (for the thread-index API).

## [0.4.0] — 2026-06-14

### Added
- **Stop a run from the sidebar.** While the agent is working, the composer's
  Send button becomes a **Stop** button (or press <kbd>Escape</kbd>); starting a
  new chat also stops an in-flight run. Stopping aborts the streaming request,
  dismisses any open destructive-confirmation modal, and keeps the partial reply
  under a muted "⏹ Stopped" note. This rides the vendored web-component 0.4.0.

### Changed
- Vendored bundle → **`@artooi/ag-ui-web-component` 0.4.0** (cancel / Stop
  control, `onCancelled`, Escape-to-stop, confirmation dismissal).
- Pins **`django-ag-ui>=0.4,<0.5`** (was `>=0.3`): its guarded stream guarantees
  the Pydantic-AI / model-provider request is torn down when a run is stopped —
  no orphaned generation or runaway token spend — persists the partial
  conversation when a conversation store is configured, and records a run-level
  cancellation audit event.

## [0.3.0] — 2026-06-03

### Added
- **Server-tool card labels via the catalog endpoint.** `get_urls()` now also
  mounts django-ag-ui's tool catalog at `<prefix>agent/tools/` (named
  `django_admin_agent_tools`), and the sidebar passes it to the Web Component as
  `data-tools-url`. The labels live on each tool's `@tool(summary=…)` (e.g.
  `query_model` → "Query records", `inspect_modeladmin` → "Inspect admin") — a
  single server-side source, fetched by the component.

### Changed
- Vendored bundle → **`@artooi/ag-ui-web-component` 0.3.0** (`data-tools-url`
  catalog fetch). Pins `django-ag-ui>=0.3` (the catalog endpoint / `ToolsView`)
  and `djangorestframework-mcp-server>=0.6.1`.

### Removed
- The static `DJANGO_ADMIN_AGENT["TOOL_SUMMARIES"]` setting + `build_tool_summaries`
  map + the embedded `tool-summaries` `json_script` — superseded by the fetched
  catalog (no per-tool client duplication). Labels now live on `@tool(summary=…)`.

## [0.2.0] — 2026-06-02

### Added
- `DJANGO_ADMIN_AGENT["TOOL_DISPLAY"]` setting (default `"compact"`), passed to
  the Web Component as `data-tool-display` to control how much tool-call detail
  the sidebar shows.
- Dynamic per-model **change route** in the navigable route map
  (`/admin/<app>/<model>/:pk/change/`), filled by the agent via
  `navigate_to_route` params.
- `x-confirm` confirmation prompts on the destructive `submit_form` and
  `run_admin_action` tools.
- **Skills** — a built-in catalog of pre-defined prompts (e.g. "Summarize this
  changelist"), embedded via `build_sidebar_context` and surfaced in the
  sidebar's `/`-command palette (enabled by default). Override the catalog with
  `DJANGO_ADMIN_AGENT["SKILLS"]`; the bootstrap also wires a page-derived
  `skillContext` for `{placeholder}` prompts.
- **Styling settings** — `THEME` (light/dark/auto/code), `DENSITY`
  (comfortable/compact), `PLACEMENT` (bottom-left/side/full/embedded), and
  `TEXT_ANIMATION` (none/fade/word), each passed through to the Web Component as
  an attribute when set.
- `x-summary` labels on the destructive `submit_form` ("Submit form") and
  `run_admin_action` ("Run bulk action") tools.
- **Friendly card labels for the server-side tools** (`shell.*` / `introspect.*`),
  whose schema never reaches the browser: a built-in name → label map is embedded
  and set as the Web Component's `toolSummaries` (e.g. `query_model` → "Query
  records"). Override the whole map with `DJANGO_ADMIN_AGENT["TOOL_SUMMARIES"]`.

### Changed
- Vendored the `@artooi/ag-ui-web-component` bundle at **0.2.2** (markdown/HTML
  rendering, pending indicator, new-chat + collapse, inline confirmation card,
  tool-display modes, richer animations, dynamic routes, skills; 0.2.1's
  server-side tool results in the card + tool activity surviving a page refresh +
  the pending-indicator fix; and 0.2.2's friendlier tool-call labels, the
  "No result returned." honesty fix, and the text-animation double-fire fixes).
  Requires `django-ag-ui>=0.2`, so it also picks up the drf-mcp full-schema +
  in-process-execution fixes and `build_model` provider resolution.
- Admin DOM tools now use the Web Component's animated primitives:
  `select_option` / `toggle_checkbox` animate the control, and buttons
  (`click_button`, `submit_form`, `run_admin_action`) use the "press" animation.

## [0.1.0] — 2026-06-01

### Added
- Chat-agent sidebar for the Django admin, built on `django-ag-ui` and the
  vendored `@artooi/ag-ui-web-component` `<ag-ui-chat>` bundle.
- Default server-side tool registry (`build_default_registry`) of read-only
  `shell.*` (query / count / fetch / inspect-schema) and `introspect.*`
  (model + admin registration) tools, plus `register_*_tools` builders and
  `get_urls()` to mount the agent endpoint.
- Frontend admin tool layer: `nav.*` navigation and DOM-driving handlers
  (fill field, click, apply changelist filter) with visible animations, and a
  confirmation modal gating `x-destructive` tools.
- Sidebar wiring: the `{% django_admin_agent_sidebar %}` template tag and a
  `SidebarAdminSite` (`each_context`) path, with an admin route + page map.
- Django Unfold compatibility shim (runtime JS; lazy, guarded Python).
- Optional `[mcp]` extra exposing the admin tools as an HTTP MCP server via
  `djangorestframework-mcp-server`.

[Unreleased]: https://github.com/Artui/django-admin-agent/compare/v0.84.0...HEAD
[0.84.0]: https://github.com/Artui/django-admin-agent/compare/v0.83.0...v0.84.0
[0.83.0]: https://github.com/Artui/django-admin-agent/compare/v0.82.0...v0.83.0
[0.82.0]: https://github.com/Artui/django-admin-agent/compare/v0.81.0...v0.82.0
[0.81.0]: https://github.com/Artui/django-admin-agent/compare/v0.80.0...v0.81.0
[0.80.0]: https://github.com/Artui/django-admin-agent/compare/v0.79.0...v0.80.0
[0.79.0]: https://github.com/Artui/django-admin-agent/compare/v0.78.0...v0.79.0
[0.78.0]: https://github.com/Artui/django-admin-agent/compare/v0.77.0...v0.78.0
[0.77.0]: https://github.com/Artui/django-admin-agent/compare/v0.76.0...v0.77.0
[0.76.0]: https://github.com/Artui/django-admin-agent/compare/v0.75.0...v0.76.0
[0.75.0]: https://github.com/Artui/django-admin-agent/compare/v0.74.0...v0.75.0
[0.74.0]: https://github.com/Artui/django-admin-agent/compare/v0.73.0...v0.74.0
[0.73.0]: https://github.com/Artui/django-admin-agent/compare/v0.72.0...v0.73.0
[0.72.0]: https://github.com/Artui/django-admin-agent/compare/v0.71.0...v0.72.0
[0.71.0]: https://github.com/Artui/django-admin-agent/compare/v0.70.0...v0.71.0
[0.70.0]: https://github.com/Artui/django-admin-agent/compare/v0.69.0...v0.70.0
[0.69.0]: https://github.com/Artui/django-admin-agent/compare/v0.68.0...v0.69.0
[0.68.0]: https://github.com/Artui/django-admin-agent/compare/v0.67.0...v0.68.0
[0.67.0]: https://github.com/Artui/django-admin-agent/compare/v0.66.0...v0.67.0
[0.66.0]: https://github.com/Artui/django-admin-agent/compare/v0.65.0...v0.66.0
[0.65.0]: https://github.com/Artui/django-admin-agent/compare/v0.64.0...v0.65.0
[0.64.0]: https://github.com/Artui/django-admin-agent/compare/v0.63.0...v0.64.0
[0.63.0]: https://github.com/Artui/django-admin-agent/compare/v0.62.0...v0.63.0
[0.62.0]: https://github.com/Artui/django-admin-agent/compare/v0.61.1...v0.62.0
[0.61.1]: https://github.com/Artui/django-admin-agent/compare/v0.61.0...v0.61.1
[0.61.0]: https://github.com/Artui/django-admin-agent/compare/v0.60.0...v0.61.0
[0.60.0]: https://github.com/Artui/django-admin-agent/compare/v0.59.0...v0.60.0
[0.59.0]: https://github.com/Artui/django-admin-agent/compare/v0.58.0...v0.59.0
[0.58.0]: https://github.com/Artui/django-admin-agent/compare/v0.57.0...v0.58.0
[0.57.0]: https://github.com/Artui/django-admin-agent/compare/v0.56.0...v0.57.0
[0.56.0]: https://github.com/Artui/django-admin-agent/compare/v0.55.0...v0.56.0
[0.55.0]: https://github.com/Artui/django-admin-agent/compare/v0.54.0...v0.55.0
[0.54.0]: https://github.com/Artui/django-admin-agent/compare/v0.53.1...v0.54.0
[0.53.1]: https://github.com/Artui/django-admin-agent/compare/v0.53.0...v0.53.1
[0.53.0]: https://github.com/Artui/django-admin-agent/compare/v0.52.0...v0.53.0
[0.52.0]: https://github.com/Artui/django-admin-agent/compare/v0.51.0...v0.52.0
[0.51.0]: https://github.com/Artui/django-admin-agent/compare/v0.50.0...v0.51.0
[0.50.0]: https://github.com/Artui/django-admin-agent/compare/v0.49.0...v0.50.0
[0.49.0]: https://github.com/Artui/django-admin-agent/compare/v0.48.0...v0.49.0
[0.48.0]: https://github.com/Artui/django-admin-agent/compare/v0.47.0...v0.48.0
[0.47.0]: https://github.com/Artui/django-admin-agent/compare/v0.46.0...v0.47.0
[0.46.0]: https://github.com/Artui/django-admin-agent/compare/v0.45.0...v0.46.0
[0.45.0]: https://github.com/Artui/django-admin-agent/compare/v0.44.0...v0.45.0
[0.44.0]: https://github.com/Artui/django-admin-agent/compare/v0.43.0...v0.44.0
[0.43.0]: https://github.com/Artui/django-admin-agent/compare/v0.42.0...v0.43.0
[0.42.0]: https://github.com/Artui/django-admin-agent/compare/v0.41.0...v0.42.0
[0.41.0]: https://github.com/Artui/django-admin-agent/compare/v0.40.0...v0.41.0
[0.40.0]: https://github.com/Artui/django-admin-agent/compare/v0.39.0...v0.40.0
[0.39.0]: https://github.com/Artui/django-admin-agent/compare/v0.38.0...v0.39.0
[0.38.0]: https://github.com/Artui/django-admin-agent/compare/v0.37.0...v0.38.0
[0.37.0]: https://github.com/Artui/django-admin-agent/compare/v0.36.0...v0.37.0
[0.36.0]: https://github.com/Artui/django-admin-agent/compare/v0.35.0...v0.36.0
[0.35.0]: https://github.com/Artui/django-admin-agent/compare/v0.34.1...v0.35.0
[0.34.1]: https://github.com/Artui/django-admin-agent/compare/v0.34.0...v0.34.1
[0.34.0]: https://github.com/Artui/django-admin-agent/compare/v0.33.0...v0.34.0
[0.33.0]: https://github.com/Artui/django-admin-agent/compare/v0.32.1...v0.33.0
[0.32.1]: https://github.com/Artui/django-admin-agent/compare/v0.32.0...v0.32.1
[0.32.0]: https://github.com/Artui/django-admin-agent/compare/v0.31.0...v0.32.0
[0.31.0]: https://github.com/Artui/django-admin-agent/compare/v0.30.0...v0.31.0
[0.30.0]: https://github.com/Artui/django-admin-agent/compare/v0.29.0...v0.30.0
[0.29.0]: https://github.com/Artui/django-admin-agent/compare/v0.28.0...v0.29.0
[0.28.0]: https://github.com/Artui/django-admin-agent/compare/v0.27.0...v0.28.0
[0.27.0]: https://github.com/Artui/django-admin-agent/compare/v0.26.0...v0.27.0
[0.26.0]: https://github.com/Artui/django-admin-agent/compare/v0.25.0...v0.26.0
[0.25.0]: https://github.com/Artui/django-admin-agent/compare/v0.24.0...v0.25.0
[0.24.0]: https://github.com/Artui/django-admin-agent/compare/v0.23.0...v0.24.0
[0.23.0]: https://github.com/Artui/django-admin-agent/compare/v0.22.0...v0.23.0
[0.22.0]: https://github.com/Artui/django-admin-agent/compare/v0.21.0...v0.22.0
[0.21.0]: https://github.com/Artui/django-admin-agent/compare/v0.20.0...v0.21.0
[0.20.0]: https://github.com/Artui/django-admin-agent/compare/v0.19.0...v0.20.0
[0.19.0]: https://github.com/Artui/django-admin-agent/compare/v0.18.0...v0.19.0
[0.18.0]: https://github.com/Artui/django-admin-agent/compare/v0.17.0...v0.18.0
[0.17.0]: https://github.com/Artui/django-admin-agent/compare/v0.16.2...v0.17.0
[0.16.2]: https://github.com/Artui/django-admin-agent/compare/v0.16.1...v0.16.2
[0.16.1]: https://github.com/Artui/django-admin-agent/compare/v0.16.0...v0.16.1
[0.16.0]: https://github.com/Artui/django-admin-agent/compare/v0.15.2...v0.16.0
[0.15.2]: https://github.com/Artui/django-admin-agent/compare/v0.15.1...v0.15.2
[0.15.1]: https://github.com/Artui/django-admin-agent/compare/v0.15.0...v0.15.1
[0.15.0]: https://github.com/Artui/django-admin-agent/compare/v0.14.0...v0.15.0
[0.14.0]: https://github.com/Artui/django-admin-agent/compare/v0.13.0...v0.14.0
[0.13.0]: https://github.com/Artui/django-admin-agent/compare/v0.12.0...v0.13.0
[0.12.0]: https://github.com/Artui/django-admin-agent/compare/v0.11.0...v0.12.0
[0.11.0]: https://github.com/Artui/django-admin-agent/compare/v0.10.1...v0.11.0
[0.10.1]: https://github.com/Artui/django-admin-agent/compare/v0.10.0...v0.10.1
[0.10.0]: https://github.com/Artui/django-admin-agent/compare/v0.9.0...v0.10.0
[0.9.0]: https://github.com/Artui/django-admin-agent/compare/v0.8.0...v0.9.0
[0.8.0]: https://github.com/Artui/django-admin-agent/compare/v0.7.0...v0.8.0
[0.7.0]: https://github.com/Artui/django-admin-agent/compare/v0.6.0...v0.7.0
[0.6.0]: https://github.com/Artui/django-admin-agent/compare/v0.5.0...v0.6.0
[0.5.0]: https://github.com/Artui/django-admin-agent/compare/v0.4.0...v0.5.0
[0.4.0]: https://github.com/Artui/django-admin-agent/compare/v0.3.0...v0.4.0
[0.3.0]: https://github.com/Artui/django-admin-agent/compare/v0.2.0...v0.3.0
[0.2.0]: https://github.com/Artui/django-admin-agent/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/Artui/django-admin-agent/releases/tag/v0.1.0
