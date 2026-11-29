// Build the title lineup (PLAN D45) from the picked group picture (tools/art/jobs-title-cast.mjs): the six figures
// are found as the columns between gaps of empty ground, each is cut out on its own, and all six are reduced at ONE
// scale (the tallest stands TALL logical pixels), so the lineup keeps the picture's relative heights.
// Output: public/art/title/<id>.png (ART: PIXEL, 32 colours) and public/art/hd/title/<id>.webp (6 x).
// usage: node tools/art/build-title-cast.mjs <render dir>
import { mkdirSync, existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import { detailSprite, snapSprite } from './snap.mjs';
import { ORDER } from './jobs-title-cast.mjs';
const require = createRequire(import.meta.url);
const sharp = require('sharp');
/** The candidate shipped. */
export const PICK = 2;
/** Logical height of the tallest figure. */
export const TALL = 54;
/** A flat colour no figure uses, painted over the ground so snap.mjs cuts cleanly around black cloth on navy. */
const KEY = [248, 0, 248];
const TOL = 20;

const [dir] = process.argv.slice(2);
const src = `${dir}/cast-${PICK}.png`;
if (!existsSync(src)) throw new Error(`build-title-cast: missing render ${src}`);
mkdirSync('scratch', { recursive: true });
const { data, info } = await sharp(src).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const W = info.width, H = info.height;
const med = (c) => { const v = []; for (let x = 0; x < W; x += 5) v.push(data[x * 3 + c], data[((H - 1) * W + x) * 3 + c]); return v.sort((a, b) => a - b)[v.length >> 1]; };
const bg = [med(0), med(1), med(2)];
const near = (p) => Math.hypot(data[p * 3] - bg[0], data[p * 3 + 1] - bg[1], data[p * 3 + 2] - bg[2]) < TOL;
// Ground: ground-coloured pixels joined to the border. Enclosed dark blue is cloth (trousers, a scarf), so it stays.
const isBg = new Uint8Array(W * H);
const fill = (seeds, mark) => {
  const st = seeds;
  while (st.length) {
    const p = st.pop();
    if (isBg[p] || !near(p)) continue;
    isBg[p] = mark;
    const x = p % W;
    if (x + 1 < W) st.push(p + 1);
    if (x > 0) st.push(p - 1);
    if (p + W < W * H) st.push(p + W);
    if (p >= W) st.push(p - W);
  }
};
const border = [];
for (let x = 0; x < W; x++) border.push(x, (H - 1) * W + x);
for (let y = 0; y < H; y++) border.push(y * W, y * W + W - 1);
fill(border, 1);
// Figures: runs of columns holding figure pixels, split at gaps of at least 12 empty columns.
const col = new Uint32Array(W);
for (let p = 0; p < W * H; p++) if (isBg[p] !== 1) col[p % W]++;
const runs = [];
for (let x = 0, gap = 99; x < W; x++) {
  if (col[x] > 2) { if (gap >= 12) runs.push([x, x]); else runs[runs.length - 1][1] = x; gap = 0; } else gap++;
}
const figs = runs.filter(([a, b]) => b - a > 60);
if (figs.length !== ORDER.length) throw new Error(`build-title-cast: found ${figs.length} figures, want ${ORDER.length}: ${JSON.stringify(figs)}`);
const boxes = figs.map(([a, b]) => {
  let y0 = H, y1 = -1;
  for (let y = 0; y < H; y++) for (let x = a; x <= b; x++) if (isBg[y * W + x] !== 1) { y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  return { a, b, y0, y1 };
});
const tallest = Math.max(...boxes.map((b) => b.y1 - b.y0 + 1));
for (const [i, id] of ORDER.entries()) {
  const { a, b, y0, y1 } = boxes[i];
  const pad = 8, w = b - a + 1 + pad * 2, h = y1 - y0 + 1 + pad * 2;
  const out = Buffer.alloc(w * h * 3);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const sx = a - pad + x, sy = y0 - pad + y, p = sy * W + sx;
    const ground = sx < a || sx > b || sy < 0 || sy >= H || isBg[p] === 1;
    out.set(ground ? KEY : [data[p * 3], data[p * 3 + 1], data[p * 3 + 2]], (y * w + x) * 3);
  }
  const crop = `scratch/title-cast-${id}.png`;
  await sharp(out, { raw: { width: w, height: h, channels: 3 } }).png().toFile(crop);
  const tall = Math.round(TALL * (y1 - y0 + 1) / tallest);
  const s = await snapSprite(crop, `public/art/title/${id}.png`, tall, 32);
  await detailSprite(crop, `public/art/hd/title/${id}.webp`, tall, 6);
  console.log(id, s.w, s.h);
}
