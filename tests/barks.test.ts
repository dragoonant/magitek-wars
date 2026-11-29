// Barks (PLAN D44): who speaks and when is decided from the log alone, the same way every time; the lines are complete.
import { describe, expect, it } from 'vitest';
import './helpers';
import { ALL_CARDS } from '../src/data/cards/index';
import { BARKS, POOLS } from '../src/data/barks/index';
import { MAX_BARK } from '../src/data/barks/types';
import type { CardDef, GameState, LogEntry } from '../src/engine/types';
import { hasCard, registerCards } from '../src/engine/query';
import { playGame, type Policy } from '../src/ai/arena';
import { chooseAction } from '../src/ai/ai';
import { premadeDecks } from '../src/data/decks';
import { BarkTrack, FOE_LOW, LOW, leadOf, roll, voiceOf, type Bark } from '../src/match/barks';
import { barkProblems, lineProblems } from '../src/match/barkcheck';
import { bubbleSize, BUBBLE_W } from '../src/match/bubble';
import { board, act } from './helpers';

// Test speakers: two heroes who know each other, a unit with its own set, and a tribe with a pool.
const SPEAKERS: CardDef[] = [
  { id: 'zz-ann', name: 'Ann', faction: 'prism', type: 'hero', cost: 1, power: 2, health: 3, token: true, text: '', level: { who: 'you', stat: 'unitsSummoned', n: 99, text: '' }, ascended: { power: 3, health: 4, text: '' } },
  { id: 'zz-bob', name: 'Bob', faction: 'ember', type: 'hero', cost: 1, power: 2, health: 3, token: true, text: '', level: { who: 'you', stat: 'unitsSummoned', n: 99, text: '' }, ascended: { power: 3, health: 4, text: '' } },
  { id: 'zz-aide', name: 'Aide', faction: 'prism', type: 'unit', cost: 1, power: 1, health: 1, token: true, text: '' },
  { id: 'zz-crowd', name: 'Crowd', faction: 'prism', type: 'unit', cost: 1, power: 1, health: 1, tribe: 'zz-crowd', token: true, text: '' },
  { id: 'zz-mute', name: 'Mute', faction: 'prism', type: 'unit', cost: 1, power: 1, health: 1, tribe: 'zz-mute', token: true, text: '' },
];
if (!hasCard('zz-ann')) registerCards(SPEAKERS);
BARKS['zz-ann'] = {
  play: ['Ann is here.', 'Ann, reporting.'], attack: ['Ann attacks.'], block: ['Ann holds.'], die: ['Ann falls.'], kill: ['Ann wins one.'],
  ascend: ['Ann rises.'], tactic: ['Ann has a plan.'], low: ['Our Crystal!'], foeLow: ['Their Crystal!'], open: ['Ann opens.'], win: ['Ann won.'],
  lose: ['Ann lost.'], allyDown: ['Ann mourns.'],
  pairs: [
    { on: 'open', vs: 'zz-bob', text: 'Bob. Again.', reply: 'Ann. Always.' },
    { on: 'play', with: 'zz-aide', text: 'Aide, with me.', reply: 'Yes, Ann.' },
    { on: 'sees', vs: 'zz-mute', text: 'I know that one.' },
    { on: 'kill', vs: 'zz-bob', text: 'Goodbye, Bob.' },
  ],
};
BARKS['zz-bob'] = { play: ['Bob is here.'], open: ['Bob opens.'], die: ['Bob falls.'], win: ['Bob won.'], lose: ['Bob lost.'], low: ['Bob worries.'], foeLow: ['Bob smiles.'] };
BARKS['zz-aide'] = { play: ['Aide ready.'], attack: ['Aide goes.'], die: ['Aide down.'] };
POOLS['prism:zz-crowd'] = { play: ['Crowd one.', 'Crowd two.'], attack: ['Crowd charges.', 'Crowd runs.'], die: ['Crowd falls.', 'Crowd drops.'] };

const E = (k: string, o: Partial<LogEntry> = {}): LogEntry => ({ k, r: 1, ...o });
const run = (log: LogEntry[], leads: [string | null, string | null] = ['zz-ann', 'zz-bob'], opening?: [string | null, string | null], seed = 7): Bark[] => {
  const t = new BarkTrack({ seed, leads, crystal: [20, 20], opening });
  return log.flatMap((e, i) => t.feed(e, i));
};
const texts = (bs: Bark[]) => bs.map((b) => b.text);

