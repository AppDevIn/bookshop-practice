"""The web server: serves the GraphQL API (and the GraphiQL playground) at /graphql."""

from strawberry.asgi import GraphQL

from app.schema import schema

app = GraphQL(schema)
