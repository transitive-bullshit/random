// Smoke tests for the built package, run with plain `node --test` because the
// dev toolchain doesn't support every Node.js version that the package does.
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import test from 'node:test'

import * as esm from 'random'

const cjs = createRequire(import.meta.url)('random')

for (const [format, lib] of [
  ['import', esm],
  ['require', cjs]
]) {
  test(`${format}: default instance`, () => {
    const value = lib.default.float()
    assert.ok(value >= 0 && value < 1)
    assert.equal(typeof lib.default.normal()(), 'number')
  })

  test(`${format}: seeded instances are deterministic`, () => {
    const a = new lib.Random('seed')
    const b = new lib.Random('seed')
    assert.equal(a.next(), b.next())
  })

  for (const name of ['ARC4RNG', 'XOR128RNG', 'Xoshiro128StarStarRNG']) {
    test(`${format}: ${name} without a seed`, () => {
      const a = new lib[name]()
      const b = new lib[name]()
      assert.notEqual(a.next(), b.next())
    })
  }
}

test('import and require expose the same API and sequences', () => {
  for (const key of Object.keys(esm)) {
    assert.ok(key in cjs, `missing CommonJS export: ${key}`)
  }

  assert.equal(new esm.Random('seed').next(), new cjs.Random('seed').next())
})