describe('barks: who speaks', () => {
  it('the commanders who know each other open with their pair line and its answer; strangers each say their own', () => {
    const met = run([E('round', { n: 1, seat: 0 })]);
    expect(texts(met)).toEqual(['Bob. Again.', 'Ann. Always.']);
    expect(met.map((b) => [b.seat, b.unit, b.order])).toEqual([[0, null, 0], [1, null, 1]]);
    expect(texts(run([E('round', { n: 1 })], ['zz-ann', 'zz-aide']))).toEqual(['Ann opens.']);
    expect(texts(run([E('round', { n: 1 })], ['zz-bob', 'zz-bob']))).toEqual(['Bob opens.']); // a mirror opens once
    expect(run([E('round', { n: 2 })])).toEqual([]);
  });

  it('a hero played from hand always speaks, from its own card; a summoned copy does not', () => {
    const played = run([E('play', { seat: 0, card: 'zz-ann' }), E('summon', { seat: 0, card: 'zz-ann', unit: 'u1' })]);
    expect(played.length).toBe(1);
    expect(played[0]).toMatchObject({ i: 1, seat: 0, card: 'zz-ann', unit: 'u1', occ: 'play' });
    expect(run([E('summon', { seat: 0, card: 'zz-ann', unit: 'u1', via: 'zz-rite' })])).toEqual([]);
  });

  it('a pair line comes before the stock line, is answered by the other card, and is said once a battle', () => {
    const log = [
      E('play', { seat: 0, card: 'zz-aide' }), E('summon', { seat: 0, card: 'zz-aide', unit: 'a1' }),
      E('play', { seat: 0, card: 'zz-ann' }), E('summon', { seat: 0, card: 'zz-ann', unit: 'u1' }),
      E('recall', { seat: 0, tunit: 'u1', tcard: 'zz-ann' }),
      E('play', { seat: 0, card: 'zz-ann' }), E('summon', { seat: 0, card: 'zz-ann', unit: 'u2' }),
    ];
    const out = run(log, [null, null]).filter((b) => b.card !== 'zz-aide' || b.order === 1);
    expect(texts(out.slice(0, 2))).toEqual(['Aide, with me.', 'Yes, Ann.']);
    expect(out[1]).toMatchObject({ card: 'zz-aide', unit: 'a1', seat: 0, order: 1 });
    expect(['Ann is here.', 'Ann, reporting.']).toContain(out[2].text); // the second time: a stock line
  });

  it('an enemy who knows the card just played remarks on it', () => {
    const out = run([
      E('play', { seat: 0, card: 'zz-ann' }), E('summon', { seat: 0, card: 'zz-ann', unit: 'u1' }),
      E('play', { seat: 1, card: 'zz-mute' }), E('summon', { seat: 1, card: 'zz-mute', unit: 'm1' }),
    ], [null, null]);
    expect(out[out.length - 1]).toMatchObject({ seat: 0, card: 'zz-ann', unit: 'u1', occ: 'sees', text: 'I know that one.' });
  });

  it('a dying hero speaks, a friend names the loss, and the unit whose strike did it may claim it', () => {
    const out = run([
      E('summon', { seat: 0, card: 'zz-ann', unit: 'u1' }), E('summon', { seat: 1, card: 'zz-bob', unit: 'b1' }),
      E('strike', { seat: 0, unit: 'u1', card: 'zz-ann', tunit: 'b1', tcard: 'zz-bob', n: 9 }),
      E('die', { seat: 1, card: 'zz-bob', unit: 'b1' }),
    ], ['zz-ann', null]);
    expect(texts(out)).toEqual(['Bob falls.', 'Goodbye, Bob.']); // the pair kill line is said even after a death line
    const mourned = run([E('summon', { seat: 0, card: 'zz-bob', unit: 'b1' }), E('die', { seat: 0, card: 'zz-bob', unit: 'b1' })], ['zz-ann', null]);
    expect(texts(mourned)).toEqual(['Bob falls.', 'Ann mourns.']);
    expect(mourned[1].unit).toBeNull(); // the commander, from the dial
  });

  it('attackers and blockers come from the log: a hero speaks before the rank and file', () => {
    const s = board({ line: [['zz-grunt', 'zz-ogre'], ['zz-wall']] });
    const [a, b] = s.players[0].line.map((u) => u.iid);
    act(s, { type: 'declare', unit: a });
    act(s, { type: 'declare', unit: b });
    act(s, { type: 'attack' });
    expect(s.log.find((e) => e.k === 'attack')?.s).toBe(`${a},${b}`);
    const w = s.players[1].line[0].iid;
    act(s, { type: 'block', unit: w, att: b });
    act(s, { type: 'blocks' });
    expect(s.log.find((e) => e.k === 'blocks')?.s).toBe(`${w}>${b}`);
    for (let seed = 1; seed < 40; seed++) {
      const out = run([E('summon', { seat: 0, card: 'zz-ann', unit: 'u1' }), E('summon', { seat: 0, card: 'zz-crowd', unit: 'c1' }), E('attack', { seat: 0, n: 2, s: 'c1,u1' })], [null, null], undefined, seed);
      for (const x of out) expect(x.card).toBe('zz-ann');
    }
  });

  it('a commander speaks of a Crystal once as it runs low, and at the end', () => {
    const out = run([
      E('spireDmg', { seat: 0, n: 20 - LOW - 1 }), E('spireDmg', { seat: 0, n: 1 }), E('spireHeal', { seat: 0, n: 3 }), E('spireDmg', { seat: 0, n: 3 }),
      E('spireDmg', { seat: 0, n: LOW - FOE_LOW }), E('over', { seat: 1 }),
    ]);
    expect(texts(out)).toEqual(['Our Crystal!', 'Bob smiles.', 'Bob won.', 'Ann lost.']);
    expect(out[0].i).toBe(1);
  });

  it('a campaign line replaces the opening: the hero alone, or the boss with the hero answering (R-E20)', () => {
    expect(texts(run([E('round', { n: 1 })], ['zz-ann', null], ['I did what I had to.', null]))).toEqual(['I did what I had to.']);
    const boss = run([E('round', { n: 1 })], ['zz-ann', 'zz-bob'], [null, 'I heard what you did.']);
    expect(boss.map((b) => [b.seat, b.text, b.order])).toEqual([[1, 'I heard what you did.', 0], [0, 'Bob. Again.', 1]]);
  });

  it('the rank and file do not chatter: a gap between their bubbles, and a few a round', () => {
    const log: LogEntry[] = [];
    for (let n = 0; n < 60; n++) log.push(E('play', { seat: 0, card: 'zz-crowd' }), E('summon', { seat: 0, card: 'zz-crowd', unit: `c${n}` }));
    const out = run(log, [null, null]);
    expect(out.length).toBeGreaterThan(0);
    expect(out.length).toBeLessThanOrEqual(2);
    const spaced = run(log.map((e, i) => ({ ...e, r: 1 + Math.floor(i / 12) })).flatMap((e, i) => (i % 12 === 0 ? [E('round', { n: e.r }), e] : [e])), [null, null]);
    for (let i = 1; i < spaced.length; i++) expect(spaced[i].i - spaced[i - 1].i).toBeGreaterThanOrEqual(6);
    expect(run([E('play', { seat: 0, card: 'zz-mute' }), E('summon', { seat: 0, card: 'zz-mute', unit: 'm' })], [null, null])).toEqual([]);
    expect(voiceOf('zz-mute')).toBeNull();
    expect(voiceOf('zz-crowd')?.tier).toBe('pool');
  });

  it('the same battle says the same lines (a resumed battle rebuilds them), and never touches the engine RNG', () => {
    expect(roll(5, 3, 'x')).toBe(roll(5, 3, 'x'));
    const decks = premadeDecks();
    const ai: Policy = (v, seat, rnd) => chooseAction(v, seat, 'normal', rnd);
    let last: GameState | null = null;
    for (const [a, b, seed] of [[3, 18, 11], [4, 22, 12], [10, 20, 13]] as const) {
      const setup = { seed, decks: [decks[a].cards, decks[b].cards] as [string[], string[]] };
      playGame(setup, [ai, ai], { observe: (s) => { last = s; } });
      const log = (last as unknown as GameState).log;
      const ctx = { seed, leads: [leadOf(setup.decks[0]), leadOf(setup.decks[1])] as [string | null, string | null], crystal: [20, 20] as [number, number] };
      const one = new BarkTrack(ctx), two = new BarkTrack(ctx);
      const said = log.flatMap((e, i) => one.feed(e, i));
      log.forEach((e, i) => two.feed(e, i));
      expect(two.said).toEqual(said);
      expect(one.said).toEqual(said);
      expect(said.length).toBeGreaterThan(3);
      for (const x of said) {
        expect(voiceOf(x.card), x.card).not.toBeNull();
        expect(x.text.length).toBeLessThanOrEqual(MAX_BARK);
      }
    }
  });
});

