export const AMBIGUOUS_CHARS = "0O1lI";

export const MIN_LENGTH = 6;
export const MAX_LENGTH = 128;
export const DEFAULT_LENGTH = 20;
export const MIN_COUNT = 1;
export const MAX_COUNT = 10;
export const DEFAULT_COUNT = 1;
export const MIN_WORD_COUNT = 4;
export const MAX_WORD_COUNT = 12;
export const DEFAULT_WORD_COUNT = 5;
export const DEFAULT_SEPARATOR = "-";

export const CHAR_CLASSES = {
  upper: { id: "upper", label: "A–Z", chars: "ABCDEFGHIJKLMNOPQRSTUVWXYZ" },
  lower: { id: "lower", label: "a–z", chars: "abcdefghijklmnopqrstuvwxyz" },
  digit: { id: "digit", label: "0–9", chars: "0123456789" },
  symbol: { id: "symbol", label: "Symbols", chars: "!@#$%^&*()-_=+[]{};:,.<>?" },
} as const;

export type CharClassId = keyof typeof CHAR_CLASSES;
export type GeneratorMode = "password" | "passphrase";

export type PasswordPolicy = {
  mode: GeneratorMode;
  length: number;
  classes: Record<CharClassId, boolean>;
  excludeAmbiguous: boolean;
  excludeChars: string;
  wordCount: number;
  separator: string;
};

export const DEFAULT_POLICY: PasswordPolicy = {
  mode: "password",
  length: DEFAULT_LENGTH,
  classes: { upper: true, lower: true, digit: true, symbol: true },
  excludeAmbiguous: true,
  excludeChars: "",
  wordCount: DEFAULT_WORD_COUNT,
  separator: DEFAULT_SEPARATOR,
};

export type PresetId = "default" | "bank" | "pin" | "wifi" | "alphanumeric";

export const POLICY_PRESETS: Record<PresetId, PasswordPolicy> = {
  default: { ...DEFAULT_POLICY },
  bank: {
    ...DEFAULT_POLICY,
    length: 12,
    classes: { upper: true, lower: true, digit: true, symbol: false },
  },
  pin: {
    ...DEFAULT_POLICY,
    length: 6,
    classes: { upper: false, lower: false, digit: true, symbol: false },
    excludeAmbiguous: false,
  },
  wifi: {
    ...DEFAULT_POLICY,
    length: 16,
  },
  alphanumeric: {
    ...DEFAULT_POLICY,
    length: 16,
    classes: { upper: true, lower: true, digit: true, symbol: false },
  },
};

export const PRESET_IDS = Object.keys(POLICY_PRESETS) as PresetId[];

export function policiesEqual(left: PasswordPolicy, right: PasswordPolicy): boolean {
  return (
    left.mode === right.mode &&
    left.length === right.length &&
    left.wordCount === right.wordCount &&
    left.separator === right.separator &&
    left.excludeAmbiguous === right.excludeAmbiguous &&
    left.excludeChars === right.excludeChars &&
    left.classes.upper === right.classes.upper &&
    left.classes.lower === right.classes.lower &&
    left.classes.digit === right.classes.digit &&
    left.classes.symbol === right.classes.symbol
  );
}

export function matchingPreset(policy: PasswordPolicy): PresetId | null {
  for (const id of PRESET_IDS) {
    const preset = POLICY_PRESETS[id];
    if (
      policy.mode === preset.mode &&
      policy.length === preset.length &&
      policy.excludeAmbiguous === preset.excludeAmbiguous &&
      policy.classes.upper === preset.classes.upper &&
      policy.classes.lower === preset.classes.lower &&
      policy.classes.digit === preset.classes.digit &&
      policy.classes.symbol === preset.classes.symbol
    ) {
      return id;
    }
  }
  return null;
}

export function sanitizeExcludeChars(raw: string): string {
  const seen = new Set<string>();
  const next: string[] = [];
  for (const char of [...raw]) {
    if (/\s/.test(char) || seen.has(char)) {
      continue;
    }
    seen.add(char);
    next.push(char);
    if (next.length >= 40) {
      break;
    }
  }
  return next.join("");
}

export function stripAmbiguous(chars: string, excludeAmbiguous: boolean): string {
  if (!excludeAmbiguous) {
    return chars;
  }
  return [...chars].filter((char) => !AMBIGUOUS_CHARS.includes(char)).join("");
}

export function enabledClassIds(policy: PasswordPolicy): CharClassId[] {
  return (Object.keys(CHAR_CLASSES) as CharClassId[]).filter((id) => policy.classes[id]);
}

export function stripCustom(chars: string, extra: string): string {
  if (!extra) {
    return chars;
  }
  return [...chars].filter((char) => !extra.includes(char)).join("");
}

export function classAlphabet(
  id: CharClassId,
  excludeAmbiguous: boolean,
  extraExclude = "",
): string {
  return stripCustom(stripAmbiguous(CHAR_CLASSES[id].chars, excludeAmbiguous), extraExclude);
}

export function policyAlphabet(policy: PasswordPolicy): string {
  return enabledClassIds(policy)
    .map((id) => classAlphabet(id, policy.excludeAmbiguous, policy.excludeChars))
    .join("");
}

export function clampLength(length: number): number {
  if (!Number.isFinite(length)) {
    return DEFAULT_LENGTH;
  }
  return Math.min(MAX_LENGTH, Math.max(MIN_LENGTH, Math.round(length)));
}

export function clampCount(count: number): number {
  if (!Number.isFinite(count)) {
    return DEFAULT_COUNT;
  }
  return Math.min(MAX_COUNT, Math.max(MIN_COUNT, Math.round(count)));
}

export function clampWordCount(wordCount: number): number {
  if (!Number.isFinite(wordCount)) {
    return DEFAULT_WORD_COUNT;
  }
  return Math.min(MAX_WORD_COUNT, Math.max(MIN_WORD_COUNT, Math.round(wordCount)));
}

export type PolicyIssue = "no-classes" | "empty-alphabet" | "length-too-short";

/** Class-count / alphabet / length checks. Used by the UI and the module API. */
export function passwordPolicyIssue(
  classCount: number,
  alphabetSize: number,
  length: number,
): PolicyIssue | null {
  if (classCount === 0) {
    return "no-classes";
  }
  if (alphabetSize === 0) {
    return "empty-alphabet";
  }
  if (length < classCount) {
    return "length-too-short";
  }
  return null;
}

export function policyIssue(policy: PasswordPolicy): PolicyIssue | null {
  if (policy.mode === "passphrase") {
    return policy.wordCount >= MIN_WORD_COUNT ? null : "length-too-short";
  }
  const ids = enabledClassIds(policy);
  const alphabets = ids.map((id) => classAlphabet(id, policy.excludeAmbiguous, policy.excludeChars));
  if (alphabets.some((chars) => chars.length === 0)) {
    return "empty-alphabet";
  }
  return passwordPolicyIssue(ids.length, alphabets.join("").length, policy.length);
}

export function isPolicyValid(policy: PasswordPolicy): boolean {
  return policyIssue(policy) === null;
}

export function policyErrorMessage(issue: PolicyIssue): string {
  if (issue === "no-classes" || issue === "empty-alphabet") {
    return "Select at least one character class.";
  }
  return "Length is too short for the selected classes.";
}
