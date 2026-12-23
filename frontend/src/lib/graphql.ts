import {
  type QueryKey,
  useMutation,
  type UseMutationOptions,
  useQuery,
  type UseQueryOptions,
} from "@tanstack/react-query";
import { ClientError, GraphQLClient, type Variables } from "graphql-request";

/** Sends GraphQL requests to /graphql on the same address as the page. */
export const graphqlClient = new GraphQLClient(`${window.location.origin}/graphql`);

/** The first error message from a failed request, to show to the user. */
export function getErrorMessage(error: unknown): string {
  if (error instanceof ClientError) return error.response.errors?.[0]?.message ?? "The request failed";
  if (error instanceof Error) return error.message;
  return "Something went wrong";
}

/** Read data: React Query keeps the answer in its cache under `queryKey`. */
export function useGraphQLQuery<TData>(
  queryKey: QueryKey,
  document: string,
  variables?: Variables,
  options?: Omit<UseQueryOptions<TData>, "queryKey" | "queryFn">,
) {
  return useQuery<TData>({
    queryKey,
    queryFn: () => graphqlClient.request<TData>(document, variables),
    ...options,
  });
}

/** Change data. Call `.mutate(variables)` to send it. */
export function useGraphQLMutation<TData, TVariables extends Variables>(
  document: string,
  options?: Omit<UseMutationOptions<TData, unknown, TVariables>, "mutationFn">,
) {
  return useMutation<TData, unknown, TVariables>({
    mutationFn: (variables) => graphqlClient.request<TData>(document, variables),
    ...options,
  });
}
