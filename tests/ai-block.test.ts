// The AI as defender: it must block its way out of a lethal attack whenever blocks can (R-B3, R-B5).
import { describe, expect, it } from 'vitest';
import type { GameState, Seat } from '../src/engine/types';
import { applyAction } from '../src/engine/rules';
import { view } from '../src/engine/view';
import { chooseAction, type Difficulty } from '../src/ai/ai';
import { act, board } from './helpers';

/** Seat 0 attacks with its whole Line; the AI in seat 1 blocks; both pass until the strikes are done. */
function alphaStrike(s: GameState, level: Difficulty): void {
  for (const u of [...s.players[0].line]) act(s, { type: 'declare', unit: u.iid });
  act(s, { type: 'attack' });
  let rnd = 1;
  const next = (): number => (rnd = (rnd * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 40 && s.phase === 'block'; i++) {
    const seat: Seat = s.priority;
    expect(seat).toBe(1);
    expect(applyAction(s, chooseAction(view(s, seat), seat, level, next)).ok).toBe(true);
  }
  for (let i = 0; i < 40 && s.combat && s.phase !== 'over'; i++) act(s, { type: 'pass' });
}

describe('AI blocks to survive', () => {
  for (const level of ['easy', 'normal', 'hard'] as Difficulty[]) {
    it(`R-B3/R-B5 ${level}: when no single block stops lethal, it still makes the two blocks that do`, () => {
      const s = board({ line: [['zz-grunt', 'zz-grunt', 'zz-grunt'], ['zz-wall', 'zz-wall', 'zz-wall']] });
      s.players[1].spire = 3; // three attackers of 2: one block leaves 4, two leave 2
      alphaStrike(s, level);
      expect(s.phase).not.toBe('over');
      expect(s.players[1].spire).toBeGreaterThan(0);
    });
    it(`R-B3/R-B5 ${level}: it chump-blocks with units that will die rather than lose the game`, () => {
      const s = board({ line: [['zz-ogre', 'zz-ogre', 'zz-ogre'], ['zz-grunt', 'zz-grunt', 'zz-grunt']] });
      s.players[1].spire = 4; // every attacker is lethal alone: all three must be blocked
      alphaStrike(s, level);
      expect(s.phase).not.toBe('over');
      expect(s.players[1].spire).toBe(4);
    });
  }
});
