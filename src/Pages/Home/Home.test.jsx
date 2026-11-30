import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { MemoryRouter } from "react-router";
import { Home } from "./Home";

describe("Home", () => {
  it("displays the main heading", () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>,
    );

    const heading = screen.getByRole("heading", {
      name: /find what you love/i,
    });

    expect(heading).toBeInTheDocument();
  });

  it("displays the three features", () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole("heading", { name: "Explore" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Discover" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Shop" })).toBeInTheDocument();
  });

  it("has a link to the shop page", () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>,
    );

    const shopLink = screen.getByRole("link", {
      name: /explore the shop/i,
    });

    expect(shopLink).toHaveAttribute("href", "/shop");
  });
});
