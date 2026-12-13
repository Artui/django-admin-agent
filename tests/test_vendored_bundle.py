from __future__ import annotations

import re
from pathlib import Path

import pytest

_ROOT = Path(__file__).resolve().parent.parent
_MAKEFILE = _ROOT / "Makefile"
_STATIC = _ROOT / "django_admin_agent" / "static" / "django_admin_agent"
_BUNDLE = _STATIC / "agents-web-components.bundle.js"
_ROOT_BUNDLE = _STATIC / "agents-web-components.root.bundle.js"
_CHUNKS = _STATIC / "agents-web-components.chunks"
_MCP_APPS = _STATIC / "agents-web-components.mcp-apps.bundle.js"
_PROXY = _STATIC / "sandbox-proxy.html"


def _pinned_version() -> str:
    """The version ``vendor-bundle-release`` is contracted to fetch."""
    match = re.search(r"^WEB_COMPONENT_VERSION := (\S+)$", _MAKEFILE.read_text(), re.MULTILINE)
    assert match is not None, "Makefile no longer declares WEB_COMPONENT_VERSION"
    return match.group(1)


def test_vendored_bundle_matches_the_pinned_version() -> None:
    """The shipped root file carries the pinned version's own version string."""
    version = _pinned_version()
    bundle = _ROOT_BUNDLE.read_text()

    assert f'"{version}"' in bundle, (
        f"The vendored bundle does not carry version {version}. It is stale, or was "
        f"vendored from a sibling checkout with `make vendor-bundle` rather than "
        f"`make vendor-bundle-release`. Re-run `make vendor-bundle-release`."
    )


def test_the_bundle_is_actually_present_and_substantial() -> None:
    # A truncated or empty copy would still satisfy a filename check.
    assert _BUNDLE.is_file()
    assert _BUNDLE.stat().st_size > 100_000


@pytest.mark.parametrize("marker", ["ag-ui-chat", "customElements"])
def test_the_bundle_defines_the_element(marker: str) -> None:
    # Guards against vendoring some other artefact; the version string alone would not notice.
    assert marker in _BUNDLE.read_text()


def _prerequisites(target: str) -> list[str]:
    """The names after ``target:`` in the Makefile."""
    match = re.search(rf"^{re.escape(target)}:(.*)$", _MAKEFILE.read_text(), re.MULTILINE)
    assert match is not None, f"the Makefile no longer declares a {target} target"
    return match.group(1).split()


def _recipe(target: str) -> str:
    """The tab-indented body of ``target``."""
    text = _MAKEFILE.read_text()
    match = re.search(rf"^{re.escape(target)}:.*$((?:\n(?:\t.*)?)*)", text, re.MULTILINE)
    assert match is not None, f"the Makefile no longer declares a {target} target"
    return match.group(1)


@pytest.mark.parametrize("target", ["release-publish", "release-publish-prepare"])
def test_the_release_verifies_the_committed_bundle_rather_than_re_vendoring_it(
    target: str,
) -> None:
    """A release must not substitute bundle bytes of its own."""
    prerequisites = _prerequisites(target)
    assert "vendor-bundle-verify" in prerequisites
    assert "vendor-bundle-release" not in prerequisites, (
        f"{target} re-vendors the bundle, which publishes bytes nobody committed, "
        f"diffed or ran in a browser. It should verify the committed one instead."
    )


def test_the_verify_target_compares_bytes_and_writes_nothing() -> None:
    """Verifying and vendoring are different acts, and the difference is the point."""
    recipe = _recipe("vendor-bundle-verify")
    assert "diff" in recipe
    assert "cp " not in recipe, "vendor-bundle-verify writes to the tree; it must only read it"


def test_the_mcp_apps_entry_is_vendored_and_exports_its_register() -> None:
    assert "as registerMcpApps}" in _MCP_APPS.read_text()


def test_the_sandbox_proxy_page_is_vendored() -> None:
    assert "sandbox-proxy-ready" in _PROXY.read_text()


@pytest.mark.parametrize("dest", ["ROOT_DEST", "CHUNKS_DEST", "MCP_APPS_DEST", "PROXY_DEST"])
def test_every_vendored_file_is_written_and_verified(dest: str) -> None:
    assert f"$({dest})" in _recipe("vendor-bundle-release")
    assert f"$({dest})" in _recipe("vendor-bundle-verify")


def test_every_chunk_the_entries_import_is_vendored() -> None:
    entries = (_BUNDLE, _ROOT_BUNDLE)
    imported = {
        name
        for entry in entries
        for name in re.findall(r"\./agents-web-components\.chunks/([\w.-]+\.js)", entry.read_text())
    }
    assert imported
    assert imported <= {chunk.name for chunk in _CHUNKS.glob("*.js")}


def _exports(entry: Path) -> set[str]:
    """The names an esbuild entry's trailing ``export{a as B,...}`` exports."""
    return set(re.findall(r"\bas (\w+)", entry.read_text().rsplit("export{", 1)[1]))


@pytest.mark.parametrize("entry", [_BUNDLE, _ROOT_BUNDLE], ids=lambda entry: entry.name)
def test_each_entry_exports_what_the_host_scripts_import_from_it(entry: Path) -> None:
    scripts = ("admin_agent.js", "admin_tools.js")
    source = "".join((_STATIC / script).read_text() for script in scripts)
    blocks = re.findall(rf"import \{{([^}}]*)\}} from \"\./{re.escape(entry.name)}\"", source)
    wanted = {name.strip() for block in blocks for name in block.split(",") if name.strip()}
    assert wanted
    assert wanted <= _exports(entry)
