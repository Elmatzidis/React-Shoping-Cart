import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import { ProductCard } from "./ProductCard";

describe("ProductCard", () => {
  it("calls onAddToCart when the Add button is clicked", async () => {
    const user = userEvent.setup();
    const mockAddToCart = vi.fn();

    render(
      <ProductCard
        id={1}
        title="Test Product"
        image="test.jpg"
        price={20}
        description="A test product"
        onAddToCart={mockAddToCart}
        onRemoveToCart={vi.fn()}
      />,
    );

    const addButton = screen.getByRole("button", { name: /add/i });
    await user.click(addButton);
    expect(mockAddToCart).toHaveBeenCalledWith({
      id: 1,
      title: "Test Product",
      image: "test.jpg",
      price: 20,
      description: "A test product",
    });
  });
  it("calls onRemoveToCart when the Remove button is clicked", async () => {
    const user = userEvent.setup();
    const mockRemoveCart = vi.fn();

    render(
      <ProductCard
        id={1}
        title="Test Product"
        image="test.jpg"
        price={20}
        description="A test product"
        onAddToCart={vi.fn()}
        onRemoveToCart={mockRemoveCart}
      />,
    );

    const removeButton = screen.getByRole("button", { name: /remove/i });
    await user.click(removeButton);

    expect(mockRemoveCart).toHaveBeenCalledWith(1);
  });
});
