import { policyAlphabet, type PasswordPolicy } from "./policy";
import { WORDLIST_SIZE } from "./wordlist";

export type StrengthBand = "Weak" | "Fair" | "Strong" | "Very strong";

export function estimateBits(policy: PasswordPolicy): number {
  if (policy.mode === "passphrase") {
    if (policy.wordCount < 1 || WORDLIST_SIZE < 2) {
      return 0;
    }
    return policy.wordCount * Math.log2(WORDLIST_SIZE);
  }
  const size = policyAlphabet(policy).length;
  if (size < 2 || policy.length < 1) {
    return 0;
  }
  return policy.length * Math.log2(size);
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
