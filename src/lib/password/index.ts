import { generatePassword } from "./generate";
import { generatePassphrase } from "./passphrase";
import { isPolicyValid, type PasswordPolicy } from "./policy";

export {
  AMBIGUOUS_CHARS,
  CHAR_CLASSES,
  DEFAULT_COUNT,
  DEFAULT_LENGTH,
  DEFAULT_POLICY,
  DEFAULT_SEPARATOR,
  DEFAULT_WORD_COUNT,
  MAX_COUNT,
  MAX_LENGTH,
  MAX_WORD_COUNT,
  MIN_COUNT,
  MIN_LENGTH,
  MIN_WORD_COUNT,
  clampCount,
  clampLength,
  clampWordCount,
  enabledClassIds,
  isPolicyValid,
  matchingPreset,
  policiesEqual,
  passwordPolicyIssue,
  policyAlphabet,
  policyErrorMessage,
  policyIssue,
  POLICY_PRESETS,
  PRESET_IDS,
  sanitizeExcludeChars,
  type CharClassId,
  type GeneratorMode,
  type PasswordPolicy,
  type PolicyIssue,
  type PresetId,
} from "./policy";
export { generatePassword } from "./generate";
export { generatePassphrase } from "./passphrase";
export { estimateBits, passphraseStrengthWarning, strengthBand, strengthCopy } from "./strength";
export {
  HIBP_RANGE_URL,
  appearancesInRange,
  checkPwnedCount,
  hashPrefix,
  hashSuffix,
  sha1Hex,
} from "./hibp";
export { WORDLIST, WORDLIST_SIZE } from "./wordlist";

export function generateSecret(policy: PasswordPolicy): string {
  if (!isPolicyValid(policy)) {
    throw new Error("INVALID_POLICY");
  }
  return policy.mode === "passphrase" ? generatePassphrase(policy) : generatePassword(policy);
}
