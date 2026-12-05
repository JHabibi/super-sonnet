// "Star of the Pit": a warlock calls a green star down on a column of skeletons, and imps pour out of the crater
// to finish the job. Everything is drawn with pixelfx (vendor/pixelfx): its painter for the characters and
// backdrop, its effects for the spell, the meteor, the rift, the fireballs, the hits and the deaths.

import { createFrame, createFx, painterFor, composite, Rng, hex, mix, rand, clamp, smooth, TAU } from "../../vendor/pixelfx/src/core/index.js";
import * as circleFx from "../../vendor/pixelfx/src/fx/arcane/magic-circle-cast.js";
import * as chargeFx from "../../vendor/pixelfx/src/fx/arcane/spell-charge.js";
import * as sigilFx from "../../vendor/pixelfx/src/fx/shadow/hex-sigil.js";
import * as meteorFx from "../../vendor/pixelfx/src/fx/fire/meteor.js";
import * as riftFx from "../../vendor/pixelfx/src/fx/spawn/spawn-portal.js";
import * as fireballFx from "../../vendor/pixelfx/src/fx/fire/fireball.js";
import * as sparkFx from "../../vendor/pixelfx/src/fx/impacts/hit-spark.js";
import * as poofFx from "../../vendor/pixelfx/src/fx/spawn/poof.js";

export const W = 320, H = 180, FPS = 30, DURATION = 20;
const GROUND = 156;

// ---- palettes
const GREEN = ["#020d06", "#06260f", "#0b4a1c", "#137a28", "#2fb834", "#79ec4e", "#c8ff8f", "#ffffff"];
const GREEN9 = ["#03140a", "#073318", "#0d5a22", "#16862b", "#2fb834", "#5fe048", "#a6f86d", "#e1ffc0", "#ffffff"];
const BONE = ["#1c1a22", "#4a4552", "#8a8494", "#c9c2b0", "#ece6d2", "#ffffff"];
const G = (s) => hex(s);
const EYE = G("#a6ff6a"), GLOW = G("#3fe04a");

// ---- the warlock (facing right). Arms and staff are drawn on top as lines so they can pose.
const WARLOCK = [
  "......kkkk",
  ".....kHHHHk",
  "....kHHHHHHk",
  "...kHHHHHHHHk",
  "...kHHHHhhhhk",
  "...kHHHhhehek",
  "...kHHHhhhhhk",
  "...kHHHHhhhk",
  "..kkHHHHHHkk",
  "..kRtHHHHtRk",
  ".kRRrtttttrRk",
  ".kRRrrrtrrrRk",
  ".kRRrrrtrrrRk",
  ".kRRrrrtrrrRk",
  ".kRRrrrtrrrRk",
  ".kRggggGggggk",
  ".kRRrrrtrrrRk",
  ".kRRrrrtrrrrRk",
  ".kRRrrrtrrrrRk",
  ".kRRrrrrtrrrRk",
  "kRRrrrrtrrrrRk",
  "kRRrrrrtrrrrrRk",
  "kRRrrrrtrrrrrRk",
  "kRRrrrrrtrrrrRk",
  "kRRrrrrrtrrrrRRk",
  "kRRrrrrrtrrrrrRk",
  "kRRrrrrrtrrrrrRk",
  "kRRrrrrrrtrrrrRk",
  "kRRrrrrrrtrrrrRRk",
  "kRRrrrrrrtrrrrrRk",
  "kRRrrrrrrrtrrrrRk",
  "ktRtrtrtrtrtrtrtk",
  "kttttttttttttttttk",
  ".kkkkkkkkkkkkkkkk",
];
const WARLOCK_PAL = {
  k: "#0a0710", H: "#2c1840", h: "#07040b", e: "#a6ff6a", R: "#24123a", r: "#3d2160", t: "#c9b98a", g: "#4a3a24", G: "#62ff4a",
};
const SLEEVE = G("#2c1648"), SLEEVE_D = G("#170b26"), HAND = G("#8ea98a"), STAFF = G("#4a3020"), STAFF_L = G("#7a5232"), SKULL = G("#d9d0b0");

