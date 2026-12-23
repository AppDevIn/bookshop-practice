from typing import Any

import pytest

from app import data
from app.schema import schema


@pytest.fixture(autouse=True)
def fresh_data() -> None:
    data.reset()


def run(query: str, variables: dict[str, Any] | None = None) -> Any:
    """Run a GraphQL request against the schema, like the frontend would."""
    return schema.execute_sync(query, variable_values=variables)
