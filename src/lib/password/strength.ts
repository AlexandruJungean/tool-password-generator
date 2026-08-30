import { classAlphabet, enabledClassIds, type PasswordPolicy } from "./policy";
import { WORDLIST_SIZE } from "./wordlist";

export type StrengthBand = "Weak" | "Fair" | "Strong" | "Very strong";

/**
 * Bits from the actual draws: one pick per enabled class, then fill.
 * This is lower than length × log2(|alphabet|) because the guaranteed
 * picks come from smaller class alphabets, not the full union.
 */
export function estimateBits(policy: PasswordPolicy): number {
  if (policy.mode === "passphrase") {
    if (policy.wordCount < 1 || WORDLIST_SIZE < 2) {
      return 0;
    }
    return policy.wordCount * Math.log2(WORDLIST_SIZE);
  }
  const ids = enabledClassIds(policy);
  const classes = ids.map((id) => classAlphabet(id, policy.excludeAmbiguous, policy.excludeChars));
  const alphabetSize = classes.reduce((sum, chars) => sum + chars.length, 0);
  if (alphabetSize < 2 || policy.length < 1 || classes.some((chars) => chars.length < 1)) {
    return 0;
  }
  const guaranteed = classes.reduce((sum, chars) => sum + Math.log2(chars.length), 0);
  const rest = Math.max(0, policy.length - ids.length);
  return guaranteed + rest * Math.log2(alphabetSize);
}

export function strengthBand(bits: number): StrengthBand {
  if (bits < 50) {
    return "Weak";
  }
  if (bits < 80) {
    return "Fair";
  }
  if (bits < 112) {
    return "Strong";
  }
  return "Very strong";
}

export function strengthCopy(policy: PasswordPolicy): string {
  const bits = estimateBits(policy);
  return `About ${Math.round(bits)} bits · ${strengthBand(bits)}`;
}

export function passphraseStrengthWarning(policy: PasswordPolicy): string | null {
  if (policy.mode !== "passphrase") {
    return null;
  }
  const band = strengthBand(estimateBits(policy));
  if (band === "Strong" || band === "Very strong") {
    return null;
  }
  return "Weaker than the default password. Add words for a stronger phrase.";
}
