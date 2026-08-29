import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { PasswordApp } from "@/features/generator/PasswordApp";

describe("PasswordApp", () => {
  it("shows a password immediately, keeps options visible, and copies", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });

    render(<PasswordApp />);

    const secret = await waitFor(() => {
      const node = screen.getByTestId("generated-secret");
      const value = node.textContent?.trim() ?? "";
      expect(value.length).toBe(20);
      return value;
    });

    const length = screen.getByRole("slider", { name: "Password length" });
    expect(length).toHaveAttribute("min", "6");
    expect(length).toHaveAttribute("max", "128");
    expect(screen.getByRole("checkbox", { name: "A–Z" })).toBeVisible();
    expect(screen.queryByText("Advanced")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Copy password" }));
    await waitFor(() => {
      expect(writeText).toHaveBeenCalledWith(secret);
      expect(screen.getByRole("button", { name: "Copied" })).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole("button", { name: "Hide password" }));
    expect(screen.getByTestId("generated-secret").textContent).toBe("•".repeat(20));
    fireEvent.click(screen.getByRole("button", { name: /^(Copy password|Copied)$/ }));
    await waitFor(() => {
      expect(writeText).toHaveBeenLastCalledWith(secret);
    });
    fireEvent.click(screen.getByRole("button", { name: "Show password" }));
    expect(screen.getByTestId("generated-secret").textContent?.trim()).toBe(secret);

    fireEvent.click(screen.getByRole("button", { name: "Generate another" }));
    await waitFor(() => {
      const next = screen.getByTestId("generated-secret").textContent?.trim() ?? "";
      expect(next.length).toBe(20);
      expect(next).not.toBe(secret);
    });
  });

  it("keeps the last password when no class is selected", async () => {
    render(<PasswordApp />);
    await waitFor(() => {
      expect(screen.getByTestId("generated-secret").textContent?.trim().length).toBe(20);
    });

    fireEvent.click(screen.getByRole("checkbox", { name: "A–Z" }));
    fireEvent.click(screen.getByRole("checkbox", { name: "a–z" }));
    fireEvent.click(screen.getByRole("checkbox", { name: "0–9" }));
    const lastValid = screen.getByTestId("generated-secret").textContent?.trim() ?? "";
    expect(lastValid.length).toBe(20);

    fireEvent.click(screen.getByRole("checkbox", { name: "Symbols" }));
    expect(screen.getByTestId("policy-error")).toHaveTextContent(
      "Select at least one character class.",
    );
    expect(screen.getByTestId("generated-secret").textContent?.trim()).toBe(lastValid);
  });

  it("can generate several passwords and check breaches without sending them", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });
    const fetchImpl = vi.fn().mockResolvedValue({
      ok: true,
      text: async () => "AAAAA:0\n",
    });
    vi.stubGlobal("fetch", fetchImpl);

    render(<PasswordApp />);
    await waitFor(() => {
      expect(screen.getByTestId("generated-secret").textContent?.trim().length).toBe(20);
    });
    const first = screen.getByTestId("generated-secret").textContent?.trim() ?? "";

    fireEvent.change(screen.getByRole("slider", { name: "How many" }), {
      target: { value: "3" },
    });
    await waitFor(() => {
      expect(screen.getByTestId("generated-secret-1").textContent?.trim().length).toBe(20);
      expect(screen.getByTestId("generated-secret-2").textContent?.trim().length).toBe(20);
    });
    expect(screen.getByTestId("generated-secret").textContent?.trim()).toBe(first);

    fireEvent.click(screen.getByRole("button", { name: "Check known breaches" }));
    await waitFor(() => {
      expect(screen.getByTestId("breach-result-0")).toHaveTextContent(
        "Not found in known breaches.",
      );
    });
    expect(fetchImpl).toHaveBeenCalled();
    for (const [url] of fetchImpl.mock.calls) {
      expect(String(url)).toMatch(/^https:\/\/api\.pwnedpasswords\.com\/range\/[0-9A-F]{5}$/);
      expect(String(url)).not.toContain(first);
    }

    vi.unstubAllGlobals();
  });
});
