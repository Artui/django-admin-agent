.PHONY: help init test test-e2e lint lint-fix format format-check type-check deps-bump docs-serve docs-build vendor-bundle vendor-bundle-release vendor-bundle-verify release-bump release-publish release-publish-prepare release-publish-finalize release-check-branch

help:
	@echo "Available targets:"
	@echo "  init             Sync deps (all groups) and install pre-commit hooks"
	@echo "  test             Run pytest with coverage (100% required)"
	@echo "  test-e2e         Run the Playwright browser suite against a live admin"
	@echo "  lint             Run ruff check + ty check + import-linter"
	@echo "  lint-fix         Auto-fix lint issues with ruff"
	@echo "  format           Format with ruff"
	@echo "  format-check     Verify formatting"
	@echo "  type-check       Run ty over the package"
	@echo "  deps-bump        Upgrade pinned dependencies"
	@echo "  docs-serve       Live-reload docs at http://localhost:8000 (needs mkdocs.yml)"
	@echo "  docs-build       Build docs into ./site (strict — fails on broken links)"
	@echo "  vendor-bundle    Copy the web-component bundle from the sibling checkout (dev)"
	@echo "  vendor-bundle-release  Vendor the PINNED published web-component bundle (adoption; commit it)"
	@echo "  vendor-bundle-verify   Assert the committed bundle IS the pinned published one"
	@echo "  release-bump     Bump version files + CHANGELOG. Usage: make release-bump VERSION=X.Y.Z"
	@echo "  release-publish  prepare → uv publish → finalize (workstation release)"
	@echo "  release-publish-prepare   Run by release.yml on push to main (no-op unless bumped)"
	@echo "  release-publish-finalize  Tag vX.Y.Z + create GitHub Release after PyPI publish"
	@echo "  release-check-branch      Check a release PR's bump. Usage: RELEASE_BRANCH=release/X.Y.Z[-suffix] make release-check-branch"

init:
	uv sync --all-groups
	uv run pre-commit install

test:
	uv run pytest

# Browser end-to-end suite: Playwright drives a live admin through the sidebar.
# Separate settings + no coverage gate (it exercises JS + the server over HTTP).
# Two runs, because one process holds one settings module and Unfold replaces the
# admin's templates and its site. Four workers, the CPU count of a hosted runner:
# each is its own process, with its own database file, live server and browser.
test-e2e:
	DJANGO_ALLOW_ASYNC_UNSAFE=1 uv run pytest tests/e2e --ds=tests.e2e.settings -o addopts="" -p no:cacheprovider -n 4
	DJANGO_ALLOW_ASYNC_UNSAFE=1 uv run pytest tests/e2e_unfold --ds=tests.e2e_unfold.settings -o addopts="" -p no:cacheprovider -n 4

lint:
	uv run ruff check .
	uv run ty check django_admin_agent
	uv run lint-imports

lint-fix:
	uv run ruff check --fix .

format:
	uv run ruff format .

format-check:
	uv run ruff format --check --diff .

type-check:
	uv run ty check django_admin_agent

deps-bump:
	uvx uv-upx upgrade run --profile with_pinned

docs-serve:
	uv run --group docs mkdocs serve

docs-build:
	uv run --group docs mkdocs build --strict

# The web-component bundle is a vendored build artefact. The PINNED version
# below is the single source of truth, and the COMMITTED file is the artefact:
# a release verifies that the two agree and refuses to publish otherwise, so a
# published wheel ships exactly the bytes that were reviewed, tested and driven
# in a browser here.
WEB_COMPONENT_PKG := @artooi/agents-web-components
WEB_COMPONENT_VERSION := 0.78.0
VENDOR_DIR := django_admin_agent/static/django_admin_agent
BUNDLE_DEST := $(VENDOR_DIR)/agents-web-components.bundle.js
# The chat entry imports its chunks from the folder beside it; the root file carries
# the helpers the host scripts import and the version string. All ship as one set.
ROOT_DEST := $(VENDOR_DIR)/agents-web-components.root.bundle.js
CHUNKS_DEST := $(VENDOR_DIR)/agents-web-components.chunks
# The MCP Apps, A2UI and widget entries (each self-contained) and the MCP Apps sandbox
# proxy page, vendored from the same pin.
MCP_APPS_DEST := $(VENDOR_DIR)/agents-web-components.mcp-apps.bundle.js
A2UI_DEST := $(VENDOR_DIR)/agents-web-components.a2ui.bundle.js
WIDGET_DEST := $(VENDOR_DIR)/agents-web-components.widget.bundle.js
PROXY_DEST := $(VENDOR_DIR)/sandbox-proxy.html

