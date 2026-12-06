# Scene preview

Plays the desktop scene (`hooks/scene.ts`) over a script of hook events, as the hooks module would draw it, and records it. Each Svg is stepped to the frame's time with `setCurrentTime`, so the video is exact. Chromium keeps a SMIL clock in every `svg` element, nested ones too, so each one is stepped.

```
bun script.ts           # writes draws.json
node shoot.js out.mp4   # or: node shoot.js stills <dir> 3 7.5 16
```

After changing how Clawd, an aura or an effect looks, bake the sheets again: `bun lab/bake/bake.ts` (writes `hooks/baked.ts`).