// ---- the imps (facing right)
const IMP_RUN = [
  [
    "..k....k...",
    "..kk..kk...",
    "..kbbbbbk..",
    ".kbbbbbbbk.",
    ".kbbbbebek.",
    ".kbbbbbbbk.",
    "..kbbwwwk..",
    "t.kbbBbbk..",
    ".tkbBBBbk..",
    "..kbbbbbk..",
    "..kbk.kbk..",
    "..kk...kk..",
  ],
  [
    "..k....k...",
    "..kk..kk...",
    "..kbbbbbk..",
    ".kbbbbbbbk.",
    ".kbbbbebek.",
    ".kbbbbbbbk.",
    "..kbbwwwk..",
    ".tkbbBbbk..",
    "t.kbBBBbk..",
    "..kbbbbbk..",
    "...kbkbk...",
    "...kk.kk...",
  ],
];
const IMP_ATTACK = [
  "..k....k...",
  "..kk..kk...",
  "..kbbbbbk..",
  ".kbbbbbbbk.",
  ".kbbbbebek.",
  ".kbbbbbbbk.",
  "..kbbwwwwck",
  "t.kbbBbbkc.",
  ".tkbBBBbk..",
  "..kbbbbbk..",
  "..kbk.kbk..",
  "..kk...kk..",
];
const IMP_CHEER = [
  "ck.....k.c",
  ".ckk..kkc.",
  "..kbbbbbk.",
  ".kbbbbbbbk",
  ".kbbebbebk",
  ".kbbbbbbbk",
  "..kbwwwbk.",
  "t.kbbBbbk.",
  ".tkbBBBbk.",
  "..kbbbbbk.",
  "..kbk.kbk.",
  "..kk...kk.",
];
const IMP_PAL = { k: "#16070b", b: "#b03c24", B: "#e8904a", e: "#b8ff6a", w: "#f2ead0", t: "#3a1410", c: "#2a1210" };

// ---- the skeletons (drawn facing right, flipped to face left)
const SKEL = [
  [
    "...kkkkk...",
    "..kbbbbbk..",
    ".kbbbbbbbk.",
    ".kbbbkEbEk.",
    ".kbbbbbbbk.",
    "..kbbkkbk..",
    "...kbtbtk..",
    "....kbk....",
    "..kkbbbkk..",
    ".kbkbkbkbk.",
    ".kbkbbbkbk.",
    "..kkbkbkk..",
    "...kbbbk...",
    "....kbk....",
    "...kbbbk...",
    "..kbbbbbk..",
    "..kbk.kbk..",
    "..kb...bk..",
    "..kb...bk..",
    "..kb...bk..",
    ".kbb..kbb..",
    ".kkk..kkk..",
  ],
];
SKEL.push(SKEL[0].slice(0, 16).concat(["..kbk.kbk..", "..kb..kb...", "...kb.kb...", "...kb.bk...", "..kbbkbb...", "..kkkkkk..."]));
const SKEL_PAL = { k: "#121018", b: "#d6cdb0", E: "#7fd8ff", t: "#f4efdc" };
const RUST = G("#7a4a2a"), RUST_L = G("#a8683a"), RUST_D = G("#3e2416"), SPEAR = G("#5a4632"), STEEL = G("#b8c0cc");

