import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { BLACK, WHITE, buildPalette, contrast, parse, toHex } from './palette.mjs'

test('known contrast ratios', () => {
  assert.equal(contrast(BLACK, WHITE), 21)
  assert.equal(contrast(WHITE, WHITE), 1)
})

test('brand-500 keeps 4.5:1 against white for light and dark colours', () => {
  for (const colour of ['#ffe066', '#ffffff', '#0f6f8c', '#123456', '#000000', '#0a7']) {
    const { base } = buildPalette(colour)
    assert.ok(contrast(base, WHITE) >= 4.5, `${colour} -> ${toHex(base)}`)
  }
})

test('parse and toHex round-trip', () => {
  assert.deepEqual(parse('#0f6f8c'), [15, 111, 140])
  assert.equal(toHex([15, 111, 140]), '#0f6f8c')
})

test('invalid input is refused', () => {
  for (const colour of ['', 'red', '#12345', '#gggggg']) {
    assert.throws(() => buildPalette(colour), /Usage:/)
  }
  const script = fileURLToPath(new URL('./palette.mjs', import.meta.url))
  assert.throws(() => execFileSync(process.execPath, [script, 'red'], { stdio: 'pipe' }))
})
