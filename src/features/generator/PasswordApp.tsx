"use client";

import { useLayoutEffect, useRef, useState } from "react";
import {
  CHAR_CLASSES,
  MAX_COUNT,
  MAX_LENGTH,
  MAX_WORD_COUNT,
  MIN_COUNT,
  MIN_LENGTH,
  MIN_WORD_COUNT,
  type CharClassId,
} from "@/lib/password";
import { type BreachState, useGenerator } from "./useGenerator";

const iconButtonClass =
  "grid h-11 w-11 shrink-0 place-items-center rounded-md text-text-muted transition-colors hover:bg-white/[0.06] hover:text-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

const copyButtonClass =
  "min-h-11 shrink-0 rounded-md bg-brand px-4 text-sm font-semibold text-background-deep transition-colors hover:bg-brand-light disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

const secondaryButtonClass =
  "min-h-11 rounded-md border border-white/[0.12] px-4 text-sm text-text-secondary transition-colors hover:text-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

function maskSecret(secret: string, revealed: boolean): string {
  return revealed ? secret : "•".repeat([...secret].length);
}

function breachCopy(state: BreachState | undefined): string | null {
  if (!state || state.status === "idle") {
    return null;
  }
  if (state.status === "checking") {
    return "Checking known breaches…";
  }
  if (state.status === "clean") {
    return "Not found in known breaches.";
  }
  if (state.status === "found") {
    return `Found in known breaches (${state.appearances} times).`;
  }
  return "Breach check failed. Try again.";
}

