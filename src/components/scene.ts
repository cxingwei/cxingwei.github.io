// Foggy winter cityscape. Static layers are painted once; frame(t) returns the moving pixels.
export const W = 128;
export const H = 48;

export type Grid = (string | null)[][];
/** [x, y, colour] */
export type Px = [number, number, string];

const grid = (): Grid => Array.from({ length: H }, () => Array(W).fill(null));
const dither = (x: number, y: number) => (x + y) % 2 === 0;
// Deterministic hash so the skyline is identical on every load.
const rnd = (x: number, y: number) => {
  let h = (x * 374761393 + y * 668265263) >>> 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177) >>> 0;
  return (h % 1000) / 1000;
};
const painter = (g: Grid, wrap = false) => {
  const set = (x: number, y: number, c: string | null) => {
    if (wrap) x = ((x % W) + W) % W;
    if (x >= 0 && x < W && y >= 0 && y < H) g[y][x] = c;
  };
  const rect = (x0: number, y0: number, x1: number, y1: number, c: string) => {
    for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) set(x, y, c);
  };
  return { set, rect };
};

const towers: [number, number, number, number, string, string][] = [
  [16, 17, 5, 11, "#5f7373", "#526464"],
  [46, 15, 6, 12, "#5a6272", "#4e5564"],
  [76, 16, 5, 11, "#6a8796", "#5c7787"],
  [104, 14, 6, 11, "#5d7a99", "#516b88"],
];

export const sky = grid();
{
  const { set } = painter(sky);
  const bands = ["#434c5e", "#4c566a", "#56627a", "#5a6680"];
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      let b = Math.min(3, Math.floor(y / 10));
      if (y % 10 === 9 && b < 3 && dither(x, y)) b++;
      set(x, y, bands[b]);
    }
}

/** Tiles horizontally (period W) so it can scroll forever. */
export const clouds = grid();
{
  const { set } = painter(clouds, true);
  for (let cx = 0; cx < W; cx += 13) {
    const cy = rnd(cx, 0) * 4;
    const r = 6 + rnd(0, cx) * 4;
    for (let y = 0; y <= cy + r; y++)
      for (let x = Math.floor(cx - r); x <= cx + r; x++) {
        const d = Math.hypot(x - cx, y - cy);
        if (d < r * 0.6 || (d < r && dither(x, y))) set(x, y, "#56627a");
      }
  }
}

export const stacks = grid();
{
  const { set } = painter(stacks);
  for (const [cx, top, h0, h1, light, dark] of towers)
    for (let y = top; y < 42; y++) {
      const h = Math.round(h0 + (h1 - h0) * ((y - top) / (42 - top)) ** 1.6);
      for (let x = cx - h; x <= cx + h; x++) {
        const lattice = y < top + 2;
        const rib = (x - cx) % 4 === 0;
        set(x, y, lattice ? (dither(x, y) ? "#d8dee9" : "#7b88a1") : x < cx + h / 3 && !rib ? light : dark);
      }
    }
}

