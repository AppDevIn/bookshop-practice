import { getErrorMessage } from "../../lib/graphql";
import { BookTable } from "./BookTable";
import { useRestock } from "./books.mutations";
import { useBooks } from "./books.queries";

export function BooksPage() {
  const { data, isLoading, error } = useBooks();
  const restock = useRestock();

  return (
    <main>
      <h1>Bookshop</h1>
      {isLoading && <p>Loading...</p>}
      {error && <p className="error">{getErrorMessage(error)}</p>}
      {data && <BookTable books={data.books} onRestock={(id) => restock.mutate({ id })} />}
    </main>
  );
}
