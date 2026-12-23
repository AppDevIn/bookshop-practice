/** Lesson 2: a small label about stock. */
export function StockBadge({ stock }: { stock: number }) {
  if (stock === 0) return <span className="badge">Sold out</span>;
  if (stock <= 3) return <span className="badge">Only {stock} left</span>;
  return null;
}
