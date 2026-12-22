import seedrandom from 'seedrandom'
import { assert, expect, test } from 'vitest'

import random, { Random } from '../random'

type distFn = () => number

/**
 * @param d Distribution function
 * @returns Mean of d
 */
export const calcMean = (d: distFn) => {
  const n = 10_000
  let sum = 0

  for (let i = 0; i < n; ++i) {
    const v = d()
    sum += v
  }

  return sum / n
}

test('random.uniformInt() with seedrandom has mean 0.5', () => {
  const r = random.clone(seedrandom('MzUyYjZjZmM4YWI5NzEwNDliZGRmOTE3'))
  const d = r.uniformInt()
  const mean = calcMean(d)
  assert.closeTo(mean, 0.5, 0.05)
})

test('random.uniformInt(max) maps deterministic source endpoints exactly', () => {
  expect(new Random(() => 0).uniformInt(42)()).toBe(0)
  expect(new Random(() => 1 - 2 ** -53).uniformInt(42)()).toBe(42)
})

test('random.uniformInt(max) has mean max / 2', () => {
  const r = random.clone(seedrandom('NjcwNjY0MDdiNTEzMmE4Y2I0ZWYxYzNl'))
  const d = r.uniformInt(0, 42)
  const mean = calcMean(d)
  assert.closeTo(mean, 21, 0.5)
})

test('random.uniformInt(min, max) has mean (min + max) / 2', () => {
  const r = random.clone(seedrandom('M2M2ZGFiZDdkOGUzMjkwOTM1MzQwMWRm'))
  const d = r.uniformInt(10, 42)
  const mean = calcMean(d)
  assert.closeTo(mean, 26, 0.5)
})

test('random.uniformInt(min, max) with large max', () => {
  const r = random.clone(seedrandom('YjQ2MGJiNDM3OWQ2YzUzNzA1MDdmMmQ0'))
  const min = 0
  const max = 14_206_147_658

  for (let i = 0; i < 100_000; ++i) {
    const d = r.int(min, max)
    assert.isTrue(d >= min)
    assert.isTrue(d <= max)
    assert.isTrue(Math.floor(d) === d)
  }
})

test('random.uniformInt(min, max) with non valid input', () => {
  const r = random.clone(seedrandom('ZDJjM2IyNmFlNmVjNWQwMGZkMmY1Y2Nk'))

  assert.throws(
    () => r.uniformInt(10.1, 42.1),
    'Expected number to be an integer, got 10.1'
  )
})

test.each([
  [1, 1],
  [5, 10],
  [-10, -5],
  [1_700_000_000_000, 1_700_000_000_000]
])('random.uniformInt(%s, %s) never rounds past max', (min, max) => {
  expect(new Random(() => 1 - 2 ** -53).uniformInt(min, max)()).toBe(max)
})

test('random.uniformInt(max) with negative max includes both bounds', () => {
  expect(new Random(() => 0).uniformInt(-5)()).toBe(-5)
  expect(new Random(() => 1 - 2 ** -53).uniformInt(-5)()).toBe(0)
})

test('random.uniformInt(min, max) is unbiased for large bounds', () => {
  const min = 2 ** 52
  const at = (u: number) => new Random(() => u).uniformInt(min, min + 1)()

  expect([0, 0.25, 0.49, 0.5, 0.75].map((u) => at(u) - min)).toEqual([
    0, 0, 0, 1, 1
  ])
})
