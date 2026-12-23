import { StockBadge } from "../../components/StockBadge";
import { formatPrice } from "../../lib/format";
import type { Book } from "../../types";

export type BookTableProps = {
  books: Book[];
};

export function BookTable({ books }: BookTableProps) {
  return (
    <table>
      <thead>
        <tr>
          <th>Title</th>
          <th className="right">Price</th>
          <th className="right">Stock</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {books.map((book) => (
          <tr key={book.id}>
            <td>{book.title}</td>
            <td className="right">{formatPrice(book.price)}</td>
            <td className="right">{book.stock}</td>
            <td>
              <StockBadge stock={book.stock} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
