import { describe, expect, it } from "vitest";
import {
  DEFAULT_POLICY,
  estimateBits,
  passphraseStrengthWarning,
  policyAlphabet,
  strengthBand,
  strengthCopy,
  type PasswordPolicy,
} from "@/lib/password";

describe("strength", () => {
  it("matches the default policy, not a generic guess", () => {
    const bits = estimateBits(DEFAULT_POLICY);
    const naive = DEFAULT_POLICY.length * Math.log2(policyAlphabet(DEFAULT_POLICY).length);
    expect(bits).toBeGreaterThan(110);
    expect(bits).toBeLessThan(naive);
    expect(Math.round(bits)).toBe(119);
    expect(strengthBand(bits)).toBe("Very strong");
    expect(strengthCopy(DEFAULT_POLICY)).toMatch(/^About \d+ bits · Very strong$/);
  });

  it("is below length × log2(|alphabet|) when four classes cover a short password", () => {
    const short: PasswordPolicy = { ...DEFAULT_POLICY, length: 6 };
    const naive = short.length * Math.log2(policyAlphabet(short).length);
    const bits = estimateBits(short);
    expect(bits).toBeGreaterThan(0);
    expect(bits).toBeLessThan(naive);
  });

  it("drops when the policy is weaker", () => {
    const weak: PasswordPolicy = {
      ...DEFAULT_POLICY,
      length: 12,
      classes: { upper: false, lower: true, digit: false, symbol: false },
      excludeAmbiguous: true,
    };
    const bits = estimateBits(weak);
    expect(bits).toBeLessThan(estimateBits(DEFAULT_POLICY));
    expect(strengthCopy(weak)).toContain(strengthBand(bits));
  });

  it("uses wordlist size for passphrase mode", () => {
    const bits = estimateBits({ ...DEFAULT_POLICY, mode: "passphrase" });
    expect(bits).toBeCloseTo(5 * Math.log2(1296), 5);
  });

  it("warns while a passphrase is weaker than Strong", () => {
    expect(passphraseStrengthWarning(DEFAULT_POLICY)).toBeNull();
    expect(passphraseStrengthWarning({ ...DEFAULT_POLICY, mode: "passphrase" })).toMatch(
      /Weaker than the default password/,
    );
    expect(
      passphraseStrengthWarning({ ...DEFAULT_POLICY, mode: "passphrase", wordCount: 8 }),
    ).toBeNull();
  });
});
