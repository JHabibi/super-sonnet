# Fades every Pixi.js sheet's frames to nothing toward their left, right and
# top edges, in an oval round Clawd's feet, so no frame's faint wash of light
# shows as a rectangle on the page. Run it on pixi.py's output, before bake.ts
# (once only: it thins what it is given).
#   python3 -I lab/bake/feather.py lab/bake/pixi.json && bun lab/bake/bake.ts
import base64, io, json, sys
import numpy as np
from PIL import Image

def mask(s, P=1):
    # An oval of light round Clawd's feet: whole near him, thinning out to
    # nothing before the frame's left, right and top edges.
    w, h, k = s['w'], s['h'], s['s']
    cx, gy = -s['ox'] * k, -s['oy'] * k  # Clawd's feet in the frame
    rx = max(1, min(cx, w - cx) - P)
    ry = max(1, gy - P)
    x = (np.arange(w) + 0.5 - cx) / rx
    y = np.minimum(0, np.arange(h) + 0.5 - gy) / ry
    r = np.sqrt(x[None, :] ** 2 + y[:, None] ** 2)
    u = np.clip((1 - r) / 0.45, 0, 1)
    return u * u * (3 - 2 * u)

path = sys.argv[1]
d = json.load(open(path))
for key, s in d.items():
    im = Image.open(io.BytesIO(base64.b64decode(s['png']))).convert('RGBA')
    a = np.asarray(im).astype(np.float32)
    m = mask(s)
    rows = a.shape[0] // s['h']
    a[..., 3] *= np.tile(m, (rows, s['cols']))
    out = Image.fromarray((a + 0.5).clip(0, 255).astype(np.uint8), 'RGBA')
    buf = io.BytesIO()
    back = key.startswith('pixi.behind')
    out.save(buf, 'WEBP', quality=62 if back else 70, alpha_quality=90 if back else 70, method=6)
    s['png'] = base64.b64encode(buf.getvalue()).decode()
    print(key.ljust(22), f"{len(s['png']) / 1024:.1f} KB")
json.dump(d, open(path, 'w'))
