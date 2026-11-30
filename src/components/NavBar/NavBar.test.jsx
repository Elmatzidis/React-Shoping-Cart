import { NavBar } from "./NavBar";
import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";

describe("NavBar", () => {
  it("displays the correct total price", () => {
    const mockCartItems = [
      { id: 1, title: "Shirt", price: 20, quantity: 2 },
      { id: 2, title: "Shoes", price: 35, quantity: 1 },
    ];

    render(
      <MemoryRouter>
        <NavBar cartItem={mockCartItems} />
      </MemoryRouter>,
    );

    const cartLink = screen.getByRole("link", { name: /cart/i });
    expect(cartLink).toHaveTextContent("($75.00)");
    screen.debug();
  });
});
