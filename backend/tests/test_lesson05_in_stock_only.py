"""Lesson 5: add an `inStockOnly` argument to `books`."""

from tests.conftest import run


def test_in_stock_only_leaves_out_sold_out_books() -> None:
    result = run("{ books(inStockOnly: true) { title } }")
    assert result.errors is None, result.errors[0].message
    assert [book["title"] for book in result.data["books"]] == [
        "The Quiet River",
        "Paper Moons",
        "Salt and Stone",
    ]


def test_without_the_argument_every_book_is_listed() -> None:
    result = run("{ books { title } }")
    assert len(result.data["books"]) == 4


def test_false_lists_every_book() -> None:
    result = run("{ books(inStockOnly: false) { title } }")
    assert result.errors is None, result.errors[0].message
    assert len(result.data["books"]) == 4
