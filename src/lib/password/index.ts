import { generatePassword } from "./generate";
import { generatePassphrase } from "./passphrase";
import { isPolicyValid, type PasswordPolicy } from "./policy";

export {
  AMBIGUOUS_CHARS,
  CHAR_CLASSES,
  DEFAULT_LENGTH,
  DEFAULT_POLICY,
  DEFAULT_SEPARATOR,
  DEFAULT_WORD_COUNT,
  MAX_LENGTH,
  MIN_LENGTH,
  clampLength,
  enabledClassIds,
  isPolicyValid,
  policyAlphabet,
  policyErrorMessage,
  policyIssue,
  type CharClassId,
  type GeneratorMode,
  type PasswordPolicy,
  type PolicyIssue,
} from "./policy";
export { generatePassword } from "./generate";
export { generatePassphrase } from "./passphrase";
export { estimateBits, strengthBand, strengthCopy } from "./strength";
export { WORDLIST, WORDLIST_SIZE } from "./wordlist";

export function generateSecret(policy: PasswordPolicy): string {
  if (!isPolicyValid(policy)) {
    throw new Error("INVALID_POLICY");
  }
  return policy.mode === "passphrase" ? generatePassphrase(policy) : generatePassword(policy);
}
