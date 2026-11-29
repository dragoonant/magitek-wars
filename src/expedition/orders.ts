// The Order catalog (spec 21 R-E7, engine R-X6): powers that last the whole run. Every Order prints everything it does.
// Run-level Orders (`run`) change the march itself rather than the battles; the engine never sees them.
import type { Order } from '../engine/types';

export type Rarity = 'common' | 'rare' | 'innate' | 'signature' | 'foe' | 'relic' | 'phase';

export interface RunOrder extends Order {
  rarity: Rarity;
  /** Changes to the march itself (R-E7), read by src/expedition/run.ts. */
  run?: { battleScrip?: number; fieldRepair?: number; startScrip?: number; depotDiscount?: number; restRepair?: number };
  /** Relics only (R-E18): how rare; rarer relics come from harder wins. */
  tier?: 1 | 2 | 3;
}

const hero = { from: 'allies', filter: { hero: true } } as const;

export const ORDERS: RunOrder[] = [
  // ---------- common ----------
  { id: 'forward-drill', name: 'Forward Drill', rarity: 'common', text: 'Start of battle: draw 1.',
    abilities: [{ on: 'start', ops: [{ op: 'draw', n: 1 }] }] },
  { id: 'spare-cells', name: 'Spare Cells', rarity: 'common', text: 'Start of battle: gain 2 Reserve.',
    abilities: [{ on: 'start', ops: [{ op: 'reserve', n: 2 }] }] },
  { id: 'riveted-plates', name: 'Riveted Plates', rarity: 'common', text: 'Your units have +0|+1.',
    auras: [{ to: 'allies', health: 1 }] },
  { id: 'iron-discipline', name: 'Iron Discipline', rarity: 'common', text: 'Your units with 2 or less power have +1|+0.',
    auras: [{ to: 'allies', filter: { maxPower: 2 }, power: 1 }] },
  { id: 'heros-banner', name: "Hero's Banner", rarity: 'common', text: 'Your heroes have +1|+1.',
    auras: [{ to: 'allies', filter: { hero: true }, power: 1, health: 1 }] },
  { id: 'second-wind', name: 'Second Wind', rarity: 'common', text: 'Dusk: repair every ally by 1.',
    abilities: [{ on: 'dusk', ops: [{ op: 'heal', to: 'allies', n: 1 }] }] },
  { id: 'quick-muster', name: 'Quick Muster', rarity: 'common', text: 'Start of battle: summon a 1|1 Conscript.',
    abilities: [{ on: 'start', ops: [{ op: 'summon', card: 'prism-tier-recruit' }] }] },
  { id: 'war-chest', name: 'War Chest', rarity: 'common', text: 'Every won battle gives 8 more scrip.', run: { battleScrip: 8 } },
  { id: 'field-surgeons', name: 'Field Surgeons', rarity: 'common', text: 'Every won battle repairs your Crystal by 2 more.', run: { fieldRepair: 2 } },
  { id: 'opening-volley', name: 'Opening Volley', rarity: 'common', text: 'Start of battle: deal 2 to the enemy Crystal.',
    abilities: [{ on: 'start', ops: [{ op: 'damage', to: 'enemySpire', n: 2 }] }] },
  // ---------- rare ----------
  { id: 'overcharged-cells', name: 'Overcharged Cells', rarity: 'rare', text: 'Start of battle: raise your maximum Charge by 1.',
    abilities: [{ on: 'start', ops: [{ op: 'maxCharge', n: 1 }, { op: 'charge', n: 1 }] }] },
  { id: 'drilled-crews', name: 'Drilled Crews', rarity: 'rare', text: 'Your tactics cost 1 less.',
    costAuras: [{ type: 'glyph', n: -1 }] },
  { id: 'veteran-cadre', name: 'Veteran Cadre', rarity: 'rare', text: 'While you have 3 or more units, your units have +1|+0.',
    auras: [{ to: 'allies', power: 1, cond: { c: 'count', of: 'allies', gte: 3 } }] },
  { id: 'crystal-tap', name: 'Crystal Tap', rarity: 'rare', text: 'Dusk: if your Crystal is 10 or less, repair it by 1.',
    abilities: [{ on: 'dusk', cond: { c: 'spire', who: 'you', lte: 10 }, ops: [{ op: 'heal', to: 'mySpire', n: 1 }] }] },
  { id: 'hero-guard', name: 'Hero Guard', rarity: 'rare', text: 'Dawn: give your heroes +1|+0 this round.',
    abilities: [{ on: 'dawn', ops: [{ op: 'buff', to: hero, power: 1, dur: 'round' }] }] },

  // ---------- more map Orders (PLAN D41) ----------
  { id: 'rally-cry', name: 'Rally Cry', rarity: 'common', text: 'Dawn: if you have 4 or more units, give them +1|+0 this round.',
    abilities: [{ on: 'dawn', cond: { c: 'count', of: 'allies', gte: 4 }, ops: [{ op: 'buff', to: 'allies', power: 1, dur: 'round' }] }] },
  { id: 'grim-resolve', name: 'Grim Resolve', rarity: 'common', text: 'While your Crystal is 10 or less, your units have +1|+0.',
    auras: [{ to: 'allies', power: 1, cond: { c: 'spire', who: 'you', lte: 10 } }] },
  { id: 'salvage-crews', name: 'Salvage Crews', rarity: 'common', text: 'Dusk: if an ally was destroyed this round, gain 1 Reserve.',
    abilities: [{ on: 'dusk', cond: { c: 'seenRound', stat: 'alliesDied', gte: 1 }, ops: [{ op: 'reserve', n: 1 }] }] },
  { id: 'scouting-party', name: 'Scouting Party', rarity: 'common', text: 'Your units that cost 2 or less have +0|+1.',
    auras: [{ to: 'allies', filter: { maxCost: 2 }, health: 1 }] },
  { id: 'heavy-ordnance', name: 'Heavy Ordnance', rarity: 'rare', text: 'Your units that cost 5 or more have +1|+1.',
    auras: [{ to: 'allies', filter: { minCost: 5 }, power: 1, health: 1 }] },
  { id: 'counter-battery', name: 'Counter-Battery', rarity: 'rare', text: 'Dusk: deal 1 to the strongest enemy unit.',
    abilities: [{ on: 'dusk', ops: [{ op: 'damage', to: 'strongestEnemy', n: 1 }] }] },

  // ---------- relics: kept between runs, equipped before a run (R-E18) ----------
  { id: 'rel-toll-token', name: 'Toll Token', rarity: 'relic', tier: 1, text: 'Start every run with 25 more scrip.', run: { startScrip: 25 } },
  { id: 'rel-medic-satchel', name: "Medic's Satchel", rarity: 'relic', tier: 1, text: 'Every won battle repairs your Crystal by 2 more.', run: { fieldRepair: 2 } },
  { id: 'rel-quartermaster-seal', name: "Quartermaster's Seal", rarity: 'relic', tier: 1, text: 'Depot prices are 5 scrip lower.', run: { depotDiscount: 5 } },
  { id: 'rel-signal-mirror', name: 'Signal Mirror', rarity: 'relic', tier: 1, text: 'Start of battle: draw 1.',
    abilities: [{ on: 'start', ops: [{ op: 'draw', n: 1 }] }] },
  { id: 'rel-heirloom-plate', name: 'Heirloom Plate', rarity: 'relic', tier: 1, text: 'Your heroes have +0|+2.',
    auras: [{ to: 'allies', filter: { hero: true }, health: 2 }] },
  { id: 'rel-spare-coil', name: 'Spare Coil', rarity: 'relic', tier: 1, text: 'Start of battle: gain 2 Reserve.',
    abilities: [{ on: 'start', ops: [{ op: 'reserve', n: 2 }] }] },
  { id: 'rel-campaign-tent', name: 'Campaign Tent', rarity: 'relic', tier: 1, text: 'Rest stops repair 3 more.', run: { restRepair: 3 } },
  { id: 'rel-veterans-medal', name: "Veteran's Medal", rarity: 'relic', tier: 2, text: 'Your units that cost 2 or less have +1|+0.',
    auras: [{ to: 'allies', filter: { maxCost: 2 }, power: 1 }] },
  { id: 'rel-crystal-pendant', name: 'Crystal Pendant', rarity: 'relic', tier: 2, text: 'Dusk: if your Crystal is 12 or less, repair it by 1.',
    abilities: [{ on: 'dusk', cond: { c: 'spire', who: 'you', lte: 12 }, ops: [{ op: 'heal', to: 'mySpire', n: 1 }] }] },
  { id: 'rel-oath-banner', name: 'Oath Banner', rarity: 'relic', tier: 2, text: 'Your heroes have +1|+1.',
    auras: [{ to: 'allies', filter: { hero: true }, power: 1, health: 1 }] },
  { id: 'rel-war-drum', name: 'War Drum', rarity: 'relic', tier: 2, text: 'Your units with Vanguard or Aerial have +1|+0.',
    auras: [{ to: 'allies', filter: { kw: 'vanguard' }, power: 1 }, { to: 'allies', filter: { kw: 'aerial', notKw: 'vanguard' }, power: 1 }] },
  { id: 'rel-bastion-stone', name: 'Bastion Stone', rarity: 'relic', tier: 2, text: 'Your units with Plated or Ward have +0|+1.',
    auras: [{ to: 'allies', filter: { kw: 'plated' }, health: 1 }, { to: 'allies', filter: { kw: 'ward', notKw: 'plated' }, health: 1 }] },
  { id: 'rel-sapper-kit', name: "Sapper's Kit", rarity: 'relic', tier: 3, text: 'Dawn: deal 1 to the strongest enemy unit.',
    abilities: [{ on: 'dawn', ops: [{ op: 'damage', to: 'strongestEnemy', n: 1 }] }] },
  { id: 'rel-root-charm', name: 'Root Charm', rarity: 'relic', tier: 3, text: 'Start of battle: raise your maximum Charge by 1.',
    abilities: [{ on: 'start', ops: [{ op: 'maxCharge', n: 1 }, { op: 'charge', n: 1 }] }] },
  { id: 'rel-ember-brazier', name: 'Ember Brazier', rarity: 'relic', tier: 3, text: 'Dusk: deal 1 to every enemy unit.',
    abilities: [{ on: 'dusk', ops: [{ op: 'damage', to: 'enemies', n: 1 }] }] },
  { id: 'rel-iron-ledger', name: 'Iron Ledger', rarity: 'relic', tier: 3, text: 'Your units have +1|+0.',
    auras: [{ to: 'allies', power: 1 }] },

  // ---------- boss second phases: each boss turns desperate when its Crystal runs low (R-E6) ----------
  { id: 'phase-storm', name: 'Second Shift', rarity: 'phase', text: 'While your Crystal is 8 or less, your units have +1|+0.',
    auras: [{ to: 'allies', power: 1, cond: { c: 'spire', who: 'you', lte: 8 } }] },
  { id: 'phase-coil', name: 'The Root Remembers', rarity: 'phase', text: 'While your Crystal is 8 or less, your units have +0|+2.',
    auras: [{ to: 'allies', health: 2, cond: { c: 'spire', who: 'you', lte: 8 } }] },
  { id: 'phase-tide', name: 'Cut the Cables', rarity: 'phase', text: 'Dawn: while your Crystal is 10 or less, put the strongest enemy unit in Stasis.',
    abilities: [{ on: 'dawn', cond: { c: 'spire', who: 'you', lte: 10 }, ops: [{ op: 'stasis', to: 'strongestEnemy' }] }] },
  { id: 'phase-ember', name: 'The Final Hymn', rarity: 'phase', text: 'Dusk: while your Crystal is 10 or less, deal 1 to the enemy Crystal.',
    abilities: [{ on: 'dusk', cond: { c: 'spire', who: 'you', lte: 10 }, ops: [{ op: 'damage', to: 'enemySpire', n: 1 }] }] },
  { id: 'phase-prism', name: 'The Last Line', rarity: 'phase', text: 'While your Crystal is 10 or less, your units have +1|+1.',
    auras: [{ to: 'allies', power: 1, health: 1, cond: { c: 'spire', who: 'you', lte: 10 } }] },
  { id: 'phase-under', name: 'Called Due', rarity: 'phase', text: 'Dusk: while your Crystal is 10 or less, drain 1 from the enemy Crystal.',
    abilities: [{ on: 'dusk', cond: { c: 'spire', who: 'you', lte: 10 }, ops: [{ op: 'drain', to: 'enemySpire', n: 1 }] }] },

  // ---------- hero innate Orders: every run with that hero starts with one (R-E13 rank 1) ----------
  { id: 'inn-muster-drums', name: 'Muster Drums', rarity: 'innate', text: 'Start of battle: summon two 1|1 Conscripts. Your units with 2 or less power have +1|+1.',
    abilities: [{ on: 'start', ops: [{ op: 'summon', card: 'prism-tier-recruit', n: 2 }] }], auras: [{ to: 'allies', filter: { maxPower: 2 }, power: 1, health: 1 }] },
  { id: 'inn-cinder-psalm', name: 'Cinder Psalm', rarity: 'innate', text: 'Dusk: if an ally was destroyed this round, deal 1 to the enemy Crystal.',
    abilities: [{ on: 'dusk', cond: { c: 'seenRound', stat: 'alliesDied', gte: 1 }, ops: [{ op: 'damage', to: 'enemySpire', n: 1 }] }] },
  { id: 'inn-becalmed', name: 'Becalmed', rarity: 'innate', text: 'Dawn: put the strongest enemy unit in Stasis. Dusk: deal 1 to the enemy Crystal.',
    abilities: [{ on: 'dawn', ops: [{ op: 'stasis', to: 'strongestEnemy' }] }, { on: 'dusk', ops: [{ op: 'damage', to: 'enemySpire', n: 1 }] }] },
  { id: 'inn-root-song', name: 'Root Song', rarity: 'innate', text: 'Start of battle: gain 1 Charge. Your units with 5 or more power have Spotter.',
    abilities: [{ on: 'start', ops: [{ op: 'charge', n: 1 }] }], auras: [{ to: 'allies', filter: { minPower: 5 }, kw: ['spotter'] }] },
  { id: 'inn-head-start', name: 'Head Start', rarity: 'innate', text: 'Start of battle: deal 1 to the enemy Crystal.',
    abilities: [{ on: 'start', ops: [{ op: 'damage', to: 'enemySpire', n: 1 }] }] },
  { id: 'inn-collections', name: 'Collections', rarity: 'innate', text: 'Start of battle: drain 2 from the enemy Crystal.',
    abilities: [{ on: 'start', ops: [{ op: 'drain', to: 'enemySpire', n: 2 }] }] },

  // ---------- hero signature and mastery Orders (R-E13 ranks 3 and 8) ----------
  { id: 'sig-drill-square', name: 'Drill Square', rarity: 'signature', text: 'Your units with 2 or less power have +1|+0.',
    auras: [{ to: 'allies', filter: { maxPower: 2 }, power: 1 }] },
  { id: 'mst-shield-wall', name: 'Shield Wall', rarity: 'signature', text: 'Dusk: give every ally +0|+1.',
    abilities: [{ on: 'dusk', ops: [{ op: 'buff', to: 'allies', health: 1 }] }] },
  { id: 'sig-kindled-sparks', name: 'Kindled Sparks', rarity: 'signature', text: 'Start of battle: summon a Votive Spark.',
    abilities: [{ on: 'start', ops: [{ op: 'summon', card: 'ember-sparkbot' }] }] },
  { id: 'mst-choir-fire', name: 'Choir Fire', rarity: 'signature', text: 'Start of battle: raise your maximum Charge by 1.',
    abilities: [{ on: 'start', ops: [{ op: 'maxCharge', n: 1 }, { op: 'charge', n: 1 }] }] },
  { id: 'sig-harbor-wards', name: 'Harbor Wards', rarity: 'signature', text: 'Your units have +0|+1.',
    auras: [{ to: 'allies', health: 1 }] },
  { id: 'mst-quick-hands', name: 'Quick Hands', rarity: 'signature', text: 'Your tactics cost 1 less.',
    costAuras: [{ type: 'glyph', n: -1 }] },
  { id: 'sig-deep-roots', name: 'Deep Roots', rarity: 'signature', text: 'Your units with 5 or more power have +0|+1.',
    auras: [{ to: 'allies', filter: { minPower: 5 }, health: 1 }] },
  { id: 'mst-old-growth', name: 'Old Growth', rarity: 'signature', text: 'Your units with 5 or more power have +1|+1.',
    auras: [{ to: 'allies', filter: { minPower: 5 }, power: 1, health: 1 }] },
  { id: 'sig-tailwind-orders', name: 'Tailwind Orders', rarity: 'signature', text: 'Your units with Vanguard have +1|+0.',
    auras: [{ to: 'allies', filter: { kw: 'vanguard' }, power: 1 }] },
  { id: 'mst-first-blood', name: 'First Blood', rarity: 'signature', text: 'Start of battle: deal 3 to the enemy Crystal.',
    abilities: [{ on: 'start', ops: [{ op: 'damage', to: 'enemySpire', n: 3 }] }] },
  { id: 'sig-ledger-ink', name: 'Ledger Ink', rarity: 'signature', text: 'Dusk: if you played a tactic this round, drain 1 from the enemy Crystal.',
    abilities: [{ on: 'dusk', cond: { c: 'seenRound', stat: 'glyphsCast', gte: 1 }, ops: [{ op: 'drain', to: 'enemySpire', n: 1 }] }] },
  { id: 'mst-bleed-ledger', name: 'Bleed Ledger', rarity: 'signature', text: 'Start of battle: drain 3 from the enemy Crystal.',
    abilities: [{ on: 'start', ops: [{ op: 'drain', to: 'enemySpire', n: 3 }] }] },

  // ---------- the second six heroes (PLAN D41): innate, signature and mastery Orders ----------
  { id: 'inn-annealed-plates', name: 'Survey Lenses', rarity: 'innate', text: 'Your units with Plated have Spotter.',
    auras: [{ to: 'allies', filter: { kw: 'plated' }, kw: ['spotter'] }] },
  { id: 'sig-survey-lenses', name: 'Annealed Plates', rarity: 'signature', text: 'Your units with Plated have +0|+1.',
    auras: [{ to: 'allies', filter: { kw: 'plated' }, health: 1 }] },
  { id: 'mst-master-works', name: 'Master of the Works', rarity: 'signature', text: 'Your units have +0|+2.',
    auras: [{ to: 'allies', health: 2 }] },
  { id: 'inn-trial-by-ember', name: 'Trial by Ember', rarity: 'innate', text: 'Your heroes have +0|+1.',
    auras: [{ to: 'allies', filter: { hero: true }, health: 1 }] },
  { id: 'sig-bare-knuckles', name: 'Bare Knuckles', rarity: 'signature', text: 'Your heroes have +1|+0.',
    auras: [{ to: 'allies', filter: { hero: true }, power: 1 }] },
  { id: 'mst-ember-penitent', name: 'Ember Penitent', rarity: 'signature', text: 'Dawn: give your heroes +1|+1 this round.',
    abilities: [{ on: 'dawn', ops: [{ op: 'buff', to: hero, power: 1, health: 1, dur: 'round' }] }] },
  { id: 'inn-haul-away', name: 'Haul Away', rarity: 'innate', text: "Dusk: return the weakest enemy unit to its owner's hand.",
    abilities: [{ on: 'dusk', ops: [{ op: 'recall', to: 'weakestEnemy' }] }] },
  { id: 'sig-counterweight', name: 'Counterweight', rarity: 'signature', text: 'Your units with 2 or less power have +1|+0.',
    auras: [{ to: 'allies', filter: { maxPower: 2 }, power: 1 }] },
  { id: 'mst-lord-of-winches', name: 'Lord of Winches', rarity: 'signature', text: 'Your units cost 1 less.',
    costAuras: [{ type: 'unit', n: -1 }] },
  { id: 'inn-seedbed', name: 'Seedbed', rarity: 'innate', text: 'Start of battle: summon a Glass Sapling.',
    abilities: [{ on: 'start', ops: [{ op: 'summon', card: 'coil-sapling' }] }] },
  { id: 'sig-greenhouse', name: 'Greenhouse', rarity: 'signature', text: 'Your Glass Saplings have +1|+1.',
    auras: [{ to: 'allies', filter: { card: 'coil-sapling' }, power: 1, health: 1 }] },
  { id: 'mst-old-forest', name: 'Old Forest', rarity: 'signature', text: 'Dusk: summon a Glass Sapling.',
    abilities: [{ on: 'dusk', ops: [{ op: 'summon', card: 'coil-sapling' }] }] },
  { id: 'inn-loft-drills', name: 'Loft Drills', rarity: 'innate', text: 'While you have 3 or more units, your units with Aerial have +0|+1.',
    auras: [{ to: 'allies', filter: { kw: 'aerial' }, health: 1, cond: { c: 'count', of: 'allies', gte: 3 } }] },
  { id: 'sig-thermals', name: 'Thermals', rarity: 'signature', text: 'Dawn: give your heroes with Aerial +1|+0 this round.',
    abilities: [{ on: 'dawn', ops: [{ op: 'buff', to: { from: 'allies', filter: { kw: 'aerial', hero: true } }, power: 1, dur: 'round' }] }] },
  { id: 'mst-mother-lofts', name: 'Mother of the Lofts', rarity: 'signature', text: 'Your units with Aerial have +1|+1.',
    auras: [{ to: 'allies', filter: { kw: 'aerial' }, power: 1, health: 1 }] },
  { id: 'inn-runners-toll', name: "Runners' Toll", rarity: 'innate', text: 'Start of battle: summon a Shard Rat. Dusk: if an ally was destroyed this round, drain 1 from the enemy Crystal.',
    abilities: [{ on: 'start', ops: [{ op: 'summon', card: 'under-wirerat' }] }, { on: 'dusk', cond: { c: 'seenRound', stat: 'alliesDied', gte: 1 }, ops: [{ op: 'drain', to: 'enemySpire', n: 1 }] }] },
  { id: 'sig-rat-runs', name: 'Rat Runs', rarity: 'signature', text: 'Start of battle: summon a Shard Rat.',
    abilities: [{ on: 'start', ops: [{ op: 'summon', card: 'under-wirerat' }] }] },
  { id: 'mst-queen-runs', name: 'Queen of the Runs', rarity: 'signature', text: 'Your units with Dread have +1|+0.',
    auras: [{ to: 'allies', filter: { kw: 'dread' }, power: 1 }] },

  // ---------- foe Orders (bosses and elites, R-E6) ----------
  { id: 'foe-banner', name: "Warlord's Banner", rarity: 'foe', text: 'Your units have +1|+0.',
    auras: [{ to: 'allies', power: 1 }] },
  { id: 'foe-bulwark', name: 'Bulwark Drill', rarity: 'foe', text: 'Your units have +0|+1.',
    auras: [{ to: 'allies', health: 1 }] },
  { id: 'foe-council', name: 'War Council', rarity: 'foe', text: 'Start of battle: draw 2.',
    abilities: [{ on: 'start', ops: [{ op: 'draw', n: 2 }] }] },
  { id: 'foe-mend', name: 'Crystal Menders', rarity: 'foe', text: 'Dusk: repair your Crystal by 1.',
    abilities: [{ on: 'dusk', ops: [{ op: 'heal', to: 'mySpire', n: 1 }] }] },
  { id: 'foe-rush', name: 'Forced March', rarity: 'foe', text: 'Start of battle: raise your maximum Charge by 1.',
    abilities: [{ on: 'start', ops: [{ op: 'maxCharge', n: 1 }, { op: 'charge', n: 1 }] }] },
  { id: 'foe-shelling', name: 'Long Guns', rarity: 'foe', text: 'Dusk: deal 1 to the enemy Crystal.',
    abilities: [{ on: 'dusk', ops: [{ op: 'damage', to: 'enemySpire', n: 1 }] }] },
  { id: 'foe-champions', name: 'Chosen Champions', rarity: 'foe', text: 'Your heroes have +2|+2.',
    auras: [{ to: 'allies', filter: { hero: true }, power: 2, health: 2 }] },
];

export function order(id: string): RunOrder {
  const o = ORDERS.find((x) => x.id === id);
  if (!o) throw new Error(`run: no order ${id}`);
  return o;
}

/** Orders the march can offer (R-E7): common and rare, never signature or foe Orders. */
export const OFFERABLE = ORDERS.filter((o) => o.rarity === 'common' || o.rarity === 'rare').map((o) => o.id);

/** Relics (R-E18), by tier. */
export const RELICS = ORDERS.filter((o) => o.rarity === 'relic').map((o) => o.id);
export const relicsOfTier = (tier: number): string[] => ORDERS.filter((o) => o.rarity === 'relic' && o.tier === tier).map((o) => o.id);
