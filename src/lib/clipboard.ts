function copyWithFallback(value: string): boolean {
  const textarea = document.createElement("textarea");
  textarea.value = value;
  textarea.setAttribute("readonly", "");
  textarea.setAttribute("aria-hidden", "true");
  textarea.setAttribute("autocomplete", "off");
  textarea.setAttribute("data-1p-ignore", "true");
  textarea.setAttribute("data-lpignore", "true");
  textarea.setAttribute("data-bwignore", "true");
  textarea.setAttribute("data-form-type", "other");
  textarea.style.position = "fixed";
  textarea.style.left = "-9999px";
  document.body.appendChild(textarea);
  textarea.select();
  let copied = false;
  try {
    copied = document.execCommand("copy");
  } finally {
    textarea.value = "";
    textarea.remove();
  }
  return copied;
}

export async function copyText(value: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    try {
      return copyWithFallback(value);
    } catch {
      return false;
    }
  }
}
