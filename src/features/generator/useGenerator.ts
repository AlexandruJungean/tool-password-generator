"use client";

import { useCallback, useRef, useState, useSyncExternalStore } from "react";
import { copyText } from "@/lib/clipboard";
import {
  clampCount,
  clampLength,
  DEFAULT_COUNT,
  DEFAULT_POLICY,
  checkPwnedCount,
  generateSecret,
  isPolicyValid,
  policyErrorMessage,
  policyIssue,
  strengthCopy,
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

function subscribeNever(): () => void {
  return () => {};
}

function clientTrue(): boolean {
  return true;
}

function serverFalse(): boolean {
  return false;
}

function idleBreaches(count: number): BreachState[] {
  return Array.from({ length: count }, () => ({ status: "idle" as const }));
}

function makeSecrets(policy: PasswordPolicy, count: number): string[] {
  return Array.from({ length: count }, () => generateSecret(policy));
}

export function useGenerator() {
  const isClient = useSyncExternalStore(subscribeNever, clientTrue, serverFalse);
  const [policy, setPolicyState] = useState<PasswordPolicy>(DEFAULT_POLICY);
  const [count, setCountState] = useState(DEFAULT_COUNT);
  const [secrets, setSecrets] = useState<string[]>([]);
  const [state, setState] = useState<GeneratorState>("ready");
  const [copyFailed, setCopyFailed] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [breaches, setBreaches] = useState<BreachState[]>([]);
  const copiedTimer = useRef<number | null>(null);

  const issue = policyIssue(policy);
  const valid = issue === null;
  const secret = secrets[0] ?? null;

  if (isClient && secrets.length === 0 && valid) {
    const next = makeSecrets(policy, count);
    setSecrets(next);
    setBreaches(idleBreaches(next.length));
  }

  const setPolicy = useCallback(
    (patch: Partial<PasswordPolicy> | ((current: PasswordPolicy) => PasswordPolicy)) => {
      setPolicyState((current) => {
        const drafted = typeof patch === "function" ? patch(current) : { ...current, ...patch };
        const next = { ...drafted, length: clampLength(drafted.length) };
        if (isPolicyValid(next)) {
          setSecrets((currentSecrets) => makeSecrets(next, currentSecrets.length || count));
          setBreaches((currentBreaches) => idleBreaches(currentBreaches.length || count));
          setState("ready");
          setCopyFailed(false);
          setCopiedIndex(null);
        } else {
          setState("invalid-options");
        }
        return next;
      });
    },
    [count],
  );

  const setCount = useCallback(
    (nextCount: number) => {
      const next = clampCount(nextCount);
      setCountState(next);
      if (!isPolicyValid(policy)) {
        return;
      }
      setSecrets((current) => {
        if (next <= current.length) {
          return current.slice(0, next);
        }
        return [...current, ...makeSecrets(policy, next - current.length)];
      });
      setBreaches(idleBreaches(next));
      setCopiedIndex(null);
    },
    [policy],
  );

  const regenerate = useCallback(() => {
    if (!isPolicyValid(policy)) {
      setState("invalid-options");
      return;
    }
    const next = makeSecrets(policy, count);
    setSecrets(next);
    setBreaches(idleBreaches(next.length));
    setState("regenerated");
    setCopyFailed(false);
    setCopiedIndex(null);
  }, [count, policy]);

  const copy = useCallback(
    async (index = 0) => {
      const value = secrets[index];
      if (!value) {
        return false;
      }
      const ok = await copyText(value);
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
    setBreaches(secrets.map(() => ({ status: "checking" })));
    const next = await Promise.all(
      secrets.map(async (value): Promise<BreachState> => {
        try {
          const appearances = await checkPwnedCount(value);
          return appearances > 0 ? { status: "found", appearances } : { status: "clean" };
        } catch {
          return { status: "error" };
        }
      }),
    );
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
    errorMessage: issue ? policyErrorMessage(issue) : null,
    strength: valid ? strengthCopy(policy) : null,
    regenerate,
    copy,
    checkBreaches,
  };
}