# Fetch the pinned published component into a tmpdir and normalise its bundle
# to `$$tmp/pinned.js`, exactly as both vendor paths below want it: the
# sourcemap comment is stripped because the map is not published beside it.
# Shared so "what we vendor" and "what we verify against" cannot drift into two
# different definitions -- the whole point of the verify step.
define fetch_pinned_bundle
	tmp="$$(mktemp -d)"; \
	( cd "$$tmp" && npm pack "$(WEB_COMPONENT_PKG)@$(WEB_COMPONENT_VERSION)" >/dev/null ); \
	tar -xzf "$$tmp"/*.tgz -C "$$tmp"; \
	dist="$$tmp/package/dist"; \
	sed -e '/sourceMappingURL/d' "$$dist/agents-web-components.bundle.js" > "$$tmp/pinned.js"; \
	sed -e '/sourceMappingURL/d' "$$dist/agents-web-components.root.bundle.js" > "$$tmp/pinned-root.js"; \
	sed -e '/sourceMappingURL/d' "$$dist/agents-web-components.mcp-apps.bundle.js" > "$$tmp/pinned-mcp-apps.js"; \
	sed -e '/sourceMappingURL/d' "$$dist/agents-web-components.a2ui.bundle.js" > "$$tmp/pinned-a2ui.js"; \
	sed -e '/sourceMappingURL/d' "$$dist/agents-web-components.widget.bundle.js" > "$$tmp/pinned-widget.js"; \
	mkdir "$$tmp/pinned-chunks"; \
	for chunk in "$$dist/agents-web-components.chunks"/*.js; do \
		sed -e '/sourceMappingURL/d' "$$chunk" > "$$tmp/pinned-chunks/$${chunk##*/}"; \
	done; \
	cp "$$dist/sandbox-proxy.html" "$$tmp/pinned-proxy.html"
endef

# Dev: copy the locally-built bundle from the sibling checkout (run
# `make build` in ../agents-web-components first). Convenient, may drift — the
# release re-vendor is the authoritative refresh.
vendor-bundle:
	@set -e; dist=../agents-web-components/dist; \
	sed -e '/sourceMappingURL/d' "$$dist/agents-web-components.bundle.js" > $(BUNDLE_DEST); \
	sed -e '/sourceMappingURL/d' "$$dist/agents-web-components.root.bundle.js" > $(ROOT_DEST); \
	sed -e '/sourceMappingURL/d' "$$dist/agents-web-components.mcp-apps.bundle.js" > $(MCP_APPS_DEST); \
	sed -e '/sourceMappingURL/d' "$$dist/agents-web-components.a2ui.bundle.js" > $(A2UI_DEST); \
	sed -e '/sourceMappingURL/d' "$$dist/agents-web-components.widget.bundle.js" > $(WIDGET_DEST); \
	mkdir -p "$(CHUNKS_DEST)"; rm -f "$(CHUNKS_DEST)"/*.js; \
	for chunk in "$$dist/agents-web-components.chunks"/*.js; do \
		sed -e '/sourceMappingURL/d' "$$chunk" > "$(CHUNKS_DEST)/$${chunk##*/}"; \
	done; \
	cp "$$dist/sandbox-proxy.html" $(PROXY_DEST); \
	echo "Vendored the agents-web-components file set from the sibling checkout (dev)."

