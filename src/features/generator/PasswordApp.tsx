"use client";

import { useLayoutEffect, useRef, useState, type PointerEvent, type Ref } from "react";
import { breachLine, COPY } from "@/lib/copy";
import {
  CHAR_CLASSES,
  matchingPreset,
  MAX_COUNT,
  MAX_LENGTH,
  MAX_WORD_COUNT,
  MIN_COUNT,
  MIN_LENGTH,
  MIN_WORD_COUNT,
  POLICY_PRESETS,
  PRESET_IDS,
  type CharClassId,
  type PresetId,
} from "@/lib/password";
import { type BreachState, useGenerator } from "./useGenerator";

/** Ignore tap-to-seek on coarse pointers so a scroll that lands on a slider does not regenerate. */
const SLIDER_DRAG_PX = 12;

function isCoarsePointerType(pointerType: string): boolean {
  return pointerType === "touch" || pointerType === "pen";
}

function isHorizontalSliderDrag(dx: number, dy: number): boolean {
  return Math.abs(dx) >= SLIDER_DRAG_PX && Math.abs(dx) > Math.abs(dy);
}

type SliderGesture = {
  pointerId: number;
  startX: number;
  startY: number;
  startValue: number;
  dragging: boolean;
};

const iconButtonClass =
  "grid h-11 w-11 shrink-0 place-items-center rounded-md text-text-muted transition-colors hover:bg-white/[0.06] hover:text-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

const copyButtonClass =
  "min-h-11 shrink-0 rounded-md bg-brand px-4 text-sm font-semibold text-background-deep transition-colors hover:bg-brand-light disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

const secondaryButtonClass =
  "min-h-11 rounded-md border border-white/[0.12] px-4 text-sm text-text-secondary transition-colors hover:text-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

function maskSecret(secret: string, revealed: boolean): string {
  return revealed ? secret : "•".repeat([...secret].length);
}

function breachResultClass(state: BreachState | undefined): string {
  return state?.status === "found" || state?.status === "error" ? "text-error" : "text-text-muted";
}

function strengthBandClass(band: keyof typeof COPY.band): string {
  const mark = "rounded-md px-1.5 py-0.5 font-semibold";
  if (band === "Weak") {
    return `${mark} bg-error/15 text-error`;
  }
  if (band === "Fair") {
    return `${mark} bg-warning/15 text-warning`;
  }
  return `${mark} bg-ok/15 text-ok`;
}

function secretNode(testId: string): HTMLElement | null {
  const node = document.querySelector(`[data-testid="${testId}"]`);
  return node instanceof HTMLElement ? node : null;
}

function liveRegionCopy(
  state: ReturnType<typeof useGenerator>["state"],
  breaches: BreachState[],
): string {
  const parts: string[] = [];
  if (state === "copied") {
    parts.push(COPY.liveCopied);
  }
  if (state === "regenerated") {
    parts.push(COPY.liveRegenerated);
  }
  for (const [index, entry] of breaches.entries()) {
    if (index === 0) {
      continue;
    }
    const line = breachLine(entry);
    if (line && (entry.status === "found" || entry.status === "error" || entry.status === "clean")) {
      parts.push(COPY.livePassword(index + 1, line));
    }
  }
  return parts.join(" ");
}

function presetLabel(id: PresetId): string {
  if (id === "bank") {
    return COPY.presetBank;
  }
  if (id === "pin") {
    return COPY.presetPin;
  }
  if (id === "wifi") {
    return COPY.presetWifi;
  }
  if (id === "alphanumeric") {
    return COPY.presetAlphanumeric;
  }
  return COPY.presetDefault;
}

