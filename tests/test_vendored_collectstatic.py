from __future__ import annotations

import json
import shutil
from pathlib import Path

import pytest
from django.contrib.staticfiles.storage import ManifestStaticFilesStorage
from django.core.management import CommandError, call_command
from django.test import override_settings

_STATIC = Path(__file__).resolve().parent.parent / "django_admin_agent" / "static"
_VENDOR = "django_admin_agent"
_CHUNKS = f"{_VENDOR}/agents-web-components.chunks"


class ModuleImportManifestStorage(ManifestStaticFilesStorage):
    support_js_module_import_aggregation = True


_BACKENDS = {
    "plain": "django.contrib.staticfiles.storage.ManifestStaticFilesStorage",
    "module-imports": "tests.test_vendored_collectstatic.ModuleImportManifestStorage",
}


def _collect(source: Path, root: Path, backend: str) -> dict[str, str]:
    """Run collectstatic over ``source`` alone and return the manifest's paths."""
    storages = {
        "default": {"BACKEND": "django.core.files.storage.FileSystemStorage"},
        "staticfiles": {"BACKEND": _BACKENDS[backend]},
    }
    with override_settings(
        STATIC_ROOT=str(root),
        STATICFILES_DIRS=[str(source)],
        STATICFILES_FINDERS=["django.contrib.staticfiles.finders.FileSystemFinder"],
        STORAGES=storages,
    ):
        call_command("collectstatic", interactive=False, verbosity=0)
    return json.loads((root / "staticfiles.json").read_text())["paths"]


@pytest.mark.parametrize("backend", sorted(_BACKENDS))
def test_the_vendored_file_set_collects_under_the_manifest_storage(
    tmp_path: Path, backend: str
) -> None:
    paths = _collect(_STATIC, tmp_path, backend)

    chunks = {path.name for path in (_STATIC / _CHUNKS).glob("*.js")}
    collected = {name.rsplit("/", 1)[1] for name in paths if name.startswith(f"{_CHUNKS}/")}
    assert chunks
    assert collected == chunks
    for name in ("agents-web-components.bundle.js", "agents-web-components.root.bundle.js"):
        assert f"{_VENDOR}/{name}" in paths


def test_a_chunk_still_naming_its_source_map_fails_the_collect(tmp_path: Path) -> None:
    source = tmp_path / "static"
    shutil.copytree(_STATIC, source)
    chunk = sorted((source / _CHUNKS).glob("chunk-*.js"))[0]
    chunk.write_text(chunk.read_text() + f"//# sourceMappingURL={chunk.name}.map\n")

    with pytest.raises((CommandError, ValueError), match=r"\.js\.map"):
        _collect(source, tmp_path / "root", "plain")
