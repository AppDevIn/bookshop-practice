import { useState } from "react";

import { getErrorMessage } from "../../lib/graphql";
import { BookTable } from "./BookTable";
import { useRestock } from "./books.mutations";
import { useBooks } from "./books.queries";

export function BooksPage() {
  const [inStockOnly, setInStockOnly] = useState(false);
  const { data, isLoading, error } = useBooks(inStockOnly);
  const restock = useRestock();

  return (
    <main>
      <h1>Bookshop</h1>
      <label>
        <input
          type="checkbox"
          checked={inStockOnly}
          onChange={(event) => setInStockOnly(event.target.checked)}
        />{" "}
        In stock only
      </label>
      {isLoading && <p>Loading...</p>}
      {error && <p className="error">{getErrorMessage(error)}</p>}
      {data && <BookTable books={data.books} onRestock={(id) => restock.mutate({ id })} />}
    </main>
  );
}
