"""The shop's data, kept in memory. Restarting the server puts it back to this."""

import copy

_START = {
    "authors": [
        {"id": "a1", "name": "Ada Lane"},
        {"id": "a2", "name": "Ben Okafor"},
        {"id": "a3", "name": "Chen Wei"},
    ],
    "books": [
        {"id": "b1", "title": "The Quiet River", "price": 12.5, "stock": 4, "author_id": "a1"},
        {"id": "b2", "title": "Night Trains", "price": 18.0, "stock": 0, "author_id": "a2"},
        {"id": "b3", "title": "Paper Moons", "price": 9.99, "stock": 12, "author_id": "a1"},
        {"id": "b4", "title": "Salt and Stone", "price": 22.0, "stock": 2, "author_id": "a3"},
    ],
}

db: dict[str, list[dict]] = copy.deepcopy(_START)


def reset() -> None:
    """Put the data back to the start. Tests call this before each test."""
    db.clear()
    db.update(copy.deepcopy(_START))


def find_book(book_id: str) -> dict | None:
    return next((book for book in db["books"] if book["id"] == book_id), None)


def find_author(author_id: str) -> dict | None:
    return next((author for author in db["authors"] if author["id"] == author_id), None)
