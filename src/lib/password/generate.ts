import {
  classAlphabet,
  enabledClassIds,
  isPolicyValid,
  policyAlphabet,
  type PasswordPolicy,
} from "./policy";
import { pickChar, shuffleInPlace } from "./random";

export function generatePassword(policy: PasswordPolicy): string {
  if (policy.mode !== "password" || !isPolicyValid(policy)) {
    throw new Error("INVALID_POLICY");
  }
  const alphabet = policyAlphabet(policy);
  const chars: string[] = enabledClassIds(policy).map((id) =>
    pickChar(classAlphabet(id, policy.excludeAmbiguous, policy.excludeChars)),
  );
  while (chars.length < policy.length) {
    chars.push(pickChar(alphabet));
  }
  shuffleInPlace(chars);
  return chars.join("");
}
