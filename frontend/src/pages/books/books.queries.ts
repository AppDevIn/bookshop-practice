import { useGraphQLQuery } from "../../lib/graphql";
import { queryKeys } from "../../lib/queryKeys";
import type { Book } from "../../types";

export const BOOKS = /* GraphQL */ `
  query Books {
    books {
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

/** Every book. */
export function useBooks() {
  const variables = {};
  return useGraphQLQuery<{ books: Book[] }>(queryKeys.books.list(variables), BOOKS, variables);
}
