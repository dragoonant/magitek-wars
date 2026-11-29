// What a complete hero story is (spec 21 R-E17, PLAN D43), as a list of problems: used by tools/storycheck.ts and
// the tests. The limits keep scenes short and boxes readable (docs/WRITING-STYLE.md).
import type { CardDef } from '../engine/types';
import type { Expedition } from './expeditions';
import { STORY_PORTRAITS, type HeroStory, type Line, type StoryEvent, type StoryOutcome } from './story';
import { lineProblems } from '../match/barkcheck';

/** Boxes per scene, [fewest, most]. The finale is the last expedition's victory. */
export const BOXES = {
  intro: [6, 12], battle: [2, 4], event: [4, 9], after: [2, 4], camp: [3, 7], boss: [5, 10], victory: [5, 10],
  finale: [8, 14], defeat: [2, 4],
} as const;
/** Characters in one dialogue box (three lines on screen) and in one narration card. */
export const MAX_BOX = 160;
export const MAX_CARD = 200;
/** Narration cards in one scene. */
export const MAX_CARDS = 2;
/** Words in a whole chapter, every route and every choice counted. */
export const MAX_CHAPTER_WORDS = 1500;
export const MAX_QUEST_WORDS = 45;
export const MAX_LABEL = 48;
export const MAX_NAME = 22;

const wordsOf = (t: string): number => t.split(/\s+/).filter(Boolean).length;
const textOf = (l: Line): string => ('card' in l ? l.card : l.text);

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

/** Problems with one scene's boxes: the count, each box's length, the speakers. */
function linesProblems(s: HeroStory, ls: Line[] | undefined, [lo, hi]: readonly [number, number], where: string): string[] {
  if (!ls?.length) return [`${where}: missing`];
  const out: string[] = [];
  if (ls.length < lo || ls.length > hi) out.push(`${where}: ${ls.length} boxes, needs ${lo}-${hi}`);
  if (ls.filter((l) => 'card' in l).length > MAX_CARDS) out.push(`${where}: more than ${MAX_CARDS} narration cards`);
  const speakers = new Set<string>();
  ls.forEach((l, i) => {
    const at = `${where} box ${i + 1}`;
    const t = textOf(l);
    if (!t.trim()) out.push(`${at}: empty`);
    if ('card' in l) { if (t.length > MAX_CARD) out.push(`${at}: card has ${t.length} characters, at most ${MAX_CARD}`); return; }
    if (t.length > MAX_BOX) out.push(`${at}: ${t.length} characters, at most ${MAX_BOX} (split it into two boxes)`);
    if (!s.cast[l.who]) out.push(`${at}: ${l.who} is not in the cast`);
    if (l.as !== undefined && (!l.as.trim() || l.as.length > MAX_NAME)) out.push(`${at}: as must be 1-${MAX_NAME} characters`);
    speakers.add(l.who);
  });
  // exposition is a conversation, never a speech
  if (ls.length >= 4 && speakers.size < 2) out.push(`${where}: only one speaker; exposition is a question and an answer`);
  return out;
}

function eventProblems(s: HeroStory, ev: StoryEvent, where: string, d: Deps): string[] {
  const out: string[] = [];
  if (!ev.title?.trim()) out.push(`${where}: no title`);
  out.push(...linesProblems(s, ev.lines, BOXES.event, where));
  if (ev.choices.length < 2 || ev.choices.length > 3) out.push(`${where}: needs 2 or 3 choices`);
  ev.choices.forEach((c, i) => {
    const w = `${where} choice ${i + 1}`;
    if (!c.label.trim() || c.label.length > MAX_LABEL) out.push(`${w}: label must be 1-${MAX_LABEL} characters`);
    if (c.outcomes.length < 1 || c.outcomes.length > 3) out.push(`${w}: needs 1 to 3 outcomes`);
    out.push(...linesProblems(s, c.after, BOXES.after, `${w} after`));
    // R-E20: the choice is spoken of in battle, in a bubble
    out.push(...lineProblems(c.bark, `${w} bark`), ...lineProblems(c.boss, `${w} boss`));
    if (c.bark && c.bark === c.boss) out.push(`${w}: bark and boss are the same line`);
    for (const o of c.outcomes) out.push(...outcomeProblems(o, w, d));
  });
  return out;
}

