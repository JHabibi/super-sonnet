// Renders the film to an MP4 with ffmpeg, or a few stills to PNG.
//   node lab/warlock-meteor/render.mjs out.mp4            the whole 20 s, 1920x1080, 30 fps
//   node lab/warlock-meteor/render.mjs out-dir --stills 3,8,12   PNGs at those seconds, for checking
import { spawn } from "node:child_process";
import { mkdirSync } from "node:fs";
import { createFilm, W, H, FPS, DURATION } from "./scene.mjs";

const [out = "star-of-the-pit.mp4", flag, list] = process.argv.slice(2);
const K = 6, OW = W * K, OH = H * K;
const big = Buffer.alloc(OW * OH * 4);

function upscale({ rgba, sx, sy }) {
  for (let y = 0; y < OH; y++) {
    const yy = Math.min(H - 1, Math.max(0, Math.floor(y / K) + sy)), row = y * OW * 4;
    for (let x = 0; x < OW; x++) {
      const xx = Math.min(W - 1, Math.max(0, Math.floor(x / K) + sx)), i = (yy * W + xx) * 4, j = row + x * 4;
      big[j] = rgba[i]; big[j + 1] = rgba[i + 1]; big[j + 2] = rgba[i + 2]; big[j + 3] = 255;
    }
  }
  return big;
}

function ff(args) {
  const p = spawn("ffmpeg", ["-loglevel", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgba", "-s", `${OW}x${OH}`, "-r", String(FPS), "-i", "-", ...args], { stdio: ["pipe", "inherit", "inherit"] });
  return p;
}
const write = (p, buf) => new Promise((res) => (p.stdin.write(buf) ? res() : p.stdin.once("drain", res)));
const close = (p) => new Promise((res) => { p.on("close", res); p.stdin.end(); });

const film = createFilm();
const dt = 1 / FPS, N = Math.round(DURATION * FPS);
if (flag === "--stills") {
  mkdirSync(out, { recursive: true });
  const times = list.split(",").map(Number).sort((a, b) => a - b);
  let n = 0;
  for (const s of times) {
    while (n < Math.round(s * FPS)) { film.step(dt); n++; }
    const p = ff(["-frames:v", "1", `${out}/t${s.toFixed(2)}.png`]);
    await write(p, upscale(film.render()));
    await close(p);
  }
} else {
  const p = ff(["-c:v", "libx264", "-preset", "slow", "-crf", "18", "-pix_fmt", "yuv420p", "-movflags", "+faststart", out]);
  for (let n = 0; n < N; n++) {
    film.step(dt);
    await write(p, upscale(film.render()));
  }
  await close(p);
}
