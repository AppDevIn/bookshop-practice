import { getErrorMessage } from "../../lib/graphql";
import { BookTable } from "./BookTable";
import { useBooks } from "./books.queries";

export function BooksPage() {
  const { data, isLoading, error } = useBooks();

  return (
    <main>
      <h1>Bookshop</h1>
      {isLoading && <p>Loading...</p>}
      {error && <p className="error">{getErrorMessage(error)}</p>}
      {data && <BookTable books={data.books} />}
    </main>
  );
}
