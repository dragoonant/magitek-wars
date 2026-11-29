// What a complete, readable set of barks is (PLAN D46), as a list of problems: used by tools/barkcheck.ts and the
// tests. The limits keep a bubble to two short lines; the required occasions keep every hero talking.
import { FACTION_BARKS } from '../data/barks/index';
import { MAX_BARK, OCCASIONS, type BarkSet, type Occasion } from '../data/barks/types';
import type { CardDef } from '../engine/types';

/** Stock lines every hero must have, [occasion, fewest variants]. */
export const HERO_NEEDS: [Exclude<Occasion, 'sees'>, number][] = [
  ['play', 2], ['attack', 2], ['block', 1], ['die', 1], ['kill', 1], ['ascend', 1], ['tactic', 1], ['low', 1], ['foeLow', 1],
  ['open', 1], ['win', 1], ['lose', 1], ['allyDown', 1],
];
/** Pair lines every hero must have. */
export const HERO_PAIRS = 3;
/** Stock lines a unit's own set or a pool must have. */
export const UNIT_NEEDS: Exclude<Occasion, 'sees'>[] = ['play', 'attack', 'die'];
/** Occasions only a commander speaks on: a unit's set has no use for them. */
const LEAD_ONLY: Occasion[] = ['tactic', 'low', 'foeLow', 'open', 'win', 'lose', 'allyDown', 'ascend'];

/** Words that never appear in the game's text (docs/RESKIN.md, docs/WRITING-STYLE.md). */
export const BANNED = /\b(spires?|boilers?|glyphs?|gloam|mana|spells?|magitek|espers?|chibi|kawaii|gundam)\b/i;

/** Problems in one spoken line, wherever it is written (a bark, a pair answer, a campaign line). */
export function lineProblems(text: string, where: string, max = MAX_BARK): string[] {
  const out: string[] = [];
  if (typeof text !== 'string' || !text.trim()) return [`${where}: empty line`];
  if (text !== text.trim() || /\s{2,}/.test(text)) out.push(`${where}: stray spaces in "${text}"`);
  if (text.length > max) out.push(`${where}: ${text.length} characters, the most is ${max}: "${text}"`);
  if (/[—–…‘’“”]/.test(text)) out.push(`${where}: plain punctuation only (-- for a break, ... for a pause, straight quotes): "${text}"`);
  const m = BANNED.exec(text);
  if (m) out.push(`${where}: the word "${m[0]}" is not used in this game: "${text}"`);
  if (/!{3,}|\?{2,}/.test(text)) out.push(`${where}: at most "!!" and "!?": "${text}"`);
  return out;
}

interface Deps { cards: CardDef[] }

