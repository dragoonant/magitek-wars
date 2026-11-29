// Who speaks, and when (PLAN D46). The engine's log is the only trigger, as it is for effects and sound: a BarkTrack
// reads log entries in order and returns the bubbles each one calls for. It is display only (no rule reads it, the AI
// never sees it), and it is a pure function of the log and the battle's seed, so a resumed battle rebuilds the same
// lines for the log drawer. It never touches the engine's RNG.
import { BARKS, POOLS, SILENT } from '../data/barks/index';
import type { BarkSet, Occasion, PairLine } from '../data/barks/types';
import { def, hasCard } from '../engine/query';
import type { LogEntry, Seat } from '../engine/types';

export interface BarkCtx {
  seed: number;
  /** Each side's commander: the hero who speaks for it from its dial while not on the Line. Null: nobody does. */
  leads: [string | null, string | null];
  /** Each side's Crystal at the start. */
  crystal: [number, number];
  /** A campaign line that replaces a side's stock opening (spec 21 R-E20). */
  opening?: [string | null, string | null];
}

export interface Bark {
  /** Index of the log entry that caused it. */
  i: number;
  seat: Seat;
  /** The speaker's card id. */
  card: string;
  /** The speaking unit, or null when a commander speaks from the dial. */
  unit: string | null;
  occ: Occasion;
  text: string;
  /** 1 for an answer to the bark before it: shown after it. */
  order: 0 | 1;
}

export type Tier = 'hero' | 'own' | 'pool';

/** How often a stock line is spoken when its moment comes, by who would speak. Pair lines are always spoken. */
export const CHANCE: Record<Occasion, Record<Tier, number>> = {
  play: { hero: 1, own: 0.7, pool: 0.3 },
  attack: { hero: 0.6, own: 0.45, pool: 0.2 },
  block: { hero: 0.6, own: 0.45, pool: 0.2 },
  die: { hero: 1, own: 0.6, pool: 0.25 },
  kill: { hero: 0.5, own: 0.35, pool: 0.12 },
  ascend: { hero: 1, own: 1, pool: 1 },
  recall: { hero: 0.6, own: 0.4, pool: 0 },
  tactic: { hero: 0.3, own: 0, pool: 0 },
  low: { hero: 1, own: 0, pool: 0 },
  foeLow: { hero: 1, own: 0, pool: 0 },
  open: { hero: 1, own: 0, pool: 0 },
  win: { hero: 1, own: 0, pool: 0 },
  lose: { hero: 1, own: 0, pool: 0 },
  allyDown: { hero: 1, own: 0, pool: 0 },
  sees: { hero: 1, own: 1, pool: 0 },
};
/** A commander speaks of their own Crystal at this many points or fewer, and of the enemy's at FOE_LOW or fewer. */
export const LOW = 8;
export const FOE_LOW = 5;
/** Log entries that must pass before the rank and file of one side speak again, and their bubbles a round. */
const GAP = 6;
const PER_ROUND = 2;
/** Log entries before the same hero says another optional line. */
const HERO_GAP = 3;

const other = (s: Seat): Seat => (s === 0 ? 1 : 0);
const known = (id: string | undefined | null): id is string => !!id && id !== '?' && hasCard(id);

/** The lines a card speaks with: its own set, or its faction's pool for its tribe. */
export function voiceOf(card: string): { set: BarkSet; tier: Tier } | null {
  if (!known(card)) return null;
  const d = def(card);
  const own = BARKS[card];
  if (own) return { set: own, tier: d.type === 'hero' ? 'hero' : 'own' };
  if (d.type !== 'unit' || SILENT.has(card)) return null;
  const pool = POOLS[`${d.faction}:${d.tribe ?? ''}`];
  return pool ? { set: pool, tier: 'pool' } : null;
}

/** A number in [0, 1) from the seed, a log index and a word: the same battle always speaks the same lines. */
export function roll(seed: number, i: number, salt: string): number {
  let h = (seed ^ 0x811c9dc5 ^ Math.imul(i + 1, 0x9e3779b1)) >>> 0;
  for (let k = 0; k < salt.length; k++) h = Math.imul(h ^ salt.charCodeAt(k), 0x01000193) >>> 0;
  h ^= h >>> 15; h = Math.imul(h, 0x2c1b3c6d) >>> 0; h ^= h >>> 12; h = Math.imul(h, 0x297a2d39) >>> 0; h ^= h >>> 15;
  return (h >>> 0) / 4294967296;
}

