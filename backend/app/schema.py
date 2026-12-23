"""The GraphQL schema: the types the API returns, and the queries and mutations it accepts.

Strawberry turns Python names into GraphQL names: `set_stock` becomes `setStock`,
`author_id` becomes `authorId`.
"""

import strawberry

from app import data


@strawberry.type
class Author:
    id: strawberry.ID
    name: str


@strawberry.type
class Book:
    id: strawberry.ID
    title: str
    price: float
    stock: int
    # Private: kept on the object for the resolvers below, not shown in the API.
    author_id: strawberry.Private[str]

    @strawberry.field(description="The author who wrote this book")
    def author(self) -> Author:
        author = data.find_author(self.author_id)
        return Author(id=author["id"], name=author["name"])

    @strawberry.field(description="True when at least one copy is in stock")
    def in_stock(self) -> bool:
        return self.stock > 0


def to_book(row: dict) -> Book:
    return Book(
        id=row["id"],
        title=row["title"],
        price=row["price"],
        stock=row["stock"],
        author_id=row["author_id"],
    )


@strawberry.type
class Query:
    @strawberry.field(description="Every book in the shop")
    def books(self, in_stock_only: bool = False) -> list[Book]:
        rows = data.db["books"]
        if in_stock_only:
            rows = [row for row in rows if row["stock"] > 0]
        return [to_book(row) for row in rows]

    @strawberry.field(description="One book, or null if there is no book with this id")
    def book(self, id: strawberry.ID) -> Book | None:
        row = data.find_book(id)
        return to_book(row) if row else None


@strawberry.type
class Mutation:
    @strawberry.mutation(description="Change how many copies of a book are in stock")
    def set_stock(self, id: strawberry.ID, stock: int) -> Book:
        if stock < 0:
            raise ValueError("Stock can't be negative")
        row = data.find_book(id)
        if row is None:
            raise ValueError(f"There is no book with id {id}")
        row["stock"] = stock
        return to_book(row)

    @strawberry.mutation(description="Add a new book, with no copies in stock yet")
    def add_book(self, title: str, price: float, author_id: strawberry.ID) -> Book:
        if price < 0:
            raise ValueError("Price can't be negative")
        if data.find_author(author_id) is None:
            raise ValueError(f"There is no author with id {author_id}")
        row = {
            "id": f"b{len(data.db['books']) + 1}",
            "title": title,
            "price": price,
            "stock": 0,
            "author_id": author_id,
        }
        data.db["books"].append(row)
        return to_book(row)


schema = strawberry.Schema(query=Query, mutation=Mutation)
