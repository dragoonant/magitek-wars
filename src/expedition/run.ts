// Hero Expeditions (docs/spec/21-expeditions.md, PLAN D33, D34), the Path of Champions-style mode. Pure data and rules: no DOM, no storage. Everything random
// comes from the run's own seeded generator, stored in the run, so a run replays from its seed (R-E1).
import type { FactionId, Fitting, Order, Seat, Setup } from '../engine/types';
import { LIMITS } from '../engine/types';
import { def } from '../engine/query';
import { autoDeck, collectible } from '../data/decks';
import type { Difficulty } from '../ai/ai';
import { cardFor, eventCrystal } from '../run/events';
import { chapterOf } from './storyreg';
import type { Line, StoryChoice, StoryOutcome } from './story';
import { HEROES, RANK_FIELD, RANK_REST, RANK_SCRIP, XP, hero, relicSlots, starterList } from './heroes';
import { ORDERS, OFFERABLE, order, type RunOrder } from './orders';
import { OFFERABLE_FITTINGS, canFit, engineFitting, fitting } from './fittings';
import { expedition, stopOf, type Expedition, type Foe, type Stop, type StopKind } from './expeditions';

export type BattleKind = 'battle' | 'elite' | 'boss';
export interface Battle { setup: Setup; foeName: string; level: Difficulty; kind: BattleKind; orders: string[]; faction: FactionId }
export interface Offer { bundles: string[][]; scrip: number; xp: number }
export interface Shop {
  cards: { id: string; price: number; sold: boolean }[];
  fitting: { id: string; price: number; sold: boolean };
  order: { id: string; price: number; sold: boolean } | null;
  repairSold: boolean;
}
export type PickKind = 'order' | 'fitting' | 'recruit';
export interface Pick { kind: PickKind; options: string[] }

export type RunPhase = 'map' | 'scene' | 'battle' | 'reward' | 'pick' | 'fit' | 'rest' | 'depot' | 'event' | 'eventRemove' | 'won' | 'lost';

export interface RunState {
  v: 2;
  seed: number;
  rng: number;
  /** The lead hero's card id (R-E1). */
  hero: string;
  faction: FactionId;
  expedition: string;
  /** The lead's rank when the run began: its unlocks apply to the whole run (R-E13). */
  rank: number;
  deck: string[];
  crystal: number;
  scrip: number;
  /** Order ids, in the order gained (R-E7). */
  orders: string[];
  /** Card id -> Fitting id (R-E8). */
  fittings: Record<string, string>;
  /** Heroes who joined at Recruit stops (R-E9). */
  recruits: string[];
  /** Relics equipped for this run (R-E18): kept between runs, chosen before it. */
  relics: string[];
  /** Hard mode (R-E19): tougher foes, more XP. */
  hard: boolean;
  /** Stop the player stands on (null before the first). */
  at: string | null;
  visited: string[];
  phase: RunPhase;
  battle: Battle | null;
  offer: Offer | null;
  shop: Shop | null;
  pick: Pick | null;
  /** A Fitting waiting for its card, and where to go after (R-E8). */
  fitWith: { id: string; back: 'map' | 'depot' } | null;
  /** The hero's story scene at an event stop (R-E17): the stop id, the choice taken, what it gave, what still waits. */
  event?: { id: string; result: string[]; chosen: number | null; pending: ('remove' | 'fitting')[] } | null;
  /** A story scene on screen (R-E17), and the phase that follows it. */
  scene: { key: string; then: RunPhase } | null;
  /** Every story scene shown this run, in order, for the journal: intro, battle:<stop>, event:<stop>:<choice>, camp, boss, victory, defeat. */
  scenes: string[];
  /** Relics offered for this win (R-E18), set when the win is banked; null once one is taken. */
  relicOffer?: string[] | null;
  /** Rank XP earned this run, and how much of it the profile already holds (R-E13). */
  xp: number;
  xpBanked: number;
  wins: number;
  log: string[];
}

export const MIN_DECK = 12;
export const REST_REPAIR = 6;
/** R-E5 field repairs after every won battle (BALANCE R-2). */
export const FIELD_REPAIR = 3;
export const DEPOT = { card: 15, hero: 30, fitting: 25, order: 40, repair: 5, repairPrice: 20 } as const;
const SCRIP: Record<BattleKind, number> = { battle: 10, elite: 25, boss: 50 };

export const FACTION_NAMES: Record<FactionId, string> = {
  prism: 'Dominion', ember: 'Ashen Choir', tide: 'Gale Exchange', coil: 'Sedgekin', storm: 'Free Gauge', under: 'Blackwick',
};

