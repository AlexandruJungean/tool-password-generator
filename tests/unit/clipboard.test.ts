import { afterEach, describe, expect, it, vi } from "vitest";
import { copyText } from "@/lib/clipboard";

describe("clipboard", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    document.body.innerHTML = "";
  });

  it("uses the clipboard API when it is available", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });
    await expect(copyText("secret-one")).resolves.toBe(true);
    expect(writeText).toHaveBeenCalledWith("secret-one");
    expect(document.body.querySelector("input, textarea")).toBeNull();
  });

  it("copies from the visible node before mounting a fallback field", async () => {
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText: vi.fn().mockRejectedValue(new Error("denied")) },
    });
    const exec = vi.fn().mockReturnValue(true);
    Object.defineProperty(document, "execCommand", {
      configurable: true,
      value: exec,
    });
    const source = document.createElement("p");
    source.textContent = "visible-secret";
    document.body.appendChild(source);

    await expect(copyText("visible-secret", source)).resolves.toBe(true);
    expect(exec).toHaveBeenCalledWith("copy");
    expect(document.body.querySelector("input, textarea")).toBeNull();
  });
});
