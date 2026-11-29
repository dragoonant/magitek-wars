// Barks (PLAN D46): the short lines units and heroes say in battle, shown as speech bubbles. Text is data: plain
// strings in the voices of docs/WRITING-STYLE.md. src/match/barks.ts decides who speaks and when, from the log only.

/** The moments a bark can be spoken on. `sees` is pair-only: a hero reacting to a named enemy arriving. */
export const OCCASIONS = [
  'play', // this unit is played from hand
  'attack', // it is declared as an attacker
  'block', // it is assigned as a blocker
  'die', // it is destroyed
  'kill', // its strike destroyed an enemy
  'ascend', // a hero Ascends (shown on the Ascension screen)
  'recall', // it returns to its owner's hand
  'tactic', // a commander, when their side plays a tactic
  'low', // a commander, when their own Crystal runs low
  'foeLow', // a commander, when the enemy Crystal is nearly gone
  'open', // a commander, at the start of the battle
  'win', // a commander, when the battle is won
  'lose', // a commander, when the battle is lost
  'allyDown', // a hero, when a friendly hero is destroyed
  'sees', // pair lines only: an enemy hero or unit is played while this one watches
] as const;
export type Occasion = (typeof OCCASIONS)[number];

/**
 * A line for one meeting: spoken instead of the stock line when the named card is in the battle (on a Line, or as the
 * other side's commander). `vs` names an enemy card, `with` a friendly one. `reply` is that card's answer, shown right
 * after. A pair line is spoken once a battle.
 */
export interface PairLine { on: Occasion; vs?: string; with?: string; text: string; reply?: string }

/** What one card says: a few variants for each occasion, and its pair lines. */
export type BarkSet = Partial<Record<Exclude<Occasion, 'sees'>, string[]>> & { pairs?: PairLine[] };

/**
 * One faction's lines. `cards` is keyed by card id (heroes and the units with a voice of their own); `pools` by tribe,
 * shared by every unit of that tribe in the faction that has no set of its own. A tribe with no pool does not speak
 * (beasts, effigies, kites); `silent` names single cards that stay quiet although their tribe has one.
 */
export interface FactionBarks { cards: Record<string, BarkSet>; pools: Record<string, BarkSet>; silent?: string[] }

/** Characters in one bubble (two lines on screen). */
export const MAX_BARK = 64;
