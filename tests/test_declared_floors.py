from __future__ import annotations

import re
from pathlib import Path

import pytest

_ROOT = Path(__file__).resolve().parent.parent
_PYPROJECT = _ROOT / "pyproject.toml"
_PACKAGES = [
    "django-ag-ui",
    "django-ag-ui[mcp]",
    "django-ag-ui[a2ui,harness]",
    "django-spec-agents",
]

_CLAIM_FILES = sorted(
    {
        _ROOT / "README.md",
        _ROOT / "CLAUDE.md",
        *(_ROOT / "docs").rglob("*.md"),
        *(_ROOT / ".github" / "workflows").glob("*.yml"),
    }
)


def _declared_floor(package: str) -> str:
    match = re.search(rf'"{re.escape(package)}>=([0-9.]+)"', _PYPROJECT.read_text())
    assert match is not None, f"pyproject.toml no longer declares a floor for {package}"
    return match.group(1)


@pytest.mark.parametrize("package", _PACKAGES)
@pytest.mark.parametrize("path", _CLAIM_FILES, ids=lambda p: p.name)
def test_a_stated_floor_matches_the_declared_one(package: str, path: Path) -> None:
    declared = _declared_floor(package)
    stated = re.findall(rf"{re.escape(package)}>=([0-9.]+)", path.read_text())
    wrong = sorted({value for value in stated if value != declared})
    assert wrong == [], (
        f"{path.name} says {package}>={wrong[0] if wrong else ''} where pyproject.toml "
        f"declares >={declared}."
    )


@pytest.mark.parametrize("package", _PACKAGES)
@pytest.mark.parametrize("path", _CLAIM_FILES, ids=lambda p: p.name)
def test_no_document_advertises_a_ceiling(package: str, path: Path) -> None:
    """Both sibling windows are open at the top on purpose."""
    ceilings = re.findall(rf"{re.escape(package)}>=[0-9.]+,<([0-9.]+)", path.read_text())
    assert ceilings == [], f"{path.name} advertises a {package} ceiling of <{ceilings[0]}"


@pytest.mark.parametrize("extra", ["django-ag-ui[mcp]", "django-ag-ui[a2ui,harness]"])
def test_an_extra_has_the_floor_of_the_dependency(extra: str) -> None:
    assert _declared_floor(extra) == _declared_floor("django-ag-ui")


@pytest.mark.parametrize("package", ["django-ag-ui", "django-spec-agents"])
def test_the_installation_page_states_the_floor(package: str) -> None:
    page = (_ROOT / "docs" / "installation.md").read_text()
    assert f"`{package}>={_declared_floor(package)}`" in page