export function storyProblems(s: HeroStory, hero: string, d: Deps): string[] {
  const out: string[] = [];
  if (s.hero !== hero) out.push(`hero is ${s.hero}, expected ${hero}`);
  const qw = wordsOf(s.quest);
  if (qw < 8 || qw > MAX_QUEST_WORDS) out.push(`quest has ${qw} words, needs 8-${MAX_QUEST_WORDS}`);
  const cast = Object.entries(s.cast ?? {});
  if (!cast.some(([, c]) => c.card === hero)) out.push(`cast: no entry whose card is ${hero} (the hero)`);
  for (const [k, c] of cast) {
    if (!c.name?.trim() || c.name.length > MAX_NAME) out.push(`cast.${k}: name must be 1-${MAX_NAME} characters`);
    if (c.card !== undefined && !d.hasCard(c.card)) out.push(`cast.${k}: no card ${c.card}`);
    if (c.portrait !== undefined && !(STORY_PORTRAITS as readonly string[]).includes(c.portrait)) out.push(`cast.${k}: no story portrait ${c.portrait}`);
    if (c.card !== undefined && c.portrait !== undefined) out.push(`cast.${k}: a card or a portrait, not both`);
  }
  for (const e of d.expeditions) {
    const ch = s.chapters?.[e.id as keyof HeroStory['chapters']];
    if (!ch) { out.push(`no chapter for ${e.id}`); continue; }
    const at = (k: string) => `${e.id}.${k}`;
    if (!ch.title?.trim()) out.push(`${at('title')}: missing`);
    const last = e === d.expeditions[d.expeditions.length - 1];
    out.push(...linesProblems(s, ch.intro, BOXES.intro, at('intro')));
    out.push(...linesProblems(s, ch.camp, BOXES.camp, at('camp')));
    out.push(...linesProblems(s, ch.boss, BOXES.boss, at('boss')));
    out.push(...linesProblems(s, ch.defeat, BOXES.defeat, at('defeat')));
    out.push(...linesProblems(s, ch.victory, last ? BOXES.finale : BOXES.victory, at('victory')));
    const fights = e.stops.filter((x) => x.kind === 'battle' || x.kind === 'elite').map((x) => x.id);
    for (const id of fights) out.push(...linesProblems(s, ch.battles?.[id], BOXES.battle, at(`battles.${id}`)));
    for (const id of Object.keys(ch.battles ?? {})) if (!fights.includes(id)) out.push(`${at(`battles.${id}`)}: ${id} is not a battle or elite stop`);
    const evs = e.stops.filter((x) => x.kind === 'event').map((x) => x.id);
    for (const id of evs) { if (!ch.events?.[id]) out.push(`${at(`events.${id}`)}: missing`); else out.push(...eventProblems(s, ch.events[id], at(`events.${id}`), d)); }
    for (const id of Object.keys(ch.events ?? {})) if (!evs.includes(id)) out.push(`${at(`events.${id}`)}: ${id} is not an event stop`);
    const w = chapterWords(ch);
    if (w > MAX_CHAPTER_WORDS) out.push(`${e.id}: ${w} words, at most ${MAX_CHAPTER_WORDS} (shorten it)`);
  }
  const all = JSON.stringify(s);
  if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(all)) out.push('contains control characters');
  if (all.includes('${')) out.push('contains ${, which a template string would read as code');
  return out;
}

/** Every word in a chapter, all routes and choices. */
export function chapterWords(ch: HeroStory['chapters']['thrumhollow']): number {
  const ls: Line[] = [
    ...ch.intro, ...ch.camp, ...ch.boss, ...ch.victory, ...ch.defeat, ...Object.values(ch.battles).flat(),
    ...Object.values(ch.events).flatMap((e) => [...e.lines, ...e.choices.flatMap((c) => c.after)]),
  ];
  return ls.reduce((n, l) => n + wordsOf(textOf(l)), 0);
}
