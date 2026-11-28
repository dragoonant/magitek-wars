// Every hero's story (spec 21 R-E17), by hero id. The files live in ./stories/; each registers here.
import type { Chapter, HeroStory } from './story';
import { STORY_LIST } from './stories/index';

const STORIES = new Map<string, HeroStory>(STORY_LIST.map((s) => [s.hero, s]));

/** A hero's story. Every playable hero has one (tests check); asking for a missing one is a bug, never skipped. */
export function storyOf(hero: string): HeroStory {
  const s = STORIES.get(hero);
  if (!s) throw new Error(`story: no story for ${hero}`);
  return s;
}

export function chapterOf(hero: string, expedition: string): Chapter {
  const c = storyOf(hero).chapters[expedition as keyof HeroStory['chapters']];
  if (!c) throw new Error(`story: ${hero} has no chapter for ${expedition}`);
  return c;
}

export const hasStory = (hero: string): boolean => STORIES.has(hero);
