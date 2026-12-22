# django-admin-agent

A chat agent in the Django admin's sidebar. It adds the admin's own tools (`shell.*`,
`introspect.*` and the page-driving tools in the browser), the templates and settings that put
the sidebar on every admin page, and a shim for Django Unfold.

It reimplements neither half of the chat. The agent loop, tool registry, transport and audit
log are `django-ag-ui`'s, and `AdminAgentServer` subclasses its `AGUIServer`. The panel itself
is the `<ag-ui-chat>` element of `@artooi/agents-web-components`, whose built files are vendored
here. A change that belongs to either goes there first.

## Commands

- What CI checks, except the version matrix, the lowest declared versions and the scan of the
  history for secrets:
  `make lint format-check test docs-build vendor-bundle-verify test-e2e && uv run pre-commit run --all-files`
- One test file: `uv run pytest tests/tools/test_register.py --no-cov`. Without `--no-cov` it
  fails the 100% coverage gate, which counts the whole package.
- The browser suites run apart from `make test`, and need `uv run playwright install chromium`
  once. There are two, because Unfold replaces the admin's templates and site, and one process
  holds one settings module.
- `make vendor-bundle-verify` needs npm and the network.

Style, layering, comment length and the like are checks, in `pyproject.toml` and
`.pre-commit-config.yaml`; their messages say what to do.

## Where code goes

- `tools/` holds what the agent calls on the server. `admin/` builds what the templates render.
  `static/django_admin_agent/admin_agent.js` starts the sidebar, `admin_tools.js` holds the
  browser tools, and `admin_widgets.js` starts the saved-widget lists.
- A browser tool is also named in `ADMIN_CLIENT_TOOLS`, because a guide may name it and the
  server cannot see what the browser registers.
- A subpackage's `__init__.py` is empty. The root's is the public surface: an exported name is
  in its `__all__` and on `docs/reference.md`.
- `tools/register.py` and the `register.py` beside each tool group only re-export. They are
  released import paths, so they stay; new code imports the module that defines the name.
- Take `django-ag-ui` names from its root, never from a module path. `AgentDeps` comes from
  `django-spec-agents`, because django-ag-ui does not re-export it.

## Who the agent acts as

- **A tool answers as the staff user driving the sidebar.** `build_admin_deps` binds the request
  for the run, whether or not the project passes its own `deps_factory`. A model-reading tool
  with no bound request is refused; it never falls back to an unscoped query.
- **A tool that reads rows goes through `admin_queryset`**, not the model's manager: the
  project's `ModelAdmin.get_queryset` is where a changelist is scoped to a tenant or an owner.
- **`authorized_model_admin` names three possible causes and picks none.** Saying which one held
  would tell the model whether a table it may not read exists.
- **A lookup path is checked too** (`reject_unreadable_paths`, `reject_redacted_lookups`): a
  permitted model can join into one the user may not see, and filtering on a redacted field
  reads it.
- **Redaction is data minimisation, not access control.** Permissions decide access.

## Decisions that look like mistakes

- **`enableCharts(["activity"])` leaves out `"tool"`.** Charts the project's server pushes are
  drawn. A tool that lets the agent draw its own is a new capability, so the project adds it.
- **`authorize` returns a bool and the view answers 403.** `admin_view()` would redirect to an
  HTML login page, in the middle of an event stream.
- **The namespace is an argument, not a setting**, because a project may mount more than one
  sidebar. For the same reason state lives on instances, never in a module-level mutable object.
- **`list_signals` imports Django's signals** and is exempt from the check that forbids them: it
  reports what a host connected, and connects nothing.
- **`bundled_guides` imports inside the function**: `django_spec_agents.guides` reaches a model,
  which needs the app registry.
- **No dependency on a sibling has an upper bound.** The `floor` job in `tests.yml` runs the
  oldest declared versions on each PR, and `upstream-drift.yml` the newest each week.

## The vendored web component

- The committed files are what ships. `make vendor-bundle-release` fetches the version pinned in
  the `Makefile`; CI and the release only compare, and refuse a difference. Never edit a vendored
  file by hand.
- `make vendor-bundle` copies a sibling checkout's build, for working on both at once. Do not
  commit the result: it can carry the right version string and different bytes.
- To adopt a version, read the component's CHANGELOG for every release between the two pins.
  A new feature can stay off until `admin_agent.js` turns it on, and a method called here can
  change its meaning. Then check `NOTICE`, which names what the A2UI and widget files embed, and
  run `make test-e2e`: no other suite loads the files in a browser.

## Tests

- When several checks can refuse the same input, choose an input that only the check under test
  refuses, and assert its message.
- Coverage sees `if a and b` as one branch. Have a test that fails without each condition.
- A tool test needs an acting user: `acting_as(user)` from `tests/conftest.py`, or the
  `as_superuser` fixture.

## Types

- `Any` only where the type really is open: Django's ORM and admin, or an object of an optional
  sibling package. A dataclass rather than a `dict[str, Any]` for a value of our own.

## Dependencies and releasing

- A sibling's floor is stated in `pyproject.toml` (for `django-ag-ui` in the dependencies and in
  both extras), in `docs/installation.md` and in a comment of `upstream-drift.yml`. Raise them
  together; `tests/test_declared_floors.py` compares them.
- A merge to `main` publishes only when the version in `version.py` has no tag yet. A release is
  a PR from `release/X.Y.Z` that includes `make release-bump VERSION=X.Y.Z`.
- If a release job fails, re-run it, whichever step failed. Never push the tag by hand: it stands
  for a finished upload, so the re-run would never make one.
- PyPI trusts the workflow file `release.yml` and the environment `pypi` by name. Renaming either
  breaks the next release, and no check here fails first.
