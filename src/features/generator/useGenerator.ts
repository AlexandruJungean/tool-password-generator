"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { copyText } from "@/lib/clipboard";
import {
  clampCount,
  clampLength,
  clampWordCount,
  DEFAULT_COUNT,
  DEFAULT_POLICY,
  estimateBits,
  sanitizeExcludeChars,
  strengthBand,
  checkPwnedCount,
  generateSecret,
  isPolicyValid,
  passphraseStrengthWarning,
  policiesEqual,
  policyIssue,
  type PasswordPolicy,
} from "@/lib/password";

const COPIED_MS = 1500;

export type GeneratorState = "ready" | "copied" | "regenerated" | "invalid-options";

export type BreachState =
  | { status: "idle" }
  | { status: "checking" }
  | { status: "clean" }
  | { status: "found"; appearances: number }
  | { status: "error" };

function idleBreaches(count: number): BreachState[] {
  return Array.from({ length: count }, () => ({ status: "idle" as const }));
}

function makeSecrets(policy: PasswordPolicy, count: number): string[] {
  return Array.from({ length: count }, () => generateSecret(policy));
}

function nextPolicy(
  current: PasswordPolicy,
  patch: Partial<PasswordPolicy> | ((current: PasswordPolicy) => PasswordPolicy),
): PasswordPolicy {
  const drafted = typeof patch === "function" ? patch(current) : { ...current, ...patch };
  return {
    ...drafted,
    length: clampLength(drafted.length),
    wordCount: clampWordCount(drafted.wordCount),
    excludeChars: sanitizeExcludeChars(drafted.excludeChars ?? ""),
  };
}

export function useGenerator() {
  const [policy, setPolicyState] = useState<PasswordPolicy>(DEFAULT_POLICY);
  const [count, setCountState] = useState(DEFAULT_COUNT);
  const [secrets, setSecrets] = useState<string[]>([]);
  const [state, setState] = useState<GeneratorState>("ready");
  const [copyFailed, setCopyFailed] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [breaches, setBreaches] = useState<BreachState[]>([]);
  const copiedTimer = useRef<number | null>(null);
  const checkEpoch = useRef(0);
  const abortRef = useRef<AbortController | null>(null);
  const policyRef = useRef(policy);

  const issue = policyIssue(policy);
  const valid = issue === null;
  const secret = secrets[0] ?? null;

  const invalidateChecks = useCallback(() => {
    checkEpoch.current += 1;
    abortRef.current?.abort();
    abortRef.current = null;
  }, []);

  useLayoutEffect(() => {
    if (secrets.length > 0 || !valid) {
      return;
    }
    const next = makeSecrets(policy, count);
    /* Static HTML must stay empty; fill after hydrate, before paint. */
    /* eslint-disable react-hooks/set-state-in-effect -- client-only first secret */
    setSecrets(next);
    setBreaches(idleBreaches(next.length));
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [count, policy, secrets.length, valid]);

  useLayoutEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const setPolicy = useCallback(
    (patch: Partial<PasswordPolicy> | ((current: PasswordPolicy) => PasswordPolicy)) => {
      const next = nextPolicy(policyRef.current, patch);
      if (policiesEqual(policyRef.current, next)) {
        return;
      }
      policyRef.current = next;
      setPolicyState(next);
      if (isPolicyValid(next)) {
        invalidateChecks();
        setSecrets((currentSecrets) => makeSecrets(next, currentSecrets.length || count));
        setBreaches((currentBreaches) => idleBreaches(currentBreaches.length || count));
        setState("ready");
        setCopyFailed(false);
        setCopiedIndex(null);
      } else {
        setState("invalid-options");
      }
    },
    [count, invalidateChecks],
  );

  const setCount = useCallback(
    (nextCount: number) => {
      const next = clampCount(nextCount);
      if (next === count) {
        return;
      }
      setCountState(next);
      if (!isPolicyValid(policy)) {
        return;
      }
      invalidateChecks();
      setSecrets((current) => {
        if (next <= current.length) {
          return current.slice(0, next);
        }
        return [...current, ...makeSecrets(policy, next - current.length)];
      });
      setBreaches(idleBreaches(next));
      setCopiedIndex(null);
    },
    [count, invalidateChecks, policy],
  );

  const regenerate = useCallback(() => {
    if (!isPolicyValid(policy)) {
      setState("invalid-options");
      return;
    }
    invalidateChecks();
    const next = makeSecrets(policy, count);
    setSecrets(next);
    setBreaches(idleBreaches(next.length));
    setState("regenerated");
    setCopyFailed(false);
    setCopiedIndex(null);
  }, [count, invalidateChecks, policy]);

  const copy = useCallback(
    async (index = 0, source?: HTMLElement | null) => {
      const value = secrets[index];
      if (!value) {
        return false;
      }
      const ok = await copyText(value, source);
      if (copiedTimer.current !== null) {
        window.clearTimeout(copiedTimer.current);
      }
      if (ok) {
        setCopyFailed(false);
        setCopiedIndex(index);
        setState("copied");
        copiedTimer.current = window.setTimeout(() => {
          setState((current) => (current === "copied" ? "ready" : current));
          setCopiedIndex(null);
          copiedTimer.current = null;
        }, COPIED_MS);
      } else {
        setCopyFailed(true);
      }
      return ok;
    },
    [secrets],
  );

  const checkBreaches = useCallback(async () => {
    if (secrets.length === 0) {
      return;
    }
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    const epoch = ++checkEpoch.current;
    const snapshot = secrets;
    setBreaches(snapshot.map(() => ({ status: "checking" })));
    const next = await Promise.all(
      snapshot.map(async (value): Promise<BreachState> => {
        try {
          const appearances = await checkPwnedCount(value, fetch, { signal: controller.signal });
          return appearances > 0 ? { status: "found", appearances } : { status: "clean" };
        } catch {
          if (controller.signal.aborted) {
            return { status: "idle" };
          }
          return { status: "error" };
        }
      }),
    );
    if (epoch !== checkEpoch.current) {
      return;
    }
    setBreaches(next);
  }, [secrets]);

  return {
    policy,
    setPolicy,
    count,
    setCount,
    secrets,
    secret,
    state,
    copiedIndex,
    copyFailed,
    breaches,
    issue,
    bits: valid ? estimateBits(policy) : null,
    band: valid ? strengthBand(estimateBits(policy)) : null,
    passphraseWarning: valid ? passphraseStrengthWarning(policy) !== null : false,
    regenerate,
    copy,
    checkBreaches,
  };
}
