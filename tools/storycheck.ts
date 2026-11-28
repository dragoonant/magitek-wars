// Story checker (spec 21 R-E17): every hero's story is complete, long enough and uses only real cards and Orders.
//   npx tsx tools/storycheck.ts <hero id> [<hero id> ...]   (no ids: every file in src/expedition/stories/)
import { readdirSync } from 'node:fs';
import '../src/data/cards/index';
import { def, hasCard } from '../src/engine/query';
import { EXPEDITIONS } from '../src/expedition/expeditions';
import { OFFERABLE } from '../src/expedition/orders';
import { storyProblems } from '../src/expedition/storycheck';
import type { HeroStory } from '../src/expedition/story';

const ids = process.argv.slice(2).length
  ? process.argv.slice(2)
  : readdirSync('src/expedition/stories').filter((f) => f.endsWith('.ts') && f !== 'index.ts').map((f) => f.replace(/\.ts$/, ''));
let bad = 0;
for (const id of ids) {
  const mod = (await import(`../src/expedition/stories/${id}.ts`)) as { STORY: HeroStory };
  const problems = storyProblems(mod.STORY, id, { expeditions: EXPEDITIONS, offerable: OFFERABLE, hasCard, def });
  const words = JSON.stringify(mod.STORY).split(/\s+/).length;
  if (problems.length) { bad++; console.log(`FAIL ${id} (${words} words)\n  ${problems.join('\n  ')}`); }
  else console.log(`PASS ${id} (${words} words)`);
}
process.exit(bad ? 1 : 0);
