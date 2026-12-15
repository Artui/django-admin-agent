# Repo conventions for `django-admin-agent`

Single source of truth for how to write code here. Rules are non-negotiable
unless flagged as a heuristic.

## What this package is

An always-present chat-agent sidebar embedded in the Django admin. It builds on
two sibling packages, and also imports `AgentDeps` from `django-spec-agents`, the
agent runtime under `django-ag-ui`, as a declared dependency of its own:
- **`django-ag-ui`** — the Django ↔ Pydantic-AI ↔ AG-UI bridge. Provides
  `ToolRegistry`, the `@tool` decorator, `DjangoAGUIView`, `AGUIServer`, the
  audit logger. This package *builds on* those; it does not reimplement them.
- **`@artooi/agents-web-components`** — the `<ag-ui-chat>` Web Component. We
  vendor its built bundle into `django_admin_agent/static/django_admin_agent/`
  and load it from the admin templates.

This package adds: server-side admin tools (`shell.*` / `introspect.*` /
`nav.*`), the admin-specific frontend tool handlers (DOM driving), the
`SidebarAdminSite` / `each_context` / template-tag plumbing, and an Unfold
compatibility shim.

The AG-UI stack design doc (`django-ag-ui-plan.md`) lives in the private ecosystem planning workspace, outside this repo.

## Local development

`django-ag-ui` is resolved from PyPI via the `django-ag-ui>=0.111.0` floor in
`pyproject.toml` (so CI, which has no sibling checkout, syncs cleanly). There is
deliberately no upper bound — a one-minor ceiling over a package we ship
ourselves is a release schedule, not a compatibility statement. What replaces
the ceiling is two measurements: the `floor` job in `tests.yml` resolves the
bottom of every declared window per PR, and `upstream-drift.yml` resolves the
top weekly. `uv.lock` pins the top for development only. To develop both
packages together against a local checkout, add a `[tool.uv.sources]` override
*locally* (do not commit it) and `uv sync`:

```toml
[tool.uv.sources]
django-ag-ui = { path = "../django-ag-ui", editable = true }
```

### The vendored web-component bundle

`django_admin_agent/static/django_admin_agent/agents-web-components.bundle.js` is
a **build artefact**, not hand-written — it is esbuild's minified output from
`@artooi/agents-web-components` (TypeScript source), with `@ag-ui/*` inlined.
Since 0.39.0 it is a file set: the chat entry (`AgUiChat`, `defineChat` only), the
root file `agents-web-components.root.bundle.js` (every other export the host
scripts import, and the version string), and the `agents-web-components.chunks/`
folder both import, whose names change with each release. Three more self-contained
entries ship beside them: `agents-web-components.mcp-apps.bundle.js` (with
`sandbox-proxy.html`), which `admin_agent.js` imports, and
`agents-web-components.a2ui.bundle.js`, which it imports with `SAVED_WIDGETS` on, and
`agents-web-components.widget.bundle.js`, which `admin_widgets.js` imports on a page
that has the widgets tag. `NOTICE` names what the last two embed: check it on a re-vendor.
Every file has its `sourceMappingURL` line stripped, or `ManifestStaticFilesStorage`'s collectstatic
fails on the missing map; `tests/test_vendored_collectstatic.py` holds that.

The bundle is **version-pinned** in the `Makefile` (`WEB_COMPONENT_VERSION`) and
the **committed file is the artefact**. The release verifies; it does not
substitute:

- **Adoption** is `make vendor-bundle-release`, which `npm pack`s
  `@artooi/agents-web-components@$(WEB_COMPONENT_VERSION)` and writes its built
  bundle into the tree. Run by a human bumping the pin, and the result is
  committed.
- **Release and CI** run `make vendor-bundle-verify`, which fetches the same
  artefact and asserts the committed file is byte-identical to it. The `bundle`
  job in `tests.yml` runs it per PR; `release-publish-prepare` runs it before the
  wheel is built and refuses to publish on a mismatch. The release used to
  re-vendor here instead, which shipped bytes nobody had committed, diffed or
  executed — a local `make vendor-bundle` tree passed every gate, because the
  only check was a grep for the version string the local build also carries.
