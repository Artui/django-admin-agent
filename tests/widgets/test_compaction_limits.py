from __future__ import annotations

import pytest
from pydantic_ai.capabilities import CompactionThreshold
from pydantic_ai_harness.compaction import SlidingWindowCompaction

from django_admin_agent import AdminAgentServer


@pytest.mark.parametrize("limit", ["max_messages", "max_tokens", "max_fraction"])
def test_a_strategy_takes_no_limit_of_its_own(limit: str) -> None:
    with pytest.raises(TypeError, match=limit):
        SlidingWindowCompaction(keep_messages=40, **{limit: 1})


def test_the_documented_threshold_builds_beside_a_strategy() -> None:
    capabilities = [CompactionThreshold(tokens=100_000), SlidingWindowCompaction(keep_messages=40)]
    assert AdminAgentServer(capabilities=capabilities).urls
