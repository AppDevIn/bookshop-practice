import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { BooksPage } from "../pages/books/BooksPage";
import { BOOK_ROWS, mockGraphQL, renderWithClient } from "../test/helpers";

describe("What already works", () => {
  it("the page loads the books and lists them", async () => {
    mockGraphQL(() => ({ books: BOOK_ROWS }));
    renderWithClient(<BooksPage />);
    expect(screen.getByText("Loading...")).toBeInTheDocument();
    expect(await screen.findByText("Salt and Stone")).toBeInTheDocument();
  });

  it("a server error is shown", async () => {
    mockGraphQL(() => {
      throw new Error("The server is down");
    });
    renderWithClient(<BooksPage />);
    expect(await screen.findByText("The server is down")).toBeInTheDocument();
  });
});
