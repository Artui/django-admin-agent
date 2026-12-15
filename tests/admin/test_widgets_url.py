from __future__ import annotations

import pytest
from django.test import override_settings

from django_admin_agent.admin.widgets_url import widgets_url

pytestmark = pytest.mark.urls("tests.admin.urls_widgets")
NAMESPACE = "admin_agent"


def test_mounted_widgets_are_not_offered_without_the_setting() -> None:
    assert widgets_url(NAMESPACE) is None


@override_settings(DJANGO_AG_UI={"A2UI": {"ENABLED": True}})
def test_drawn_surfaces_do_not_offer_saving_by_themselves() -> None:
    assert widgets_url(NAMESPACE) is None


@override_settings(DJANGO_ADMIN_AGENT={"SAVED_WIDGETS": True})
def test_the_setting_offers_the_mounted_widgets() -> None:
    assert widgets_url(NAMESPACE) == "/admin-agent/widgets/"


@pytest.mark.parametrize("namespace", ["plain-agent", "not-mounted"])
@override_settings(DJANGO_ADMIN_AGENT={"SAVED_WIDGETS": True})
def test_the_setting_offers_nothing_where_no_widgets_are_mounted(namespace: str) -> None:
    assert widgets_url(namespace) is None