# Adoption: fetch the PINNED published version and write it into the tree. Run
# by a human bumping WEB_COMPONENT_VERSION above, and the result is COMMITTED.
# Not run by the release -- see vendor-bundle-verify for why.
vendor-bundle-release:
	@set -e; $(fetch_pinned_bundle); \
	cp "$$tmp/pinned.js" "$(BUNDLE_DEST)"; \
	cp "$$tmp/pinned-root.js" "$(ROOT_DEST)"; \
	mkdir -p "$(CHUNKS_DEST)"; rm -f "$(CHUNKS_DEST)"/*.js; \
	cp "$$tmp/pinned-chunks"/*.js "$(CHUNKS_DEST)/"; \
	cp "$$tmp/pinned-mcp-apps.js" "$(MCP_APPS_DEST)"; \
	cp "$$tmp/pinned-a2ui.js" "$(A2UI_DEST)"; \
	cp "$$tmp/pinned-widget.js" "$(WIDGET_DEST)"; \
	cp "$$tmp/pinned-proxy.html" "$(PROXY_DEST)"; \
	rm -rf "$$tmp"; \
	echo "Vendored $(WEB_COMPONENT_PKG)@$(WEB_COMPONENT_VERSION). Commit it, then run 'make test-e2e'."
	@# Assert the artefact agrees with the pin, so a mis-fetch fails here rather
	@# than landing. tests/test_vendored_bundle.py enforces the same thing on
	@# every CI run, which is what catches drift nobody re-vendored for.
	@grep -q '"$(WEB_COMPONENT_VERSION)"' "$(ROOT_DEST)" \
		|| { echo "ERROR: bundle does not carry $(WEB_COMPONENT_VERSION)."; exit 1; }

# Release + per-PR gate: assert the COMMITTED bundle is byte-identical to the
# pinned published one. It verifies rather than overwrites, and that distinction
# is the whole point.
#
# The release used to re-vendor into the release runner immediately before
# building the wheel. That published bytes nobody had committed, diffed or
# executed: the tree a reviewer read and the suite exercised could be a local
# `make vendor-bundle` copy of a sibling checkout, while the wheel carried npm's,
# and no artefact was ever compared with the other. The only guard was a grep for
# the version string, which a locally built tree satisfies because its own source
# says the same version. A divergence shipped silently in either direction.
#
# Now the committed file is the artefact. If it disagrees with the pin the
# release stops and a human runs the adoption target above -- so whatever ships
# is what `bundle` in tests.yml checked, `tests/e2e` drove in a real browser, and
# a reviewer could read in the diff.
vendor-bundle-verify:
	@set -e; $(fetch_pinned_bundle); \
	for pair in "pinned.js:$(BUNDLE_DEST)" "pinned-root.js:$(ROOT_DEST)" "pinned-chunks:$(CHUNKS_DEST)" "pinned-mcp-apps.js:$(MCP_APPS_DEST)" "pinned-a2ui.js:$(A2UI_DEST)" "pinned-widget.js:$(WIDGET_DEST)" "pinned-proxy.html:$(PROXY_DEST)"; do \
		src="$$tmp/$${pair%%:*}"; dest="$${pair#*:}"; \
		if ! diff -rq "$$src" "$$dest" >/dev/null 2>&1; then \
			echo "ERROR: the committed $$dest is NOT $(WEB_COMPONENT_PKG)@$(WEB_COMPONENT_VERSION)."; \
			echo "Run 'make vendor-bundle-release' and commit the result."; \
			diff -rq "$$src" "$$dest" | head -5 || true; \
			rm -rf "$$tmp"; \
			exit 1; \
		fi; \
	done; \
	rm -rf "$$tmp"; \
	echo "The committed bundles are byte-identical to $(WEB_COMPONENT_PKG)@$(WEB_COMPONENT_VERSION)."

release-bump:
	@if [ -z "$(VERSION)" ]; then \
		echo "Usage: make release-bump VERSION=X.Y.Z"; exit 1; \
	fi
	uvx bump-my-version bump --new-version "$(VERSION)" patch
	@echo ""
	@echo "Bumped to $(VERSION). Edit CHANGELOG.md to fill the new section,"
	@echo "review with 'git diff', then run 'make release-publish'."

# Release pipeline. Version lives in django_admin_agent/version.py
# (pyproject pulls it in via [tool.hatch.version] dynamic). CI runs `prepare` on every
# push to main; it no-ops unless the version was bumped past the most recent vX.Y.Z tag,
# or this is a re-run on the tagged commit.
RELEASE_PACKAGE_NAME := django-admin-agent
RELEASE_VERSION_FILES := django_admin_agent/version.py|^__version__[^=]*= *

release-publish: vendor-bundle-verify
	@PACKAGE_NAME='$(RELEASE_PACKAGE_NAME)' \
	VERSION_FILES="$$(printf '$(RELEASE_VERSION_FILES)')" \
		bash scripts/release-publish.sh all

# Verify the committed bundle against the pin BEFORE the script builds the
# wheel, so the published artefact carries the reviewed bytes -- and refuses
# to publish rather than substituting bytes of its own.
release-publish-prepare: vendor-bundle-verify
	@PACKAGE_NAME='$(RELEASE_PACKAGE_NAME)' \
	VERSION_FILES="$$(printf '$(RELEASE_VERSION_FILES)')" \
		bash scripts/release-publish.sh prepare

release-publish-finalize:
	@PACKAGE_NAME='$(RELEASE_PACKAGE_NAME)' \
	VERSION_FILES="$$(printf '$(RELEASE_VERSION_FILES)')" \
		bash scripts/release-publish.sh finalize

# The branch reaches the script through RELEASE_BRANCH in the environment, never
# spliced into this recipe: a ref name may hold quotes, `$` or backticks.
release-check-branch:
	@PACKAGE_NAME='$(RELEASE_PACKAGE_NAME)' \
	VERSION_FILES="$$(printf '$(RELEASE_VERSION_FILES)')" \
		bash scripts/release-publish.sh check-branch