// ---- the backdrop: a green-tinged night, two ridges of crags, cracked dark earth
function buildBackdrop() {
  const out = new Uint32Array(W * H);
  const top = G("#05040b"), mid = G("#100d22"), low = G("#2a2142"), haze = G("#1f3a2c");
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  const ridge = (x, seed, base, amp) => base - amp * (0.55 * Math.abs(Math.sin(x * 0.013 + seed)) + 0.3 * Math.abs(Math.sin(x * 0.041 + seed * 2)) + 0.15 * rand(Math.floor(x / 3), seed));
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const d = BAYER[((y & 3) << 2) | (x & 3)] / 16;
      const t = y / GROUND;
      let c = t < 0.5 ? mix(top, mid, Math.min(1, Math.floor((t * 2) * 6 + d) / 6)) : mix(mid, low, Math.min(1, Math.floor(((t - 0.5) * 2) * 6 + d) / 6));
      // a faint green haze over the horizon
      if (y > GROUND - 50) c = mix(c, haze, Math.min(1, Math.floor(((y - (GROUND - 50)) / 50) * 4 + d) / 4) * 0.6);
      const r = rand(x, y, 31);
      if (y < GROUND - 40 && r > 0.994) c = mix(c, G("#cfe8d8"), 0.3 + (r - 0.996) * 150);
      // far ridge, near ridge
      if (y > ridge(x * 1.5, 1.7, GROUND - 14, 34)) c = y === Math.ceil(ridge(x * 1.5, 1.7, GROUND - 14, 34)) ? G("#2a2640") : G("#191528");
      if (y > ridge(x * 1.5 + 900, 4.1, GROUND - 2, 18)) c = G("#0c0a14");
      if (y >= GROUND) {
        const gy = y - GROUND, n = rand(x >> 1, gy >> 1, 7);
        c = gy === 0 ? G("#3a3346") : gy < 3 ? G("#262033") : n > 0.9 ? G("#1e1929") : G("#17131f");
        // cracks
        if (rand(Math.floor((x + gy * 3) / 7), 11) > 0.93 && (x + gy) % 7 === 0) c = G("#0b0910");
      }
      out[y * W + x] = c;
    }
  // a sickly moon behind the haze
  for (let y = 10; y < 44; y++)
    for (let x = 250; x < 284; x++) {
      const dx = x - 267, dy = y - 27, d = Math.hypot(dx, dy);
      if (d < 13) {
        const sh = Math.hypot(dx + 5, dy - 3) < 11.5 ? 0.0 : 1;
        const base = mix(G("#c8e8b0"), G("#8fbf88"), rand(x >> 2, y >> 2, 3) * 0.4);
        out[y * W + x] = sh ? base : mix(base, out[y * W + x], 0.7);
      }
    }
  return out;
}

// ---- small helpers
const lerp = (a, b, u) => a + (b - a) * u;
const seg = (t, a, b) => clamp((t - a) / (b - a));
const easeOut = (u) => 1 - (1 - u) * (1 - u);
const sm = (u) => u * u * (3 - 2 * u);

// ---- timeline (seconds)
const T = {
  castStart: 2.2,
  circle: 2.4,
  sigil: 3.4,
  point: 6.2,
  meteor: 7.5, // the meteor effect starts here; it lands 0.62 s later
  impact: 8.12,
  rift: 8.85,
  fight: 10.9,
  cheer: 16.8,
  title: 17.6,
};
const CRATER = 170, WX = 40; // impact x, warlock x
const STAR = [CRATER - 112, GROUND - 142], SIGIL = [WX + 30, GROUND - 46]; // where the meteor starts; the sigil's center

// ---- the cast: effects in the world
function makeShow() {
  const fx = [];
  const add = (t, mod, o, until) => fx.push({ t, mod, o, until, inst: null });
  add(T.circle, circleFx, { x: WX, y: GROUND, palette: GREEN, light: 1 });
  add(T.castStart + 0.4, chargeFx, { x: 0, y: 0, palette: GREEN, light: 0.9, hand: true }, T.point);
  add(T.sigil, sigilFx, { x: SIGIL[0], y: SIGIL[1] + 50, palette: GREEN, light: 1 });
  add(T.meteor, meteorFx, { x: CRATER, y: GROUND, palette: GREEN9, stone: "#2b3a2e", rock: ["#070a08", "#141c16", "#24302a", "#3a4a40"], light: 1.2 });
  add(T.rift, riftFx, { x: CRATER, y: GROUND, palette: GREEN, width: 26 });
  return fx;
}

// ---- the fight: a small fixed-step simulation, seeded so every render is the same
function makeBattle() {
  const R = new Rng(42);
  const skels = [0, 1, 2, 3, 4].map((i) => ({
    i, x: 336 + i * 20 + (i % 2) * 5, home: 236 + i * 16 + (i % 2) * 3, y: 0, hp: [5, 6, 5, 7, 6][i], dead: false, deathT: 0, flash: 0, push: 0, stabT: 1 + i * 0.37, stab: 0, bob: i * 0.7, z: i % 2,
  }));
  const imps = Array.from({ length: 9 }, (_, i) => ({
    i, born: T.rift + 0.55 + i * 0.17, x: CRATER, y: 0, vx: 0, vy: 0, alive: false, ranged: i % 3 === 1, cool: R.range(0.2, 0.8), target: null, tumble: 0, attackT: 0, face: 1, hop: R.range(0, 6), z: i % 2,
    land: CRATER + (i - 4) * 9 + R.range(-3, 3),
  }));
  const shots = [];
  return { R, skels, imps, shots, events: [], bones: [] };
}

