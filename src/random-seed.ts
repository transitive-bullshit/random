/**
 * Returns a seed for generators which are created without one.
 *
 * `crypto` isn't a global in Node.js 18, and `randomUUID` isn't available in
 * insecure browser contexts, so fall back to `Math.random`.
 */
export function randomSeed(): string {
  return (
    globalThis.crypto?.randomUUID?.() ?? `${Math.random()}-${Math.random()}`
  )
}
