import { execFileSync } from 'node:child_process'
import { createRequire } from 'node:module'
import { expect, test } from 'vitest'

import * as source from './index'

// These tests use the built package. `pnpm test` builds it first.
const require = createRequire(import.meta.url)

test('CommonJS build exposes the same API as the source', () => {
  const cjs = require('../dist/index.cjs') as typeof source

  // Transpiled default imports rely on this marker.
  expect(cjs).toHaveProperty('__esModule', true)
  expect(Object.keys(cjs).toSorted()).toEqual(Object.keys(source).toSorted())
  expect(new cjs.Random('seed').next()).toBe(new source.Random('seed').next())
})

test('import and require share one instance in Node.js', () => {
  const script = `
    import { createRequire } from 'node:module'
    import random, { RNG } from 'random'
    const cjs = createRequire(import.meta.url)('random')
    console.log(cjs.default === random && cjs.RNG === RNG)
  `

  const output = execFileSync(
    process.execPath,
    ['--input-type=module', '--eval', script],
    { cwd: new URL('..', import.meta.url), encoding: 'utf8' }
  )

  expect(output.trim()).toBe('true')
})
