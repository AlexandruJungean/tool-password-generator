import type { PolicyIssue } from "@/lib/password/policy";
import type { StrengthBand } from "@/lib/password/strength";

export type BreachCopyState =
  | { status: "idle" }
  | { status: "checking" }
  | { status: "clean" }
  | { status: "found"; appearances: number }
  | { status: "error" };

export type Locale = "en" | "ro";

export const LOCALES: Locale[] = ["en", "ro"];

export function detectLocale(): Locale {
  if (typeof navigator === "undefined") {
    return "en";
  }
  return navigator.language.toLowerCase().startsWith("ro") ? "ro" : "en";
}

type ToolCopy = {
  promise: string;
  language: string;
  hide: string;
  show: string;
  regenerate: string;
  copy: string;
  copyShort: string;
  copied: string;
  copyNth: (n: number) => string;
  checkBreaches: string;
  checking: string;
  hibpNote: string;
  foundGenerate: string;
  breachChecking: string;
  breachClean: string;
  breachFound: (n: number) => string;
  breachError: string;
  liveCopied: string;
  liveRegenerated: string;
  livePassword: (n: number, line: string) => string;
  clipboardBlocked: string;
  howMany: string;
  length: string;
  wordCount: string;
  characters: string;
  symbols: string;
  excludeAmbiguous: string;
  excludeCustom: string;
  excludeCustomHint: string;
  passphrase: string;
  passphraseHelp: string;
  passphraseWarn: string;
  presets: string;
  presetDefault: string;
  presetBank: string;
  presetPin: string;
  presetWifi: string;
  presetAlphanumeric: string;
  policyError: Record<PolicyIssue, string>;
  band: Record<StrengthBand, string>;
  strength: (bits: number, band: StrengthBand) => string;
};

export const COPY: Record<Locale, ToolCopy> = {
  en: {
    promise: "Generate a strong password. Copy it. Leave.",
    language: "Language",
    hide: "Hide password",
    show: "Show password",
    regenerate: "Generate another",
    copy: "Copy password",
    copyShort: "Copy",
    copied: "Copied",
    copyNth: (n) => `Copy password ${n}`,
    checkBreaches: "Check known breaches",
    checking: "Checking…",
    hibpNote: "Sends only a 5-character hash prefix, never the password.",
    foundGenerate: "Generate another",
    breachChecking: "Checking known breaches…",
    breachClean: "Not found in known breaches.",
    breachFound: (n) => `Found in known breaches (${n} times).`,
    breachError: "Breach check failed. Try again.",
    liveCopied: "Copied",
    liveRegenerated: "Generated another password",
    livePassword: (n, line) => `Password ${n}: ${line}`,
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
    },
    band: {
      Weak: "Weak",
      Fair: "Fair",
      Strong: "Strong",
      "Very strong": "Very strong",
    },
    strength: (bits, band) => `About ${Math.round(bits)} bits · ${COPY.en.band[band]}`,
  },
  ro: {
    promise: "Generează o parolă puternică. Copiază. Pleacă.",
    language: "Limbă",
    hide: "Ascunde parola",
    show: "Arată parola",
    regenerate: "Generează alta",
    copy: "Copiază parola",
    copyShort: "Copiază",
    copied: "Copiat",
    copyNth: (n) => `Copiază parola ${n}`,
    checkBreaches: "Verifică breșele cunoscute",
    checking: "Se verifică…",
    hibpNote: "Trimite doar un prefix de 5 caractere din hash, niciodată parola.",
    foundGenerate: "Generează alta",
    breachChecking: "Se verifică breșele cunoscute…",
    breachClean: "Nu apare în breșele cunoscute.",
    breachFound: (n) => `Găsită în breșele cunoscute (${n} ori).`,
    breachError: "Verificarea a eșuat. Încearcă din nou.",
    liveCopied: "Copiat",
    liveRegenerated: "S-a generat altă parolă",
    livePassword: (n, line) => `Parola ${n}: ${line}`,
    clipboardBlocked: "Clipboard-ul e blocat. Selectează parola și copiaz-o manual.",
    howMany: "Câte",
    length: "Lungimea parolei",
    wordCount: "Număr de cuvinte",
    characters: "Caractere folosite",
    symbols: "Simboluri",
    excludeAmbiguous: "Exclude caracterele ambigue (0 O 1 l I)",
    excludeCustom: "Exclude și",
    excludeCustomHint: "Caractere interzise de site, de exemplu @ sau %",
    passphrase: "Mod frază de acces",
    passphraseHelp:
      "Cuvinte dintr-o listă locală, despărțite prin cratimă. Folosește când trebuie să tastezi sau să spui secretul — Wi-Fi, un dispozitiv sau o parolă principală.",
    passphraseWarn: "Mai slabă decât parola implicită. Adaugă cuvinte pentru o frază mai puternică.",
    presets: "Presetări",
    presetDefault: "Implicit",
    presetBank: "Bancă",
    presetPin: "PIN",
    presetWifi: "Wi-Fi",
    presetAlphanumeric: "Alfanumeric",
    policyError: {
      "no-classes": "Alege cel puțin o clasă de caractere.",
      "empty-alphabet": "Alege cel puțin o clasă de caractere.",
      "length-too-short": "Lungimea e prea mică pentru clasele alese.",
    },
    band: {
      Weak: "Slabă",
      Fair: "Acceptabilă",
      Strong: "Puternică",
      "Very strong": "Foarte puternică",
    },
    strength: (bits, band) => `Aproximativ ${Math.round(bits)} biți · ${COPY.ro.band[band]}`,
  },
};

export function breachLine(locale: Locale, state: BreachCopyState | undefined): string | null {
  const t = COPY[locale];
  if (!state || state.status === "idle") {
    return null;
  }
  if (state.status === "checking") {
    return t.breachChecking;
  }
  if (state.status === "clean") {
    return t.breachClean;
  }
  if (state.status === "found") {
    return t.breachFound(state.appearances);
  }
  return t.breachError;
}
