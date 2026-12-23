import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { StockBadge } from "../components/StockBadge";
import { BookTable } from "../pages/books/BookTable";
import { BOOK_ROWS } from "../test/helpers";

describe("Lesson 2: a stock badge", () => {
  it("stock 0 says Sold out", () => {
    render(<StockBadge stock={0} />);
    expect(screen.getByText("Sold out")).toBeInTheDocument();
  });

  it("stock 2 says Only 2 left", () => {
    render(<StockBadge stock={2} />);
    expect(screen.getByText("Only 2 left")).toBeInTheDocument();
  });

  it("stock 12 shows nothing", () => {
    const { container } = render(<StockBadge stock={12} />);
    expect(container).toBeEmptyDOMElement();
  });

  it("the table shows Sold out once, for Night Trains", () => {
    render(<BookTable books={BOOK_ROWS} />);
    expect(screen.getAllByText("Sold out")).toHaveLength(1);
  });
});
