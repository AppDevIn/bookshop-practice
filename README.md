# Bookshop: React and GraphQL practice

A small bookshop app to learn by changing real code. The frontend is React with React Query; the
backend is a Python GraphQL API (Strawberry). Nine lessons in [LESSONS.md](LESSONS.md) each ask
for one change, and each lesson has tests that tell you when it works.

Stuck? The `solutions` branch has every lesson done, one commit per lesson.

## Run it

**In the browser (nothing to install):** on GitHub, press **Code → Codespaces → Create codespace**.
It installs everything by itself. Then type `make dev` in the terminal and open port 5173.

**On your own computer** (Python 3.10+ and Node 20+):

```bash
make setup   # once
make dev     # app on http://localhost:5173, GraphQL playground on http://localhost:8000/graphql
```

## Check a lesson

```bash
./check.sh 1      # the tests for lesson 1
make test         # every test
```

At the start, the lesson tests fail and the starter tests pass.

## How the code fits together

```
backend/app/
  data.py            the books and authors, kept in memory
  schema.py          the GraphQL API: types (Book, Author), queries, mutations
  main.py            the web server that serves schema.py at /graphql
backend/tests/       pytest; lessons 4, 5 and 9

frontend/src/
  lib/graphql.ts     sends GraphQL requests; useGraphQLQuery and useGraphQLMutation
  lib/queryKeys.ts   React Query cache keys
  lib/format.ts      formatting helpers
  types.ts           TypeScript copies of the GraphQL types
  components/        small shared components (StockBadge)
  pages/books/       the books page: BooksPage, BookTable, books.queries.ts, books.mutations.ts
  lessons/           the lesson tests (Vitest and Testing Library)
```

A request goes: `BooksPage` → `useBooks()` in `books.queries.ts` → `graphqlClient` → Vite passes
`/graphql` on to port 8000 → `schema.py` → `data.py`, and the answer comes back the same way.
