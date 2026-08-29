import { describe, expect, it } from "vitest";
import {
  DEFAULT_POLICY,
  WORDLIST,
  generatePassphrase,
  type PasswordPolicy,
} from "@/lib/password";

const passphrasePolicy: PasswordPolicy = {
  ...DEFAULT_POLICY,
  mode: "passphrase",
};

describe("generatePassphrase", () => {
  it("returns five local wordlist words separated by a hyphen", () => {
    const allowed = new Set<string>(WORDLIST);
    for (let i = 0; i < 16; i += 1) {
      const value = generatePassphrase(passphrasePolicy);
      const words = value.split("-");
      expect(words).toHaveLength(5);
      expect(words.every((word) => allowed.has(word))).toBe(true);
    }
  });

  it("uses only the bundled wordlist size", () => {
    expect(WORDLIST).toHaveLength(1296);
  });
});
