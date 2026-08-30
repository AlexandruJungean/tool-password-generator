export const HIBP_RANGE_URL = "https://api.pwnedpasswords.com/range/";

export async function sha1Hex(value: string): Promise<string> {
  const bytes = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest("SHA-1", bytes);
  return [...new Uint8Array(digest)]
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("")
    .toUpperCase();
}

export function hashPrefix(hex: string): string {
  return hex.slice(0, 5);
}

export function hashSuffix(hex: string): string {
  return hex.slice(5);
}

export function appearancesInRange(body: string, suffix: string): number {
  const wanted = suffix.toUpperCase();
  for (const line of body.split(/\r?\n/)) {
    const [candidate, rawCount] = line.split(":");
    if (candidate?.trim().toUpperCase() !== wanted) {
      continue;
    }
    const count = Number(rawCount);
    return Number.isFinite(count) && count > 0 ? count : 0;
  }
  return 0;
}

export type PwnedCheckOptions = {
  signal?: AbortSignal;
};

export async function checkPwnedCount(
  secret: string,
  fetchImpl: typeof fetch = fetch,
  options: PwnedCheckOptions = {},
): Promise<number> {
  const hex = await sha1Hex(secret);
  const prefix = hashPrefix(hex);
  const response = await fetchImpl(`${HIBP_RANGE_URL}${prefix}`, {
    headers: { "Add-Padding": "true" },
    referrerPolicy: "no-referrer",
    credentials: "omit",
    signal: options.signal,
  });
  if (!response.ok) {
    throw new Error("HIBP_UNAVAILABLE");
  }
  return appearancesInRange(await response.text(), hashSuffix(hex));
}
