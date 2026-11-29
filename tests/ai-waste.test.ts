// The AI never spends a card on nothing, at any level: the Recruit misjudges, it does not throw cards away.
import { describe, expect, it } from 'vitest';
import type { Action, GameState } from '../src/engine/types';
import { applyAction, cloneState, legalActions } from '../src/engine/rules';
import { view } from '../src/engine/view';
import { def } from '../src/engine/query';
import { chooseAction, type Difficulty } from '../src/ai/ai';
import { evaluate } from '../src/ai/brain';
import { collectible } from '../src/data/decks';
import { act, board } from './helpers';

const LEVELS: Difficulty[] = ['easy', 'normal', 'hard'];
function dice(): () => number {
  let r = 12345;
  return () => (r = (r * 16807) % 2147483647) / 2147483647;
}
/** The plays the AI in seat 1 picks over `n` rolls of its dice. */
function picks(s: GameState, level: Difficulty, n: number): Action[] {
  const rnd = dice();
  const out: Action[] = [];
  for (let i = 0; i < n; i++) {
    const a = chooseAction(view(s, 1), 1, level, rnd);
    if (a.type === 'play') out.push(a);
  }
  return out;
}
/** Seat 1's score after this play has resolved with nobody answering, against not playing it. */
function worth(s: GameState, a: Action): number {
  const c = cloneState(s);
  if (!applyAction(c, a).ok) return -Infinity;
  for (let i = 0; i < 10 && c.stack.length > 0; i++) applyAction(c, { type: 'pass' });
  return evaluate(c, 1) - evaluate(s, 1);
}

describe('AI never wastes a card', () => {
  for (const level of LEVELS) {
    it(`${level}: All Out (allies get +2|+0) is not cast with no allies on the Line`, () => {
      const s = board({ hand: [[], ['storm-galesurge']], line: [['zz-grunt', 'zz-wall', 'zz-grunt'], []], first: 1, charge: 4 });
      expect(picks(s, level, 200)).toEqual([]);
    });
    it(`${level}: All Out is not cast in answer to a play when no fight is on`, () => {
      const s = board({ hand: [['zz-rite'], ['storm-galesurge']], line: [['zz-grunt'], ['zz-grunt', 'zz-grunt']], charge: 4 });
      act(s, { type: 'play', iid: s.players[0].hand[0].iid });
      expect(s.priority).toBe(1);
      expect(picks(s, level, 200)).toEqual([]);
    });
  }
  it('easy: every tactic in the pool that would change nothing on a bare Line is held, and the rest may be cast', () => {
    const held: string[] = [];
    let cast = 0;
    for (const card of collectible().filter((c) => c.type === 'glyph')) {
      const s = board({ hand: [[], [card.id]], line: [['zz-grunt', 'zz-wall'], []], first: 1, charge: 10 });
      const plays = legalActions(s).filter((a) => a.type === 'play');
      if (plays.length === 0) continue; // needs a target it does not have
      const useful = plays.some((a) => worth(s, a) > -1.2 + 0.05);
      const made = picks(s, 'easy', 60);
      if (!useful) { held.push(def(card.id).name); expect(made, card.name).toEqual([]); } else if (made.length) cast++;
      for (const a of made) expect(worth(s, a), card.name).toBeGreaterThan(-1.2 + 0.05);
    }
    expect(held).toContain('All Out');
    expect(held.length).toBeGreaterThan(5);
    expect(cast).toBeGreaterThan(5);
    console.log(`held on a bare Line (${held.length}): ${held.join(', ')}; still cast: ${cast}`);
  });
});
