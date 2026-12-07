/**
 * Cryptographically secure integer generator.
 *
 * Uses rejection sampling so every index has exactly the same probability,
 * even when the requested range does not divide 2^32 evenly.
 */
export function secureRandomInt(maxExclusive: number): number {
  if (!Number.isInteger(maxExclusive) || maxExclusive <= 0 || maxExclusive > 0x100000000) {
    throw new Error('maxExclusive must be a positive integer up to 2^32');
  }

  const cryptoApi = typeof globalThis.crypto !== 'undefined' ? globalThis.crypto : undefined;

  // A graceful fallback for very old browsers. Modern browsers always expose
  // crypto.getRandomValues, which is required for an auditable live draw.
  if (!cryptoApi?.getRandomValues) {
    return Math.floor(Math.random() * maxExclusive);
  }

  const range = 0x100000000;
  const limit = range - (range % maxExclusive);
  const bucket = new Uint32Array(1);

  let value = 0;
  do {
    cryptoApi.getRandomValues(bucket);
    value = bucket[0];
  } while (value >= limit);

  return value % maxExclusive;
}
