import { useGraphQLQuery } from "../../lib/graphql";
import { queryKeys } from "../../lib/queryKeys";
import type { Book } from "../../types";

export const BOOKS = /* GraphQL */ `
  query Books($inStockOnly: Boolean) {
    books(inStockOnly: $inStockOnly) {
      id
      title
      price
      stock
      author {
        name
      }
    }
  }
`;

/** Every book, or only the ones in stock. */
export function useBooks(inStockOnly: boolean) {
  const variables = { inStockOnly };
  return useGraphQLQuery<{ books: Book[] }>(queryKeys.books.list(variables), BOOKS, variables);
}
