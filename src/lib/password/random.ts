const MAX_UINT32 = 0x1_0000_0000;
const MAX_ATTEMPTS = 64;

function getCrypto(): Crypto {
  const cryptoApi = globalThis.crypto;
  if (!cryptoApi?.getRandomValues) {
    throw new Error("CSPRNG_UNAVAILABLE");
  }
  return cryptoApi;
}

/** Uniform integer in [0, max) using rejection sampling and CSPRNG bytes. */
export function randomIndex(max: number): number {
  if (!Number.isInteger(max) || max <= 0) {
    throw new Error("EMPTY_RANGE");
  }
  if (max === 1) {
    return 0;
  }
  const limit = Math.floor(MAX_UINT32 / max) * max;
  const view = new DataView(new ArrayBuffer(4));
  const bytes = new Uint8Array(view.buffer);
  const cryptoApi = getCrypto();
  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt += 1) {
    cryptoApi.getRandomValues(bytes);
    const value = view.getUint32(0);
    if (value < limit) {
      return value % max;
    }
  }
  throw new Error("RNG_EXHAUSTED");
}

export function pickChar(alphabet: string): string {
  if (alphabet.length === 0) {
    throw new Error("EMPTY_RANGE");
  }
  return alphabet[randomIndex(alphabet.length)] ?? "";
}

export function shuffleInPlace(items: string[]): void {
  for (let i = items.length - 1; i > 0; i -= 1) {
    const j = randomIndex(i + 1);
    const current = items[i];
    const swap = items[j];
    if (current === undefined || swap === undefined) {
      throw new Error("EMPTY_RANGE");
    }
    items[i] = swap;
    items[j] = current;
  }
}
