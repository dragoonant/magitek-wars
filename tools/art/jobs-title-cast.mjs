// The title lineup (PLAN D45): the six faction leads drawn together in ONE picture, so they share one hand, one
// head-to-body proportion and one light. Rendered by Gemini with the leads' own card art as the style reference
// (the house LoRA runs only on EVILAEGIS, PLAN D44). Each lead matches the person on their hero card.
// usage: NODE_USE_ENV_PROXY=1 node tools/art/jobs-title-cast.mjs <outdir> [candidates=3] [model=gemini-3-pro-image]
// The key is added by the session's proxy for generativelanguage.googleapis.com; picks: tools/art/build-title-cast.mjs.
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
const R = 'public/art/hd/cards/';
const REFS = ['prism-tamsin', 'storm-jax', 'under-penn', 'ember-crucible'];
/** Left to right in the picture: the left cliff's three face right, the right cliff's three face left. */
export const ORDER = ['wren', 'ilse', 'ulla', 'vell', 'ebbe', 'dasha'];
export const SUBJECTS = {
  wren: 'a young woman courier, shoulder-length brown hair under a moss-green cap with brass goggles on it, a patched moss-green canvas coat over a white shirt, blue trousers, brown boots, a leather satchel across her body',
  ilse: 'a lean woman marshal with chin-length brown hair, a black iron cuirass and shoulder plates over a long red lacquer greatcoat with brass trim, black boots, one leather ledger under her arm',
  ulla: 'a tall elder woman with bark-brown skin and long grey hair, peat-brown wraps with moss on the shoulders, bare feet, holding one wooden root staff tipped with a raw teal crystal',
  vell: 'an old woman with grey hair pinned up, a long black lace dress and a verdigris-green shawl, holding one small lantern with a green flame',
  ebbe: 'a gentle old man preacher with a grey beard, a white veil over his hair, long white robes with a brown belt, holding one brass hand bell',
  dasha: 'a woman airship captain with a long dark braid, brass goggles on her forehead, a long steam-white canvas coat with brass buttons, a dusk-blue scarf, brown boots, holding one rolled map',
};
const PROMPT = 'These four images are card pictures from our game. Paint ONE new wide picture in exactly their style: the same illustrated pixel-art look with crisp clean pixels, dark outlines, and light from the top left. '
  + 'The picture shows six full-body standing characters in a single row on a completely flat plain deep navy blue background (#141838): no ground, no shadows on the ground, no scenery, no lettering, no border. '
  + 'All six are drawn by the same hand at the same scale with the same natural adult proportions (each figure six heads tall, heads all the same size), head to feet fully visible, feet on the same baseline, with a clear gap of empty navy background between every two figures so that no figure or prop touches or overlaps another. '
  + 'The three on the left stand in three-quarter view facing right; the three on the right stand in three-quarter view facing left. Calm serious faces, arms close to the body. From left to right: '
  + ORDER.map((id, i) => `(${i + 1}) ${SUBJECTS[id]}`).join('; ') + '.';
const isMain = process.argv[1]?.endsWith('jobs-title-cast.mjs');
if (isMain) {
  const [outdir = 'scratch/title-cast', n = '3', model = 'gemini-3-pro-image'] = process.argv.slice(2);
  mkdirSync(outdir, { recursive: true });
  const refs = REFS.map((id) => ({ inline_data: { mime_type: 'image/webp', data: readFileSync(`${R}${id}.webp`).toString('base64') } }));
  await Promise.all(Array.from({ length: Number(n) }, async (_, k) => {
    const out = `${outdir}/cast-${k}.png`;
    if (existsSync(out)) return;
    for (let tries = 0; tries < 3; tries++) {
      const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
        method: 'POST', headers: { 'content-type': 'application/json', 'x-goog-api-key': 'proxy-supplied' },
        body: JSON.stringify({ contents: [{ parts: [...refs, { text: PROMPT }] }], generationConfig: { responseModalities: ['IMAGE'], imageConfig: { aspectRatio: '21:9', imageSize: '2K' } } }),
      });
      const j = await r.json();
      const p = j.candidates?.[0]?.content?.parts?.find((x) => x.inlineData || x.inline_data);
      if (p) { writeFileSync(out, Buffer.from((p.inlineData ?? p.inline_data).data, 'base64')); console.log('ok', k); return; }
      console.log('retry', k, JSON.stringify(j).slice(0, 300));
    }
  }));
}