function stepBattle(B, t, dt, spawnFx, shake) {
  const { R, skels, imps, shots } = B;
  // skeletons march in, flinch at the impact, then hold their line
  for (const s of skels) {
    s.flash = Math.max(0, s.flash - dt);
    s.stab = Math.max(0, s.stab - dt);
    if (s.dead) continue;
    if (t > 0.3 && t < T.impact) s.x = Math.max(s.home, s.x - 22 * dt);
    else if (t >= T.impact && t < T.impact + dt * 1.5) s.push = 70 - s.i * 6;
    if (s.push > 0) {
      s.x += s.push * dt;
      s.push = Math.max(0, s.push - 140 * dt);
    } else if (t > T.impact + 1 && s.x > s.home - (t > T.fight ? 8 : 0)) s.x -= 16 * dt;
    // stab at an imp in reach
    s.stabT -= dt;
    const near = imps.find((m) => m.alive && !m.tumble && Math.abs(m.x - s.x) < 18 && m.y > -6);
    if (near && s.stabT <= 0 && t > T.fight) {
      s.stabT = 1.3 + R.range(0, 0.6);
      s.stab = 0.25;
      near.tumble = 0.9;
      near.vx = -110 - R.range(0, 40);
      near.vy = -120;
      spawnFx(sparkFx, { x: near.x + 4, y: GROUND, height: 6, flip: true, palette: ["#2a2a36", "#6c7080", "#a8b0c0", "#d8e0ea", "#f0f4ff", "#ffffff", "#ffffff"], seed: R.int(1, 99) });
    }
  }
  const living = skels.filter((s) => !s.dead);
  const hurt = (s, n, fromX) => {
    if (s.dead) return;
    s.hp -= n;
    s.flash = 0.08;
    s.push = Math.max(s.push, 14);
    if (s.hp <= 0) {
      s.dead = true;
      s.deathT = t;
      spawnFx(poofFx, { x: s.x, y: GROUND, palette: BONE, stars: ["#3fe04a", "#a6ff6a", "#ffffff"], seed: R.int(1, 99) });
      shake(0.25, 2);
      for (let k = 0; k < 9; k++) B.bones.push({ x: s.x + R.range(-4, 4), y: -R.range(4, 20), vx: R.range(-60, 90), vy: -R.range(60, 160), r: R.range(0, TAU), w: R.range(-12, 12), age: 0, long: R.next() < 0.5 });
    }
  };
  // imps
  for (const m of imps) {
    if (!m.alive) {
      if (t >= m.born) {
        m.alive = true;
        m.y = -4;
        m.vx = (m.land - CRATER) * 1.6;
        m.vy = -190 - R.range(0, 50);
        spawnFx(poofFx, { x: CRATER + R.range(-6, 6), y: GROUND - 2, palette: GREEN.slice(1), stars: ["#79ec4e", "#c8ff8f", "#ffffff"], seed: R.int(1, 99), light: 0.6 });
      }
      continue;
    }
    m.hop += dt * 10;
    const airborne = m.y < 0 || m.vy < 0;
    if (airborne) {
      m.vy += 520 * dt;
      m.x += m.vx * dt;
      m.y += m.vy * dt;
      if (m.y >= 0) { m.y = 0; m.vy = 0; m.vx = 0; }
    }
    if (m.tumble > 0) { m.tumble = Math.max(0, m.tumble - dt); continue; }
    if (airborne) continue;
    if (t < T.fight) { m.face = 1; continue; }
    if (t >= T.cheer || !living.length) {
      // run back toward the warlock and caper about
      const tx = WX + 22 + m.i * 11;
      if (Math.abs(m.x - tx) > 3) { m.face = Math.sign(tx - m.x); m.x += m.face * 70 * dt; }
      else { m.face = 1; if (R.next() < 0.04) m.vy = -110; }
      continue;
    }
    if (!m.target || m.target.dead) m.target = living[(m.i + (m.ranged ? 2 : 0)) % living.length];
    const s = m.target, want = m.ranged ? s.x - 40 - (m.i % 3) * 7 : s.x - 9 - (m.i % 2) * 4;
    if (Math.abs(m.x - want) > 3) {
      m.face = Math.sign(want - m.x);
      m.x += m.face * (m.ranged ? 62 : 84) * dt;
      // the odd leap while charging
      if (!m.ranged && R.next() < 0.015) m.vy = -130;
      m.attackT = 0;
      continue;
    }
    m.face = 1;
    m.cool -= dt;
    if (m.cool > 0) continue;
    m.attackT = 0.22;
    if (m.ranged) {
      m.cool = 0.9 + R.range(0, 0.4);
      shots.push({ x: m.x + 6, y: -7, target: s, fx: createFx(fireballFx, { x: m.x + 6, y: GROUND - 7, palette: GREEN9, radius: 2, seed: R.int(1, 99), light: 0.8 }) });
    } else {
      m.cool = 0.45 + R.range(0, 0.35);
      spawnFx(sparkFx, { x: s.x - 4, y: GROUND, height: 8 + R.range(0, 8), palette: GREEN.slice(1), seed: R.int(1, 99), light: 0.8 });
      hurt(s, 1, m.x);
      if (R.next() < 0.3) { m.vy = -90; m.vx = -30; }
    }
  }
  for (const m of imps) m.attackT = Math.max(0, m.attackT - dt);
  // fireballs fly flat at their target
  for (const sh of shots) {
    if (sh.done) continue;
    sh.x += 210 * dt;
    sh.fx.options.x = sh.x;
    sh.fx.update(dt);
    if (sh.x >= sh.target.x - 4 || sh.target.dead) {
      sh.done = true;
      spawnFx(sparkFx, { x: sh.x, y: GROUND, height: 7, palette: GREEN.slice(1), seed: R.int(1, 99), light: 1 });
      if (!sh.target.dead) hurt(sh.target, 2, sh.x);
    }
  }
  // bones fly and settle
  for (const b of B.bones) {
    b.age += dt;
    if (b.y < 0 || b.vy < 0) {
      b.vy += 420 * dt;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.r += b.w * dt;
      if (b.y >= 0) { b.y = 0; b.vy = b.vy > 120 ? -b.vy * 0.3 : 0; b.vx *= 0.4; b.w *= 0.3; }
    }
  }
}

