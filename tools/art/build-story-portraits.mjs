// Build the picked story portraits (PLAN D44, tools/art/jobs-story-portraits.mjs): the central 90% of each 1024 render,
// snapped to 48 x 48 (32 colours) for ART: PIXEL and resized to 288 x 288 for full detail.
// Output: public/art/portraits/story-<id>.png and public/art/hd/portraits/story-<id>.webp.
// usage: node tools/art/build-story-portraits.mjs <render dir>
import { mkdirSync, existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import { detailScene, snapScene } from './snap.mjs';
const require = createRequire(import.meta.url);
const sharp = require('sharp');
/** The candidate shipped for each face (0 or 1). */
export const PICKS = { tilda: 1, son: 1, pim: 1, moth: 1, nessa: 1, wynn: 0, margery: 1, fenna: 1, ida: 1, bea: 0 };
const EXTRACT = { left: 51, top: 20, width: 922, height: 922 };
if (process.argv[1]?.endsWith('build-story-portraits.mjs')) {
  const [dir] = process.argv.slice(2);
  mkdirSync('scratch', { recursive: true });
  for (const [id, k] of Object.entries(PICKS)) {
    const src = `${dir}/${id}-${k}.png`;
    if (!existsSync(src)) throw new Error(`build-story-portraits: missing render ${src}`);
    const crop = 'scratch/story-portrait-crop.png';
    await sharp(src).extract(EXTRACT).toFile(crop);
    await snapScene(crop, `public/art/portraits/story-${id}.png`, 48, 48, 32);
    await detailScene(src, `public/art/hd/portraits/story-${id}.webp`, 288, 288, EXTRACT);
  }
  console.log('story portraits', Object.keys(PICKS).length);
}
