import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { PasswordApp } from "@/features/generator/PasswordApp";
import { sha1Hex } from "@/lib/password";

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

    fireEvent.click(screen.getByRole("button", { name: "Copy password 2" }));
    await waitFor(() => {
      expect(writeText).toHaveBeenCalledWith(
        screen.getByTestId("generated-secret-1").textContent?.trim(),
      );
      expect(screen.getByRole("button", { name: "Copied" })).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole("button", { name: "Copy all passwords" }));
    await waitFor(() => {
      expect(writeText).toHaveBeenLastCalledWith(
        [
          screen.getByTestId("generated-secret").textContent?.trim(),
          screen.getByTestId("generated-secret-1").textContent?.trim(),
          screen.getByTestId("generated-secret-2").textContent?.trim(),
        ].join("\n"),
      );
      expect(screen.getByRole("button", { name: "Copied all passwords" })).toBeInTheDocument();
    });

    const firstExtra = screen.getByTestId("generated-secret-1").textContent?.trim() ?? "";
    fireEvent.click(screen.getByRole("button", { name: "Hide password 2" }));
    expect(screen.getByTestId("generated-secret-1").textContent).toBe("•".repeat(20));
    expect(screen.getByTestId("generated-secret").textContent?.trim()).toBe(first);
    fireEvent.click(screen.getByRole("button", { name: "Show password 2" }));
    expect(screen.getByTestId("generated-secret-1").textContent?.trim()).toBe(firstExtra);

    fireEvent.click(screen.getByRole("button", { name: "Generate another password 2" }));
    await waitFor(() => {
      const nextExtra = screen.getByTestId("generated-secret-1").textContent?.trim() ?? "";
      expect(nextExtra.length).toBe(20);
      expect(nextExtra).not.toBe(firstExtra);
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

  it("warns in passphrase mode until the word count is strong", async () => {
    render(<PasswordApp />);
    await waitFor(() => {
      expect(screen.getByTestId("generated-secret").textContent?.trim().length).toBe(20);
    });

    fireEvent.click(screen.getByRole("checkbox", { name: "Passphrase mode" }));
    await waitFor(() => {
      expect(screen.getByTestId("generated-secret").textContent).toMatch(/-/);
    });
    expect(screen.getByTestId("passphrase-warning")).toHaveTextContent(
      "Weaker than the default password. Add words for a stronger phrase.",
    );
    const words = screen.getByRole("slider", { name: "Word count" });
    expect(words).toHaveAttribute("min", "4");
    expect(words).toHaveAttribute("max", "12");
    expect(screen.getByTestId("word-count-value")).toHaveTextContent("5");

    fireEvent.change(words, { target: { value: "8" } });
    await waitFor(() => {
      expect(screen.getByTestId("word-count-value")).toHaveTextContent("8");
      expect(screen.queryByTestId("passphrase-warning")).not.toBeInTheDocument();
    });
    expect(screen.getByTestId("strength-hint").textContent).toMatch(/Strong/);
  });

  it("does not apply a stale breach result after regenerate", async () => {
    let resolveFetch: ((value: { ok: boolean; text: () => Promise<string> }) => void) | undefined;
    const fetchImpl = vi.fn().mockImplementation(
      () =>
        new Promise((resolve) => {
          resolveFetch = resolve;
        }),
    );
    vi.stubGlobal("fetch", fetchImpl);

    render(<PasswordApp />);
    await waitFor(() => {
      expect(screen.getByTestId("generated-secret").textContent?.trim().length).toBe(20);
    });
    const first = screen.getByTestId("generated-secret").textContent?.trim() ?? "";

    fireEvent.click(screen.getByRole("button", { name: "Check known breaches" }));
    await waitFor(() => {
      expect(screen.getByTestId("breach-result-0")).toHaveTextContent("Checking known breaches");
    });

    fireEvent.click(screen.getByRole("button", { name: "Generate another" }));
    await waitFor(() => {
      const next = screen.getByTestId("generated-secret").textContent?.trim() ?? "";
      expect(next.length).toBe(20);
      expect(next).not.toBe(first);
    });
    expect(screen.queryByTestId("breach-result-0")).not.toBeInTheDocument();

    expect(fetchImpl).toHaveBeenCalled();
    resolveFetch?.({ ok: true, text: async () => "DEADB:9\n" });
    await new Promise((resolve) => {
      setTimeout(resolve, 0);
    });
    expect(screen.queryByText(/Found in known breaches/)).not.toBeInTheDocument();
    expect(screen.queryByTestId("breach-result-0")).not.toBeInTheDocument();

    vi.unstubAllGlobals();
  });

  it("shows a found and an error breach result", async () => {
    render(<PasswordApp />);
    const secret = await waitFor(() => {
      const value = screen.getByTestId("generated-secret").textContent?.trim() ?? "";
      expect(value.length).toBe(20);
      return value;
    });
    const hex = await sha1Hex(secret);
    const fetchImpl = vi.fn().mockResolvedValue({
      ok: true,
      text: async () => `${hex.slice(5)}:4\n`,
    });
    vi.stubGlobal("fetch", fetchImpl);

    fireEvent.change(screen.getByRole("slider", { name: "How many" }), {
      target: { value: "2" },
    });
    await waitFor(() => {
      expect(screen.getByTestId("generated-secret-1").textContent?.trim().length).toBe(20);
    });

    fireEvent.click(screen.getByRole("button", { name: "Check known breaches" }));
    await waitFor(() => {
      expect(screen.getByTestId("breach-result-0")).toHaveTextContent(
        "Found in known breaches (4 times).",
      );
      expect(screen.getByTestId("breach-result-1")).toHaveTextContent(
        "Not found in known breaches.",
      );
    });
    expect(screen.getByTestId("breach-result-0")).toHaveClass("text-error");
    expect(screen.getByTestId("breach-result-1")).toHaveAttribute("role", "status");
    expect(screen.getByTestId("breach-result-1")).toHaveClass("text-text-muted");
    expect(screen.getByTestId("live-region").textContent).toMatch(
      /Password 2: Not found in known breaches/,
    );

    fetchImpl.mockResolvedValue({ ok: false, text: async () => "" });
    fireEvent.click(screen.getByRole("button", { name: "Check known breaches" }));
    await waitFor(() => {
      expect(screen.getByTestId("breach-result-0")).toHaveTextContent("Breach check failed. Try again.");
      expect(screen.getByTestId("breach-result-1")).toHaveTextContent("Breach check failed. Try again.");
    });
    expect(screen.getByTestId("breach-result-1")).toHaveClass("text-error");
    expect(screen.getByTestId("live-region").textContent).toMatch(
      /Password 2: Breach check failed/,
    );

    vi.unstubAllGlobals();
  });

  it("can opt in to clearing the clipboard after 30 seconds", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    const readText = vi.fn().mockResolvedValue("pending");
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText, readText },
    });

    render(<PasswordApp />);
    const secret = await waitFor(() => {
      const value = screen.getByTestId("generated-secret").textContent?.trim() ?? "";
      expect(value.length).toBe(20);
      return value;
    });
    readText.mockResolvedValue(secret);
    fireEvent.click(screen.getByRole("checkbox", { name: "Clear clipboard after 30 seconds" }));
    vi.useFakeTimers();
    try {
      fireEvent.click(screen.getByRole("button", { name: "Copy password" }));
      await vi.runAllTimersAsync();
      expect(writeText).toHaveBeenCalledWith(secret);
      expect(writeText).toHaveBeenLastCalledWith("");
    } finally {
      vi.useRealTimers();
    }
  });

  it("tells the user when the clipboard is blocked", async () => {
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: {
        writeText: vi.fn().mockRejectedValue(new Error("denied")),
      },
    });
    Object.defineProperty(document, "execCommand", {
      configurable: true,
      value: () => false,
    });

    render(<PasswordApp />);
    await waitFor(() => {
      expect(screen.getByTestId("generated-secret").textContent?.trim().length).toBe(20);
    });

    fireEvent.click(screen.getByRole("button", { name: "Copy password" }));
    await waitFor(() => {
      expect(screen.getByRole("alert")).toHaveTextContent("Clipboard is blocked");
    });
  });
});