// ---- drawing the cast
function warlockPose(t) {
  // hands relative to the shoulder; front holds the spell, back holds the staff
  const keys = [
    [0, { fx: 8, fy: 9, bx: -6, by: 9, lean: 0 }],
    [T.castStart, { fx: 8, fy: 9, bx: -6, by: 9, lean: 0 }],
    [T.castStart + 0.5, { fx: 6, fy: -12, bx: -8, by: -6, lean: -1 }],
    [T.point - 0.3, { fx: 7, fy: -14, bx: -9, by: -8, lean: -1 }],
    [T.point, { fx: 15, fy: -9, bx: -7, by: 4, lean: 1 }],
    [T.impact, { fx: 15, fy: -9, bx: -7, by: 4, lean: 1 }],
    [T.impact + 0.3, { fx: 12, fy: -4, bx: -10, by: -10, lean: -1 }],
    [T.cheer, { fx: 12, fy: -4, bx: -10, by: -10, lean: 0 }],
    [T.cheer + 0.4, { fx: 6, fy: -13, bx: -9, by: -9, lean: -1 }],
  ];
  let a = keys[0][1], b = a, u = 0;
  for (let i = 0; i < keys.length - 1; i++)
    if (t >= keys[i][0]) { a = keys[i][1]; b = keys[i + 1][1]; u = sm(seg(t, keys[i][0], keys[i + 1][0])); }
  if (t >= keys[keys.length - 1][0]) { a = b = keys[keys.length - 1][1]; u = 1; }
  const step = Math.floor(u * 8) / 8; // held drawings
  const o = {};
  for (const k of Object.keys(a)) o[k] = lerp(a[k], b[k], step);
  return o;
}