export class BarkTrack {
  /** Every bark so far, in order (the log drawer prints them under their log line). */
  readonly said: Bark[] = [];
  private units = new Map<string, { card: string; seat: Seat }>();
  private crystal: [number, number];
  private pending: { seat: Seat; card: string } | null = null;
  private struckBy = new Map<string, string>();
  private used = new Set<string>();
  private lastRank: [number, number] = [-99, -99];
  private rankRound: [number, number] = [0, 0];
  private round = 0;
  private lastHero = new Map<string, number>();
  private lastLine = new Map<string, string>();
  private n = 0;

  constructor(private readonly ctx: BarkCtx) {
    this.crystal = [ctx.crystal[0], ctx.crystal[1]];
  }

  /** How many log entries have been read. */
  get read(): number { return this.n; }

  /** The cards a side has in the battle: on its Line, and its commander. */
  private present(seat: Seat): Set<string> {
    const out = new Set<string>();
    for (const u of this.units.values()) if (u.seat === seat) out.add(u.card);
    const lead = this.ctx.leads[seat];
    if (lead) out.add(lead);
    return out;
  }

  /** Where a card of a side speaks from: its unit on the Line, else (the commander only) the dial. */
  private anchor(seat: Seat, card: string): { unit: string | null } | null {
    for (const [iid, u] of this.units) if (u.seat === seat && u.card === card) return { unit: iid };
    return this.ctx.leads[seat] === card ? { unit: null } : null;
  }

  private pairFor(set: BarkSet, card: string, seat: Seat, occ: Occasion, focus?: string): PairLine | null {
    const mine = this.present(seat), theirs = this.present(other(seat));
    for (const p of set.pairs ?? []) {
      if (p.on !== occ || this.used.has(`${card}|${p.on}|${p.vs ?? ''}|${p.with ?? ''}|${p.text}`)) continue;
      // a focus is the enemy card this moment is about (the attacker blocked, the unit destroyed, the card just played)
      if (focus !== undefined) { if (p.vs === focus) return p; continue; }
      if (p.vs ? theirs.has(p.vs) : p.with ? mine.has(p.with) && p.with !== card : false) return p;
    }
    return null;
  }

  private push(out: Bark[], b: Bark, tier: Tier): void {
    out.push(b);
    this.said.push(b);
    if (tier === 'hero') this.lastHero.set(b.card, b.i);
    else { this.lastRank[b.seat] = b.i; this.rankRound[b.seat] += 1; }
  }

  /**
   * A card speaks on an occasion, if it has a line and its turn comes up. A pair line (with its answer) comes before a
   * stock line. `focus` limits pair lines to that one card (a blocker speaks of the attacker it blocks).
   */
  private speak(out: Bark[], i: number, seat: Seat, card: string, unit: string | null, occ: Occasion, o: { focus?: string; must?: boolean; pairOnly?: boolean } = {}): boolean {
    const v = voiceOf(card);
    if (!v) return false;
    const pair = this.pairFor(v.set, card, seat, occ, o.focus);
    if (pair) {
      this.used.add(`${card}|${pair.on}|${pair.vs ?? ''}|${pair.with ?? ''}|${pair.text}`);
      this.push(out, { i, seat, card, unit, occ, text: pair.text, order: 0 }, v.tier);
      const who = pair.vs ?? pair.with!;
      const side = pair.vs ? other(seat) : seat;
      const at = this.anchor(side, who);
      if (pair.reply && at) this.push(out, { i, seat: side, card: who, unit: at.unit, occ, text: pair.reply, order: 1 }, 'hero');
      return true;
    }
    if (o.pairOnly || occ === 'sees') return false;
    const lines = v.set[occ];
    if (!lines?.length) return false;
    const p = CHANCE[occ][v.tier];
    if (!o.must) {
      if (roll(this.ctx.seed, i, `c|${card}|${occ}`) >= p) return false;
      if (v.tier === 'hero') { if (p < 1 && i - (this.lastHero.get(card) ?? -99) < HERO_GAP) return false; }
      else if (i - this.lastRank[seat] < GAP || this.rankRound[seat] >= PER_ROUND) return false;
    }
    // never the line this card said last on this occasion, when it has another
    const key = `${card}|${occ}`;
    const fresh = lines.length > 1 ? lines.filter((l) => l !== this.lastLine.get(key)) : lines;
    const text = fresh[Math.floor(roll(this.ctx.seed, i, `l|${card}|${occ}`) * fresh.length)];
    this.lastLine.set(key, text);
    this.push(out, { i, seat, card, unit, occ, text, order: 0 }, v.tier);
    return true;
  }

