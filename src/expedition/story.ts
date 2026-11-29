// The campaign story (spec 21 R-E17, PLAN D41, D43): every hero has a written quest across the four expeditions. One
// file per hero in ./stories/, one chapter per expedition. A scene is a list of dialogue boxes, shown one at a time
// with the speaker's portrait and name (docs/WRITING-STYLE.md). Text is data: plain strings, no markup.

/** What a story choice does to the run. Every outcome is printed under its choice before the player picks it. */
export type StoryOutcome =
  | { kind: 'scrip'; n: number } // gain (or, negative, pay) scrip; a negative amount is a price the choice needs
  | { kind: 'crystal'; n: number } // repair (or damage) the run's Crystal; never below 1, never above 20
  | { kind: 'card'; id: string } // this exact card joins the deck (never a hero or token)
  | { kind: 'randomCard'; pool: 'mine' | 'any' | 'other'; minCost?: number } // a random card of that pool joins
  | { kind: 'remove' } // the player picks a card to remove (never the lead hero, never below the minimum)
  | { kind: 'order'; id?: string } // this Order, or with no id a random common Order the run does not hold
  | { kind: 'fitting' } // pick 1 of 3 Fittings, then the card it goes on
  | { kind: 'xp'; n: number }; // extra rank XP for the lead hero

/**
 * One dialogue box: a cast member says one to three short sentences. `as` replaces the name on the plate (and hides
 * the portrait) while the speaker is still unknown, e.g. "???". A `card` is a narration card: a place, a time, or two
 * plain sentences of what happened, shown without a speaker.
 */
export type Line = { who: string; text: string; as?: string } | { card: string };

/**
 * A speaker's face: `card` is a card whose art shows them (a hero card shows its portrait), or `portrait` one of the
 * STORY_PORTRAITS drawn for people no card shows (PLAN D44). Neither shows the name plate only.
 */
export interface CastMember { name: string; card?: string; portrait?: string }

/** Faces drawn for story speakers: public/art/portraits/story-<id>.png (tools/art/jobs-story-portraits.mjs). */
export const STORY_PORTRAITS = ['tilda', 'son', 'pim', 'moth', 'nessa', 'wynn', 'margery', 'fenna', 'ida', 'bea'] as const;

/** Shorthands for story files: L('wren', `I'm going.`) and card(`Thrumhollow, the night shift.`). */
export const L = (who: string, text: string, as?: string): Line => (as ? { who, text, as } : { who, text });
export const card = (text: string): Line => ({ card: text });

export interface StoryChoice {
  /** What the hero does, in a few words (the outcomes are printed beside it by the game). */
  label: string;
  outcomes: StoryOutcome[];
  /** What happens next, played after the pick. */
  after: Line[];
  /**
   * Battle lines about this choice (R-E20, PLAN D45), shown as speech bubbles: `bark` is what the hero says as the
   * next battle opens; `boss` is what the chapter's boss says of it as the boss battle opens. One short sentence each.
   */
  bark: string;
  boss: string;
}

export interface StoryEvent {
  title: string;
  lines: Line[];
  choices: StoryChoice[];
}

export interface Chapter {
  /** e.g. "Chapter One: The Toll Road". */
  title: string;
  /** Played when the expedition begins. */
  intro: Line[];
  /** Played before the briefing of each battle and elite stop, by stop id (not the boss). */
  battles: Record<string, Line[]>;
  /** The hero's own scene at each event stop, by stop id. */
  events: Record<string, StoryEvent>;
  /** Played at the first rest stop of the expedition. */
  camp: Line[];
  /** The confrontation before the boss battle. */
  boss: Line[];
  /** Played when the boss falls. The last chapter's closes the hero's story. */
  victory: Line[];
  /** Played when the expedition is lost. */
  defeat: Line[];
}

export interface HeroStory {
  hero: string;
  /** One or two sentences on the hero pick: what the quest is. */
  quest: string;
  /** Everyone who speaks, by the key the lines use. The hero's own entry has `card` = the hero id. */
  cast: Record<string, CastMember>;
  chapters: Record<'thrumhollow' | 'rimeglass' | 'vaskor' | 'underroot', Chapter>;
}

/** The speaker key of the hero in a story. */
export const heroKey = (s: HeroStory): string => {
  const k = Object.keys(s.cast).find((x) => s.cast[x].card === s.hero);
  if (!k) throw new Error(`story: ${s.hero} has no cast entry for the hero`);
  return k;
};
