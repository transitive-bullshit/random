import seedrandom from 'seedrandom'
import { assert, expect, test } from 'vitest'

import random, { Random } from '../random'

test('random.poisson() produces numbers', () => {
  const r = random.clone(seedrandom('ZDJjM2IyNmFlNmVjNWQwMGZkMmY1Y2Nk'))
  const d = r.poisson()

  for (let i = 0; i < 10_000; ++i) {
    const v = d()
    assert.equal(typeof v, 'number')
  }
})

test('random.poisson() invalid negative n input', () => {
  const r = random.clone(seedrandom('ZDJjM2IyNmFlNmVjNWQwMGZkMmY1Y2Nk'))
  assert.throws(() => r.poisson(-1), 'Expected number to be positive, got -1')
})

test('random.poisson() terminates for the largest draw', () => {
  let draws = 0

  const r = new Random(() => {
    draws++
    return 1 - 2 ** -53
  })

  for (let i = 1; i < 1000; ++i) {
    const v = r.poisson(i / 100)()
    assert.isTrue(Number.isInteger(v) && v < 100)
  }

  expect(r.poisson(0.294)()).toBeLessThan(50)
  expect(draws).toBe(1000)
})
