import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { userEvent } from "@testing-library/user-event";
import { Cart } from "./Cart";

const { mockUseOutletContext, mockCartItems } = vi.hoisted(() => ({
  mockUseOutletContext: vi.fn(),
  mockCartItems: [
    { id: 1, title: "Shirt", price: 20, quantity: 2 },
    { id: 2, title: "Shoes", price: 35, quantity: 1 },
  ],
}));

vi.mock("react-router", () => ({
  useOutletContext: mockUseOutletContext,
}));

describe("Cart", () => {
  it("displays the correct amount of items", () => {
    mockUseOutletContext.mockReturnValue({
      cartItem: mockCartItems,
      addCartItem: vi.fn(),
      removeCartItem: vi.fn(),
    });
    render(<Cart />);
    const heading = screen.getByRole("heading", {
      name: /your shopping cart items are 3/i,
    });

    expect(heading).toBeInTheDocument();
  });
  it("displays the correct product prices and quantities", () => {
    mockUseOutletContext.mockReturnValue({
      cartItem: mockCartItems,
      addCartItem: vi.fn(),
      removeCartItem: vi.fn(),
    });
    render(<Cart />);
    const shirtPrice = screen.getByText("$20.00");
    const shoesPrice = screen.getByText("$35.00");
    const shirtQuant = screen.getByText("Quantity: 2");
    const shoesQuant = screen.getByText("Quantity: 1");

    expect(shirtQuant).toBeInTheDocument();
    expect(shoesQuant).toBeInTheDocument();
    expect(shirtPrice).toBeInTheDocument();
    expect(shoesPrice).toBeInTheDocument();
  });
  it("displays an empty cart message", () => {
    mockUseOutletContext.mockReturnValue({
      cartItem: [],
      addCartItem: vi.fn(),
      removeCartItem: vi.fn(),
    });

    render(<Cart />);
    const cartEmpty = screen.getByText(/your cart is empty/i);
    const emptyContainer = cartEmpty.parentElement;
    expect(emptyContainer).toHaveTextContent(
      "Your cart is empty.Go to the shop and add some products!",
    );
  });
  it("calls the correct functions when Add and Remove are clicked", async () => {
    const mockAddCartItem = vi.fn();
    const mockRemoveCartItem = vi.fn();

    mockUseOutletContext.mockReturnValue({
      cartItem: mockCartItems,
      addCartItem: mockAddCartItem,
      removeCartItem: mockRemoveCartItem,
    });

    const user = userEvent.setup();

    render(<Cart />);

    const addButtons = screen.getAllByRole("button", {
      name: /add/i,
    });

    const removeButtons = screen.getAllByRole("button", {
      name: /remove/i,
    });

    await user.click(addButtons[0]);
    await user.click(removeButtons[0]);

    expect(mockAddCartItem).toHaveBeenCalledWith(mockCartItems[0]);
    expect(mockRemoveCartItem).toHaveBeenCalledWith(1);
  });
});
