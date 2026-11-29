// Every bark, by card id, and the shared pools by "<faction>:<tribe>" (PLAN D45). One file per faction, as the cards.
import type { BarkSet, FactionBarks } from './types';
import { prism } from './prism';
import { ember } from './ember';
import { tide } from './tide';
import { coil } from './coil';
import { under } from './under';
import { storm } from './storm';

export const FACTION_BARKS: Record<string, FactionBarks> = { prism, ember, tide, coil, under, storm };

export const BARKS: Record<string, BarkSet> = {};
export const POOLS: Record<string, BarkSet> = {};
/** Cards that never speak although their tribe has a pool. */
export const SILENT = new Set<string>();
for (const [faction, f] of Object.entries(FACTION_BARKS)) {
  for (const [id, set] of Object.entries(f.cards)) {
    if (BARKS[id]) throw new Error(`barks: ${id} has two sets`);
    BARKS[id] = set;
  }
  for (const [tribe, set] of Object.entries(f.pools)) POOLS[`${faction}:${tribe}`] = set;
  for (const id of f.silent ?? []) SILENT.add(id);
}
