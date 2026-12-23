"""Checks for what already works. These pass from the start."""

from tests.conftest import run


def test_books_lists_every_book() -> None:
    result = run("{ books { title price stock } }")
    assert result.errors is None
    assert [book["title"] for book in result.data["books"]] == [
        "The Quiet River",
        "Night Trains",
        "Paper Moons",
        "Salt and Stone",
    ]


def test_book_follows_the_link_to_its_author() -> None:
    result = run('{ book(id: "b3") { title author { name } } }')
    assert result.data["book"] == {"title": "Paper Moons", "author": {"name": "Ada Lane"}}


def test_set_stock_changes_the_stock() -> None:
    result = run('mutation { setStock(id: "b2", stock: 5) { stock } }')
    assert result.data["setStock"] == {"stock": 5}


def test_set_stock_rejects_a_negative_number() -> None:
    result = run('mutation { setStock(id: "b2", stock: -1) { stock } }')
    assert result.errors[0].message == "Stock can't be negative"
