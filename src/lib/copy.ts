import type { PolicyIssue } from "@/lib/password/policy";
import type { StrengthBand } from "@/lib/password/strength";

export type BreachCopyState =
  | { status: "idle" }
  | { status: "checking" }
  | { status: "clean" }
  | { status: "found"; appearances: number }
  | { status: "error" };

export const COPY = {
  promise: "Generate a strong password. Copy it. Leave.",
  hide: "Hide password",
  show: "Show password",
  regenerate: "Generate another",
  copy: "Copy password",
  copyShort: "Copy",
  copied: "Copied",
  copyNth: (n: number) => `Copy password ${n}`,
  checkBreaches: "Check known breaches",
  checking: "Checking…",
  hibpNote: "Sends only a 5-character hash prefix, never the password.",
  foundGenerate: "Generate another",
  breachChecking: "Checking known breaches…",
  breachClean: "Not found in known breaches.",
  breachFound: (n: number) => `Found in known breaches (${n} times).`,
  breachError: "Breach check failed. Try again.",
  liveCopied: "Copied",
  liveRegenerated: "Generated another password",
  livePassword: (n: number, line: string) => `Password ${n}: ${line}`,
  clipboardBlocked: "Clipboard is blocked. Select the password and copy it manually.",
  howMany: "How many",
  length: "Password length",
  wordCount: "Word count",
  characters: "Characters used",
  symbols: "Symbols",
  excludeAmbiguous: "Exclude ambiguous characters (0 O 1 l I)",
  excludeCustom: "Also exclude",
  excludeCustomHint: "Characters sites reject, such as @ or %",
  passphrase: "Passphrase mode",
  passphraseHelp:
    "Words from a local wordlist, separated by a hyphen. Use this when you need to type or say the secret — Wi-Fi, a device login, or a master password.",
  passphraseWarn: "Weaker than the default password. Add words for a stronger phrase.",
  presets: "Presets",
  presetDefault: "Default",
  presetBank: "Bank",
  presetPin: "PIN",
  presetWifi: "Wi-Fi",
  presetAlphanumeric: "Alphanumeric",
  policyError: {
    "no-classes": "Select at least one character class.",
    "empty-alphabet": "Select at least one character class.",
    "length-too-short": "Length is too short for the selected classes.",
  } satisfies Record<PolicyIssue, string>,
  band: {
    Weak: "Weak",
    Fair: "Fair",
    Strong: "Strong",
    "Very strong": "Very strong",
  } satisfies Record<StrengthBand, string>,
  strengthBits: (bits: number) => `About ${Math.round(bits)} bits`,
  strength: (bits: number, band: StrengthBand) =>
    `${COPY.strengthBits(bits)} · ${COPY.band[band]}`,
};

export function breachLine(state: BreachCopyState | undefined): string | null {
  if (!state || state.status === "idle") {
    return null;
  }
  if (state.status === "checking") {
    return COPY.breachChecking;
  }
  if (state.status === "clean") {
    return COPY.breachClean;
  }
  if (state.status === "found") {
    return COPY.breachFound(state.appearances);
  }
  return COPY.breachError;
}
