# Star of the Pit

A 20-second pixel-art short made with pixelfx (`vendor/pixelfx`): a hooded warlock calls a green star out of a sigil,
it comes down as a meteor on a line of skeletons, and imps pour out of the crater to finish them.

The warlock, imps, skeletons and backdrop are drawn in `scene.mjs` with pixelfx's painter. The spell, meteor, rift,
fireballs, hit sparks and death poofs are stock pixelfx effects recoloured green.

```bash
node lab/warlock-meteor/render.mjs star-of-the-pit.mp4          # 1920x1080, 30 fps, needs ffmpeg
node lab/warlock-meteor/render.mjs stills/ --stills 3,8.2,12    # PNGs at those seconds
```

The world is 320x180 pixels scaled 6x. The fight is a small seeded simulation, so every render comes out the same.
