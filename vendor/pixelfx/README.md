# pixelfx (vendored)

[pixelfx](https://github.com/patch-gg/pixelfx) by Patch: 244 pixel art effects (fire, lightning, explosions, auras,
UI pops and more), each one a small JS file with no dependencies.

- Source: https://github.com/patch-gg/pixelfx
- Version: 0.3.1, commit `5294518ce7c72e48b6100a744596e0acf57f2826`
- Copied: `src/` (the engine in `src/core`, the effects in `src/fx`), `LICENSE` and `NOTICE.md`, unchanged.
- Added by the mod: `.d.ts` files beside `src/core/index.js` and the effects `hooks/fx.ts` imports, typing only what the mod uses. Keep them when updating.
- Left out: the gallery, the Node tools that render sprite sheets, and the Claude Code skill.

## Why it's copied in and not an npm dependency

A Claude Code mod's hooks module can import only its own files, by relative path, and `claude-code`. The engine
refuses a bare `import ... from "pixelfx"` ("a hooks module imports its own files by relative path and
"claude-code", nothing else"), and `plugin install` clones the repository without running `npm install`. So the
library lives here, and the mod imports it by path.

## Using it in the mod

```ts
import { createFrame, clearFrame, createFx } from '../vendor/pixelfx/src/core/index.js'
import * as lightning from '../vendor/pixelfx/src/fx/lightning/lightning-strike.js'

const frame = createFrame(48, 48)                    // effect pixels
const fx = createFx(lightning, { x: 24, y: 44, palette: ['#102', '#215', '#39beff', '#cff', '#fff'] })

// on each tick of the sprite's clock
fx.update(dt)
clearFrame(frame)
fx.draw(frame, 'front')
// frame.color and frame.light now hold one packed 32-bit colour per pixel (0 is empty): turn each
// lit pixel into one of the translucent rectangles hooks/sprite.ts already draws.
```

`tests/pixelfx.test.ts` runs an effect inside the mod's test sandbox, which shows the vendored code loads where the
hooks module runs.

## Updating

```bash
git clone --depth 1 https://github.com/patch-gg/pixelfx /tmp/pixelfx
rm -rf vendor/pixelfx/src && cp -r /tmp/pixelfx/src vendor/pixelfx/
cp /tmp/pixelfx/LICENSE /tmp/pixelfx/NOTICE.md vendor/pixelfx/
git -C /tmp/pixelfx rev-parse HEAD   # put this commit in the list above
```

Read the diff before committing: this is third-party code that runs inside the mod.