function drawWarlock(p, t) {
  const pose = warlockPose(t);
  const laugh = t > T.cheer ? Math.round(Math.abs(Math.sin(t * 14)) * 1) : 0;
  const breathe = Math.round(Math.sin(t * 2.2) * 0.6);
  const x0 = WX - 9, y0 = GROUND - WARLOCK.length - breathe * 0 - laugh;
  const sx = x0 + 8, sy = y0 + 11 + breathe; // shoulder
  // the staff in the back hand: a crooked shaft with a skull and a green flame
  const bx = Math.round(sx + pose.bx), by = Math.round(sy + pose.by);
  const top = [bx + 1, by - 22], foot = [bx - 1, Math.min(GROUND - 1, by + 22)];
  p.line(foot[0], foot[1], top[0], top[1], STAFF);
  p.line(foot[0] + 1, foot[1], top[0] + 1, top[1], STAFF_L);
  p.sprite([".kkk.", "kSSSk", "kSeSk", ".kSk."], { k: "#0a0710", S: "#d9d0b0", e: "#62ff4a" }, top[0] - 2, top[1] - 4);
  const fl = t * 9;
  for (let k = 0; k < 7; k++) {
    const h = (k * 0.37 + fl) % 1, fx = top[0] + Math.sin(k * 2.1 + fl * 1.7) * 2 * (1 - h), fy = top[1] - 5 - h * 9;
    p.px(fx, fy, h < 0.3 ? EYE : h < 0.7 ? GLOW : G("#137a28"));
  }
  p.glow(top[0] + 1, top[1] - 7, 18, GLOW, 0.35);
  // back sleeve
  p.beam(sx - 2, sy, bx, by, 2.2, SLEEVE_D);
  p.rect(bx - 1, by - 1, 3, 3, HAND);
  // the body
  p.sprite(WARLOCK, WARLOCK_PAL, x0, y0 + breathe);
  p.glow(x0 + 11, y0 + 5 + breathe, 8, EYE, 0.25);
  // front sleeve and hand
  const fx = Math.round(sx + pose.fx), fy = Math.round(sy + pose.fy);
  p.beam(sx + 1, sy + 1, fx, fy, 2.6, SLEEVE);
  p.rect(fx - 1, fy - 1, 3, 3, HAND);
  p.px(fx + 2, fy - 1, HAND);
  if (t > T.castStart && t < T.impact + 0.4) p.glow(fx, fy, 14, GLOW, 0.5 * smooth(T.castStart, T.castStart + 0.6, t));
  return { hand: [fx, fy] };
}

function drawSkeleton(p, s, t) {
  const step = s.dead ? 0 : Math.floor((t * 4 + s.bob) % 2);
  const marching = t < T.impact && s.x > s.home + 0.5;
  const rows = SKEL[marching ? step : 0];
  const x = Math.round(s.x) - 5, y = GROUND - rows.length - (marching ? step : 0);
  const pal = s.flash > 0 ? { k: "#ffffff", b: "#ffffff", E: "#ffffff", t: "#ffffff" } : SKEL_PAL;
  // spear behind, thrusting left when it stabs
  const reach = s.stab > 0 ? 10 : 0;
  p.line(x - 10 - reach, y + 10, x + 14 - reach, y + 12, SPEAR);
  p.tri(x - 14 - reach, y + 10, x - 9 - reach, y + 8, x - 9 - reach, y + 12, STEEL);
  p.sprite(rows, pal, x, y, { flip: true });
  // a battered round shield
  p.circle(x + 1, y + 14, 4.5, (d) => (d > 0.8 ? RUST_D : d < 0.35 ? RUST_L : RUST));
  p.px(x + 1, y + 14, STEEL);
  p.glow(x + 3, y + 3, 4, G("#7fd8ff"), 0.15);
}