export function PasswordApp() {
  const generator = useGenerator();
  const copyRef = useRef<HTMLButtonElement>(null);
  const didFocus = useRef(false);
  const [revealed, setRevealed] = useState(true);
  const extras = generator.secrets.slice(1);
  const checking = generator.breaches.some((entry) => entry.status === "checking");

  useLayoutEffect(() => {
    if (generator.secret && !didFocus.current) {
      copyRef.current?.focus();
      didFocus.current = true;
    }
  }, [generator.secret]);

  const passphrase = generator.policy.mode === "passphrase";

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6">
      <p className="text-sm text-text-secondary">Generate a strong password. Copy it. Leave.</p>

      <div>
        <div className="flex flex-col rounded-lg border-2 border-white/20 bg-background-deep transition-colors focus-within:border-brand md:flex-row md:items-center">
          <p
            data-testid="generated-secret"
            className={`min-w-0 flex-1 break-all px-4 py-4 font-mono text-xl leading-relaxed text-text md:py-5 ${
              revealed ? "select-all" : "select-none"
            }`}
          >
            {generator.secret ? maskSecret(generator.secret, revealed) : "\u00a0"}
          </p>
          <div className="flex shrink-0 items-center justify-end gap-1 border-t border-white/10 px-2 py-2 md:border-t-0 md:pr-3">
            <button
              type="button"
              data-testid="reveal-toggle"
              aria-pressed={revealed}
              aria-label={revealed ? "Hide password" : "Show password"}
              onClick={() => setRevealed((current) => !current)}
              className={iconButtonClass}
            >
              {revealed ? <EyeOffIcon /> : <EyeIcon />}
            </button>
            <button
              type="button"
              aria-label="Generate another"
              onClick={generator.regenerate}
              className={iconButtonClass}
            >
              <RefreshIcon />
            </button>
            <button
              ref={copyRef}
              type="button"
              aria-label={generator.copiedIndex === 0 ? "Copied" : "Copy password"}
              onClick={() => {
                void generator.copy(0);
              }}
              disabled={!generator.secret}
              className={copyButtonClass}
            >
              {generator.copiedIndex === 0 ? "Copied" : "Copy password"}
            </button>
          </div>
        </div>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            data-testid="breach-check"
            onClick={() => {
              void generator.checkBreaches();
            }}
            disabled={!generator.secret || checking}
            className={secondaryButtonClass}
          >
            {checking ? "Checking…" : "Check known breaches"}
          </button>
          {generator.strength ? (
            <p data-testid="strength-hint" className="text-xs text-text-muted">
              {generator.strength}
            </p>
          ) : null}
        </div>
        {generator.passphraseWarning ? (
          <p data-testid="passphrase-warning" className="mt-2 text-sm text-error" role="status">
            {generator.passphraseWarning}
          </p>
        ) : null}
        {breachCopy(generator.breaches[0]) ? (
          <p
            data-testid="breach-result-0"
            className={`mt-2 text-sm ${
              generator.breaches[0]?.status === "found" || generator.breaches[0]?.status === "error"
                ? "text-error"
                : "text-text-muted"
            }`}
            role="status"
          >
            {breachCopy(generator.breaches[0])}
          </p>
        ) : null}
      </div>

      {extras.length > 0 ? (
        <ul className="space-y-3" data-testid="extra-secrets">
          {extras.map((value, offset) => {
            const index = offset + 1;
            return (
              <li
                key={index}
                className="flex flex-col rounded-lg border border-white/15 bg-background-deep md:flex-row md:items-center"
              >
                <p
                  data-testid={`generated-secret-${index}`}
                  className={`min-w-0 flex-1 break-all px-4 py-3 font-mono text-base text-text ${
                    revealed ? "select-all" : "select-none"
                  }`}
                >
                  {maskSecret(value, revealed)}
                </p>
                <div className="flex items-center justify-end gap-2 px-2 py-2">
                  {breachCopy(generator.breaches[index]) ? (
                    <p
                      data-testid={`breach-result-${index}`}
                      className="max-w-xs text-right text-xs text-text-muted"
                    >
                      {breachCopy(generator.breaches[index])}
                    </p>
                  ) : null}
                  <button
                    type="button"
                    aria-label={
                      generator.copiedIndex === index ? "Copied" : `Copy password ${index + 1}`
                    }
                    onClick={() => {
                      void generator.copy(index);
                    }}
                    className={copyButtonClass}
                  >
                    {generator.copiedIndex === index ? "Copied" : "Copy"}
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      ) : null}

      <p role="status" aria-live="polite" className="sr-only">
        {generator.state === "copied" ? "Copied" : ""}
        {generator.state === "regenerated" ? "Generated another password" : ""}
      </p>

      {generator.copyFailed ? (
        <p className="text-sm text-error" role="alert">
          Clipboard is blocked. Select the password and copy it manually.
        </p>
      ) : null}

      {generator.errorMessage ? (
        <p className="text-sm text-error" role="alert" data-testid="policy-error">
          {generator.errorMessage}
        </p>
      ) : null}

      <div
        data-testid="options"
        className="rounded-lg border border-white/[0.08] bg-white/[0.03] p-5 md:p-6"
      >
        <div className="space-y-5">
          <div className="grid gap-2 sm:grid-cols-[13rem_minmax(0,1fr)] sm:items-center">
            <label htmlFor="password-count" className="text-sm font-semibold text-text">
              How many{" "}
              <span data-testid="count-value" className="font-normal tabular-nums text-text-muted">
                {generator.count}
              </span>
            </label>
            <div>
              <input
                id="password-count"
                type="range"
                min={MIN_COUNT}
                max={MAX_COUNT}
                value={generator.count}
                aria-label="How many"
                onChange={(event) => generator.setCount(Number(event.target.value))}
                className="h-11 w-full accent-brand"
              />
              <div className="flex justify-between text-xs tabular-nums text-text-muted">
                <span>{MIN_COUNT}</span>
                <span>{MAX_COUNT}</span>
              </div>
            </div>
          </div>

          {passphrase ? (
            <>
              <div className="grid gap-2 sm:grid-cols-[13rem_minmax(0,1fr)] sm:items-center">
                <label htmlFor="passphrase-words" className="text-sm font-semibold text-text">
                  Word count{" "}
                  <span data-testid="word-count-value" className="font-normal tabular-nums text-text-muted">
                    {generator.policy.wordCount}
                  </span>
                </label>
                <div>
                  <input
                    id="passphrase-words"
                    type="range"
                    min={MIN_WORD_COUNT}
                    max={MAX_WORD_COUNT}
                    value={generator.policy.wordCount}
                    aria-label="Word count"
                    onChange={(event) =>
                      generator.setPolicy({ wordCount: Number(event.target.value) })
                    }
                    className="h-11 w-full accent-brand"
                  />
                  <div className="flex justify-between text-xs tabular-nums text-text-muted">
                    <span>{MIN_WORD_COUNT}</span>
                    <span>{MAX_WORD_COUNT}</span>
                  </div>
                </div>
              </div>
              <p className="text-sm text-text-muted">
                Words from a local wordlist, separated by a hyphen.
              </p>
            </>
          ) : (
            <>
              <div className="grid gap-2 sm:grid-cols-[13rem_minmax(0,1fr)] sm:items-center">
                <label htmlFor="password-length" className="text-sm font-semibold text-text">
                  Password length{" "}
                  <span data-testid="length-value" className="font-normal tabular-nums text-text-muted">
                    {generator.policy.length}
                  </span>
                </label>
                <div>
                  <input
                    id="password-length"
                    type="range"
                    min={MIN_LENGTH}
                    max={MAX_LENGTH}
                    value={generator.policy.length}
                    aria-label="Password length"
                    onChange={(event) =>
                      generator.setPolicy({ length: Number(event.target.value) })
                    }
                    className="h-11 w-full accent-brand"
                  />
                  <div className="flex justify-between text-xs tabular-nums text-text-muted">
                    <span>{MIN_LENGTH}</span>
                    <span>{MAX_LENGTH}</span>
                  </div>
                </div>
              </div>

              <fieldset>
                <legend className="mb-3 text-sm font-semibold text-text">Characters used</legend>
                <div className="flex flex-wrap gap-x-6 gap-y-3">
                  {(Object.keys(CHAR_CLASSES) as CharClassId[]).map((id) => (
                    <label key={id} className="flex min-h-11 items-center gap-2 text-sm text-text">
                      <input
                        type="checkbox"
                        checked={generator.policy.classes[id]}
                        onChange={(event) =>
                          generator.setPolicy((current) => ({
                            ...current,
                            classes: { ...current.classes, [id]: event.target.checked },
                          }))
                        }
                      />
                      {CHAR_CLASSES[id].label}
                    </label>
                  ))}
                </div>
              </fieldset>

              <label className="flex min-h-11 items-center gap-3 text-sm text-text">
                <input
                  type="checkbox"
                  checked={generator.policy.excludeAmbiguous}
                  onChange={(event) =>
                    generator.setPolicy({ excludeAmbiguous: event.target.checked })
                  }
                />
                Exclude ambiguous characters (0 O 1 l I)
              </label>
            </>
          )}

          <label className="flex min-h-11 items-center gap-3 text-sm text-text">
            <input
              type="checkbox"
              checked={passphrase}
              onChange={(event) =>
                generator.setPolicy({ mode: event.target.checked ? "passphrase" : "password" })
              }
            />
            Passphrase mode
          </label>
        </div>
      </div>
    </div>
  );
}

function RefreshIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="none">
      <path
        d="M4.5 12a7.5 7.5 0 0 1 12.4-5.7L19 4v6h-6l2.1-2.1A5.5 5.5 0 1 0 17.5 12"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function EyeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="none">
      <path
        d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12" r="2.6" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

function EyeOffIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="none">
      <path
        d="M3 3l18 18M9.5 9.7A3 3 0 0 0 14.3 14.5M7.1 7.3C5 8.6 3.5 10.5 2.5 12c0 0 3.5 6.5 9.5 6.5 1.6 0 3.1-.4 4.3-1.1M10.2 5.7C10.8 5.6 11.4 5.5 12 5.5c6 0 9.5 6.5 9.5 6.5a16 16 0 0 1-3.1 3.7"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
