// What a complete hero story is (spec 21 R-E17), as a list of problems: used by tools/storycheck.ts and the tests.
import type { CardDef } from '../engine/types';
import type { Expedition } from './expeditions';
import type { HeroStory, StoryEvent, StoryOutcome } from './story';

export const MIN_WORDS = {
  intro: 220, battle: 45, eventText: 140, after: 35, camp: 70, boss: 140, victory: 180, finale: 280, defeat: 90,
} as const;
export const MAX_QUEST_WORDS = 45;
export const MAX_LABEL = 48;

const words = (ps: string[]): number => ps.join(' ').split(/\s+/).filter(Boolean).length;

interface Deps {
  expeditions: Expedition[];
  offerable: string[];
  hasCard: (id: string) => boolean;
  def: (id: string) => CardDef;
}

function outcomeProblems(o: StoryOutcome, where: string, d: Deps): string[] {
  const out: string[] = [];
  switch (o.kind) {
    case 'scrip': if (o.n < -30 || o.n > 35 || o.n === 0) out.push(`${where}: scrip ${o.n} is outside -30..35`); break;
    case 'crystal': if (o.n < -4 || o.n > 5 || o.n === 0) out.push(`${where}: crystal ${o.n} is outside -4..5`); break;
    case 'xp': if (o.n < 5 || o.n > 25) out.push(`${where}: xp ${o.n} is outside 5..25`); break;
    case 'card':
      if (!d.hasCard(o.id)) out.push(`${where}: no card ${o.id}`);
      else {
        const c = d.def(o.id);
        if (c.type === 'hero' || c.token || c.unimplemented) out.push(`${where}: ${o.id} is a hero, token or unplayable card`);
      }
      break;
    case 'order': if (o.id && !d.offerable.includes(o.id)) out.push(`${where}: order ${o.id} is not an offerable Order`); break;
    default: break;
  }
  return out;
}

function eventProblems(ev: StoryEvent, where: string, d: Deps): string[] {
  const out: string[] = [];
  if (!ev.title?.trim()) out.push(`${where}: no title`);
  if (words(ev.text) < MIN_WORDS.eventText) out.push(`${where}: text has ${words(ev.text)} words, needs ${MIN_WORDS.eventText}`);
  if (ev.choices.length < 2 || ev.choices.length > 3) out.push(`${where}: needs 2 or 3 choices`);
  ev.choices.forEach((c, i) => {
    const w = `${where} choice ${i + 1}`;
    if (!c.label.trim() || c.label.length > MAX_LABEL) out.push(`${w}: label must be 1-${MAX_LABEL} characters`);
    if (c.outcomes.length < 1 || c.outcomes.length > 3) out.push(`${w}: needs 1 to 3 outcomes`);
    if (words(c.after) < MIN_WORDS.after) out.push(`${w}: after has ${words(c.after)} words, needs ${MIN_WORDS.after}`);
    for (const o of c.outcomes) out.push(...outcomeProblems(o, w, d));
  });
  return out;
}

export function storyProblems(s: HeroStory, hero: string, d: Deps): string[] {
  const out: string[] = [];
  if (s.hero !== hero) out.push(`hero is ${s.hero}, expected ${hero}`);
  const qw = s.quest.split(/\s+/).filter(Boolean).length;
  if (qw < 8 || qw > MAX_QUEST_WORDS) out.push(`quest has ${qw} words, needs 8-${MAX_QUEST_WORDS}`);
  for (const e of d.expeditions) {
    const ch = s.chapters[e.id as keyof HeroStory['chapters']];
    if (!ch) { out.push(`no chapter for ${e.id}`); continue; }
    const at = (k: string) => `${e.id}.${k}`;
    if (!ch.title?.trim()) out.push(`${at('title')}: missing`);
    const need: [keyof typeof MIN_WORDS, string[], string][] = [
      ['intro', ch.intro, 'intro'], ['camp', ch.camp, 'camp'], ['boss', ch.boss, 'boss'], ['defeat', ch.defeat, 'defeat'],
      [e === d.expeditions[d.expeditions.length - 1] ? 'finale' : 'victory', ch.victory, 'victory'],
    ];
    for (const [k, ps, name] of need) if (!ps || words(ps) < MIN_WORDS[k]) out.push(`${at(name)}: ${ps ? words(ps) : 0} words, needs ${MIN_WORDS[k]}`);
    const fights = e.stops.filter((x) => x.kind === 'battle' || x.kind === 'elite').map((x) => x.id);
    for (const id of fights) if (!ch.battles?.[id] || words(ch.battles[id]) < MIN_WORDS.battle) out.push(`${at(`battles.${id}`)}: ${ch.battles?.[id] ? words(ch.battles[id]) : 0} words, needs ${MIN_WORDS.battle}`);
    for (const id of Object.keys(ch.battles ?? {})) if (!fights.includes(id)) out.push(`${at(`battles.${id}`)}: ${id} is not a battle or elite stop`);
    const evs = e.stops.filter((x) => x.kind === 'event').map((x) => x.id);
    for (const id of evs) { if (!ch.events?.[id]) out.push(`${at(`events.${id}`)}: missing`); else out.push(...eventProblems(ch.events[id], at(`events.${id}`), d)); }
    for (const id of Object.keys(ch.events ?? {})) if (!evs.includes(id)) out.push(`${at(`events.${id}`)}: ${id} is not an event stop`);
  }
  const all = JSON.stringify(s);
  if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(all)) out.push('contains control characters');
  if (all.includes('${')) out.push('contains ${, which a template string would read as code');
  return out;
}
