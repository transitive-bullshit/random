import seedrandom from 'seedrandom'
import { assert, expect, test } from 'vitest'

import random from '../random'

test('random.pareto() produces numbers', () => {
  const r = random.clone(seedrandom('ZDJjM2IyNmFlNmVjNWQwMGZkMmY1Y2Nk'))
  const d = r.pareto()

  for (let i = 0; i < 10_000; ++i) {
    const v = d()
    assert.equal(typeof v, 'number')
  }
})

test('random.pareto() invalid negative n input', () => {
  const r = random.clone(seedrandom('ZDJjM2IyNmFlNmVjNWQwMGZkMmY1Y2Nk'))

  assert.throws(
    () => r.pareto(-1),
    'Expected number to be greater than 0, got -1'
  )
})

test('random.pareto() rejects alpha = 0', () => {
  expect(() => random.pareto(0)).toThrow(
    'Expected number to be greater than 0, got 0'
  )
})
