"use client";

import { useCallback, useRef, useState, useSyncExternalStore } from "react";
import { copyText } from "@/lib/clipboard";
import {
  clampLength,
  DEFAULT_POLICY,
  generateSecret,
  isPolicyValid,
  policyErrorMessage,
  policyIssue,
  strengthCopy,
  type PasswordPolicy,
} from "@/lib/password";

const COPIED_MS = 1500;

export type GeneratorState = "ready" | "copied" | "regenerated" | "invalid-options";

function subscribeNever(): () => void {
  return () => {};
}

function clientTrue(): boolean {
  return true;
}

function serverFalse(): boolean {
  return false;
}

export function useGenerator() {
  const isClient = useSyncExternalStore(subscribeNever, clientTrue, serverFalse);
  const [policy, setPolicyState] = useState<PasswordPolicy>(DEFAULT_POLICY);
  const [secret, setSecret] = useState<string | null>(null);
  const [state, setState] = useState<GeneratorState>("ready");
  const [copyFailed, setCopyFailed] = useState(false);
  const copiedTimer = useRef<number | null>(null);

  const issue = policyIssue(policy);
  const valid = issue === null;

  if (isClient && secret === null && valid) {
    setSecret(generateSecret(policy));
  }

  const setPolicy = useCallback(
    (patch: Partial<PasswordPolicy> | ((current: PasswordPolicy) => PasswordPolicy)) => {
      setPolicyState((current) => {
        const drafted = typeof patch === "function" ? patch(current) : { ...current, ...patch };
        const next = { ...drafted, length: clampLength(drafted.length) };
        if (isPolicyValid(next)) {
          setSecret(generateSecret(next));
          setState("ready");
          setCopyFailed(false);
        } else {
          setState("invalid-options");
        }
        return next;
      });
    },
    [],
  );

  const regenerate = useCallback(() => {
    if (!isPolicyValid(policy)) {
      setState("invalid-options");
      return;
    }
    setSecret(generateSecret(policy));
    setState("regenerated");
    setCopyFailed(false);
  }, [policy]);

  const copy = useCallback(async () => {
    if (!secret) {
      return false;
    }
    const ok = await copyText(secret);
    if (copiedTimer.current !== null) {
      window.clearTimeout(copiedTimer.current);
    }
    if (ok) {
      setCopyFailed(false);
      setState("copied");
      copiedTimer.current = window.setTimeout(() => {
        setState((current) => (current === "copied" ? "ready" : current));
        copiedTimer.current = null;
      }, COPIED_MS);
    } else {
      setCopyFailed(true);
    }
    return ok;
  }, [secret]);

  return {
    policy,
    setPolicy,
    secret,
    state,
    copyFailed,
    issue,
    errorMessage: issue ? policyErrorMessage(issue) : null,
    strength: valid ? strengthCopy(policy) : null,
    regenerate,
    copy,
  };
}
