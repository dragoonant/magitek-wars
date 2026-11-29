// The title lineup (PLAN D45): the six faction leads drawn together in ONE picture, so they share one hand, one
// head-to-body proportion (the house 2.8 heads, ART-STYLE 4a) and one light. Rendered by Gemini with two house sprites as the reference
// (the house LoRA runs only on EVILAEGIS, PLAN D44). Each lead matches the person on their hero card.
// usage: NODE_USE_ENV_PROXY=1 node tools/art/jobs-title-cast.mjs <outdir> [candidates=3] [model=gemini-3-pro-image]
// The key is added by the session's proxy for generativelanguage.googleapis.com; picks: tools/art/build-title-cast.mjs.
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
// The style reference is two of D13's own LoRA sprites, the two that came out at the house proportion (ART-STYLE 4a).
const REFS = ['tools/art/ref/sprite-a.webp', 'tools/art/ref/sprite-b.webp'];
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
const PROMPT = 'These two images are character sprites from our 16-bit style game. Paint ONE new wide picture of six character sprites in exactly their style and exactly their body proportions: the same pixel-art sprite look with crisp clean pixels, a dark outline all round, saturated colours and light from the top left. '
  + 'PROPORTIONS ARE THE MOST IMPORTANT RULE: every one of the six is a short stocky game sprite exactly 2.8 heads tall, like the two reference sprites. The head with its hair is 35 percent of the whole height of the figure. The body from chin to feet is short: legs only one head long, hands and boots drawn large and solid. NOT realistic human proportions, NOT tall, NOT slender. All six heads are the same size and all six figures are the same height, old or young. '
  + 'Faces are serious and readable with small simple eyes, drawn brows and a small mouth. '
  + 'The picture shows the six full-body standing sprites in a single row on a completely flat plain deep navy blue background (#141838): no ground, no shadows, no scenery, no lettering, no border. Head to feet fully visible, feet on the same baseline, with a clear gap of empty navy background between every two figures so that no figure or prop touches or overlaps another. '
  + 'The three on the left stand in three-quarter view facing right; the three on the right stand in three-quarter view facing left. Arms close to the body. From left to right: '
  + ORDER.map((id, i) => `(${i + 1}) ${SUBJECTS[id]}`).join('; ') + '.';
const isMain = process.argv[1]?.endsWith('jobs-title-cast.mjs');
if (isMain) {
  const [outdir = 'scratch/title-cast', n = '3', model = 'gemini-3-pro-image'] = process.argv.slice(2);
  mkdirSync(outdir, { recursive: true });
  const refs = REFS.map((f) => ({ inline_data: { mime_type: 'image/webp', data: readFileSync(f).toString('base64') } }));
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
