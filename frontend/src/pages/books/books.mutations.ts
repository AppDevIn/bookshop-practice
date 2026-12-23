import { useQueryClient } from "@tanstack/react-query";

import { useGraphQLMutation } from "../../lib/graphql";
import { queryKeys } from "../../lib/queryKeys";

const RESTOCK = /* GraphQL */ `
  mutation Restock($id: ID!) {
    setStock(id: $id, stock: 5) {
      id
      stock
    }
  }
`;

/** Set a book's stock to 5, then refresh every books query. */
export function useRestock() {
  const queryClient = useQueryClient();
  return useGraphQLMutation<{ setStock: { id: string; stock: number } }, { id: string }>(RESTOCK, {
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.books.all }),
  });
}
