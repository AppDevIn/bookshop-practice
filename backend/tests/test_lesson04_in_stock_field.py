"""Lesson 4: add an `inStock` field to Book."""

from tests.conftest import run


def test_in_stock_is_false_only_for_the_sold_out_book() -> None:
    result = run("{ books { title inStock } }")
    assert result.errors is None, result.errors[0].message
    assert {book["title"]: book["inStock"] for book in result.data["books"]} == {
        "The Quiet River": True,
        "Night Trains": False,
        "Paper Moons": True,
        "Salt and Stone": True,
    }


def test_in_stock_follows_the_stock() -> None:
    run('mutation { setStock(id: "b2", stock: 3) { id } }')
    result = run('{ book(id: "b2") { inStock } }')
    assert result.errors is None, result.errors[0].message
    assert result.data["book"]["inStock"] is True
