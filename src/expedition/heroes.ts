// The campaign's heroes (spec 21 R-E2, R-E9, R-E12, R-E13): the six faction leads of docs/WORLD.md, each with a
// hand-built starter deck that feeds its level condition, a reward pool, and the unlocks its rank gives.
import type { FactionId } from '../engine/types';

export interface RunHero {
  id: string;
  faction: FactionId;
  /** One line on how the hero plays, shown on the hero pick. */
  plan: string;
  /** R-E2: 3 copies of the hero, then 21 cards of its faction. */
  starter: Record<string, number>;
  /** R-E12: the hero bundle draws from these. */
  pool: string[];
  /** R-E13: the Order every run with this hero starts with (rank 1), then the rank 3, 5 and 8 unlocks. */
  innateOrder: string;
  signatureOrder: string;
  signatureFitting: string;
  masteryOrder: string;
}

export const HEROES: RunHero[] = [
  {
    id: 'prism-tamsin', faction: 'prism',
    plan: 'Fields a wall of small soldiers and keeps building them up.',
    starter: {
      'prism-tamsin': 3, 'prism-lampkeeper': 2, 'prism-lock-shields': 2, 'prism-rampart-herald': 2, 'prism-chorus-warden': 2,
      'prism-sentinel-lens': 2, 'prism-tier-rally': 2, 'prism-crystal-bulwark': 2, 'prism-tierguard': 2, 'prism-vault-captain': 2,
      'prism-aegis-colossus': 2, 'prism-lightwall-matron': 1,
    },
    pool: [
      'prism-grand-muster', 'prism-lens-battery', 'prism-cohort-drillmaster', 'prism-shoulder-to-shoulder', 'prism-choir-of-facets',
      'prism-muster-bell', 'prism-gilded-phalanx', 'prism-shield-sergeant', 'prism-facet-initiate', 'prism-call-out', 'prism-crystal-dawn',
      'prism-pane-mender',
    ],
    innateOrder: 'inn-muster-drums', signatureOrder: 'sig-drill-square', signatureFitting: 'sig-bastion-plate', masteryOrder: 'mst-shield-wall',
  },
  {
    id: 'ember-crucible', faction: 'ember',
    plan: 'Floods the Line with sparks and martyrs, then lands a heavy hero.',
    starter: {
      'ember-crucible': 3, 'ember-cinderscamp': 2, 'ember-sparkforge': 2, 'ember-furnacetender': 2, 'ember-sparkgap': 2,
      'ember-sparkcascade': 2, 'ember-kilnhand': 2, 'ember-scrapreclaimer': 1, 'ember-slagbolt': 2, 'ember-arcwelder': 2, 'ember-fuseguard': 2, 'ember-furnacebrute': 2,
    },
    pool: [
      'ember-crucibleherald', 'ember-cinderhail', 'ember-moltenwarden', 'ember-rivethurler', 'ember-blastminer', 'ember-heatlance',
      'ember-ventburst', 'ember-flarebot', 'ember-pitpromoter', 'ember-overpressure', 'ember-firestorm', 'ember-foundrytitan',
    ],
    innateOrder: 'inn-cinder-psalm', signatureOrder: 'sig-kindled-sparks', signatureFitting: 'sig-choir-bell', masteryOrder: 'mst-choir-fire',
  },
  {
    id: 'tide-maren', faction: 'tide',
    plan: 'Plays a stream of cheap tactics, freezing and drawing as she goes.',
    starter: {
      'tide-maren': 3, 'tide-mirroreel': 2, 'tide-wardtender': 2, 'tide-reedmarshheron': 2, 'tide-heldbreath': 2,
      'tide-sluiceclose': 2, 'tide-lockkeeper': 2, 'tide-stillwaterbailiff': 2, 'tide-pearlsentinel': 2, 'tide-sluicegatebehemoth': 2,
      'tide-backwash': 2, 'tide-floodwallcolossus': 1,
    },
    pool: [
      'tide-rifflethestacks', 'tide-mooringline', 'tide-unwrite', 'tide-frostmeremagistrate', 'tide-glassarchivist', 'tide-hushwateradept',
      'tide-weirgolem', 'tide-tidemarkreader', 'tide-backflowlancer', 'tide-deepwateroracle', 'tide-ripplescribe',
      'tide-sluicesweep',
    ],
    innateOrder: 'inn-becalmed', signatureOrder: 'sig-harbor-wards', signatureFitting: 'sig-captains-ward', masteryOrder: 'mst-quick-hands',
  },
  {
    id: 'coil-aruvi', faction: 'coil',
    plan: 'Ramps Charge early to drop big Pierce beasts ahead of the curve.',
    starter: {
      'coil-aruvi': 3, 'coil-sprout-tender': 2, 'coil-rootling': 2, 'coil-sap-engine': 2, 'coil-hothouse-bloom': 1,
      'coil-spearhorn': 2, 'coil-crownmaw': 2, 'coil-tuskhide': 2, 'coil-tusk-challenger': 2, 'coil-canopy-titan': 2, 'coil-thornback-cub': 2, 'coil-spore-herald': 2,
    },
    pool: [
      'coil-behemoth', 'coil-horncrown', 'coil-domewyrm', 'coil-bramblehulk', 'coil-transplant', 'coil-grafting', 'coil-overgrowth',
      'coil-sap-surge', 'coil-verdant-surge', 'coil-ridge-howler', 'coil-canopy-rampage', 'coil-bristle',
    ],
    innateOrder: 'inn-root-song', signatureOrder: 'sig-deep-roots', signatureFitting: 'sig-heartwood', masteryOrder: 'mst-old-growth',
  },
  {
    id: 'storm-jax', faction: 'storm',
    plan: 'Races in with fast flyers and Vanguard couriers to hit the Crystal early.',
    starter: {
      'storm-jax': 3, 'storm-tickettaker': 2, 'storm-flagbearer': 2, 'storm-signalkite': 2, 'storm-railglider': 2,
      'storm-tailwind': 2, 'storm-skirmishkite': 2, 'storm-galecourier': 2, 'storm-sparkrider': 2, 'storm-galesurge': 1, 'storm-veteranrunner': 2, 'storm-tailrunner': 2,
    },
    pool: [
      'storm-thunderkite', 'storm-reroute', 'storm-mastlookout', 'storm-gyrekite', 'storm-closeechelon', 'storm-breakneck',
      'storm-skyraid', 'storm-tempestliner', 'storm-railmarshal', 'storm-dispatcher', 'storm-updraft', 'storm-doubledeparture',
    ],
    innateOrder: 'inn-head-start', signatureOrder: 'sig-tailwind-orders', signatureFitting: 'sig-racing-harness', masteryOrder: 'mst-first-blood',
  },
  {
    id: 'under-penn', faction: 'under',
    plan: 'Bleeds the enemy Crystal a point at a time with tactics and drains.',
    starter: {
      'under-penn': 3, 'under-skimtop': 2, 'under-bleeddry': 2, 'under-fuserunner': 2, 'under-siphontap': 2,
      'under-bagman': 2, 'under-leechwiresurgeon': 2, 'under-protectionfee': 2, 'under-snuffedfuse': 2, 'under-hostiletakeover': 1,
      'under-backalleyenforcer': 2, 'under-interestcollector': 2,
    },
    pool: [
      'under-skimclerk', 'under-streettax', 'under-foreclosure', 'under-tollrat', 'under-debtassessor', 'under-kneecapper',
      'under-chainoverload', 'under-taplinecolossus', 'under-vaultpawnbroker', 'under-leechoverseer', 'under-noticeserver',
      'under-grudgekeeper',
    ],
    innateOrder: 'inn-collections', signatureOrder: 'sig-ledger-ink', signatureFitting: 'sig-ledger-seal', masteryOrder: 'mst-bleed-ledger',
  },
  // ---------- the second six (PLAN D41) ----------
  {
    id: 'prism-ysolde', faction: 'prism',
    plan: 'Builds a wall of Plated engines that mend each other between blows.',
    starter: {
      'prism-ysolde': 3, 'prism-glasswarden': 2, 'prism-lampkeeper': 2, 'prism-bracewright': 2, 'prism-pane-mender': 2,
      'prism-crystal-bulwark': 2, 'prism-lightwall-oath': 2, 'prism-patch-the-pane': 1, 'prism-aegis-colossus': 2,
      'prism-field-glazing': 2, 'prism-sentinel-lens': 2, 'prism-tier-pikeman': 2,
    },
    pool: [
      'prism-spire-keeper', 'prism-mirror-ward', 'prism-hold-the-line', 'prism-vault-captain', 'prism-lens-battery',
      'prism-skylens-bastion', 'prism-spire-mantle', 'prism-crystal-dawn', 'prism-tier-sovereign', 'prism-gilded-phalanx',
      'prism-chorus-warden', 'prism-tierguard',
    ],
    innateOrder: 'inn-annealed-plates', signatureOrder: 'sig-survey-lenses', signatureFitting: 'sig-calibrated-frame', masteryOrder: 'mst-master-works',
  },
  {
    id: 'ember-torva', faction: 'ember',
    plan: 'Charges in with Vanguard brawlers and wins the fights he picks.',
    starter: {
      'ember-torva': 3, 'ember-ashrunner': 2, 'ember-ringcrier': 2, 'ember-pitbrawler': 2, 'ember-overdrive': 2,
      'ember-hotrivets': 2, 'ember-furnacebrute': 2, 'ember-pitpromoter': 2, 'ember-slaggladiator': 2, 'ember-pyrelancer': 2,
      'ember-titlebout': 1, 'ember-kilnhand': 2,
    },
    pool: [
      'ember-pitboss', 'ember-clearthering', 'ember-forgemarshal', 'ember-foundrytitan', 'ember-moltenwarden', 'ember-slagbolt',
      'ember-heatlance', 'ember-arcwelder', 'ember-meltdowngolem', 'ember-fuseguard', 'ember-rivethurler', 'ember-boilercolossus', 'ember-cheapshot',
    ],
    innateOrder: 'inn-trial-by-ember', signatureOrder: 'sig-bare-knuckles', signatureFitting: 'sig-scorched-wraps', masteryOrder: 'mst-ember-penitent',
  },
  {
    id: 'tide-corra', faction: 'tide',
    plan: 'Hauls his own units back to replay them, and the foe\'s off the field.',
    starter: {
      'tide-corra': 3, 'tide-wardtender': 2, 'tide-eddycourier': 2, 'tide-tidemarkreader': 2, 'tide-lockkeeper': 2,
      'tide-stillwaterbailiff': 2, 'tide-pearlsentinel': 2, 'tide-weirgolem': 2, 'tide-sluicegatebehemoth': 2, 'tide-backwash': 2,
      'tide-heldbreath': 2, 'tide-floodwallcolossus': 1,
    },
    pool: [
      'tide-homewardcurrent', 'tide-pulloftheweir', 'tide-readthecurrent', 'tide-sluicesweep', 'tide-lockhound', 'tide-slipunder',
      'tide-undertowsprite', 'tide-gateleviathan', 'tide-backflowlancer', 'tide-lockandrelease', 'tide-turnofthelocks', 'tide-mirroreel',
    ],
    innateOrder: 'inn-haul-away', signatureOrder: 'sig-counterweight', signatureFitting: 'sig-snatch-hook', masteryOrder: 'mst-lord-of-winches',
  },
  {
    id: 'coil-halcy', faction: 'coil',
    plan: 'Sows Glass Saplings everywhere and grows them into a forest.',
    starter: {
      'coil-halcy': 3, 'coil-furrow-hand': 2, 'coil-seed-drill': 2, 'coil-sprout-tender': 2, 'coil-grove-keeper': 2,
      'coil-quickening-rain': 2, 'coil-thorn-volley': 2, 'coil-seed-thresher': 2, 'coil-bloomcaller': 2, 'coil-transplant': 2,
      'coil-sow-the-rooftops': 1, 'coil-crownmaw': 2,
    },
    pool: [
      'coil-compost-heap', 'coil-bloomwood-shepherd', 'coil-ridge-howler', 'coil-spore-herald', 'coil-verdant-surge', 'coil-overgrowth',
      'coil-grafting', 'coil-scent-of-blood', 'coil-horncrown', 'coil-canopy-titan', 'coil-rootling', 'coil-sap-engine',
    ],
    innateOrder: 'inn-seedbed', signatureOrder: 'sig-greenhouse', signatureFitting: 'sig-bark-mantle', masteryOrder: 'mst-old-forest',
  },
  {
    id: 'storm-odile', faction: 'storm',
    plan: 'Launches a sky full of kites and lifts every one of them higher.',
    starter: {
      'storm-odile': 3, 'storm-signalkite': 2, 'storm-ribbonkite': 2, 'storm-wingcadet': 2, 'storm-railglider': 2,
      'storm-windrigger': 2, 'storm-skirmishkite': 2, 'storm-gyrekite': 2, 'storm-galecourier': 2, 'storm-closeechelon': 2,
      'storm-glidetutor': 2, 'storm-flightdrill': 1,
    },
    pool: [
      'storm-aeriecarrier', 'storm-squadcaller', 'storm-gliderdrop', 'storm-thunderkite', 'storm-steepdive', 'storm-updraft',
      'storm-tailwind', 'storm-mastlookout', 'storm-cyclonebarge', 'storm-tempestliner', 'storm-dispatcher', 'storm-jetstream',
    ],
    innateOrder: 'inn-loft-drills', signatureOrder: 'sig-thermals', signatureFitting: 'sig-loft-silks', masteryOrder: 'mst-mother-lofts',
  },
  {
    id: 'under-sable', faction: 'under',
    plan: 'Spends her own runners without pity, and every one that falls costs the foe.',
    starter: {
      'under-sable': 3, 'under-fuserunner': 2, 'under-pullplug': 2, 'under-burnoutrunner': 2, 'under-ratwrangler': 2,
      'under-pitaccountant': 2, 'under-makeexample': 2, 'under-furnacehand': 2, 'under-wiremarket': 2, 'under-kneecapper': 2,
      'under-backalleyenforcer': 2, 'under-leechharvest': 1,
    },
    pool: [
      'under-blisterrat', 'under-syndicatebroker', 'under-vaultpawnbroker', 'under-powdercourier', 'under-grudgekeeper', 'under-lightsout',
      'under-backalleylesson', 'under-persuasionengine', 'under-mainlinedynamo', 'under-blackgatejuggernaut', 'under-noticeserver', 'under-acidbath',
    ],
    innateOrder: 'inn-runners-toll', signatureOrder: 'sig-rat-runs', signatureFitting: 'sig-fences-edge', masteryOrder: 'mst-queen-runs',
  },
];

