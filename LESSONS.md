# Lessons

Do them in order. Each one says what the user should see, which files to change, and how to check.
Try for 10 minutes before you look at the hints, and for 20 before you look at the `solutions`
branch.

Run the app with `make dev` while you work: save a file and the page updates by itself.

---

## 1. Show prices as money (components and props)

**Now:** the Price column says `12.5`. **Goal:** it says `$12.50`.

Files: `frontend/src/lib/format.ts`, `frontend/src/pages/books/BookTable.tsx`

1. Make `formatPrice(12.5)` return `"$12.50"`.
2. Use it in the Price cell of `BookTable`.

<details><summary>Hints</summary>

- `(12.5).toFixed(2)` is `"12.50"`.
- In JSX, `{ }` means "JavaScript here": `<td>{formatPrice(book.price)}</td>`.
- `book` comes from `books.map((book) => ...)`, and `books` is a prop of `BookTable`.
</details>

Check: `./check.sh 1`

---

## 2. A stock badge (showing things conditionally)

**Goal:** sold-out books say **Sold out**; books with 1 to 3 left say **Only 2 left**; others show
nothing.

File: `frontend/src/components/StockBadge.tsx`

<details><summary>Hints</summary>

- `if (stock === 0) return <span className="badge">Sold out</span>;`
- Returning `null` draws nothing.
- `Only {stock} left` puts the number in the text.
</details>

Check: `./check.sh 2`

---

## 3. Search by title (state)

**Goal:** a search box above the table. Typing `moon` shows only Paper Moons. Upper or lower case
doesn't matter.

File: `frontend/src/pages/books/BookTable.tsx`

1. Keep the typed text in state: `const [text, setText] = useState("");`
2. Add `<input type="search" aria-label="Search" value={text} onChange={...} />`.
3. Work out the shown books from `books` and `text`, and map over those instead.

<details><summary>Hints</summary>

- `import { useState } from "react";`
- `onChange={(event) => setText(event.target.value)}`
- `books.filter((book) => book.title.toLowerCase().includes(text.toLowerCase()))`
- Don't keep the filtered list in a second state: compute it on every draw.
- The table now returns two things (input and table): wrap them in `<>...</>` or a `<div>`.
</details>

Check: `./check.sh 3`

---

## 4. Add an `inStock` field (GraphQL, backend)

**Goal:** `{ books { title inStock } }` works, and `inStock` is `false` only when stock is 0.

File: `backend/app/schema.py`

Look at how `author` is added to `Book`: a method with `@strawberry.field`. Do the same for
`in_stock` (Strawberry names it `inStock` in GraphQL).

Try it in the playground at http://localhost:8000/graphql before and after.

<details><summary>Hints</summary>

```python
@strawberry.field(description="True when at least one copy is in stock")
def in_stock(self) -> bool:
    return ...
```
</details>

Check: `./check.sh 4`

---

## 5. Filter on the server with an argument (GraphQL, backend)

**Goal:** `{ books(inStockOnly: true) { title } }` leaves out sold-out books. Without the argument,
every book is listed.

File: `backend/app/schema.py`, the `books` resolver in `Query`.

<details><summary>Hints</summary>

- An argument is a function parameter: `def books(self, in_stock_only: bool = False) -> list[Book]:`
- Strawberry names it `inStockOnly` in GraphQL. The default makes it optional.
- Filter the rows before turning them into `Book`s.
</details>

Check: `./check.sh 5`

---

## 6. Show each book's author (GraphQL, frontend)

**Goal:** an **Author** column with the author's name.

Files: `frontend/src/pages/books/books.queries.ts`, `frontend/src/types.ts`,
`frontend/src/pages/books/BookTable.tsx`

1. Ask for it: add `author { name }` inside `books { ... }` in the `BOOKS` query. Nesting follows
   the link from a book to its author.
2. Tell TypeScript: add `author: { name: string };` to `Book` in `types.ts`.
3. Add an `Author` header and a cell with `book.author.name`.

Also run `cd frontend && npm run typecheck`: it finds places where the types and the code disagree.

Check: `./check.sh 6`

---

## 7. Restock a sold-out book (mutation, then refresh)

**Goal:** sold-out rows have a **Restock** button. Clicking it sets the stock to 5 on the server,
and the table updates by itself.

Files: `frontend/src/pages/books/books.mutations.ts`, `BookTable.tsx`, `BooksPage.tsx`

1. In `books.mutations.ts`, write the request with a variable:
   ```graphql
   mutation Restock($id: ID!) {
     setStock(id: $id, stock: 5) { id stock }
   }
   ```
   and a hook `useRestock()` that uses `useGraphQLMutation`.
2. After it succeeds, tell React Query the books are out of date:
   `queryClient.invalidateQueries({ queryKey: queryKeys.books.all })`. React Query then fetches
   the list again.
3. Give `BookTable` an optional prop `onRestock?: (id: string) => void`, and show
   `<button>Restock</button>` in rows with stock 0 that calls it.
4. In `BooksPage`, pass `onRestock={(id) => restock.mutate({ id })}`.

<details><summary>Hints</summary>

```ts
export function useRestock() {
  const queryClient = useQueryClient();
  return useGraphQLMutation<{ setStock: { id: string; stock: number } }, { id: string }>(RESTOCK, {
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.books.all }),
  });
}
```
Why invalidate: the list on screen came from the cache. Without it, the server has stock 5 but the
screen still says 0.
</details>

Check: `./check.sh 7`

---

## 8. An "In stock only" checkbox, filtered on the server (variables and cache keys)

**Goal:** a checkbox labelled **In stock only** above the table. Ticking it asks the server for
`books(inStockOnly: true)` (lesson 5) and shows only those.

Files: `BooksPage.tsx`, `books.queries.ts`

1. In `BooksPage`, keep `inStockOnly` in state and show
   `<label><input type="checkbox" checked={...} onChange={...} /> In stock only</label>`.
2. Change `useBooks()` to `useBooks(inStockOnly: boolean)`.
3. Change the query to take a variable:
   `query Books($inStockOnly: Boolean) { books(inStockOnly: $inStockOnly) { ... } }`
   and pass `{ inStockOnly }` as the variables.

<details><summary>Hints</summary>

- The cache key is built from the variables (`queryKeys.books.list(variables)`), so ticked and
  unticked are cached separately. Unticking shows the full list again straight from the cache.
- `onChange={(event) => setInStockOnly(event.target.checked)}`
</details>

Check: `./check.sh 8`

---

## 9. Add a book (mutation and errors, backend)

**Goal:** a mutation `addBook(title: String!, price: Float!, authorId: ID!): Book!` that adds a book
with stock 0 and a new id.

- A negative price fails with the message `Price can't be negative`, and adds nothing.
- An unknown author fails with `There is no author with id zz`.

File: `backend/app/schema.py` (and `data.py` if you want a helper)

<details><summary>Hints</summary>

- Copy the shape of `set_stock` in `Mutation`.
- `raise ValueError("Price can't be negative")` becomes an error in the GraphQL answer.
- Check before you change anything, so a failure adds nothing.
- A new id: `f"b{len(data.db['books']) + 1}"` is fine here.
</details>

Check: `./check.sh 9`

---

## Bonus (no tests): an "Add book" form

A small form under the table (title, price, author dropdown) that calls `addBook`, shows the
server's error message if it fails, and refreshes the list when it succeeds. It uses everything
above: state for the inputs, a mutation, invalidating, and `getErrorMessage` from `lib/graphql.ts`.
