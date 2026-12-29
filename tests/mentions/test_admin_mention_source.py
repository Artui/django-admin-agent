from __future__ import annotations

from typing import Any

import pytest
from django_ag_ui import MentionRef

from django_admin_agent.mentions.admin_mention_source import admin_mention_source
from tests.conftest import acting_as, request_for
from tests.testapp.models import Author

pytestmark = pytest.mark.django_db


def test_the_source_answers_as_the_request_it_is_given(
    make_staff_user: Any, superuser: Any
) -> None:
    """Whatever request a caller has bound, or none."""
    author = Author.objects.create(name="Ada")
    source = admin_mention_source(["testapp.Author"])
    ref = MentionRef(id=str(author.pk), kind="testapp.author", label="", text="")

    assert list(source.resolve(request_for(superuser), [ref])) == [(ref.kind, ref.id)]
    with acting_as(superuser):
        support = request_for(make_staff_user("support"))
        assert source.resolve(support, [ref]) == {}
        assert source.search(support, "") == []
