import { isPolicyValid, type PasswordPolicy } from "./policy";
import { randomIndex } from "./random";
import { WORDLIST } from "./wordlist";

export function generatePassphrase(policy: PasswordPolicy): string {
  if (policy.mode !== "passphrase" || !isPolicyValid(policy)) {
    throw new Error("INVALID_POLICY");
  }
  const words: string[] = [];
  for (let i = 0; i < policy.wordCount; i += 1) {
    const word = WORDLIST[randomIndex(WORDLIST.length)];
    if (!word) {
      throw new Error("EMPTY_RANGE");
    }
    words.push(word);
  }
  return words.join(policy.separator);
}
