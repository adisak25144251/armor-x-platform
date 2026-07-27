import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import HomePage from "./page";

describe("HomePage", () => {
  it("renders the ARMOR-X product name", () => {
    render(<HomePage />);

    expect(
      screen.getByRole("heading", { name: /ARMOR-X/i }),
    ).toBeInTheDocument();
  });

  it("lists the four MVP foundation modules", () => {
    render(<HomePage />);

    expect(screen.getByText("Fleet Dashboard")).toBeInTheDocument();
    expect(screen.getByText("Vehicle Registry")).toBeInTheDocument();
    expect(screen.getByText("3D Digital Twin")).toBeInTheDocument();
    expect(
      screen.getByText("Spare Parts & Inventory"),
    ).toBeInTheDocument();
  });
});