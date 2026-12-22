import type { Random } from '../random'

/**
 * Returns the largest double strictly less than `value`.
 */
function nextDown(value: number): number {
  if (value === 0) {
    return -Number.MIN_VALUE
  }

  const view = new DataView(new ArrayBuffer(8))
  view.setFloat64(0, value)
  view.setBigInt64(0, view.getBigInt64(0) + (value > 0 ? -1n : 1n))
  return view.getFloat64(0)
}

export function uniform(random: Random, min?: number, max?: number) {
  if (max === undefined) {
    max = min === undefined ? 1 : min
    min = 0
  }

  min ??= 0

  return () => {
    const value = random.next() * (max - min) + min

    // Adding `min` can round to `max`, which is exclusive.
    if (min < max && value >= max) {
      return nextDown(max)
    }

    if (min > max && value <= max) {
      return -nextDown(-max)
    }

    return value
  }
}
