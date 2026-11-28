// The campaign profile (spec 21 R-E13, R-E14, R-E16): each hero's rank XP and the expeditions won, kept between runs.
// Pure functions here; the screen reads and writes the browser copy.
import { HEROES, MAX_RANK, RANK_XP, rankOf, relicSlots } from './heroes';
import { RELICS, relicsOfTier } from './orders';
import { EXPEDITIONS } from './expeditions';

export const PROFILE_KEY = 'magitek-wars.profile';

export interface Profile {
  game: 'magitek-wars.profile';
  v: 1;
  /** Hero card id -> rank XP. */
  xp: Record<string, number>;
  /** Expedition ids won with any hero. */
  won: string[];
  /** Hero card id -> expedition ids that hero has won. */
  heroWon: Record<string, string[]>;
  /** Hero card id -> expedition ids that hero has won on Hard (R-E19). */
  hardWon: Record<string, string[]>;
  /** Relics owned (R-E18): kept for good, shared by every hero. */
  relics: string[];
  /** Hero card id -> relics it carries into its next run. */
  equipped: Record<string, string[]>;
}

export function newProfile(): Profile {
  return { game: 'magitek-wars.profile', v: 1, xp: Object.fromEntries(HEROES.map((h) => [h.id, 0])), won: [], heroWon: {}, hardWon: {}, relics: [], equipped: {} };
}

/** Never silent: a profile that cannot be read says why, and a fresh one is used. */
export function parseProfile(text: string | null): { profile: Profile; problem: string | null } {
  if (text === null) return { profile: newProfile(), problem: null };
  try {
    const p = JSON.parse(text) as Partial<Profile>;
    if (p.game !== 'magitek-wars.profile' || p.v !== 1 || typeof p.xp !== 'object' || !Array.isArray(p.won)) {
      return { profile: newProfile(), problem: 'The saved hero ranks are from another version; ranks start again.' };
    }
    const fresh = newProfile();
    const prof = { ...fresh, ...p, xp: { ...fresh.xp, ...p.xp }, heroWon: p.heroWon ?? {}, hardWon: p.hardWon ?? {}, relics: p.relics ?? [], equipped: p.equipped ?? {} } as Profile;
    // relics no longer in the game, or over a hero's slots, are dropped from what it carries (never from what is owned)
    for (const [h, list] of Object.entries(prof.equipped)) prof.equipped[h] = list.filter((id) => prof.relics.includes(id) && RELICS.includes(id)).slice(0, relicSlots(heroRank(prof, h)));
    return { profile: prof, problem: null };
  } catch {
    return { profile: newProfile(), problem: 'The saved hero ranks are damaged; ranks start again.' };
  }
}

export const heroXp = (p: Profile, hero: string): number => p.xp[hero] ?? 0;
export const heroRank = (p: Profile, hero: string): number => rankOf(heroXp(p, hero));

/** XP still needed for the next rank, or null at the top rank. */
export function toNextRank(p: Profile, hero: string): { have: number; need: number } | null {
  const r = heroRank(p, hero);
  if (r >= MAX_RANK) return null;
  return { have: heroXp(p, hero) - RANK_XP[r - 1], need: RANK_XP[r] - RANK_XP[r - 1] };
}

/** R-E14: the first expedition is open; each later one opens once any hero wins the one before. */
export function unlocked(p: Profile, expeditionId: string): boolean {
  const i = EXPEDITIONS.findIndex((e) => e.id === expeditionId);
  if (i < 0) throw new Error(`profile: no expedition ${expeditionId}`);
  return i === 0 || p.won.includes(EXPEDITIONS[i - 1].id);
}

/** Add XP to a hero; returns the ranks gained (for the level-up line). */
export function addXp(p: Profile, hero: string, n: number): number[] {
  const before = heroRank(p, hero);
  p.xp[hero] = heroXp(p, hero) + n;
  const after = heroRank(p, hero);
  const gained: number[] = [];
  for (let r = before + 1; r <= after; r++) gained.push(r);
  return gained;
}

export function markWon(p: Profile, hero: string, expeditionId: string): void {
  if (!p.won.includes(expeditionId)) p.won.push(expeditionId);
  const list = (p.heroWon[hero] ??= []);
  if (!list.includes(expeditionId)) list.push(expeditionId);
}

/** R-E19: Hard mode opens for an expedition once any hero has won it. */
export const hardOpen = (p: Profile, expeditionId: string): boolean => p.won.includes(expeditionId);

export function markHardWon(p: Profile, hero: string, expeditionId: string): void {
  const list = (p.hardWon[hero] ??= []);
  if (!list.includes(expeditionId)) list.push(expeditionId);
}

/**
 * R-E18: the relics offered for a hero's first win of an expedition (first Hard win too): three not yet owned, from
 * the tier the win earns (1-3 stars give tiers 1-3, Hard gives tier 3), topped up from lower then higher tiers.
 */
export function relicOffer(p: Profile, tier: number, rand: () => number): string[] {
  const order = [tier, tier - 1, tier - 2, tier + 1, tier + 2].filter((t) => t >= 1 && t <= 3);
  const out: string[] = [];
  for (const t of order) {
    const fresh = relicsOfTier(t).filter((id) => !p.relics.includes(id) && !out.includes(id));
    while (fresh.length && out.length < 3) out.push(fresh.splice(Math.floor(rand() * fresh.length), 1)[0]);
  }
  return out;
}

export function grantRelic(p: Profile, id: string): void {
  if (!RELICS.includes(id)) throw new Error(`profile: ${id} is not a relic`);
  if (!p.relics.includes(id)) p.relics.push(id);
}

/** Equip a hero's relics for its next run: owned relics only, no more than its slots, no repeats. */
export function equip(p: Profile, hero: string, relics: string[]): void {
  const slots = relicSlots(heroRank(p, hero));
  if (relics.length > slots) throw new Error(`profile: ${hero} has ${slots} relic slots`);
  for (const id of relics) if (!p.relics.includes(id)) throw new Error(`profile: ${id} is not owned`);
  if (new Set(relics).size !== relics.length) throw new Error('profile: a relic is equipped twice');
  p.equipped[hero] = [...relics];
}
