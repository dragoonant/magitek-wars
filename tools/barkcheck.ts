// Bark checker (PLAN D44): every hero has its lines, every line fits its bubble, every card named is real.
//   npx tsx tools/barkcheck.ts [--silent]   (--silent also lists the units that never speak)
import { ALL_CARDS } from '../src/data/cards/index';
import { FACTION_BARKS } from '../src/data/barks/index';
import { barkProblems, silentUnits } from '../src/match/barkcheck';

const problems = barkProblems({ cards: ALL_CARDS });
let lines = 0, pairs = 0;
for (const [name, f] of Object.entries(FACTION_BARKS)) {
  let n = 0, p = 0;
  for (const set of [...Object.values(f.cards), ...Object.values(f.pools)]) {
    for (const [k, v] of Object.entries(set)) {
      if (k === 'pairs') p += (v as unknown[]).length;
      else n += (v as string[]).length;
    }
  }
  lines += n; pairs += p;
  console.log(`${name}: ${Object.keys(f.cards).length} cards, ${Object.keys(f.pools).length} pools, ${n} lines, ${p} pair lines`);
}
if (process.argv.includes('--silent')) for (const [f, names] of Object.entries(silentUnits({ cards: ALL_CARDS }))) console.log(`silent in ${f}: ${names.join(', ')}`);
if (problems.length) { console.log(`FAIL\n  ${problems.join('\n  ')}`); process.exit(1); }
console.log(`PASS ${lines} lines, ${pairs} pair lines`);
