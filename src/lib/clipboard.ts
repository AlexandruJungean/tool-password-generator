const FALLBACK_STYLE = "position:fixed;left:-9999px;top:0;opacity:0";

function copyFromExistingNode(node: HTMLElement, value: string): boolean {
  if ((node.textContent ?? "") !== value) {
    return false;
  }
  const selection = window.getSelection();
  if (!selection) {
    return false;
  }
  const range = document.createRange();
  range.selectNodeContents(node);
  selection.removeAllRanges();
  selection.addRange(range);
  try {
    return document.execCommand("copy");
  } finally {
    selection.removeAllRanges();
  }
}

function copyWithFallback(value: string): boolean {
  const input = document.createElement("input");
  input.type = "text";
  input.value = value;
  input.readOnly = true;
  input.tabIndex = -1;
  input.setAttribute("aria-hidden", "true");
  input.setAttribute("autocomplete", "off");
  input.setAttribute("data-1p-ignore", "true");
  input.setAttribute("data-lpignore", "true");
  input.setAttribute("data-bwignore", "true");
  input.setAttribute("data-form-type", "other");
  input.style.cssText = FALLBACK_STYLE;
  document.body.appendChild(input);
  input.focus();
  input.select();
  let copied = false;
  try {
    copied = document.execCommand("copy");
  } finally {
    input.value = "";
    input.remove();
  }
  return copied;
}

export async function copyText(value: string, source?: HTMLElement | null): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    if (source && copyFromExistingNode(source, value)) {
      return true;
    }
    try {
      return copyWithFallback(value);
    } catch {
      return false;
    }
  }
}

/** Opt-in wipe. Prefers a read-back match so a later user copy is left alone. */
export async function clearClipboardIfStill(value: string): Promise<boolean> {
  try {
    const current = await navigator.clipboard.readText();
    if (current !== value) {
      return false;
    }
  } catch {
    /* read is often blocked; the opt-in still asks us to write empty */
  }
  try {
    await navigator.clipboard.writeText("");
    return true;
  } catch {
    return false;
  }
}

export const CLIPBOARD_CLEAR_MS = 30_000;
