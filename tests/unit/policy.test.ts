import { describe, expect, it } from "vitest";
import {
  DEFAULT_POLICY,
  matchingPreset,
  passwordPolicyIssue,
  POLICY_PRESETS,
  policiesEqual,
  policyErrorMessage,
  policyIssue,
  sanitizeExcludeChars,
} from "@/lib/password";

describe("passwordPolicyIssue", () => {
  it("returns empty-alphabet when a class is enabled but the alphabet is empty", () => {
    expect(passwordPolicyIssue(1, 0, 20)).toBe("empty-alphabet");
    expect(policyErrorMessage("empty-alphabet")).toBe("Select at least one character class.");
  });

  it("returns no-classes before empty-alphabet", () => {
    expect(passwordPolicyIssue(0, 0, 20)).toBe("no-classes");
  });

  it("returns length-too-short when length is below the class count", () => {
    expect(passwordPolicyIssue(4, 81, 2)).toBe("length-too-short");
    expect(policyIssue({ ...DEFAULT_POLICY, length: 2 })).toBe("length-too-short");
    expect(policyErrorMessage("length-too-short")).toBe(
      "Length is too short for the selected classes.",
    );
  });

  it("returns length-too-short for a passphrase below four words", () => {
    expect(policyIssue({ ...DEFAULT_POLICY, mode: "passphrase", wordCount: 3 })).toBe(
      "length-too-short",
    );
  });

  it("accepts the default password policy", () => {
    expect(passwordPolicyIssue(4, 81, 20)).toBeNull();
    expect(policyIssue(DEFAULT_POLICY)).toBeNull();
  });

  it("treats a class emptied by custom excludes as empty-alphabet", () => {
    expect(
      policyIssue({
        ...DEFAULT_POLICY,
        classes: { upper: false, lower: false, digit: false, symbol: true },
        excludeChars: POLICY_PRESETS.default.excludeChars + "!@#$%^&*()-_=+[]{};:,.<>?",
      }),
    ).toBe("empty-alphabet");
  });
});

describe("policiesEqual", () => {
  it("is true for the same values and false when length changes", () => {
    expect(policiesEqual(DEFAULT_POLICY, { ...DEFAULT_POLICY })).toBe(true);
    expect(policiesEqual(DEFAULT_POLICY, { ...DEFAULT_POLICY, length: 19 })).toBe(false);
  });
});

describe("presets", () => {
  it("matches bank, pin, wifi, and alphanumeric shapes", () => {
    expect(matchingPreset(DEFAULT_POLICY)).toBe("default");
    expect(matchingPreset(POLICY_PRESETS.bank)).toBe("bank");
    expect(matchingPreset(POLICY_PRESETS.pin)).toBe("pin");
    expect(matchingPreset(POLICY_PRESETS.wifi)).toBe("wifi");
    expect(matchingPreset(POLICY_PRESETS.alphanumeric)).toBe("alphanumeric");
    expect(matchingPreset({ ...DEFAULT_POLICY, length: 19 })).toBeNull();
  });

  it("dedupes custom excluded characters", () => {
    expect(sanitizeExcludeChars("@@ % @")).toBe("@%");
  });
});
