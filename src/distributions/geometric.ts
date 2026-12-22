import type { Random } from '../random'
import { numberValidator } from '../validation'

export function geometric(random: Random, p = 0.5) {
  numberValidator(p).greaterThan(0).lessThan(1)
  const invLogP = 1.0 / Math.log(1.0 - p)

  return () => {
    // `next()` can return 0, whose logarithm is infinite. Substitute half the
    // smallest nonzero 53-bit draw.
    const u = random.next() || 2 ** -54

    return Math.floor(1 + Math.log(u) * invLogP)
  }
}
