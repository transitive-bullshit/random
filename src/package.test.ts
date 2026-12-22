import { createRequire } from 'node:module'
import { expect, test } from 'vitest'

import * as source from './index'

// Resolves the built package through its own `exports`. `pnpm test` builds first.
test('CommonJS build exposes the same API as the source', () => {
  const require = createRequire(import.meta.url)
  const cjs = require('random') as typeof source

  expect(require.resolve('random')).toMatch(/index\.cjs$/)
  // Transpiled default imports rely on this marker.
  expect(cjs).toHaveProperty('__esModule', true)
  expect(Object.keys(cjs).toSorted()).toEqual(Object.keys(source).toSorted())
  expect(new cjs.Random('seed').next()).toBe(new source.Random('seed').next())
})
