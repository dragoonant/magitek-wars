// Story portraits (PLAN D44): faces for Campaign speakers no card shows, rendered by Gemini with four of our own hero
// portraits as the style reference (the house LoRA runs only on EVILAEGIS). Two candidates a face.
// usage: NODE_USE_ENV_PROXY=1 node tools/art/jobs-story-portraits.mjs <outdir> [model=gemini-3-pro-image] [ids...]
// The key is added by the session's proxy for generativelanguage.googleapis.com; picks: tools/art/build-story-portraits.mjs.
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
const R = 'public/art/hd/portraits/';
const refs = ['storm-jax', 'under-sable', 'coil-halcy', 'storm-odile'].map((id) => ({ inline_data: { mime_type: 'image/webp', data: readFileSync(`${R}${id}.webp`).toString('base64') } }));
const STYLE = 'These four images are portraits from our game. Paint ONE new portrait in exactly their style: the same illustrated pixel-art look with crisp clean pixels, the same lighting from the top left, the same close-up framing (head and shoulders filling a square frame, crown to collarbone, facing the viewer), and the same plain dark background. Serious, readable face with a natural expression; no lettering, no border, no frame, no other people. The new character: ';
export const SUBJECTS = {
  tilda: 'a 14-year-old girl, a village smith\'s daughter: freckled pale skin, soot smudges on her cheek, light brown hair tied back under a faded red kerchief, a brown leather apron over a grey wool shirt, eager hopeful eyes.',
  son: 'a 17-year-old young man, thin and pale, short dark hair, soot on his face, wearing a rough ash-grey wool tunic with a pale grey cloth folded over one shoulder, a stubborn set to his mouth.',
  pim: 'a 12-year-old boy from the city tunnels: grimy face, a split lower lip, messy black hair under a flat cap a size too big, a patched soot-black coat with the collar turned up, a small brown rat sitting on his shoulder.',
  moth: 'a tired woman of about thirty: short-cropped dark hair, a thin pale scar across one eyebrow, shadows under her eyes, a soot-black hooded coat with the hood down and a dull green glass lantern charm at her collar.',
  nessa: 'a sharp-eyed young woman in her twenties: copper-red hair in a single tight braid over one shoulder, light freckles, a dark green wool scarf, a soot-black leather jacket with brass buttons.',
  wynn: 'a very old woman of the marsh people: deeply lined dark brown skin, long white hair woven with thin green reeds, a moss-green knitted shawl over a peat-brown dress, calm kind eyes, a faint teal glow of crystal dust on her fingertips at her collar.',
  margery: 'a soldier\'s widow of about sixty: grey hair pinned up in a bun, a gentle lined face, a faded black high-collared dress, a small brass soldier\'s medal pinned at her chest, a few wisps of hair loose.',
  fenna: 'a stern woman of about forty-five from the marsh people: weathered dark brown skin with fine teal lines painted along her cheekbones, thick black braids, a heavy leather harness over a verdigris-green tunic, a small brass valve wheel hanging on a cord at her throat.',
  ida: 'a printer woman of about fifty-five: grey-streaked dark hair in a loose bun, round wire spectacles pushed up on her forehead, black ink smudges on her cheek, a moss-green blouse under a stained canvas apron, a determined look.',
  bea: 'an 18-year-old girl kite flier: a brown leather flying cap with brass goggles pushed up on it, freckles, brown hair escaping in curls, a patched moss-green canvas flight jacket with a brass buckle, a brave determined expression.',
};
const isMain = process.argv[1]?.endsWith('jobs-story-portraits.mjs');
const [outdir = 'scratch/story-portraits', model = 'gemini-3-pro-image', ...only] = isMain ? process.argv.slice(2) : [];
const ids = only.length ? only : Object.keys(SUBJECTS);
if (isMain) mkdirSync(outdir, { recursive: true });
if (isMain) await Promise.all(ids.flatMap((id) => [0, 1].map(async (k) => {
  const out = `${outdir}/${id}-${k}.png`;
  if (existsSync(out)) return;
  for (let tries = 0; tries < 3; tries++) {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: 'POST', headers: { 'content-type': 'application/json', 'x-goog-api-key': 'proxy-supplied' },
      body: JSON.stringify({ contents: [{ parts: [...refs, { text: STYLE + SUBJECTS[id] }] }], generationConfig: { responseModalities: ['IMAGE'], imageConfig: { aspectRatio: '1:1' } } }),
    });
    const j = await r.json();
    const p = j.candidates?.[0]?.content?.parts?.find((x) => x.inlineData || x.inline_data);
    if (p) { writeFileSync(out, Buffer.from((p.inlineData ?? p.inline_data).data, 'base64')); console.log('ok', id, k); return; }
    console.log('retry', id, k, JSON.stringify(j).slice(0, 300));
  }
})));
