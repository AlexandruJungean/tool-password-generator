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

function isAbortError(error: unknown, signal?: AbortSignal): boolean {
  if (signal?.aborted) {
    return true;
  }
  return error instanceof Error && error.name === "AbortError";
}

const rangeInit = {
  referrerPolicy: "no-referrer" as const,
  credentials: "omit" as const,
};

/**
 * Prefer padded responses. A custom header trips CORS preflight; some
 * local / filtered browsers fail that even though a plain GET works.
 */
async function fetchPwnedRange(
  fetchImpl: typeof fetch,
  url: string,
  signal?: AbortSignal,
): Promise<Response> {
  try {
    const padded = await fetchImpl(url, {
      ...rangeInit,
      headers: { "Add-Padding": "true" },
      signal,
    });
    if (padded.ok) {
      return padded;
    }
  } catch (error) {
    if (isAbortError(error, signal)) {
      throw error;
    }
  }
  return fetchImpl(url, { ...rangeInit, signal });
}

export async function checkPwnedCount(
  secret: string,
  fetchImpl: typeof fetch = fetch,
  options: PwnedCheckOptions = {},
): Promise<number> {
  const hex = await sha1Hex(secret);
  const prefix = hashPrefix(hex);
  const response = await fetchPwnedRange(
    fetchImpl,
    `${HIBP_RANGE_URL}${prefix}`,
    options.signal,
  );
  if (!response.ok) {
    throw new Error("HIBP_UNAVAILABLE");
  }
  return appearancesInRange(await response.text(), hashSuffix(hex));
}