function drawImp(p, m, t) {
  if (!m.alive) return;
  let rows;
  if (m.tumble > 0) rows = IMP_RUN[0];
  else if (t >= T.cheer) rows = Math.floor(m.hop) % 2 ? IMP_CHEER : IMP_RUN[0];
  else if (m.attackT > 0) rows = IMP_ATTACK;
  else rows = IMP_RUN[Math.floor(m.hop) % 2];
  const x = Math.round(m.x) - 5, y = Math.round(GROUND + m.y) - rows.length;
  if (m.tumble > 0) p.sprite(rows, IMP_PAL, x, y, { flipY: Math.floor(m.tumble * 10) % 2 === 0, flip: m.face < 0 });
  else p.sprite(rows, IMP_PAL, x, y, { flip: m.face < 0 });
  // the green flame on the tail tip and the glowing eyes
  const tailX = m.face < 0 ? x + 10 : x;
  p.px(tailX, y + 6 - (Math.floor(t * 12 + m.i) % 2), EYE);
  p.glow(tailX, y + 6, 4, GLOW, 0.3);
  p.glow(x + 6, y + 4, 4, EYE, 0.2);
}

function drawBone(p, b) {
  const c = G("#d6cdb0"), cx = b.x, cy = GROUND - 1 + b.y, L = b.long ? 3 : 1.5;
  p.line(cx - Math.cos(b.r) * L, cy - Math.sin(b.r) * L, cx + Math.cos(b.r) * L, cy + Math.sin(b.r) * L, c);
}

// the glowing star that swells where the sigil burned, before the meteor effect takes over
function drawStar(p, t) {
  const a = seg(t, T.sigil + 2.65, T.meteor);
  if (a <= 0 || t >= T.meteor) return;
  const x = lerp(SIGIL[0], STAR[0], easeOut(a)), y = lerp(SIGIL[1], STAR[1], easeOut(a)), r = 1 + a * 3;
  p.circle(x, y, r, (d) => hex(d < 0.4 ? "#ffffff" : d < 0.75 ? "#a6f86d" : "#2fb834"));
  for (let k = 0; k < 4; k++) {
    const ang = k * (TAU / 4) + t * 3, L = r + 3 + a * 8;
    p.line(x, y, x + Math.cos(ang) * L, y + Math.sin(ang) * L, hex("#79ec4e"), 0.8);
  }
  p.glow(x, y, 16 + a * 20, GLOW, 0.5 + a * 0.4);
}

// the crater the meteor leaves behind, kept glowing after the effect's own crater has cooled
function drawCrater(p, t) {
  if (t < T.impact + 3) return;
  const k = smooth(T.impact + 3, T.impact + 4.5, t);
  for (let x = -30; x <= 30; x++) {
    const d = Math.abs(x) / 30, depth = Math.round((1 - d * d) * 3);
    for (let y = 0; y <= depth; y++) {
      const c = y === depth ? hex("#0b0910") : mix(hex("#0d5a22"), hex("#2fb834"), (1 - d) * (Math.sin(t * 3 + x * 0.3) * 0.25 + 0.75));
      p.dot(CRATER + x, GROUND + y, c, k);
    }
  }
  p.glow(CRATER, GROUND, 46, GLOW, 0.22 * k);
}

// small green flames licking along the crater's lip after the blast
function drawRimFlames(p, t) {
  const k = smooth(T.impact + 0.6, T.impact + 1.4, t) * (1 - smooth(T.title + 0.5, T.title + 2, t));
  if (k <= 0) return;
  const C = GREEN.map(hex);
  for (let i = 0; i < 9; i++) {
    const x0 = CRATER + (i - 4) * 7.5 + Math.sin(i * 7.3) * 2, hgt = (4 + 4 * rand(i, 5)) * k * (1 - Math.abs(i - 4) / 7);
    for (let j = 0; j < 6; j++) {
      const ph = (t * (1.6 + rand(i, j) * 0.8) + rand(j, i, 3)) % 1, y = GROUND - ph * hgt * 1.6, x = x0 + Math.sin(t * 7 + j + i) * (1 - ph) * 1.5;
      p.px(x, y, C[ph < 0.25 ? 6 : ph < 0.55 ? 5 : ph < 0.8 ? 4 : 3]);
      if (ph < 0.5) p.px(x + 1, y, C[4]);
    }
    p.glow(x0, GROUND - 3, 9, GLOW, 0.18 * k);
  }
}

