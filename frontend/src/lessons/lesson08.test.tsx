import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { BooksPage } from "../pages/books/BooksPage";
import { BOOK_ROWS, mockGraphQL, renderWithClient } from "../test/helpers";

function fakeServer() {
  return mockGraphQL((_query, variables) => ({
    books: variables.inStockOnly ? BOOK_ROWS.filter((book) => book.stock > 0) : BOOK_ROWS,
  }));
}

describe("Lesson 8: an In stock only checkbox, filtered on the server", () => {
  it("there is a checkbox named In stock only, not ticked", async () => {
    fakeServer();
    renderWithClient(<BooksPage />);
    await screen.findByText("Night Trains");
    expect(screen.getByRole("checkbox", { name: "In stock only" })).not.toBeChecked();
  });

  it("ticking it asks the server with inStockOnly: true as a variable", async () => {
    const request = fakeServer();
    renderWithClient(<BooksPage />);
    await screen.findByText("Night Trains");
    await userEvent.click(screen.getByRole("checkbox", { name: "In stock only" }));
    await waitFor(() => expect(screen.queryByText("Night Trains")).not.toBeInTheDocument());
    const [query, variables] = request.mock.calls.at(-1)!;
    expect(String(query)).toContain("$inStockOnly");
    expect(variables).toMatchObject({ inStockOnly: true });
  });

  it("unticking it shows every book again", async () => {
    fakeServer();
    renderWithClient(<BooksPage />);
    await screen.findByText("Night Trains");
    const checkbox = screen.getByRole("checkbox", { name: "In stock only" });
    await userEvent.click(checkbox);
    await waitFor(() => expect(screen.queryByText("Night Trains")).not.toBeInTheDocument());
    await userEvent.click(checkbox);
    expect(await screen.findByText("Night Trains")).toBeInTheDocument();
  });
});
