import { expect, test } from 'claude-code/testing'
import { createFrame, createFx, clearFrame } from '../vendor/pixelfx/src/core/index.js'
import * as poof from '../vendor/pixelfx/src/fx/spawn/poof.js'

test('pixelfx runs', async () => {
  const f = createFrame(64, 64)
  const fx = createFx(poof, { x: 32, y: 48 })
  for (let i = 0; i < 10; i++) { fx.update(1 / 30); clearFrame(f); fx.draw(f, 'front') }
  let lit = 0
  for (let i = 0; i < f.color.length; i++) if (f.color[i]) lit++
  expect(lit).toBeGreaterThan(0)
})