// ---------- random ----------
function next(r: RunState): number {
  r.rng = (r.rng + 0x6d2b79f5) >>> 0;
  let t = r.rng;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
const int = (r: RunState, n: number): number => Math.floor(next(r) * n);
function shuffled<T>(rand: () => number, list: T[]): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
const rr = (r: RunState) => () => next(r);

/** A generator fixed by a name, so a stop's foe deck is the same every time (R-E6). */
function fixedRandom(name: string): () => number {
  let h = 2166136261;
  for (let i = 0; i < name.length; i++) h = Math.imul(h ^ name.charCodeAt(i), 16777619) >>> 0;
  let a = h || 1;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---------- the run's numbers ----------
/** Every power the run holds: its Orders, then its relics (R-E18). */
const runOrders = (r: RunState): RunOrder[] => [...r.orders, ...(r.relics ?? [])].map(order);
const runBonus = (r: RunState, k: 'battleScrip' | 'fieldRepair' | 'startScrip' | 'depotDiscount' | 'restRepair'): number =>
  runOrders(r).reduce((n, o) => n + (o.run?.[k] ?? 0), 0);
export function fieldRepair(r: RunState): number {
  return FIELD_REPAIR + (r.rank >= 7 ? RANK_FIELD : 0) + runBonus(r, 'fieldRepair');
}
export function restRepair(r: RunState): number {
  return REST_REPAIR + (r.rank >= 4 ? RANK_REST : 0) + runBonus(r, 'restRepair');
}
export function battleScrip(r: RunState, kind: BattleKind): number {
  return SCRIP[kind] + runBonus(r, 'battleScrip');
}
/** A depot price after relic discounts; never below 5 (R-E10). */
export function depotPrice(r: RunState, base: number): number {
  return Math.max(5, base - runBonus(r, 'depotDiscount'));
}
/** R-E19 Hard mode: rank XP is half again. */
const hardXp = (r: RunState, n: number): number => (r.hard ? Math.round(n * 1.5) : n);
export const HARD = { crystal: 4, order: 'foe-bulwark' } as const;
/** Every hero in the run: the lead, then recruits. */
export const runHeroes = (r: RunState): string[] => [r.hero, ...r.recruits];
/** The factions the faction bundle draws from (R-E12). */
export const runFactions = (r: RunState): FactionId[] => [...new Set(runHeroes(r).map((h) => hero(h).faction))];

// ---------- start (R-E1, R-E2, R-E13) ----------
export function newRun(heroId: string, expeditionId: string, seed: number, rank = 1, opts: { relics?: string[]; hard?: boolean } = {}): RunState {
  const h = hero(heroId);
  expedition(expeditionId);
  const relics = opts.relics ?? [];
  // R-E18: no more relics than the rank's slots, each a real relic, no repeats
  if (relics.length > relicSlots(rank)) throw new Error(`run: rank ${rank} has ${relicSlots(rank)} relic slots, not ${relics.length}`);
  for (const id of relics) if (order(id).rarity !== 'relic') throw new Error(`run: ${id} is not a relic`);
  if (new Set(relics).size !== relics.length) throw new Error('run: a relic is equipped twice');
  const r: RunState = {
    v: 2, seed, rng: seed >>> 0 || 1, hero: h.id, faction: h.faction, expedition: expeditionId, rank,
    deck: starterList(h), crystal: LIMITS.spire, scrip: 0, orders: [], fittings: {}, recruits: [], relics: [...relics], hard: !!opts.hard,
    at: null, visited: [], phase: 'map', battle: null, offer: null, shop: null, pick: null, fitWith: null, event: null, scene: null, scenes: [],
    xp: 0, xpBanked: 0, wins: 0, log: [],
  };
  r.orders.push(h.innateOrder);
  if (rank >= 2) r.scrip += RANK_SCRIP;
  if (rank >= 3) r.orders.push(h.signatureOrder);
  if (rank >= 5) r.fittings[h.id] = h.signatureFitting;
  if (rank >= 6) {
    const commons = ORDERS.filter((o) => o.rarity === 'common' && !r.orders.includes(o.id));
    r.orders.push(commons[int(r, commons.length)].id);
  }
  if (rank >= 8) r.orders.push(h.masteryOrder);
  r.scrip += runBonus(r, 'startScrip');
  r.log.push(`${def(h.id).name} sets out on ${expedition(expeditionId).name}${r.hard ? ' (hard)' : ''}.`);
  showScene(r, 'intro', 'map');
  return r;
}

export const exp = (r: RunState): Expedition => expedition(r.expedition);
export const stop = (r: RunState, id: string): Stop => stopOf(exp(r), id);

/** Stops the player may move to now (R-E3). */
export function choices(r: RunState): Stop[] {
  if (r.phase !== 'map') return [];
  if (r.at === null) return exp(r).stops.filter((s) => s.row === 0);
  return stop(r, r.at).to.map((id) => stop(r, id));
}

// ---------- foes (R-E6) ----------
export function foeFaction(r: RunState, foe: Foe, kind: StopKind): [FactionId, FactionId] {
  const [a, b] = [foe.factions[0], foe.factions[1] ?? foe.factions[0]];
  // R-E6: a boss of the hero's own faction is swapped to its alt faction; a boss with no alt fights its own side
  if (kind === 'boss' && a === r.faction && foe.alt) return [foe.alt, foe.alt];
  return [a, b];
}

export function foeDeck(r: RunState, s: Stop): string[] {
  const foe = s.foe!;
  const [a, b] = foeFaction(r, foe, s.kind);
  const full = autoDeck(a, b);
  const heroes = full.filter((id) => def(id).type === 'hero');
  const keep = s.kind === 'boss' ? heroes : heroes.length ? [heroes[0], heroes[0]] : [];
  const rest = shuffled(fixedRandom(`${r.expedition}:${s.id}:${a}:${b}`), full.filter((id) => def(id).type !== 'hero'));
  return [...keep, ...rest].slice(0, foe.size);
}

/** The boss is named for the faction it fields (R-E6): its alt faction brings that faction's leader. */
export function foeName(r: RunState, s: Stop): string {
  return s.kind === 'boss' ? bossName(r.faction, s.foe!) : s.foe!.name;
}

/** The boss a hero of this faction meets (R-E6): the alt faction's leader when the boss would be the hero's own. */
export function bossName(heroFaction: FactionId, foe: Foe): string {
  return foe.factions[0] === heroFaction && foe.alt ? BOSS_NAMES[foe.alt] : foe.name;
}
const BOSS_NAMES: Record<FactionId, string> = {
  storm: 'Foreman Otto Brandt', coil: 'Speaker Ulla of the Ninth Root', under: 'Mother Agna Vell', tide: 'Captain Dasha Quill',
  ember: 'Cantor Ebbe', prism: 'Marshal Ilse Corrow',
};

/** The card that speaks for a boss in battle (R-E20), by the boss's name. */
const BOSS_CARDS: Record<string, string> = {
  'Foreman Otto Brandt': 'storm-ness', 'Speaker Ulla of the Ninth Root': 'coil-aruvi', 'Mother Agna Vell': 'under-penn',
  'Captain Dasha Quill': 'tide-maren', 'Cantor Ebbe': 'ember-crucible', 'Marshal Ilse Corrow': 'prism-tamsin',
  'Lieutenant Senna Kale': 'prism-orrin',
};

/**
 * Who speaks in the battle at hand, and the lines the story gives them (R-E20): the hero commands the player's side;
 * a boss commands the foe's (an ordinary foe has no commander). The hero opens the first battle after an event stop
 * with that choice's `bark`; the boss opens its battle with the `boss` line of the run's last choice.
 */
export function battleVoices(r: RunState): { leads: [string | null, string | null]; opening: [string | null, string | null] } {
  const b = r.battle;
  if (!b) throw new Error('run: no battle to speak in');
  const boss = b.kind === 'boss' ? BOSS_CARDS[b.foeName] ?? null : null;
  const ch = chapterOf(r.hero, r.expedition);
  const picked = (key: string): StoryChoice | null => { const [, id, n] = key.split(':'); return ch.events[id]?.choices[Number(n)] ?? null; };
  const isFight = (k: string) => k === 'boss' || k.startsWith('battle:');
  // the scenes so far end with this battle's own; look back from the one before it
  const past = r.scenes.slice(0, isFight(r.scenes[r.scenes.length - 1] ?? '') ? -1 : undefined);
  let last: StoryChoice | null = null, fresh = true;
  for (let i = past.length - 1; i >= 0 && !last; i--) {
    if (past[i].startsWith('event:')) last = picked(past[i]);
    else if (isFight(past[i])) fresh = false;
  }
  return { leads: [r.hero, boss], opening: [last && fresh && !boss ? last.bark : null, last && boss ? last.boss : null] };
}

const engineOrder = (o: RunOrder): Order => ({
  id: o.id, name: o.name, text: o.text,
  ...(o.auras ? { auras: o.auras } : {}), ...(o.costAuras ? { costAuras: o.costAuras } : {}), ...(o.abilities ? { abilities: o.abilities } : {}),
});

/** The run's Fittings as the engine reads them (R-X5): only cards still in the deck. */
export function deckFittings(r: RunState): Record<string, Fitting> {
  const out: Record<string, Fitting> = {};
  for (const [card, fit] of Object.entries(r.fittings)) if (r.deck.includes(card)) out[card] = engineFitting(fit);
  return out;
}

/** The engine setup for a stop's battle: both decks, both Crystals, both sides' gear (R-X3 to R-X6). */
/** The foe's Orders for a stop: its own, a boss's second phase (R-E6), and Hard mode's (R-E19). */
export function foeOrders(r: RunState, s: Stop): string[] {
  const foe = s.foe!;
  const swapped = s.kind === 'boss' && foeFaction(r, foe, s.kind)[0] !== foe.factions[0];
  const out = [...((swapped ? foe.altOrders : undefined) ?? foe.orders ?? [])];
  if (s.kind === 'boss') out.push(`phase-${foeFaction(r, foe, s.kind)[0]}`);
  if (r.hard && !out.includes(HARD.order)) out.push(HARD.order);
  return out;
}
const HARDER: Record<Difficulty, Difficulty> = { easy: 'normal', normal: 'hard', hard: 'hard' };

function battleFor(r: RunState, s: Stop): Battle {
  const foe = s.foe!;
  const deck = foeDeck(r, s);
  const foeCrystal = r.hard ? Math.min(LIMITS.spire, foe.crystal + HARD.crystal) : foe.crystal;
  const orders = foeOrders(r, s);
  const fits = deckFittings(r);
  const early = runHeroes(r).filter((h) => r.deck.includes(h));
  const setup: Setup = {
    seed: int(r, 0x7fffffff), decks: [[...r.deck], deck], startSpire: [r.crystal, foeCrystal],
    gear: [
      { early, fittings: fits, orders: runOrders(r).filter((o) => o.auras || o.costAuras || o.abilities).map(engineOrder) },
      { orders: orders.map((id) => engineOrder(order(id))) },
    ],
  };
  const level = r.hard ? HARDER[foe.level] : foe.level;
  return { setup, foeName: foeName(r, s), level, kind: s.kind as BattleKind, orders, faction: foeFaction(r, foe, s.kind)[0] };
}

// ---------- moving (R-E3, R-E4) ----------
export function enter(r: RunState, id: string): void {
  if (!choices(r).some((s) => s.id === id)) throw new Error(`run: ${id} is not reachable from here`);
  r.at = id;
  r.visited.push(id);
  const s = stop(r, id);
  const row = `Stop ${s.row + 1}`;
  if (s.kind === 'battle' || s.kind === 'elite' || s.kind === 'boss') {
    r.battle = battleFor(r, s);
    r.phase = 'battle';
    r.log.push(`${row}: battle with ${r.battle.foeName}.`);
    // R-E17: every fight is met in a scene first (the boss in its confrontation), then the briefing
    showScene(r, s.kind === 'boss' ? 'boss' : `battle:${s.id}`, 'battle');
  } else if (s.kind === 'rest') {
    r.phase = 'rest';
    r.log.push(`${row}: a rest stop.`);
    if (!r.scenes.includes('camp')) showScene(r, 'camp', 'rest');
  } else if (s.kind === 'event') {
    const ev = chapterOf(r.hero, r.expedition).events[s.id];
    if (!ev) throw new Error(`run: ${r.hero} has no story scene for ${r.expedition} stop ${s.id}`);
    r.event = { id: s.id, result: [], chosen: null, pending: [] };
    r.phase = 'event';
    r.log.push(`${row}: ${ev.title}.`);
  } else if (s.kind === 'depot') {
    r.shop = makeShop(r);
    r.phase = 'depot';
    r.log.push(`${row}: a supply depot.`);
  } else if (s.kind === 'order') {
    r.pick = { kind: 'order', options: orderChoices(r, 3) };
    r.phase = 'pick';
    r.log.push(`${row}: a command post.`);
  } else if (s.kind === 'cache') {
    r.pick = { kind: 'fitting', options: fittingChoices(r, 3) };
    r.phase = 'pick';
    r.log.push(`${row}: a parts cache.`);
  } else {
    const open = HEROES.map((h) => h.id).filter((h) => !runHeroes(r).includes(h));
    r.pick = { kind: 'recruit', options: shuffled(rr(r), open).slice(0, 2) };
    r.phase = 'pick';
    r.log.push(`${row}: a recruiting post.`);
  }
}

function afterStop(r: RunState): void {
  r.phase = 'map';
}

// ---------- saves from before PLAN D41 (R-E16) ----------
/** Bring a run saved by an earlier build up to date: fields added since, Orders no longer in the game, an old shared
 *  event (now the hero's own scene for that stop). Never drops progress: deck, Crystal, scrip, XP and position stay. */
export function migrateRun(r: RunState): RunState {
  const known = new Set(ORDERS.map((o) => o.id));
  r.scene ??= null;
  r.scenes ??= [];
  r.relics ??= [];
  r.hard ??= false;
  r.orders = r.orders.filter((id) => known.has(id));
  if (r.shop?.order && !known.has(r.shop.order.id)) r.shop.order = null;
  if (r.pick?.kind === 'order') r.pick.options = r.pick.options.filter((id) => known.has(id));
  if (r.event && (r.event as { chosen?: unknown }).chosen === undefined) {
    // the old shared events are gone: the stop now holds the hero's own scene, not yet decided
    if (r.phase === 'event' && r.at) r.event = { id: r.at, result: [], chosen: null, pending: [] };
    else if (r.phase === 'eventRemove' && r.at) r.event = { id: r.at, result: [], chosen: 0, pending: [] };
    else r.event = null;
  }
  return r;
}

// ---------- the story (R-E17) ----------
/** Put a story scene on screen; `then` is the phase it leads to. */
function showScene(r: RunState, key: string, then: RunPhase): void {
  r.scene = { key, then };
  r.phase = 'scene';
  r.scenes.push(key);
}

export function continueScene(r: RunState): void {
  if (r.phase !== 'scene' || !r.scene) throw new Error('run: no story scene to close');
  r.phase = r.scene.then;
  r.scene = null;
}

/** The title and dialogue boxes of a scene key (also every journal entry). An event's boxes run on through the choice. */
export function sceneText(r: RunState, key: string): { title: string; lines: Line[] } {
  const ch = chapterOf(r.hero, r.expedition);
  const [k, a, b] = key.split(':');
  switch (k) {
    case 'intro': return { title: ch.title, lines: ch.intro };
    case 'camp': return { title: 'Camp', lines: ch.camp };
    case 'boss': { const b = exp(r).stops.find((x) => x.kind === 'boss')!; return { title: foeName(r, b), lines: ch.boss }; }
    case 'victory': return { title: 'Victory', lines: ch.victory };
    case 'defeat': return { title: 'Defeat', lines: ch.defeat };
    case 'battle': {
      const ls = ch.battles[a];
      if (!ls) throw new Error(`run: ${r.hero} has no scene for ${r.expedition} battle ${a}`);
      return { title: stop(r, a).foe?.name ?? 'Battle', lines: ls };
    }
    case 'event': {
      const ev = ch.events[a];
      const c = b !== undefined ? ev.choices[Number(b)] : undefined;
      return { title: ev.title, lines: c ? [...ev.lines, { card: `You chose: ${c.label}.` }, ...c.after] : ev.lines };
    }
    default: throw new Error(`run: unknown scene ${key}`);
  }
}

/** What an outcome does, in the words printed beside its choice (open information). */
export function describeOutcome(r: RunState, o: StoryOutcome): string {
  switch (o.kind) {
    case 'scrip': return o.n > 0 ? `+${o.n} scrip` : `costs ${-o.n} scrip`;
    case 'crystal': return `Crystal ${o.n > 0 ? '+' : ''}${o.n}`;
    case 'card': return `gain ${def(o.id).name}`;
    case 'randomCard': return `a random ${o.pool === 'mine' ? `${FACTION_NAMES[r.faction]} ` : o.pool === 'other' ? 'other-faction ' : ''}card${o.minCost ? ` (cost ${o.minCost}+)` : ''}`;
    case 'remove': return 'remove a card';
    case 'order': return o.id ? `the Order ${order(o.id).name}` : 'a random common Order';
    case 'fitting': return 'a Fitting';
    case 'xp': return `+${o.n} rank XP`;
    default: throw new Error('run: unknown outcome');
  }
}

/** Why a story choice cannot be taken now, or null. */
export function whyNotChoice(r: RunState, index: number): string | null {
  const ev = r.event ? chapterOf(r.hero, r.expedition).events[r.event.id] : undefined;
  const c = ev?.choices[index];
  if (!c) return 'There is no such choice.';
  const price = c.outcomes.reduce((n, o) => n + (o.kind === 'scrip' && o.n < 0 ? -o.n : 0), 0);
  if (price > r.scrip) return `Needs ${price} scrip.`;
  return null;
}

// ---------- battles and rewards (R-E5, R-E12, R-E13) ----------
function cardPool(factions: FactionId[] | null, minCost: number, ids?: string[]): string[] {
  const all = ids ? ids.map(def) : collectible();
  return all.filter((c) => c.type !== 'hero' && !c.token && (factions === null || factions.includes(c.faction)) && c.cost >= minCost).map((c) => c.id);
}
function bundle(r: RunState, pool: string[], fallback: string[], n: number, avoid: Set<string>): string[] {
  const fresh = (list: string[]) => shuffled(rr(r), list.filter((id) => !avoid.has(id)));
  const out = fresh(pool).slice(0, n);
  for (const id of fresh(fallback)) if (out.length < n && !out.includes(id)) out.push(id);
  for (const id of out) avoid.add(id);
  return out;
}

export function finishBattle(r: RunState, winner: Seat | 'draw' | null, myCrystal: number): void {
  if (r.phase !== 'battle' || !r.battle) throw new Error('run: no battle to finish');
  const kind = r.battle.kind;
  r.crystal = Math.max(0, Math.min(LIMITS.spire, myCrystal));
  r.battle = null;
  if (winner !== 0 || r.crystal <= 0) {
    r.log.push(winner === 'draw' ? 'The battle ended in a draw: the expedition is over.' : 'The Crystal fell: the expedition is over.');
    showScene(r, 'defeat', 'lost');
    return;
  }
  r.wins += 1;
  const xp = hardXp(r, XP[kind]);
  r.xp += xp;
  r.crystal = Math.min(LIMITS.spire, r.crystal + fieldRepair(r));
  if (kind === 'boss') {
    const bonus = hardXp(r, XP.perStar * exp(r).stars);
    r.xp += bonus;
    r.log.push(`${exp(r).name} is won. ${def(r.hero).name} earns ${xp + bonus} rank XP for the final battle.`);
    showScene(r, 'victory', 'won');
    return;
  }
  const n = kind === 'battle' ? 2 : 3;
  const min = kind === 'battle' ? 0 : 3;
  const avoid = new Set<string>();
  const h = hero(r.hero);
  const bundles = [
    bundle(r, cardPool(null, min, h.pool), cardPool(null, 0, h.pool), n, avoid),
    bundle(r, cardPool(runFactions(r), min), cardPool(runFactions(r), 0), n, avoid),
    bundle(r, cardPool(null, min), cardPool(null, 0), n, avoid),
  ];
  const scrip = battleScrip(r, kind);
  r.scrip += scrip;
  r.offer = { bundles, scrip, xp };
  r.phase = 'reward';
}

/** Take one bundle by index, or none (R-E12). After an elite, a Fitting pick follows (R-E8). */
export function takeReward(r: RunState, index: number | null): void {
  if (r.phase !== 'reward' || !r.offer) throw new Error('run: no reward to take');
  if (index !== null) {
    const b = r.offer.bundles[index];
    if (!b) throw new Error(`run: no bundle ${index}`);
    r.deck.push(...b);
    r.log.push(`Took ${b.map((id) => def(id).name).join(' and ')}.`);
  } else r.log.push('Took no cards.');
  r.offer = null;
  const here = r.at ? stop(r, r.at) : null;
  if (here?.kind === 'elite') {
    r.pick = { kind: 'fitting', options: fittingChoices(r, 3) };
    r.phase = 'pick';
  } else afterStop(r);
}

// ---------- Orders, Fittings, Recruits (R-E7 to R-E9) ----------
function orderChoices(r: RunState, n: number): string[] {
  return shuffled(rr(r), OFFERABLE.filter((id) => !r.orders.includes(id))).slice(0, n);
}
function fittingChoices(r: RunState, n: number): string[] {
  return shuffled(rr(r), [...OFFERABLE_FITTINGS]).slice(0, n);
}

/** Cards in the deck a Fitting can go on (R-E8). */
export function fitTargets(r: RunState, fitId: string): string[] {
  return [...new Set(r.deck)].filter((id) => canFit(fitId, id));
}

/** Take one of the offered options, or none. A Fitting then waits for its card (phase 'fit'). */
export function choosePick(r: RunState, option: string | null): void {
  if (r.phase !== 'pick' || !r.pick) throw new Error('run: nothing to pick');
  const p = r.pick;
  if (option !== null && !p.options.includes(option)) throw new Error(`run: ${option} was not offered`);
  r.pick = null;
  if (option === null) {
    r.log.push(p.kind === 'recruit' ? 'Nobody joined.' : `Took no ${p.kind === 'order' ? 'Order' : 'Fitting'}.`);
    afterStop(r);
    return;
  }
  if (p.kind === 'order') {
    r.orders.push(option);
    r.log.push(`New Order: ${order(option).name}.`);
    afterStop(r);
  } else if (p.kind === 'fitting') {
    r.fitWith = { id: option, back: 'map' };
    r.phase = 'fit';
  } else {
    const h = hero(option);
    const support = Object.keys(h.starter).filter((id) => id !== h.id).slice(0, 2);
    r.recruits.push(h.id);
    r.deck.push(h.id, h.id, ...support.flatMap((id) => [id, id]));
    r.log.push(`${def(h.id).name} joins the expedition.`);
    afterStop(r);
  }
}

/** Fit the waiting Fitting on a card (all copies), or give it up. A card's old Fitting is replaced (R-E8). */
export function fit(r: RunState, card: string | null): void {
  if (r.phase !== 'fit' || !r.fitWith) throw new Error('run: no Fitting waiting');
  const { id, back } = r.fitWith;
  if (card !== null) {
    if (!r.deck.includes(card)) throw new Error(`run: ${card} is not in the deck`);
    if (!canFit(id, card)) throw new Error(`run: ${fitting(id).name} cannot go on ${card}`);
    r.fittings[card] = id;
    r.log.push(`Fitted ${def(card).name} with ${fitting(id).name}.`);
  } else r.log.push(`Left ${fitting(id).name} behind.`);
  r.fitWith = null;
  r.phase = back === 'depot' ? 'depot' : 'map';
}

// ---------- rest, depot, events ----------
/** RULING: the lead hero cannot be removed from its own expedition. */
function whyNotRemove(r: RunState, card: string): string | null {
  if (r.deck.length <= MIN_DECK) return `The deck cannot go below ${MIN_DECK} cards.`;
  if (card === r.hero) return 'Your lead hero stays with the expedition.';
  if (!r.deck.includes(card)) return 'That card is not in the deck.';
  return null;
}
export const canRemove = (r: RunState, card: string): boolean => whyNotRemove(r, card) === null;

function removeCard(r: RunState, card: string): void {
  const why = whyNotRemove(r, card);
  if (why) throw new Error(`run: ${why}`);
  r.deck.splice(r.deck.indexOf(card), 1);
  if (!r.deck.includes(card)) delete r.fittings[card];
}

/** R-E4 Rest: repair, or remove one card. */
export function rest(r: RunState, choice: { kind: 'repair' } | { kind: 'remove'; card: string }): void {
  if (r.phase !== 'rest') throw new Error('run: not at a rest stop');
  if (choice.kind === 'repair') {
    const before = r.crystal;
    r.crystal = Math.min(LIMITS.spire, r.crystal + restRepair(r));
    r.log.push(`Repaired the Crystal by ${r.crystal - before}.`);
  } else {
    removeCard(r, choice.card);
    r.log.push(`Removed ${def(choice.card).name}.`);
  }
  afterStop(r);
}

function makeShop(r: RunState): Shop {
  const mine = shuffled(rr(r), cardPool(runFactions(r), 0)).slice(0, 2);
  const any = shuffled(rr(r), collectible().filter((c) => !c.token && !mine.includes(c.id)).map((c) => c.id)).slice(0, 1);
  const cards = [...mine, ...any].map((id) => ({ id, price: depotPrice(r, def(id).type === 'hero' ? DEPOT.hero : DEPOT.card), sold: false }));
  const ord = orderChoices(r, 1)[0];
  return {
    cards, fitting: { id: fittingChoices(r, 1)[0], price: depotPrice(r, DEPOT.fitting), sold: false },
    order: ord ? { id: ord, price: depotPrice(r, DEPOT.order), sold: false } : null, repairSold: false,
  };
}

/** R-E10: buy 'card:<id>', 'fitting', 'order' or 'repair'. Returns why it was refused, or null. */
export function buy(r: RunState, what: string): string | null {
  if (r.phase !== 'depot' || !r.shop) throw new Error('run: not at a supply depot');
  const sh = r.shop;
  const pay = (price: number): string | null => (r.scrip < price ? `Needs ${price} scrip.` : null);
  if (what === 'repair') {
    if (sh.repairSold) return 'The repair is already used.';
    const price = depotPrice(r, DEPOT.repairPrice);
    const why = pay(price);
    if (why) return why;
    r.scrip -= price;
    r.crystal = Math.min(LIMITS.spire, r.crystal + DEPOT.repair);
    sh.repairSold = true;
    r.log.push(`Bought a repair.`);
    return null;
  }
  if (what === 'order') {
    if (!sh.order || sh.order.sold) return 'That Order is not for sale.';
    const why = pay(sh.order.price);
    if (why) return why;
    r.scrip -= sh.order.price;
    sh.order.sold = true;
    r.orders.push(sh.order.id);
    r.log.push(`Bought the Order ${order(sh.order.id).name}.`);
    return null;
  }
  if (what === 'fitting') {
    if (sh.fitting.sold) return 'That Fitting is not for sale.';
    if (fitTargets(r, sh.fitting.id).length === 0) return 'No card in your deck can take it.';
    const why = pay(sh.fitting.price);
    if (why) return why;
    r.scrip -= sh.fitting.price;
    sh.fitting.sold = true;
    r.fitWith = { id: sh.fitting.id, back: 'depot' };
    r.phase = 'fit';
    return null;
  }
  const id = what.startsWith('card:') ? what.slice(5) : what;
  const item = sh.cards.find((c) => c.id === id && !c.sold);
  if (!item) return 'That card is not for sale.';
  const why = pay(item.price);
  if (why) return why;
  r.scrip -= item.price;
  item.sold = true;
  r.deck.push(item.id);
  r.log.push(`Bought ${def(item.id).name}.`);
  return null;
}

export function leaveDepot(r: RunState): void {
  if (r.phase !== 'depot') throw new Error('run: not at a supply depot');
  r.shop = null;
  afterStop(r);
}

/** R-E11/R-E17: take one of the story scene's choices. Returns why it was refused, or null. Its aftermath is then
 *  shown (phase 'event' with a chosen choice) until continueEvent; a card to remove or a Fitting to pick follows. */
export function chooseEvent(r: RunState, index: number): string | null {
  if (r.phase !== 'event' || !r.event) throw new Error('run: no event here');
  if (r.event.chosen !== null) throw new Error('run: this scene is already decided');
  const ev = chapterOf(r.hero, r.expedition).events[r.event.id];
  const why = whyNotChoice(r, index);
  if (why) return why;
  const ch = ev.choices[index];
  const result: string[] = [];
  for (const o of ch.outcomes) {
    if (o.kind === 'scrip') { r.scrip += o.n; result.push(o.n > 0 ? `+${o.n} scrip` : `paid ${-o.n} scrip`); }
    else if (o.kind === 'crystal') {
      const before = r.crystal;
      r.crystal = eventCrystal(r.crystal, o.n);
      result.push(`Crystal ${r.crystal - before >= 0 ? '+' : ''}${r.crystal - before}`);
    } else if (o.kind === 'card') { r.deck.push(o.id); result.push(`gained ${def(o.id).name}`); }
    else if (o.kind === 'randomCard') {
      const id = cardFor(o.pool, r.faction, o.minCost ?? 0, next(r));
      r.deck.push(id);
      result.push(`gained ${def(id).name}`);
    } else if (o.kind === 'remove') {
      if (r.deck.length > MIN_DECK) r.event.pending.push('remove');
      else result.push(`no card removed (the deck is at ${MIN_DECK})`);
    } else if (o.kind === 'order') {
      const fresh = o.id ? (r.orders.includes(o.id) ? [] : [o.id]) : ORDERS.filter((x) => x.rarity === 'common' && !r.orders.includes(x.id)).map((x) => x.id);
      if (fresh.length) { const id = fresh[int(r, fresh.length)]; r.orders.push(id); result.push(`new Order: ${order(id).name}`); }
      else result.push('no new Order (already held)');
    } else if (o.kind === 'fitting') r.event.pending.push('fitting');
    else if (o.kind === 'xp') { r.xp += o.n; result.push(`+${o.n} rank XP`); }
  }
  r.event.chosen = index;
  r.event.result = result;
  r.scenes.push(`event:${r.event.id}:${index}`);
  r.log.push(`${ev.title}: ${result.join(', ') || 'nothing gained'}.`);
  return null;
}

/** Leave the scene's aftermath: a card to remove, then a Fitting to pick, then the map. */
export function continueEvent(r: RunState): void {
  if (r.phase !== 'event' || !r.event || r.event.chosen === null) throw new Error('run: no decided scene to leave');
  nextPending(r);
}

function nextPending(r: RunState): void {
  const p = r.event!.pending.shift();
  if (p === 'remove') { r.phase = 'eventRemove'; return; }
  if (p === 'fitting') {
    r.pick = { kind: 'fitting', options: fittingChoices(r, 3) };
    r.phase = 'pick';
    r.event = null;
    return;
  }
  r.event = null;
  afterStop(r);
}

export function removeForEvent(r: RunState, card: string): void {
  if (r.phase !== 'eventRemove' || !r.event) throw new Error('run: no card to remove');
  removeCard(r, card);
  r.log.push(`Left ${def(card).name} behind.`);
  nextPending(r);
}