const flicker: [number, number, number][] = [];
export const city = grid();
{
  const { set, rect } = painter(city);
  const pylon = ["...x...", "..xxx..", "xxxxxxx", "..x.x..", ".xxxxx.", ".x.x.x.", ".x...x.", "x.....x", "x.....x"];
  pylon.forEach((row, j) => [...row].forEach((ch, i) => ch === "x" && set(28 + i, 31 + j, "#3b4252")));

  for (let y = 31; y < 41; y++)
    for (let x = 0; x < W; x++) if (y < 34 ? (x + y) % 4 === 0 : dither(x, y)) set(x, y, "#5a6680");

  const block = (x0: number, x1: number, top: number, facade: string, { win = 2, gap = 1, step = 2, lit = 0.12 } = {}) => {
    rect(x0, top, x1, H, facade);
    rect(x0, top, x1, top + 1, "#d8dee9");
    for (let y = top + 2; y < H; y += step)
      for (let x = x0 + 1; x + win <= x1 - 1; x += win + gap) {
        const r = rnd(x, y);
        rect(x, y, x + win, y + 1, r < lit ? (r < lit / 3 ? "#d08770" : "#ebcb8b") : "#2e3440");
        if (r < lit && rnd(y, x) < 0.35) flicker.push([x, y, win]);
      }
  };
  const box = (x: number, base: number, w: number, h: number) => {
    rect(x, base - h, x + w, base, "#7b88a1");
    rect(x, base - h, x + w, base - h + 1, "#e5e9f0");
  };

  block(0, 58, 33, "#434c5e");
  for (const x of [3, 13, 25, 37, 49]) box(x, 33, 4, 2);
  block(90, 118, 29, "#434c5e", { win: 1 });
  block(58, 92, 25, "#4c566a", { lit: 0.16 });
  rect(70, 21, 78, 25, "#4c566a");
  rect(70, 21, 78, 22, "#d8dee9");
  box(81, 25, 4, 2);
  rect(64, 17, 65, 25, "#3b4252");
  block(116, 128, 19, "#4c566a", { win: 1 });

  block(18, 128, 43, "#3b4252", { step: 3, gap: 2, lit: 0.1 });
  for (let x = 18; x < W; x++) set(x, 44, dither(x, 44) ? "#d8dee9" : "#e5e9f0");
  for (const [x, w, h] of [[30, 6, 3], [54, 4, 2], [76, 7, 3], [100, 5, 2], [118, 6, 3]]) box(x, 43, w, h);
  for (const x of [44, 90, 112]) rect(x, 39, x + 1, 43, "#4c566a");
}

const PUFF_LIFE = 9;
const PUFFS = 6;
const steamRank: Record<string, number> = { "#8d99ae": 3, "#7b88a1": 2, "#6c7891": 1 };

/** Pixels that move at time t (seconds): steam sits between towers and city; overlay sits on top. */
export function frame(t: number) {
  const steam = new Map<number, string>();
  const puff = (cx: number, cy: number, r: number, fade: number) => {
    for (let y = Math.floor(cy - r); y <= cy + r; y++)
      for (let x = Math.floor(cx - r); x <= cx + r; x++) {
        if (x < 0 || x >= W || y < 0 || y >= H) continue;
        // Puff-relative hash so the dissolve pattern travels with the puff instead of shimmering.
        if (rnd(x - cx + 50, y - cy + 50) < fade) continue;
        const d = Math.hypot(x - cx, y - cy);
        const c = d < r * 0.5 ? "#8d99ae" : d < r - 1 ? "#7b88a1" : d < r && dither(x, y) ? "#6c7891" : null;
        const k = y * W + x;
        if (c && (steamRank[steam.get(k) ?? ""] ?? 0) < steamRank[c]) steam.set(k, c);
      }
  };
  towers.forEach(([cx, top], ti) => {
    for (let i = 0; i < PUFFS; i++) {
      const f = ((t + (i * PUFF_LIFE) / PUFFS + ti * 1.3) % PUFF_LIFE) / PUFF_LIFE;
      puff(cx + Math.round(f * 12 + f * f * 8), top - 1 - Math.round(f * 16), 2.5 + f * 4.5, f * f * 0.9);
    }
  });

  const overlay: Px[] = [];
  flicker.forEach(([x, y, w], i) => {
    const period = 14 + (i % 5) * 4;
    if ((t + i * 3.1) % period > period * 0.7) for (let k = 0; k < w; k++) overlay.push([x + k, y, "#2e3440"]);
  });
  // Aviation lights on the antenna and tower rims.
  const beacons: [number, number][] = [[64, 16], ...towers.map(([cx, top, h0]): [number, number] => [cx - h0, top - 1])];
  beacons.forEach(([x, y], i) => (t + i * 0.7) % 2.4 < 0.8 && overlay.push([x, y, "#bf616a"]));
  for (let i = 0; i < 24; i++) {
    const y = Math.floor((i * 7 + t * (2.5 + (i % 4))) % (H + 1)) - 1;
    const x = (((i * 29 + 5 + Math.round(Math.sin(t * 0.6 + i) * 1.5)) % W) + W) % W;
    overlay.push([x, y, "#eceff4"]);
  }

  return {
    cloudShift: Math.floor(t / 1.5) % W,
    steam: [...steam].map(([k, c]): Px => [k % W, Math.floor(k / W), c]),
    overlay,
  };
}
