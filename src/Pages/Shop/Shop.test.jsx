import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import { Shop } from "./Shop";

const { mockUseOutletContext } = vi.hoisted(() => ({
  mockUseOutletContext: vi.fn(),
}));

vi.mock("react-router", () => ({
  useOutletContext: mockUseOutletContext,
}));

describe("Shop", () => {
  it("fetches and displays products", async () => {
    const mockAddCartItem = vi.fn();
    const mockRemoveCartItem = vi.fn();

    mockUseOutletContext.mockReturnValue({
      addCartItem: mockAddCartItem,
      removeCartItem: mockRemoveCartItem,
    });

    const mockProducts = [
      {
        id: 1,
        title: "Test Product",
        image: "test.jpg",
        price: 20,
        description: "A test product",
      },
    ];

    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => mockProducts,
      }),
    );

    render(<Shop />);

    const product = await screen.findByText("Test Product");
    expect(product).toBeInTheDocument();

    expect(fetch).toHaveBeenCalledWith(
      "https://fakestoreapi.com/products",
      expect.objectContaining({
        signal: expect.any(AbortSignal),
      }),
    );

    vi.unstubAllGlobals();
  });

  it("calls addCartItem when the Add button is clicked", async () => {
    const user = userEvent.setup();
    const mockAddCartItem = vi.fn();
    const mockRemoveCartItem = vi.fn();

    mockUseOutletContext.mockReturnValue({
      addCartItem: mockAddCartItem,
      removeCartItem: mockRemoveCartItem,
    });

    const mockProducts = [
      {
        id: 1,
        title: "Test Product",
        image: "test.jpg",
        price: 20,
        description: "A test product",
      },
    ];

    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => mockProducts,
      }),
    );

    render(<Shop />);
    await screen.findByText("Test Product");

    const addButton = screen.getByRole("button", { name: /add/i });
    await user.click(addButton);
    expect(mockAddCartItem).toHaveBeenCalledWith(mockProducts[0]);

    vi.unstubAllGlobals();
  });
});
