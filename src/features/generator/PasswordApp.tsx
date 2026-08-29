"use client";

import { useLayoutEffect, useRef, useState } from "react";
import {
  CHAR_CLASSES,
  MAX_LENGTH,
  MIN_LENGTH,
  type CharClassId,
} from "@/lib/password";
import { useGenerator } from "./useGenerator";

const primaryButtonClass =
  "min-h-11 rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-background-deep transition-colors hover:bg-brand-light disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

const secondaryButtonClass =
  "min-h-11 rounded-lg border border-white/[0.12] px-4 py-2 text-sm text-text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

export function PasswordApp() {
  const generator = useGenerator();
  const copyRef = useRef<HTMLButtonElement>(null);
  const didFocus = useRef(false);
  const [revealed, setRevealed] = useState(true);
  const masked =
    generator.secret && !revealed ? "•".repeat([...generator.secret].length) : generator.secret;

  useLayoutEffect(() => {
    if (generator.secret && !didFocus.current) {
      copyRef.current?.focus();
      didFocus.current = true;
    }
  }, [generator.secret]);

  const passphrase = generator.policy.mode === "passphrase";

  return (
    <div className="mx-auto max-w-xl space-y-6">
      <p className="text-sm text-text-secondary">Generate a strong password. Copy it. Leave.</p>

      <div className="rounded-lg bg-white/[0.03] p-4">
        <p
          data-testid="generated-secret"
          className={`break-all font-mono text-xl leading-relaxed text-text ${
            revealed ? "select-all" : "select-none"
          }`}
        >
          {masked ?? "\u00a0"}
        </p>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
          {generator.strength ? (
            <p data-testid="strength-hint" className="text-xs text-text-muted">
              {generator.strength}
            </p>
          ) : (
            <span />
          )}
          <button
            type="button"
            data-testid="reveal-toggle"
            aria-pressed={revealed}
            aria-label={revealed ? "Hide password" : "Show password"}
            onClick={() => setRevealed((current) => !current)}
            className="min-h-11 text-sm text-text-muted transition-colors hover:text-text"
          >
            {revealed ? "Hide" : "Show"}
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          ref={copyRef}
          type="button"
          onClick={() => {
            void generator.copy();
          }}
          disabled={!generator.secret}
          className={primaryButtonClass}
        >
          {generator.state === "copied" ? "Copied" : "Copy"}
        </button>
        <button type="button" onClick={generator.regenerate} className={secondaryButtonClass}>
          Generate another
        </button>
      </div>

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

      <details className="rounded-lg bg-white/[0.03] px-3 py-2 text-sm" data-testid="advanced">
        <summary className="min-h-11 cursor-pointer font-medium text-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">
          Advanced
        </summary>
        <div className="mt-3 space-y-4">
          <label className="flex items-center gap-3 text-sm text-text">
            <input
              type="checkbox"
              checked={passphrase}
              onChange={(event) =>
                generator.setPolicy({ mode: event.target.checked ? "passphrase" : "password" })
              }
            />
            Passphrase mode
          </label>

          {passphrase ? (
            <p className="text-xs text-text-muted">
              Five words from a local wordlist, separated by a hyphen.
            </p>
          ) : (
            <>
              <label className="flex flex-col gap-1 text-sm font-semibold text-text">
                Length
                <span className="text-xs font-normal text-text-muted">{generator.policy.length}</span>
                <input
                  type="range"
                  min={MIN_LENGTH}
                  max={MAX_LENGTH}
                  value={generator.policy.length}
                  aria-label="Length"
                  onChange={(event) =>
                    generator.setPolicy({ length: Number(event.target.value) })
                  }
                  className="w-full accent-brand"
                />
              </label>

              <fieldset className="space-y-2">
                <legend className="text-sm font-semibold text-text">Character classes</legend>
                {(Object.keys(CHAR_CLASSES) as CharClassId[]).map((id) => (
                  <label key={id} className="flex items-center gap-3 text-sm text-text">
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
              </fieldset>

              <label className="flex items-center gap-3 text-sm text-text">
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
        </div>
      </details>
    </div>
  );
}
