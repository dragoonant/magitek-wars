// The campaign story (spec 21 R-E17, PLAN D41): every hero has a written quest across the three expeditions. One file
// per hero in ./stories/, one chapter per expedition. Text is data: paragraphs are plain strings, no markup.
// Every scene is shown in full by the story screens; nothing here is optional except what the type marks so.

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

export interface StoryChoice {
  /** What the hero does, in a few words (the outcomes are printed beside it by the game). */
  label: string;
  outcomes: StoryOutcome[];
  /** What happens next, shown after the pick. */
  after: string[];
}

export interface StoryEvent {
  title: string;
  text: string[];
  choices: StoryChoice[];
}

export interface Chapter {
  /** e.g. "Chapter One: The Toll Road". */
  title: string;
  /** Shown when the expedition begins. */
  intro: string[];
  /** Shown in the briefing before each battle and elite stop, by stop id (not the boss). */
  battles: Record<string, string[]>;
  /** The hero's own scene at each event stop, by stop id. */
  events: Record<string, StoryEvent>;
  /** Shown at the first rest stop of the expedition. */
  camp: string[];
  /** The confrontation before the boss battle. */
  boss: string[];
  /** Shown when the boss falls. Chapter three's closes the hero's quest. */
  victory: string[];
  /** Shown when the expedition is lost. */
  defeat: string[];
}

export interface HeroStory {
  hero: string;
  /** One or two sentences on the hero pick: what the quest is. */
  quest: string;
  chapters: Record<'thrumhollow' | 'rimeglass' | 'vaskor' | 'underroot', Chapter>;
}