export function hero(id: string): RunHero {
  const h = HEROES.find((x) => x.id === id);
  if (!h) throw new Error(`run: no hero ${id}`);
  return h;
}

/** R-E2: the starter as a card list, hero copies first. */
export function starterList(h: RunHero): string[] {
  return Object.entries(h.starter).flatMap(([id, n]) => Array<string>(n).fill(id));
}

// ---------- rank (R-E13) ----------
/** XP needed for ranks 1 to 8. */
export const RANK_XP = [0, 30, 80, 150, 250, 380, 540, 750];
export const MAX_RANK = RANK_XP.length;
export const XP = { battle: 10, elite: 20, boss: 40, perStar: 30 } as const;

export function rankOf(xp: number): number {
  let r = 1;
  for (let i = 0; i < RANK_XP.length; i++) if (xp >= RANK_XP[i]) r = i + 1;
  return r;
}

/** What each rank unlocks, in the words the hero screen prints. */
export function rankUnlock(h: RunHero, rank: number, names: { order: (id: string) => string; fitting: (id: string) => string }): string {
  switch (rank) {
    case 1: return `Starter deck and the innate Order ${names.order(h.innateOrder)}`;
    case 2: return 'Start every run with 15 scrip, and a relic slot';
    case 3: return `Signature Order: ${names.order(h.signatureOrder)}`;
    case 4: return 'Rest stops repair 3 more';
    case 5: return `Signature Fitting on the hero: ${names.fitting(h.signatureFitting)}, and a second relic slot`;
    case 6: return 'Start with one more common Order, at random';
    case 7: return 'Won battles repair 2 more';
    case 8: return `Mastery Order: ${names.order(h.masteryOrder)}, and a third relic slot`;
    default: throw new Error(`run: no rank ${rank}`);
  }
}

export const RANK_SCRIP = 15;
/** R-E18: relic slots open at ranks 2, 5 and 8. */
export const relicSlots = (rank: number): number => (rank >= 8 ? 3 : rank >= 5 ? 2 : rank >= 2 ? 1 : 0);
export const RANK_REST = 3;
export const RANK_FIELD = 2;