  /** A commander speaks: from their unit when it is on the Line, else from the dial. */
  private lead(out: Bark[], i: number, seat: Seat, occ: Occasion, must = true): boolean {
    const card = this.ctx.leads[seat];
    if (!card) return false;
    const at = this.anchor(seat, card);
    return !!at && this.speak(out, i, seat, card, at.unit, occ, { must: must || undefined });
  }

  /** One of several units speaks: a hero before the rest, then whichever the seed picks among those with a voice. */
  private oneOf(out: Bark[], i: number, seat: Seat, iids: string[], occ: Occasion, focus?: (iid: string) => string | undefined): void {
    const able = iids.filter((id) => this.units.has(id) && voiceOf(this.units.get(id)!.card));
    if (!able.length) return;
    const heroes = able.filter((id) => voiceOf(this.units.get(id)!.card)!.tier === 'hero');
    const pool = heroes.length ? heroes : able;
    const iid = pool[Math.floor(roll(this.ctx.seed, i, `pick|${occ}`) * pool.length)];
    this.speak(out, i, seat, this.units.get(iid)!.card, iid, occ, { focus: focus?.(iid) });
  }

  /** Read the next log entry; returns the barks it calls for (an answer after the line it answers). */
  feed(e: LogEntry, i: number): Bark[] {
    const out: Bark[] = [];
    this.n = i + 1;
    const seat = (e.seat ?? 0) as Seat;
    switch (e.k) {
      case 'round':
        if ((e.n ?? 0) !== this.round) { this.round = e.n ?? 0; this.rankRound = [0, 0]; }
        if (e.n === 1) this.opening(out, i);
        break;
      case 'play':
        this.pending = known(e.card) ? { seat, card: e.card } : null;
        break;
      case 'summon': {
        if (!e.unit || !known(e.card)) break;
        this.units.set(e.unit, { card: e.card, seat });
        const played = (!e.via || e.via === e.card) && this.pending?.seat === seat && this.pending.card === e.card; // a played unit's summon names itself
        if (played) {
          this.pending = null;
          const spoke = this.speak(out, i, seat, e.card, e.unit, 'play');
          // nobody answered: an enemy who knows this card may remark on it
          if (!(spoke && out.length > 1)) {
            for (const w of this.watchers(other(seat))) {
              if (this.speak(out, i, other(seat), w.card, w.unit, 'sees', { focus: e.card })) break;
            }
          }
        }
        break;
      }
      case 'strike':
        if (e.unit && e.tunit && !e.tunit.startsWith('spire')) this.struckBy.set(e.tunit, e.unit);
        break;
      case 'die': {
        if (!e.unit) break;
        const u = this.units.get(e.unit);
        if (!u) break;
        const spoke = this.speak(out, i, u.seat, u.card, e.unit, 'die');
        this.units.delete(e.unit);
        if (def(u.card).type === 'hero') {
          // a friend names the loss: a hero on the Line first, then the commander
          for (const w of this.watchers(u.seat)) if (w.card !== u.card && this.speak(out, i, u.seat, w.card, w.unit, 'allyDown')) break;
        }
        const killer = this.struckBy.get(e.unit);
        const k = killer ? this.units.get(killer) : undefined;
        if (k && k.seat !== u.seat && killer) this.speak(out, i, k.seat, k.card, killer, 'kill', { focus: u.card, pairOnly: spoke });
        this.struckBy.delete(e.unit);
        break;
      }
      case 'recall': {
        const u = e.tunit ? this.units.get(e.tunit) : undefined;
        if (u && e.tunit) { this.speak(out, i, u.seat, u.card, e.tunit, 'recall'); this.units.delete(e.tunit); }
        break;
      }
      case 'attack':
        this.oneOf(out, i, seat, (e.s ?? '').split(',').filter(Boolean), 'attack');
        break;
      case 'blocks': {
        const pairs = (e.s ?? '').split(',').filter(Boolean).map((p) => p.split('>'));
        const att = new Map(pairs.map(([b, a]) => [b, a]));
        this.oneOf(out, i, seat, pairs.map(([b]) => b), 'block', (b) => this.units.get(att.get(b) ?? '')?.card);
        break;
      }
      case 'ascend':
        if (known(e.card)) {
          const at = this.anchor(seat, e.card);
          this.speak(out, i, seat, e.card, at?.unit ?? null, 'ascend', { must: true });
        }
        break;
      case 'cast':
        this.lead(out, i, seat, 'tactic', false);
        break;
      case 'spireHeal':
        this.crystal[seat] += e.n ?? 0;
        break;
      case 'spireDmg': {
        const before = this.crystal[seat];
        this.crystal[seat] -= e.n ?? 0;
        const now = this.crystal[seat];
        if (now <= 0) break; // the battle is over: the end has its own lines
        if (before > LOW && now <= LOW && !this.used.has(`low${seat}`)) { this.used.add(`low${seat}`); this.lead(out, i, seat, 'low'); }
        if (before > FOE_LOW && now <= FOE_LOW && !this.used.has(`foeLow${seat}`)) { this.used.add(`foeLow${seat}`); this.lead(out, i, other(seat), 'foeLow'); }
        break;
      }
      case 'over':
        if (e.seat === undefined) break;
        this.lead(out, i, e.seat, 'win');
        this.lead(out, i, other(e.seat), 'lose');
        break;
      default:
        break;
    }
    return out;
  }

