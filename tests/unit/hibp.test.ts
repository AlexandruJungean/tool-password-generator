import { describe, expect, it, vi } from "vitest";
import {
  HIBP_RANGE_URL,
  appearancesInRange,
  checkPwnedCount,
  hashPrefix,
  sha1Hex,
} from "@/lib/password";

describe("HIBP k-anonymity", () => {
  it("sends only the five-character hash prefix", async () => {
    const secret = "unique-test-value";
    const hex = await sha1Hex(secret);
    const prefix = hashPrefix(hex);
    const fetchImpl = vi.fn().mockResolvedValue({
      ok: true,
      text: async () => `${hex.slice(5)}:7\nAAAAB:0\n`,
    });

    const appearances = await checkPwnedCount(secret, fetchImpl);

    expect(appearances).toBe(7);
    expect(fetchImpl).toHaveBeenCalledTimes(1);
    const url = String(fetchImpl.mock.calls[0]?.[0]);
    expect(url).toBe(`${HIBP_RANGE_URL}${prefix}`);
    expect(url).not.toContain(secret);
    expect(url.length - HIBP_RANGE_URL.length).toBe(5);
    expect(fetchImpl.mock.calls[0]?.[1]).toMatchObject({
      headers: { "Add-Padding": "true" },
      referrerPolicy: "no-referrer",
      credentials: "omit",
    });
  });

  it("treats a missing suffix as zero appearances", () => {
    expect(appearancesInRange("AAAAA:3\nBBBBB:1\n", "CCCCC")).toBe(0);
    expect(appearancesInRange("AAAAA:0\n", "AAAAA")).toBe(0);
  });
});
