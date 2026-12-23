import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { BooksPage } from "../pages/books/BooksPage";
import { BOOK_ROWS, mockGraphQL, renderWithClient } from "../test/helpers";

describe("Lesson 6: show each book's author", () => {
  it("the books request asks for the author's name", async () => {
    const request = mockGraphQL(() => ({ books: BOOK_ROWS }));
    renderWithClient(<BooksPage />);
    await screen.findByText("Night Trains");
    const query = String(request.mock.calls[0][0]);
    expect(query).toMatch(/author\s*\{\s*name\s*\}/);
  });

  it("the table has an Author column with the names", async () => {
    mockGraphQL(() => ({ books: BOOK_ROWS }));
    renderWithClient(<BooksPage />);
    expect(await screen.findByRole("columnheader", { name: "Author" })).toBeInTheDocument();
    expect(screen.getByText("Ben Okafor")).toBeInTheDocument();
    expect(screen.getAllByText("Ada Lane")).toHaveLength(2);
  });
});