function drawTitle(p, t) {
  const a = seg(t, T.title, T.title + 0.8);
  if (a <= 0) return;
  p.text("STAR OF THE PIT", W / 2, 22, hex("#c8ff8f"), { font: "big", scale: 3, align: "center", outline: hex("#06260f"), a });
  p.text("A WARLOCK CALLS DOWN A GREEN STAR. THE IMPS DO THE REST.", W / 2, 48, hex("#79ec4e"), { font: "mini", scale: 1, align: "center", a: seg(t, T.title + 0.5, T.title + 1.2) });
}

// ---- the whole film
export function createFilm() {
  const BG = buildBackdrop();
  const frame = createFrame(W, H);
  const show = makeShow();
  const battle = makeBattle();
  const loose = []; // one-shot effects spawned by the fight
  let shakeT = 0, shakeA = 0, shakeD = 1, t = 0;
  const shake = (d, a) => { if (a >= shakeA * (shakeT / shakeD)) { shakeT = shakeD = d; shakeA = a; } };
  const spawnFx = (mod, o) => loose.push(createFx(mod, o));
  const rgba = new Uint8ClampedArray(W * H * 4);
  let impacted = false;

  function step(dt) {
    t += dt;
    for (const f of show) {
      if (!f.inst && t >= f.t) f.inst = createFx(f.mod, f.o);
      if (f.inst) {
        if (f.until !== undefined && t >= f.until) f.inst.stop();
        if (!f.inst.done()) f.inst.update(dt);
      }
    }
    if (!impacted && t >= T.impact) { impacted = true; shake(0.9, 6); }
    stepBattle(battle, t, dt, spawnFx, shake);
    for (const f of loose) f.update(dt);
    for (let i = loose.length - 1; i >= 0; i--) if (loose[i].done()) loose.splice(i, 1);
    shakeT = Math.max(0, shakeT - dt);
  }

  function render() {
    frame.color.set(BG);
    frame.light.fill(0);
    const live = show.filter((f) => f.inst && !f.inst.done());
    // the impact frame takes the whole screen for a beat; draw it last
    const under = live;
    const p = () => { const q = painterFor(frame); q.place(0, 0); return q; };
    drawCrater(p(), t);
    drawRimFlames(p(), t);
    for (const f of under) f.inst.draw(frame, "back");
    for (const f of loose) f.draw(frame, "back");
    // cast, back row first
    const q = p();
    for (const s of battle.skels) if (!s.dead && s.z === 1) drawSkeleton(q, s, t);
    for (const m of battle.imps) if (m.z === 1) drawImp(q, m, t);
    const wl = drawWarlock(q, t);
    for (const f of show) if (f.o.hand && f.inst) { f.inst.options.x = wl.hand[0] - 15; f.inst.options.y = wl.hand[1] + 22; }
    for (const s of battle.skels) if (!s.dead && s.z === 0) drawSkeleton(q, s, t);
    for (const m of battle.imps) if (m.z === 0) drawImp(q, m, t);
    for (const b of battle.bones) drawBone(q, b);
    drawStar(q, t);
    for (const f of under) f.inst.draw(frame, "front");
    for (const sh of battle.shots) if (!sh.done) sh.fx.draw(frame, "front");
    for (const f of loose) f.draw(frame, "front");
    drawTitle(p(), t);
    // the impact: a whole-screen flash of pale green, then a dark beat
    const fa = t - T.impact;
    if (fa >= 0 && fa < 0.25) { const z = p(); z.rect(0, 0, W, H, fa < 0.07 ? hex("#eaffd8") : hex("#020d06"), fa < 0.07 ? 1 : 0.55 * (1 - (fa - 0.07) / 0.18)); }
    composite(frame, rgba, null, 1);
    const k = shakeD > 0 ? shakeT / shakeD : 0;
    const sx = Math.round(Math.sin(t * 91) * shakeA * k), sy = Math.round(Math.cos(t * 77) * shakeA * k * 0.7);
    return { rgba, sx, sy };
  }
  return { step, render, get t() { return t; } };
}
