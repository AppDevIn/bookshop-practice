import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { BooksPage } from "../pages/books/BooksPage";
import { BOOK_ROWS, mockGraphQL, renderWithClient } from "../test/helpers";

/** A fake server: Night Trains starts sold out, and setStock changes it. */
function fakeServer() {
  let nightTrainsStock = 0;
  return mockGraphQL((query, variables) => {
    if (query.includes("setStock")) {
      nightTrainsStock = 5;
      return { setStock: { id: variables.id, stock: 5 } };
    }
    return {
      books: BOOK_ROWS.map((book) =>
        book.id === "b2" ? { ...book, stock: nightTrainsStock, inStock: nightTrainsStock > 0 } : book,
      ),
    };
  });
}

describe("Lesson 7: restock a sold-out book", () => {
  it("only the sold-out book has a Restock button", async () => {
    fakeServer();
    renderWithClient(<BooksPage />);
    await screen.findByText("Night Trains");
    expect(screen.getAllByRole("button", { name: "Restock" })).toHaveLength(1);
  });

  it("Restock sends setStock with the book's id as a variable", async () => {
    const request = fakeServer();
    renderWithClient(<BooksPage />);
    await userEvent.click(await screen.findByRole("button", { name: "Restock" }));
    await waitFor(() => expect(request.mock.calls.some(([query]) => String(query).includes("setStock"))).toBe(true));
    const [query, variables] = request.mock.calls.find(([q]) => String(q).includes("setStock"))!;
    expect(String(query)).toContain("$id");
    expect(variables).toMatchObject({ id: "b2" });
  });

  it("after Restock the list is loaded again, so the button goes away", async () => {
    fakeServer();
    renderWithClient(<BooksPage />);
    await userEvent.click(await screen.findByRole("button", { name: "Restock" }));
    await waitFor(() => expect(screen.queryByRole("button", { name: "Restock" })).not.toBeInTheDocument());
  });
});