export function barkProblems(d: Deps): string[] {
  const out: string[] = [];
  const byId = new Map(d.cards.map((c) => [c.id, c]));
  const seen = new Map<string, string>();
  const checkSet = (set: BarkSet, where: string, speaker: CardDef | null): void => {
    for (const key of Object.keys(set)) {
      if (key !== 'pairs' && !(OCCASIONS as readonly string[]).includes(key)) out.push(`${where}: "${key}" is not an occasion`);
      if (key === 'sees') out.push(`${where}: "sees" is for pair lines only`);
    }
    for (const occ of OCCASIONS) {
      if (occ === 'sees') continue;
      const lines = set[occ];
      if (lines === undefined) continue;
      if (!Array.isArray(lines) || lines.length === 0) { out.push(`${where}.${occ}: no lines`); continue; }
      if (speaker?.type !== 'hero' && LEAD_ONLY.includes(occ)) out.push(`${where}.${occ}: only a hero speaks on this occasion`);
      for (const text of lines) {
        out.push(...lineProblems(text, `${where}.${occ}`));
        const at = seen.get(text);
        if (at && text.replace(/[^a-z]/gi, '').length > 0) out.push(`${where}.${occ}: "${text}" is also said at ${at}`);
        seen.set(text, `${where}.${occ}`);
      }
    }
    for (const [n, p] of (set.pairs ?? []).entries()) {
      const w = `${where}.pairs[${n}]`;
      if (!(OCCASIONS as readonly string[]).includes(p.on)) out.push(`${w}: "${p.on}" is not an occasion`);
      if (!!p.vs === !!p.with) out.push(`${w}: name exactly one of vs and with`);
      const who = p.vs ?? p.with;
      const other = who ? byId.get(who) : undefined;
      if (who && (!other || other.type === 'glyph')) out.push(`${w}: no unit or hero ${who}`);
      if (who && speaker && who === speaker.id) out.push(`${w}: a card does not meet itself`);
      if (p.on === 'sees' && !p.vs) out.push(`${w}: "sees" needs vs`);
      if ((p.on === 'kill' || p.on === 'block') && !p.vs) out.push(`${w}: "${p.on}" needs vs`);
      if (speaker?.type !== 'hero' && LEAD_ONLY.includes(p.on)) out.push(`${w}: only a hero speaks on "${p.on}"`);
      out.push(...lineProblems(p.text, w));
      if (p.reply !== undefined) out.push(...lineProblems(p.reply, `${w}.reply`));
      if (p.reply !== undefined && p.on === 'kill') out.push(`${w}: a destroyed unit cannot answer`);
    }
  };
  for (const [faction, f] of Object.entries(FACTION_BARKS)) {
    for (const [id, set] of Object.entries(f.cards)) {
      const c = byId.get(id);
      const where = `${faction}/${id}`;
      if (!c || c.type === 'glyph') { out.push(`${where}: no unit or hero with this id`); continue; }
      if (c.faction !== faction) out.push(`${where}: this card belongs in ${c.faction}.ts`);
      checkSet(set, where, c);
      if (c.type === 'hero') {
        for (const [occ, n] of HERO_NEEDS) if ((set[occ]?.length ?? 0) < n) out.push(`${where}: a hero needs ${n} "${occ}" ${n === 1 ? 'line' : 'lines'}, has ${set[occ]?.length ?? 0}`);
        if ((set.pairs?.length ?? 0) < HERO_PAIRS) out.push(`${where}: a hero needs ${HERO_PAIRS} pair lines, has ${set.pairs?.length ?? 0}`);
      } else {
        for (const occ of UNIT_NEEDS) if (!set[occ]?.length) out.push(`${where}: a unit's set needs a "${occ}" line`);
      }
    }
    for (const [tribe, set] of Object.entries(f.pools)) {
      const where = `${faction}/pool:${tribe}`;
      if (!d.cards.some((c) => c.type === 'unit' && c.faction === faction && (c.tribe ?? '') === tribe)) out.push(`${where}: no unit of this tribe in the faction`);
      checkSet(set, where, null);
      for (const occ of UNIT_NEEDS) if ((set[occ]?.length ?? 0) < 2) out.push(`${where}: a pool needs 2 "${occ}" lines`);
      if (set.pairs?.length) out.push(`${where}: a pool has no pair lines (give the card its own set)`);
    }
  }
  for (const [faction, f] of Object.entries(FACTION_BARKS)) {
    for (const id of f.silent ?? []) {
      const c = byId.get(id);
      if (!c || c.type !== 'unit' || c.faction !== faction) out.push(`${faction}/silent: no unit ${id} in this faction`);
      else if (f.cards[id]) out.push(`${faction}/silent: ${id} has a set of its own`);
      else if (!f.pools[c.tribe ?? '']) out.push(`${faction}/silent: ${id} is silent already (its tribe has no pool)`);
    }
  }
  for (const c of d.cards) if (c.type === 'hero' && !c.token && !FACTION_BARKS[c.faction]?.cards[c.id]) out.push(`${c.faction}/${c.id}: the hero ${c.name} has no barks`);
  return out;
}

/** Units that never speak (no set, no pool for their tribe), by faction: printed by the tool, not a failure. */
export function silentUnits(d: Deps): Record<string, string[]> {
  const out: Record<string, string[]> = {};
  for (const c of d.cards) {
    if (c.type !== 'unit' || !FACTION_BARKS[c.faction]) continue;
    const f = FACTION_BARKS[c.faction];
    if (f.cards[c.id] || (f.pools[c.tribe ?? ''] && !f.silent?.includes(c.id))) continue;
    (out[c.faction] ??= []).push(c.name);
  }
  return out;
}