  /** Who on a side can remark on something: its heroes on the Line, then its commander at the dial, then its other units. */
  private watchers(seat: Seat): { card: string; unit: string | null }[] {
    const on = [...this.units].filter(([, u]) => u.seat === seat).map(([iid, u]) => ({ card: u.card, unit: iid as string | null }));
    const heroes = on.filter((w) => def(w.card).type === 'hero');
    const lead = this.ctx.leads[seat];
    const dial = lead && !on.some((w) => w.card === lead) ? [{ card: lead, unit: null }] : [];
    return [...heroes, ...dial, ...on.filter((w) => def(w.card).type !== 'hero')];
  }

  /** The battle opens: a campaign line if there is one, else the two commanders' meeting, else each one's own opening. */
  private opening(out: Bark[], i: number): void {
    const [a, b] = this.ctx.leads;
    const over = this.ctx.opening ?? [null, null];
    if (over[0] || over[1]) {
      // the foe speaks first; the player's hero has the last word
      if (over[1] && b) this.push(out, { i, seat: 1, card: b, unit: null, occ: 'open', text: over[1], order: 0 }, 'hero');
      else if (b) this.speak(out, i, 1, b, null, 'open', { pairOnly: true });
      if (over[0] && a) this.push(out, { i, seat: 0, card: a, unit: null, occ: 'open', text: over[0], order: out.length ? 1 : 0 }, 'hero');
      else if (a && b && out.length) {
        // the hero answers the boss with what they would say to that person at any meeting (the answer's answer is left out)
        const v = voiceOf(a);
        const pair = v && this.pairFor(v.set, a, 0, 'open', b);
        if (pair) this.push(out, { i, seat: 0, card: a, unit: null, occ: 'open', text: pair.text, order: 1 }, 'hero');
      }
      return;
    }
    if (b && this.speak(out, i, 1, b, null, 'open', { pairOnly: true })) return;
    if (a && this.speak(out, i, 0, a, null, 'open', { pairOnly: true })) return;
    if (b) this.speak(out, i, 1, b, null, 'open', { must: true });
    if (a && a !== b && this.speak(out, i, 0, a, null, 'open', { must: true }) && out.length > 1) out[out.length - 1].order = 1;
  }
}

/** A deck's commander: the hero it holds the most copies of (the first of them on a tie). */
export function leadOf(deck: string[]): string | null {
  const count = new Map<string, number>();
  for (const id of deck) if (known(id) && def(id).type === 'hero') count.set(id, (count.get(id) ?? 0) + 1);
  let best: string | null = null;
  for (const [id, n] of count) if (best === null || n > count.get(best)!) best = id;
  return best;
}
