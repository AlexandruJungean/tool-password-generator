import { describe, expect, it } from "vitest";
import {
  DEFAULT_POLICY,
  passwordPolicyIssue,
  policyErrorMessage,
  policyIssue,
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
});
