from __future__ import annotations

from typing import Any

import pytest

_TEMPLATES = {
    "query_model": "Query {app_label}.{model}",
    "get_model_instance": "Fetch {app_label}.{model} {pk}",
    "count_model": "Count {app_label}.{model}",
    "inspect_model_schema": "Inspect the {app_label}.{model} schema",
    "inspect_modeladmin": "Inspect the {app_label}.{model} admin",
}


@pytest.mark.django_db
def test_the_catalog_serves_each_model_tools_summary_template(client: Any, superuser: Any) -> None:
    client.force_login(superuser)
    entries = {entry["name"]: entry for entry in client.get("/admin-agent/tools/").json()}

    served = {name: entries[name].get("summary_template") for name in _TEMPLATES}
    assert served == _TEMPLATES
    assert "summary_template" not in entries["list_urls"]
