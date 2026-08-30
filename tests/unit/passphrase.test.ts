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

function readWords(value: string, allowed: Set<string>): string[] {
  const words: string[] = [];
  let rest = value;
  while (rest.length > 0) {
    const match = [...allowed]
      .filter((word) => rest === word || rest.startsWith(`${word}-`))
      .sort((left, right) => right.length - left.length)[0];
    expect(match).toBeTruthy();
    words.push(match ?? "");
    rest = rest.slice((match ?? "").length);
    if (rest.startsWith("-")) {
      rest = rest.slice(1);
    }
  }
  return words;
}

describe("generatePassphrase", () => {
  it("returns five local wordlist words separated by a hyphen", () => {
    const allowed = new Set<string>(WORDLIST);
    for (let i = 0; i < 16; i += 1) {
      const value = generatePassphrase(passphrasePolicy);
      expect(readWords(value, allowed)).toHaveLength(5);
    }
  });

  it("uses only the bundled wordlist size", () => {
    expect(WORDLIST).toHaveLength(1296);
    expect(WORDLIST.some((word) => word.includes("-"))).toBe(false);
    expect(new Set(WORDLIST).size).toBe(WORDLIST.length);
  });

  it("honors the requested word count", () => {
    const allowed = new Set<string>(WORDLIST);
    const value = generatePassphrase({ ...passphrasePolicy, wordCount: 8 });
    expect(readWords(value, allowed)).toHaveLength(8);
  });
});
