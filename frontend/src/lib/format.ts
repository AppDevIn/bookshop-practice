/** Lesson 1: a price as money, e.g. 12.5 → "$12.50". */
export function formatPrice(price: number): string {
  return `$${price.toFixed(2)}`;
}
