import { readFileSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";
import {
  AMBIGUOUS_CHARS,
  DEFAULT_POLICY,
  MAX_COUNT,
  MAX_LENGTH,
  MAX_WORD_COUNT,
  MIN_COUNT,
  MIN_LENGTH,
  MIN_WORD_COUNT,
  clampCount,
  clampLength,
  clampWordCount,
  generatePassword,
  generateSecret,
  policyAlphabet,
  type PasswordPolicy,
} from "@/lib/password";

function onlyDigitsPolicy(): PasswordPolicy {
  return {
    ...DEFAULT_POLICY,
    length: 12,
    classes: { upper: false, lower: false, digit: true, symbol: false },
    excludeAmbiguous: true,
  };
}

describe("generatePassword", () => {
  it("uses the default policy of length 20 and all four classes", () => {
    for (let i = 0; i < 32; i += 1) {
      const value = generatePassword(DEFAULT_POLICY);
      expect(value).toHaveLength(20);
      expect(value).toMatch(/[A-Z]/);
      expect(value).toMatch(/[a-z]/);
      expect(value).toMatch(/[0-9]/);
      expect(value).toMatch(/[^A-Za-z0-9]/);
      expect([...value].every((char) => !AMBIGUOUS_CHARS.includes(char))).toBe(true);
      expect([...value].every((char) => policyAlphabet(DEFAULT_POLICY).includes(char))).toBe(true);
    }
  });

  it("keeps ambiguous characters out only when the toggle is on", () => {
    const withAmbiguous: PasswordPolicy = {
      ...DEFAULT_POLICY,
      excludeAmbiguous: false,
      classes: { upper: true, lower: false, digit: true, symbol: false },
    };
    const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let sawAmbiguous = false;
    for (let i = 0; i < 80; i += 1) {
      const value = generatePassword(withAmbiguous);
      expect(value).toHaveLength(20);
      expect([...value].every((char) => alphabet.includes(char))).toBe(true);
      if ([...value].some((char) => AMBIGUOUS_CHARS.includes(char))) {
        sawAmbiguous = true;
      }
    }
    expect(sawAmbiguous).toBe(true);
  });

  it("guarantees one character from each enabled class", () => {
    const policy: PasswordPolicy = {
      ...DEFAULT_POLICY,
      length: 12,
      classes: { upper: true, lower: true, digit: false, symbol: false },
    };
    for (let i = 0; i < 24; i += 1) {
      const value = generatePassword(policy);
      expect(value).toMatch(/[A-Z]/);
      expect(value).toMatch(/[a-z]/);
      expect(value).not.toMatch(/[0-9]/);
    }
  });

  it("draws from crypto.getRandomValues and never Math.random", () => {
    const random = vi.spyOn(crypto, "getRandomValues");
    const math = vi.spyOn(Math, "random");
    generateSecret(DEFAULT_POLICY);
    expect(random.mock.calls.length).toBeGreaterThan(0);
    expect(math).not.toHaveBeenCalled();
    random.mockRestore();
    math.mockRestore();
  });

  it("does not hang on a one-character alphabet", () => {
    const value = generatePassword(onlyDigitsPolicy());
    expect(value).toHaveLength(12);
    expect([...value].every((char) => "23456789".includes(char))).toBe(true);
  });

  it("omits custom excluded characters", () => {
    const policy: PasswordPolicy = { ...DEFAULT_POLICY, excludeChars: "@%" };
    for (let i = 0; i < 24; i += 1) {
      const value = generatePassword(policy);
      expect(value).not.toMatch(/[@%]/);
    }
  });

  it("rejects an invalid policy", () => {
    expect(() =>
      generatePassword({
        ...DEFAULT_POLICY,
        classes: { upper: false, lower: false, digit: false, symbol: false },
      }),
    ).toThrow("INVALID_POLICY");
    expect(() => generateSecret({ ...DEFAULT_POLICY, length: 2 })).toThrow("INVALID_POLICY");
  });
});

describe("clampLength", () => {
  it("keeps passwords between 6 and 128 characters", () => {
    expect(MIN_LENGTH).toBe(6);
    expect(MAX_LENGTH).toBe(128);
    expect(clampLength(5)).toBe(6);
    expect(clampLength(20)).toBe(20);
    expect(clampLength(200)).toBe(128);
    expect(MIN_COUNT).toBe(1);
    expect(MAX_COUNT).toBe(10);
    expect(clampCount(0)).toBe(1);
    expect(clampCount(3)).toBe(3);
    expect(clampCount(40)).toBe(10);
    expect(MIN_WORD_COUNT).toBe(4);
    expect(MAX_WORD_COUNT).toBe(12);
    expect(clampWordCount(3)).toBe(4);
    expect(clampWordCount(5)).toBe(5);
    expect(clampWordCount(20)).toBe(12);
  });
});

describe("generator source", () => {
  it("never mentions Math.random in the generator module", () => {
    const files = [
      "src/lib/password/generate.ts",
      "src/lib/password/passphrase.ts",
      "src/lib/password/random.ts",
      "src/lib/password/index.ts",
    ];
    for (const file of files) {
      expect(readFileSync(file, "utf8")).not.toMatch(/Math\.random\s*\(/);
    }
  });
});