- **Dev** uses `make vendor-bundle` to copy from the sibling
  `../agents-web-components/dist/` checkout. Convenient for working on both at
  once, and it makes the tree disagree with the pin — `vendor-bundle-verify` is
  what stops that landing.

To adopt a new web-component version: read the component's CHANGELOG for
everything between the old pin and the new one, bump `WEB_COMPONENT_VERSION`,
run `make vendor-bundle-release`, run `make test-e2e`, commit the bundle,
release. The changelog read is not optional — a bundle bump can add a capability
that stays off until this package opts in (charts did), or change the semantics
of a method a host calls.

## Commands

| Target | What it does |
| --- | --- |
| `make init` | `uv sync --all-groups` + install pre-commit hooks |
| `make test` | pytest with 100% line+branch coverage gate |
| `make lint` | `ruff check .` + `ty check django_admin_agent` |
| `make format` | `ruff format .` |
| `make docs-build` | `mkdocs build --strict` |
| `make release-bump VERSION=X.Y.Z` | rewrite `version.py` + promote CHANGELOG |
| `RELEASE_BRANCH=release/X.Y.Z make release-check-branch` | refuse a release branch whose version file, CHANGELOG heading or tag does not name X.Y.Z |

## Structural rules

1. **One exported class or function per file.** File name = `snake_case` of the
   symbol. `constants.py` is the only multi-export file (enums + constants).
2. **Private one-file helpers** stay local with a leading `_`.
3. **Cross-file non-exported helpers** go in a sibling `utils.py`.
4. **Top-level imports only.** Optional deps (`unfold`, `django_spec_mcp`)
   import lazily inside function bodies with a clear `ImportError` message.
5. **Full type annotations** on every signature. `Any` only at Django ORM /
   admin boundaries where the type genuinely is `Any`.
6. **`__init__.py` is the only re-export point.** Internal modules import from
   leaf paths, never from the package `__init__`.
7. **Always `from __future__ import annotations`.** Python 3.11+, no PEP 695
   `type` statements, no `match`.
8. **Absolute imports only**, ordered stdlib → third-party → first-party
   (`django_admin_agent`). Never relative.
9. **Types and functionality in separate sub-packages** (`types/` siblings).

## Reuse, don't reimplement

The agent loop, tool registry, AG-UI transport, and audit logger live in
`django-ag-ui`. Import them:
- `django_ag_ui.ToolRegistry`, `django_ag_ui.tool` (the `@tool` decorator),
  `django_ag_ui.ToolCategory`
- `django_ag_ui.DjangoAGUIView`, `django_ag_ui.AGUIServer` (this package
  subclasses it as `AdminAgentServer` with admin defaults)
- `django_ag_ui.AuditLogger` and friends

This package contributes *tools* and *admin wiring*, not transport.

## No module-level or class-level mutable state

State lives on instances. No module-level mutable singletons or class-body
mutables; initialise in `__init__`. A project may mount more than one sidebar.

## Tests

- `make test` runs pytest with `--cov=django_admin_agent --cov-fail-under=100`
  (line + branch). Restructure rather than `# pragma: no cover`.
- Layout mirrors the source tree under `tests/`.
- `tests/conftest_settings.py` is the Django settings module (admin + auth +
  sessions installed). Fixture admin apps live under `tests/`.
- Async tests: `async def test_...` (pytest-asyncio auto mode). DB tests:
  `@pytest.mark.django_db`.

## Comment budget

`#` comments and docstrings both count, in the package and in the tests:

- A class: at most three lines (its docstring plus comments in its body outside its methods).
- A function or method: at most one line (docstring plus comments inside it, or directly
  above it).
- A module: nothing before the first import (no module docstring, no header comment); a
  package `__init__.py` with nothing to export is empty.
- Exempt: directives (`# noqa`, `# ty:`, `# vX.Y.Z` pins), migrations, and a docstring
  the code or a test reads through `__doc__`, which is data.

