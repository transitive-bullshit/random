import type { Random } from '../random'
import { numberValidator } from '../validation'

export function uniformInt(random: Random, min?: number, max?: number) {
  if (max === undefined) {
    max = min === undefined ? 1 : min
    min = 0
  }

  min ??= 0

  numberValidator(min).isInt()
  numberValidator(max).isInt()

  // A negative `max` with the default `min` arrives with its bounds reversed.
  const lower = Math.min(min, max)
  const upper = Math.max(min, max)

  return () => {
    // Adding `lower` can round up to `upper + 1`.
    return Math.min(
      upper,
      Math.floor(random.next() * (upper - lower + 1) + lower)
    )
  }
}
