/** Cache keys. Everything about books starts with "books", so one invalidate refreshes it all. */
export const queryKeys = {
  books: {
    all: ["books"] as const,
    list: (variables: object) => ["books", "list", variables] as const,
  },
};
