# Turns the Pixi.js frames from lab/pixi-preview/shoot-bake.js into WebP
# sprite sheets for bake.ts: light over black taken back out as colour and
# alpha, each loop's end blended into its start, cropped and laid in a grid.
#   python3 -I lab/bake/pixi.py <frames dir> lab/bake/pixi.json
import base64, io, json, os, sys
import numpy as np
from PIL import Image

SRC, OUT = sys.argv[1], sys.argv[2]
# The frames have 6 pixels to a Clawd pixel; a sheet has 6 / scale: the soft
# aura 1.5, the sparks and lightning 2.
SCALES = {'back': 4, 'front': 3, 'up': 3}
CX, GROUND = 20 / 0.6, 14 / 0.3  # Clawd's feet in the frames, in Clawd pixels
N = 64  # frames in a loop
FPS = 25

def load(path, scale):
    im = Image.open(path).convert('RGB')
    im = im.resize((im.width // scale, im.height // scale), Image.LANCZOS)
    return np.asarray(im).astype(np.float32) / 255

def vignette(h, w):
    # The light thins out toward the frame's edges, so no wash stops at a line.
    def ramp(n, lo, hi):
        x = np.arange(n) + 0.5
        u = np.clip(np.minimum((x - lo) / max(1, hi - lo), 1), 0, 1)
        return u * u * (3 - 2 * u)
    m = 0.4
    xs = ramp(w, 0, w * m) * ramp(w, 0, w * m)[::-1]
    # and is gone 18 Clawd pixels either side of him, inside the scene's box.
    k = w / (CX * 2)  # frame pixels to a Clawd pixel
    d = np.abs(np.arange(w) + 0.5 - CX * k) / k
    u = np.clip((18 - d) / 11, 0, 1)
    xs = xs * u * u * (3 - 2 * u)
    ys = ramp(h, 0, h * m)
    return (ys[:, None] * xs[None, :])[..., None]

def unblend(rgb):
    # Light added over black: alpha is the brightest channel.
    a = rgb.max(axis=2, keepdims=True)
    c = np.where(a > 1e-4, rgb / np.maximum(a, 1e-4), 0)
    return np.concatenate([c, a], axis=2)

def sheet(frames, fps, q, s, aq):
    a = np.stack([f[..., 3] for f in frames]).max(axis=0)
    ys, xs = np.where(a > 3 / 255)
    y0, y1, x0, x1 = int(ys.min()), int(ys.max()) + 1, int(xs.min()), int(xs.max()) + 1
    # A clear pixel round each frame, so smooth scaling never reads its neighbour.
    P = 1
    w, h = x1 - x0 + 2 * P, y1 - y0 + 2 * P
    cols = max(1, min(len(frames), 4000 // w))
    rows = (len(frames) + cols - 1) // cols
    out = np.zeros((rows * h, cols * w, 4), np.float32)
    for i, f in enumerate(frames):
        r, c = divmod(i, cols)
        out[r * h + P:(r + 1) * h - P, c * w + P:(c + 1) * w - P] = f[y0:y1, x0:x1]
    x0 -= P
    y0 -= P
    im = Image.fromarray((np.clip(out, 0, 1) * 255 + 0.5).astype(np.uint8), 'RGBA')
    buf = io.BytesIO()
    im.save(buf, 'WEBP', quality=q, alpha_quality=aq, method=6)
    return {'png': base64.b64encode(buf.getvalue()).decode(), 'mime': 'webp', 'smooth': True,
            'n': len(frames), 'cols': cols, 'w': int(w), 'h': int(h),
            'ox': float(x0 / s - CX), 'oy': float(y0 / s - GROUND), 's': s, 'fps': fps}

out = {}
for name in sorted(os.listdir(SRC)):
    d = os.path.join(SRC, name)
    if not os.path.isdir(d):
        continue
    files = sorted(os.listdir(d))
    kind, level = name.split('.')
    scale = SCALES[kind]
    raw = [load(os.path.join(d, f), scale) for f in files]
    if name.startswith('up.'):
        frames = [unblend(f) for f in raw]
    else:
        # Frame i of the loop: the frame a loop later, blended toward frame i.
        frames = [unblend(raw[N + i] * (1 - i / N) + raw[i] * (i / N)) for i in range(N)]
        if kind == 'back':
            v = vignette(*frames[0].shape[:2])
            for f in frames:
                f[..., 3:] *= v
    key = {'back': f'pixi.behind.{level}', 'front': f'pixi.front.{level}', 'up': f'pixi.up.{level}'}[kind]
    if max(f[..., 3].max() for f in frames) < 3 / 255:
        continue
    out[key] = sheet(frames, FPS, 62 if kind == 'back' else 70, 6 / scale, 90 if kind == 'back' else 70)
    print(key.ljust(22), len(frames), out[key]['w'], 'x', out[key]['h'], f"{len(out[key]['png']) / 1024:.1f} KB")
json.dump(out, open(OUT, 'w'))
