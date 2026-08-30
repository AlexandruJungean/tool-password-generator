import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import NotFound from "@/app/not-found";

describe("NotFound", () => {
  it("links back to the generator", () => {
    render(<NotFound />);
    const link = screen.getByRole("link", { name: "Go to generator" });
    expect(link).toHaveAttribute("href", "/");
  });
});