A docstring a `:::` page renders (the object, and its public members unless `members:`
narrows them) is exempt too: it is the API reference. Comments around it still count.
Condense rather than move: a reason that does not fit is cut, not relocated to prose
elsewhere. The exception is a walkthrough comment inside a `--8<--` snippet section of a
`docs/` example: its prose moves onto the page beside the include. A body left empty by a removed docstring takes `...`. Ruff's E501 is on at 100
columns and `ruff format` never wraps a comment, so a line that does not fit is
condensed, not wrapped; an unbreakable string such as a URL takes `# noqa: E501`. The workbench's
`bin/comment-budget.py` lists the violations.

## Lint and types

- `make lint` runs `ruff check .` + `ty check django_admin_agent`. CI fails on
  either. `ruff format` is the layout source of truth.
- Pre-commit runs `make lint-fix`, `make format`, `make type-check`. Never
  `--no-verify`.

**Four of these rules are enforced, not remembered.** `ruff` carries the
future-annotations import (`isort.required-imports`, with `__init__.py` and
`migrations/` exempt) and the ban on every relative form including single-dot
(`ban-relative-imports = "all"` — `TID` alone defaults to `parents`, so
`from .foo import x` slipped through). A pygrep pre-commit hook carries the
mypy-pragma rule, scoped to the package because that is exactly what `ty`
checks: under `tests/` no checker reads either pragma, while an editor running
mypy or pyright does honour `# type: ignore`. The `UP040/046/047` ignores stop
`ruff --fix` rewriting code *into* the PEP 695 syntax these conventions forbid.
Change a rule here and change the config with it, or they drift apart again.


## Boundaries

- Core imports `django.contrib.admin`; that is expected here (unlike
  `django-ag-ui`, which must stay admin-free).
- `unfold` is never imported at module load — the shim is JS, runtime-detected
  in the browser; any Python Unfold introspection is lazy + guarded.
- The `[mcp]` extra is django-ag-ui's `[mcp]`, which bridges a django-spec-mcp
  server in process; nothing here imports it, django-ag-ui does, lazily.

## Compatibility floor

| Component | Floor | Tested |
| --- | --- | --- |
| Python | 3.11 | 3.11–3.14 |
| Django | 4.2 LTS | 4.2, 5.0, 5.1, 5.2, 6.0, 6.1 |
| django-ag-ui | 0.111.0 | from PyPI (`>=0.111.0`, no ceiling) |
| django-ag-ui[mcp] (`[mcp]` extra) | 0.111.0 | from PyPI (`>=0.111.0`, no ceiling) |
| django-ag-ui[a2ui,harness] (`[widgets]` extra) | 0.111.0 | from PyPI (`>=0.111.0`, no ceiling) |
| django-spec-agents | 0.49.0 | from PyPI (`>=0.49.0`, no ceiling) |
| Django Unfold (supported, optional) | 0.40; the bottom bar's reach depends on the version, `docs/unfold.md` | the two `uv.lock` resolves, bottom bar only |
| Browser (Chrome / Firefox / Safari) | 123 / 120 / 17.5 | latest Chromium in the e2e suite only |

This table and the "Compatibility floor" admonition in `docs/installation.md`
state the same claim to two audiences. Change both or neither — the docs copy
went two releases stating a window that no longer existed at either end.

## Branching & releases

Branch-first for every feature/bump; never commit to `main` locally. Releases
are merge-to-main triggered via `.github/workflows/release.yml` →
`scripts/release-publish.sh` (version source: `django_admin_agent/version.py`).
OIDC trusted publishing to PyPI; `mkdocs gh-deploy` to gh-pages. Cut a release
with `make release-bump VERSION=X.Y.Z`, edit CHANGELOG, PR, merge.

A PR from `release/X.Y.Z` (a suffix, `release/X.Y.Z-anything`, is allowed) runs
`make release-check-branch` in CI (the `release branch version` job): it fails until
`django_admin_agent/version.py` reads X.Y.Z, CHANGELOG.md has a `## [X.Y.Z]` section and
`vX.Y.Z` is not yet tagged, since a merge without the bump releases nothing.
