import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { BookTable } from "../pages/books/BookTable";
import { BOOK_ROWS } from "../test/helpers";

function bodyRowCount() {
  // Every row except the header row.
  return screen.getAllByRole("row").length - 1;
}

describe("Lesson 3: search by title", () => {
  it("there is a search box named Search", () => {
    render(<BookTable books={BOOK_ROWS} />);
    expect(screen.getByRole("searchbox", { name: "Search" })).toBeInTheDocument();
  });

  it("with nothing typed, all 4 books show", () => {
    render(<BookTable books={BOOK_ROWS} />);
    expect(bodyRowCount()).toBe(4);
  });

  it("typing moon shows only Paper Moons", async () => {
    render(<BookTable books={BOOK_ROWS} />);
    await userEvent.type(screen.getByRole("searchbox", { name: "Search" }), "moon");
    expect(bodyRowCount()).toBe(1);
    expect(screen.getByText("Paper Moons")).toBeInTheDocument();
  });

  it("upper or lower case doesn't matter", async () => {
    render(<BookTable books={BOOK_ROWS} />);
    await userEvent.type(screen.getByRole("searchbox", { name: "Search" }), "NIGHT");
    expect(bodyRowCount()).toBe(1);
    expect(screen.getByText("Night Trains")).toBeInTheDocument();
  });
});
