"""Lesson 9: add an `addBook` mutation."""

from tests.conftest import run

ADD_BOOK = """
mutation AddBook($title: String!, $price: Float!, $authorId: ID!) {
  addBook(title: $title, price: $price, authorId: $authorId) {
    id
    title
    price
    stock
    author { name }
  }
}
"""


def test_add_book_returns_the_new_book() -> None:
    result = run(ADD_BOOK, {"title": "Tiny Tales", "price": 4.0, "authorId": "a2"})
    assert result.errors is None, result.errors[0].message
    book = result.data["addBook"]
    assert book["title"] == "Tiny Tales"
    assert book["price"] == 4.0
    assert book["stock"] == 0
    assert book["author"] == {"name": "Ben Okafor"}


def test_the_new_book_is_in_the_list_with_its_own_id() -> None:
    added = run(ADD_BOOK, {"title": "Tiny Tales", "price": 4.0, "authorId": "a2"})
    assert added.errors is None, added.errors[0].message
    result = run("{ books { id title } }")
    ids = [book["id"] for book in result.data["books"]]
    assert result.data["books"][-1]["title"] == "Tiny Tales"
    assert len(set(ids)) == 5


def test_a_negative_price_is_rejected() -> None:
    result = run(ADD_BOOK, {"title": "Bad", "price": -1.0, "authorId": "a2"})
    assert result.errors[0].message == "Price can't be negative"
    assert len(run("{ books { id } }").data["books"]) == 4


def test_an_unknown_author_is_rejected() -> None:
    result = run(ADD_BOOK, {"title": "Lost", "price": 5.0, "authorId": "zz"})
    assert result.errors[0].message == "There is no author with id zz"
