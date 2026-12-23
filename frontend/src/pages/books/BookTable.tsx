import { useState } from "react";

import { StockBadge } from "../../components/StockBadge";
import { formatPrice } from "../../lib/format";
import type { Book } from "../../types";

export type BookTableProps = {
  books: Book[];
  /** Called with a book's id when its Restock button is clicked. */
  onRestock?: (id: string) => void;
};

export function BookTable({ books, onRestock }: BookTableProps) {
  const [text, setText] = useState("");
  const shown = books.filter((book) => book.title.toLowerCase().includes(text.toLowerCase()));

  return (
    <>
      <input
        type="search"
        aria-label="Search"
        placeholder="Search by title"
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Author</th>
            <th className="right">Price</th>
            <th className="right">Stock</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {shown.map((book) => (
            <tr key={book.id}>
              <td>{book.title}</td>
              <td>{book.author.name}</td>
              <td className="right">{formatPrice(book.price)}</td>
              <td className="right">{book.stock}</td>
              <td>
                <StockBadge stock={book.stock} />
                {book.stock === 0 && (
                  <button type="button" onClick={() => onRestock?.(book.id)}>
                    Restock
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
