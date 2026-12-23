import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render } from "@testing-library/react";
import type { ReactNode } from "react";
import { type MockInstance, vi } from "vitest";

import { graphqlClient } from "../lib/graphql";

/** The four books, shaped like the server's answer (with author, for the later lessons). */
export const BOOK_ROWS = [
  { id: "b1", title: "The Quiet River", price: 12.5, stock: 4, inStock: true, author: { name: "Ada Lane" } },
  { id: "b2", title: "Night Trains", price: 18, stock: 0, inStock: false, author: { name: "Ben Okafor" } },
  { id: "b3", title: "Paper Moons", price: 9.99, stock: 12, inStock: true, author: { name: "Ada Lane" } },
  { id: "b4", title: "Salt and Stone", price: 22, stock: 2, inStock: true, author: { name: "Chen Wei" } },
];

/** Render with a fresh React Query cache, as main.tsx does, but without retries. */
export function renderWithClient(ui: ReactNode) {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(<QueryClientProvider client={client}>{ui}</QueryClientProvider>);
}

/** Answer every GraphQL request with `handler(query, variables)` instead of a real server. */
export function mockGraphQL(handler: (query: string, variables: Record<string, unknown>) => unknown) {
  const spy = vi
    .spyOn(graphqlClient, "request")
    .mockImplementation((async (document: unknown, variables?: Record<string, unknown>) =>
      handler(String(document), variables ?? {})) as never);
  // Typed as (query, variables) so tests can read what was sent.
  return spy as unknown as MockInstance<(query: string, variables?: Record<string, unknown>) => Promise<unknown>>;
}