describe('barks: the lines', () => {
  it('every hero has a full set, every line fits and names real cards (tools/barkcheck.ts)', () => {
    for (const id of Object.keys(BARKS)) if (id.startsWith('zz-')) delete BARKS[id];
    expect(barkProblems({ cards: ALL_CARDS.filter((c) => !c.id.startsWith('zz-')) })).toEqual([]);
  });

  it('a line of the greatest length fits a bubble in two lines', () => {
    expect(lineProblems('x'.repeat(MAX_BARK + 1), 't').length).toBe(1);
    expect(lineProblems('The glyph is ready.', 't').length).toBe(1);
    expect(lineProblems('Hold the line -- now!', 't')).toEqual([]);
    for (const set of [...Object.values(BARKS), ...Object.values(POOLS)]) {
      for (const [k, v] of Object.entries(set)) {
        const lines = k === 'pairs' ? (v as { text: string; reply?: string }[]).flatMap((p) => [p.text, ...(p.reply ? [p.reply] : [])]) : (v as string[]);
        for (const l of lines) {
          const size = bubbleSize(l);
          expect(size.lines.length, l).toBeLessThanOrEqual(3);
          expect(size.w, l).toBeLessThanOrEqual(BUBBLE_W + 16);
        }
      }
    }
  });
});