export function PasswordApp() {
  const generator = useGenerator();
  const copyRef = useRef<HTMLButtonElement>(null);
  const didFocus = useRef(false);
  const [hidden, setHidden] = useState(false);
  const extras = generator.secrets.slice(1);
  const revealed = !hidden;
  const checking = generator.breaches.some((entry) => entry.status === "checking");
  const anyFound = generator.breaches.some((entry) => entry.status === "found");
  const activePreset = matchingPreset(generator.policy);
  const passphrase = generator.policy.mode === "passphrase";

  useLayoutEffect(() => {
    if (generator.secret && !didFocus.current) {
      copyRef.current?.focus();
      didFocus.current = true;
    }
  }, [generator.secret]);

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6">
      <p className="text-sm text-text-secondary">{COPY.promise}</p>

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
          <SecretActions
            revealed={revealed}
            hideLabel={COPY.hide}
            showLabel={COPY.show}
            regenerateLabel={COPY.regenerate}
            copyLabel={COPY.copy}
            copiedLabel={COPY.copied}
            copied={generator.copiedIndex === 0}
            copyDisabled={!generator.secret}
            copyRef={copyRef}
            revealTestId="reveal-toggle"
            onToggleReveal={() => setHidden((current) => !current)}
            onRegenerate={generator.regenerate}
            onCopy={() => {
              void generator.copy(0, secretNode("generated-secret"));
            }}
          />
        </div>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              data-testid="breach-check"
              onClick={() => {
                void generator.checkBreaches();
              }}
              disabled={!generator.secret || checking}
              className={secondaryButtonClass}
            >
              {checking ? COPY.checking : COPY.checkBreaches}
            </button>
            {anyFound ? (
              <button
                type="button"
                data-testid="found-regenerate"
                onClick={generator.regenerate}
                className={copyButtonClass}
              >
                {COPY.foundGenerate}
              </button>
            ) : null}
          </div>
          {generator.bits !== null && generator.band ? (
            <p data-testid="strength-hint" className="text-xs text-text-muted">
              {COPY.strengthBits(generator.bits)} ·{" "}
              <span data-testid="strength-band" className={strengthBandClass(generator.band)}>
                {COPY.band[generator.band]}
              </span>
            </p>
          ) : null}
        </div>
        <p data-testid="hibp-note" className="mt-2 text-xs text-text-muted">
          {COPY.hibpNote}
        </p>
        {generator.passphraseWarning ? (
          <p data-testid="passphrase-warning" className="mt-2 text-sm text-text-secondary" role="status">
            {COPY.passphraseWarn}
          </p>
        ) : null}
        {breachLine( generator.breaches[0]) ? (
          <p
            data-testid="breach-result-0"
            className={`mt-2 text-sm ${breachResultClass(generator.breaches[0])}`}
            role="status"
          >
            {breachLine( generator.breaches[0])}
          </p>
        ) : null}
      </div>

      {extras.length > 0 ? (
        <ul className="space-y-3" data-testid="extra-secrets">
          {extras.map((value, offset) => {
            const index = offset + 1;
            return (
              <li key={index} className="space-y-1">
                <div className="flex flex-col rounded-lg border border-white/15 bg-background-deep md:flex-row md:items-center">
                  <p
                    data-testid={`generated-secret-${index}`}
                    className={`min-w-0 flex-1 break-all px-4 py-3 font-mono text-base text-text ${
                      revealed ? "select-all" : "select-none"
                    }`}
                  >
                    {maskSecret(value, revealed)}
                  </p>
                  <div className="flex shrink-0 items-center justify-end border-t border-white/10 px-2 py-2 md:border-t-0 md:pr-3">
                    <button
                      type="button"
                      aria-label={generator.copiedIndex === index ? COPY.copied : COPY.copyNth(index + 1)}
                      onClick={() => {
                        void generator.copy(index, secretNode(`generated-secret-${index}`));
                      }}
                      className={copyButtonClass}
                    >
                      {generator.copiedIndex === index ? COPY.copied : COPY.copyShort}
                    </button>
                  </div>
                </div>
                {breachLine( generator.breaches[index]) ? (
                  <p
                    data-testid={`breach-result-${index}`}
                    className={`text-sm ${breachResultClass(generator.breaches[index])}`}
                    role="status"
                  >
                    {breachLine( generator.breaches[index])}
                  </p>
                ) : null}
              </li>
            );
          })}
        </ul>
      ) : null}

      <p role="status" aria-live="polite" className="sr-only" data-testid="live-region">
        {liveRegionCopy(generator.state, generator.breaches)}
      </p>

      {generator.copyFailed ? (
        <p className="text-sm text-error" role="alert">
          {COPY.clipboardBlocked}
        </p>
      ) : null}

      {generator.issue ? (
        <p className="text-sm text-error" role="alert" data-testid="policy-error">
          {COPY.policyError[generator.issue]}
        </p>
      ) : null}

      <div
        data-testid="options"
        className="rounded-lg border border-white/[0.08] bg-white/[0.03] p-5 md:p-6"
      >
        <div className="space-y-5">
          <OptionSlider
            id="password-count"
            label={COPY.howMany}
            value={generator.count}
            min={MIN_COUNT}
            max={MAX_COUNT}
            testId="count-value"
            onChange={generator.setCount}
          />

          {passphrase ? (
            <>
              <OptionSlider
                id="passphrase-words"
                label={COPY.wordCount}
                value={generator.policy.wordCount}
                min={MIN_WORD_COUNT}
                max={MAX_WORD_COUNT}
                testId="word-count-value"
                onChange={(wordCount) => generator.setPolicy({ wordCount })}
              />
              <p className="text-sm text-text-muted">{COPY.passphraseHelp}</p>
            </>
          ) : (
            <>
              <OptionSlider
                id="password-length"
                label={COPY.length}
                value={generator.policy.length}
                min={MIN_LENGTH}
                max={MAX_LENGTH}
                testId="length-value"
                onChange={(length) => generator.setPolicy({ length })}
              />

              <fieldset>
                <legend className="mb-3 text-sm font-semibold text-text">{COPY.presets}</legend>
                <div className="flex flex-wrap gap-2">
                  {PRESET_IDS.map((id) => {
                    const active = activePreset === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        data-testid={`preset-${id}`}
                        aria-pressed={active}
                        onClick={() => generator.setPolicy({ ...POLICY_PRESETS[id] })}
                        className={`min-h-11 rounded-md px-3 text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                          active
                            ? "bg-brand font-semibold text-background-deep"
                            : "border border-white/[0.12] text-text-secondary hover:text-text"
                        }`}
                      >
                        {presetLabel(id)}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <fieldset>
                <legend className="mb-3 text-sm font-semibold text-text">{COPY.characters}</legend>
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
                      {id === "symbol" ? COPY.symbols : CHAR_CLASSES[id].label}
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
                {COPY.excludeAmbiguous}
              </label>

              <div className="grid gap-2 sm:grid-cols-[11rem_minmax(0,1fr)] sm:items-center">
                <label htmlFor="exclude-chars" className="text-sm font-semibold text-text">
                  {COPY.excludeCustom}
                </label>
                <input
                  id="exclude-chars"
                  data-testid="exclude-chars"
                  type="text"
                  inputMode="text"
                  autoComplete="off"
                  spellCheck={false}
                  value={generator.policy.excludeChars}
                  placeholder="@%"
                  aria-describedby="exclude-chars-hint"
                  onChange={(event) => generator.setPolicy({ excludeChars: event.target.value })}
                  className="h-11 w-full rounded-md border border-white/20 bg-background-deep px-3 font-mono text-sm text-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                />
                <p id="exclude-chars-hint" className="text-xs text-text-muted sm:col-start-2">
                  {COPY.excludeCustomHint}
                </p>
              </div>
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
            {COPY.passphrase}
          </label>
        </div>
      </div>
    </div>
  );
}

type OptionSliderProps = {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  testId: string;
  onChange: (value: number) => void;
};

function OptionSlider({ id, label, value, min, max, testId, onChange }: OptionSliderProps) {
  const [draft, setDraft] = useState<string | null>(null);
  const sliderRef = useRef<HTMLInputElement>(null);
  const gestureRef = useRef<SliderGesture | null>(null);
  const shown = draft ?? String(value);

  function applyValue(next: number) {
    if (next !== value) {
      onChange(next);
    }
  }

  function commit(raw: string) {
    const next = Number(raw);
    if (Number.isFinite(next)) {
      applyValue(next);
    }
    setDraft(null);
  }

  function restoreSlider(startValue: number) {
    const node = sliderRef.current;
    if (node) {
      node.value = String(startValue);
    }
  }

  function endGesture(event: PointerEvent<HTMLInputElement>) {
    const gesture = gestureRef.current;
    if (!gesture || gesture.pointerId !== event.pointerId) {
      return;
    }
    if (!gesture.dragging) {
      restoreSlider(gesture.startValue);
    }
    gestureRef.current = null;
  }

  return (
    <div className="grid grid-cols-[minmax(0,1fr)_4.75rem] items-center gap-x-3 gap-y-1 sm:grid-cols-[11rem_minmax(0,1fr)_4.75rem] sm:gap-x-4">
      <label htmlFor={id} className="text-sm font-semibold text-text">
        {label}
      </label>
      <input
        type="number"
        inputMode="numeric"
        data-testid={testId}
        min={min}
        max={max}
        value={shown}
        aria-label={`${label} value`}
        onFocus={() => setDraft(String(value))}
        onChange={(event) => {
          const raw = event.target.value;
          setDraft(raw);
          const next = Number(raw);
          if (Number.isFinite(next) && next >= min && next <= max) {
            applyValue(next);
          }
        }}
        onBlur={() => commit(shown)}
        className="col-start-2 row-start-1 h-11 w-full rounded-md border border-white/20 bg-background-deep text-center text-lg font-semibold tabular-nums text-text [appearance:textfield] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:col-start-3 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
      />
      <div className="col-span-2 sm:col-span-1 sm:col-start-2 sm:row-start-1">
        <input
          ref={sliderRef}
          id={id}
          type="range"
          min={min}
          max={max}
          value={value}
          aria-label={label}
          className="h-11 w-full touch-pan-y accent-brand"
          onPointerDown={(event) => {
            if (!isCoarsePointerType(event.pointerType)) {
              return;
            }
            gestureRef.current = {
              pointerId: event.pointerId,
              startX: event.clientX,
              startY: event.clientY,
              startValue: value,
              dragging: false,
            };
          }}
          onPointerMove={(event) => {
            const gesture = gestureRef.current;
            if (!gesture || gesture.pointerId !== event.pointerId || gesture.dragging) {
              return;
            }
            if (isHorizontalSliderDrag(event.clientX - gesture.startX, event.clientY - gesture.startY)) {
              gesture.dragging = true;
            }
          }}
          onPointerUp={endGesture}
          onPointerCancel={endGesture}
          onChange={(event) => {
            const next = Number(event.target.value);
            const gesture = gestureRef.current;
            if (gesture && !gesture.dragging) {
              restoreSlider(gesture.startValue);
              return;
            }
            applyValue(next);
          }}
        />
        <div className="flex justify-between text-xs tabular-nums text-text-muted">
          <span>{min}</span>
          <span>{max}</span>
        </div>
      </div>
    </div>
  );
}

type SecretActionsProps = {
  revealed: boolean;
  hideLabel: string;
  showLabel: string;
  regenerateLabel: string;
  copyLabel: string;
  copiedLabel: string;
  copied: boolean;
  copyDisabled?: boolean;
  copyRef?: Ref<HTMLButtonElement>;
  revealTestId?: string;
  onToggleReveal: () => void;
  onRegenerate: () => void;
  onCopy: () => void;
};

function SecretActions({
  revealed,
  hideLabel,
  showLabel,
  regenerateLabel,
  copyLabel,
  copiedLabel,
  copied,
  copyDisabled,
  copyRef,
  revealTestId,
  onToggleReveal,
  onRegenerate,
  onCopy,
}: SecretActionsProps) {
  return (
    <div className="flex shrink-0 items-center justify-end gap-1 border-t border-white/10 px-2 py-2 md:border-t-0 md:pr-3">
      <button
        type="button"
        data-testid={revealTestId}
        aria-pressed={revealed}
        aria-label={revealed ? hideLabel : showLabel}
        onClick={onToggleReveal}
        className={iconButtonClass}
      >
        {revealed ? <EyeOffIcon /> : <EyeIcon />}
      </button>
      <button type="button" aria-label={regenerateLabel} onClick={onRegenerate} className={iconButtonClass}>
        <RefreshIcon />
      </button>
      <button
        ref={copyRef}
        type="button"
        aria-label={copied ? copiedLabel : copyLabel}
        onClick={onCopy}
        disabled={copyDisabled}
        className={copyButtonClass}
      >
        {copied ? copiedLabel : copyLabel}
      </button>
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
