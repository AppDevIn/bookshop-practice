import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { formatPrice } from "../lib/format";
import { BookTable } from "../pages/books/BookTable";
import { BOOK_ROWS } from "../test/helpers";

describe("Lesson 1: show prices as money", () => {
  it("formatPrice(12.5) is $12.50", () => {
    expect(formatPrice(12.5)).toBe("$12.50");
  });

  it("formatPrice(18) is $18.00", () => {
    expect(formatPrice(18)).toBe("$18.00");
  });

  it("the table shows each price as money", () => {
    render(<BookTable books={BOOK_ROWS} />);
    expect(screen.getByText("$12.50")).toBeInTheDocument();
    expect(screen.getByText("$9.99")).toBeInTheDocument();
  });
});
