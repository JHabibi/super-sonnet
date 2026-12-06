# Mod preview

Renders the mod's real sprite (`hooks/sprite.ts` and `hooks/buds.ts`) with a stand-in surface, painting its boxes on a canvas the way the desktop app does, and replays a script of subagent hook events and an UltraCode switch. Nothing here is loaded by the mod.

```
../pixi-preview/node_modules/.bin/esbuild page.ts --bundle --format=iife --outfile=page.js
node shoot.js video buds.mp4
node shoot.js stills 2 5.5 13
```
