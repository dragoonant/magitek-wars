import { describe, expect, it } from 'vitest';
import '../src/data/cards/index';
import { def, hasCard } from '../src/engine/query';
import { canDraw } from '../src/font';
import { EXPEDITIONS } from '../src/expedition/expeditions';
import { HEROES, relicSlots } from '../src/expedition/heroes';
import { OFFERABLE, RELICS, order, relicsOfTier } from '../src/expedition/orders';
import { storyProblems } from '../src/expedition/storycheck';
import { existsSync } from 'node:fs';
import { STORY_PORTRAITS } from '../src/expedition/story';
import { chapterOf, storyOf } from '../src/expedition/storyreg';
import {
  choices, chooseEvent, continueEvent, continueScene, depotPrice, enter, finishBattle, foeFaction, foeName, foeOrders, migrateRun, newRun, removeForEvent, sceneText, stop, whyNotChoice,
  type RunState,
} from '../src/expedition/run';
import { createGame } from '../src/engine/rules';
import { equip, grantRelic, hardOpen, markWon, newProfile, parseProfile, relicOffer, unlocked } from '../src/expedition/profile';

/** Enter a stop; a fight's own scene (PLAN D43) is read through to its briefing. */
const go = (r: RunState, id: string): void => { enter(r, id); if (r.phase === 'scene' && r.scene!.key.startsWith('battle:')) continueScene(r); };
const begin = (...a: Parameters<typeof newRun>): RunState => { const r = newRun(...a); continueScene(r); return r; };

describe('spec 21 R-E17: every hero has a full story', () => {
  it('every playable hero has a complete, checked story in four chapters of dialogue boxes', () => {
    for (const h of HEROES) {
      const s = storyOf(h.id);
      expect(storyProblems(s, h.id, { expeditions: EXPEDITIONS, offerable: OFFERABLE, hasCard, def }), h.id).toEqual([]);
      for (const ch of Object.values(s.chapters)) {
        const ls = [...ch.intro, ...ch.camp, ...ch.boss, ...ch.victory, ...ch.defeat, ...Object.values(ch.battles).flat(),
          ...Object.values(ch.events).flatMap((e) => [...e.lines, ...e.choices.flatMap((c) => c.after)])];
        for (const p of [ch.title, ...ls.map((l) => ('card' in l ? l.card : l.text))]) expect(canDraw(p), p.slice(0, 40)).toBe(true);
      }
    }
  });

  it('PLAN D44: every story portrait has its pixel and full-detail files and is somebody\'s face', () => {
    const used = HEROES.flatMap((h) => Object.values(storyOf(h.id).cast).map((c) => c.portrait).filter(Boolean));
    for (const id of STORY_PORTRAITS) {
      expect(existsSync(`public/art/portraits/story-${id}.png`), id).toBe(true);
      expect(existsSync(`public/art/hd/portraits/story-${id}.webp`), id).toBe(true);
      expect(used, id).toContain(id);
    }
  });

  it('a run opens on its chapter intro, then the map; the journal keeps every scene shown', () => {
    const r = newRun('storm-jax', 'thrumhollow', 4);
    expect(r.phase).toBe('scene');
    expect(sceneText(r, 'intro').lines).toEqual(chapterOf('storm-jax', 'thrumhollow').intro);
    continueScene(r);
    expect(r.phase).toBe('map');
    enter(r, 'a');
    // PLAN D43: every fight opens on its own scene, then the briefing
    expect(r.scene).toEqual({ key: 'battle:a', then: 'battle' });
    expect(r.scenes).toEqual(['intro', 'battle:a']);
    expect(sceneText(r, 'battle:a').lines).toEqual(chapterOf('storm-jax', 'thrumhollow').battles.a);
    continueScene(r);
    expect(r.phase).toBe('battle');
  });

  it('the first rest stop opens with the camp scene; the boss is met in a scene; victory closes the chapter', () => {
    const r = begin('coil-halcy', 'thrumhollow', 5);
    r.at = 'h'; r.visited = ['a', 'c', 'f', 'h'];
    go(r, 'i');
    expect(r.scene).toEqual({ key: 'camp', then: 'rest' });
    continueScene(r);
    expect(r.phase).toBe('rest');
    r.phase = 'map'; r.at = 'k';
    go(r, 'z');
    expect(r.scene).toEqual({ key: 'boss', then: 'battle' });
    continueScene(r);
    finishBattle(r, 0, 9);
    expect(r.scene).toEqual({ key: 'victory', then: 'won' });
  });

  it('a story event: refused without its price; the aftermath shows before a card is removed or a Fitting picked', () => {
    for (const h of HEROES) {
      const r = begin(h.id, 'rimeglass', 9);
      r.at = 'a'; r.visited = ['a'];
      go(r, 'c');
      expect(r.phase).toBe('event');
      const ev = chapterOf(h.id, 'rimeglass').events.c;
      ev.choices.forEach((c, i) => {
        const price = c.outcomes.reduce((n, o) => n + (o.kind === 'scrip' && o.n < 0 ? -o.n : 0), 0);
        r.scrip = 0;
        if (price) expect(whyNotChoice(r, i), `${h.id} ${i}`).toMatch(/scrip/);
      });
      r.scrip = 100;
      const i = ev.choices.findIndex((c) => c.outcomes.some((o) => o.kind === 'remove' || o.kind === 'fitting'));
      const k = i >= 0 ? i : 0;
      expect(chooseEvent(r, k)).toBeNull();
      expect(r.phase).toBe('event');
      expect(r.event!.chosen).toBe(k);
      expect(r.scenes).toContain(`event:c:${k}`);
      continueEvent(r);
      if (r.phase === 'eventRemove') removeForEvent(r, r.deck[r.deck.length - 1] === h.id ? r.deck[5] : r.deck[r.deck.length - 1]);
      expect(['map', 'pick']).toContain(r.phase);
    }
  });
});

describe('spec 21 R-E18: relics', () => {
  it('slots open at ranks 2, 5 and 8; a run refuses more relics than slots, repeats or non-relics', () => {
    expect([1, 2, 4, 5, 7, 8].map(relicSlots)).toEqual([0, 1, 1, 2, 2, 3]);
    expect(() => newRun('prism-tamsin', 'thrumhollow', 1, 1, { relics: ['rel-toll-token'] })).toThrow(/slots/);
    expect(() => newRun('prism-tamsin', 'thrumhollow', 1, 5, { relics: ['rel-toll-token', 'rel-toll-token'] })).toThrow(/twice/);
    expect(() => newRun('prism-tamsin', 'thrumhollow', 1, 5, { relics: ['forward-drill'] })).toThrow(/not a relic/);
  });

  it('relics work like Orders in battle, and their run bonuses apply to the march', () => {
    const r = begin('prism-tamsin', 'thrumhollow', 1, 8, { relics: ['rel-toll-token', 'rel-quartermaster-seal', 'rel-iron-ledger'] });
    expect(r.scrip).toBe(15 + 25);
    expect(depotPrice(r, 15)).toBe(10);
    expect(depotPrice(r, 5)).toBe(5);
    go(r, 'a');
    const s = createGame(r.battle!.setup);
    expect(s.players[0].orders!.map((o) => o.id)).toContain('rel-iron-ledger');
    expect(s.players[0].orders!.map((o) => o.id)).not.toContain('rel-toll-token');
  });

  it('every relic has a tier, an offer never repeats or gives an owned relic, and equipping respects ownership and slots', () => {
    for (const id of RELICS) expect([1, 2, 3]).toContain(order(id).tier);
    expect(relicsOfTier(1).length + relicsOfTier(2).length + relicsOfTier(3).length).toBe(RELICS.length);
    const p = newProfile();
    let x = 1;
    const rand = () => ((x = (x * 48271) % 2147483647) / 2147483647);
    const o = relicOffer(p, 1, rand);
    expect(o.length).toBe(3);
    expect(new Set(o).size).toBe(3);
    for (const id of o) expect(order(id).tier).toBe(1);
    for (const id of RELICS) grantRelic(p, id);
    expect(relicOffer(p, 3, rand)).toEqual([]);
    expect(() => equip(p, 'storm-jax', ['rel-toll-token'])).toThrow(/slots/); // rank 1
    p.xp['storm-jax'] = 999;
    equip(p, 'storm-jax', ['rel-toll-token', 'rel-root-charm', 'rel-sapper-kit']);
    const back = parseProfile(JSON.stringify(p)).profile;
    expect(back.equipped['storm-jax']).toEqual(['rel-toll-token', 'rel-root-charm', 'rel-sapper-kit']);
    expect(OFFERABLE).not.toContain('rel-sapper-kit');
  });
});

describe('spec 21 R-E19 and R-E6: Hard mode and boss phases', () => {
  it('Hard opens once an expedition is won; foes get more Crystal, a smarter AI, Bulwark Drill; XP is half again', () => {
    const p = newProfile();
    expect(hardOpen(p, 'thrumhollow')).toBe(false);
    markWon(p, 'storm-jax', 'thrumhollow');
    expect(hardOpen(p, 'thrumhollow')).toBe(true);
    const easy = begin('ember-torva', 'thrumhollow', 3);
    const hard = begin('ember-torva', 'thrumhollow', 3, 1, { hard: true });
    go(easy, 'a'); go(hard, 'a');
    expect(hard.battle!.setup.startSpire![1]).toBe(Math.min(20, easy.battle!.setup.startSpire![1] + 4));
    expect(easy.battle!.level).toBe('easy');
    expect(hard.battle!.level).toBe('normal');
    expect(hard.battle!.orders).toContain('foe-bulwark');
    finishBattle(hard, 0, 10);
    expect(hard.xp).toBe(15);
  });

  it('every boss brings its second phase, named for the faction it fields', () => {
    const r = begin('storm-jax', 'thrumhollow', 3);
    const boss = stop(r, 'z');
    expect(foeOrders(r, boss)).toContain('phase-coil'); // Free Gauge heroes meet Speaker Ulla
    const q = begin('tide-corra', 'rimeglass', 3);
    const qb = stop(q, 'z');
    expect(foeOrders(q, qb)).toContain('phase-ember'); // Gale Exchange heroes meet Cantor Ebbe
    expect(foeOrders(q, qb)).not.toContain('foe-banner'); // the swapped boss brings its own Orders
    for (const id of ['phase-storm', 'phase-coil', 'phase-tide', 'phase-ember', 'phase-prism', 'phase-under']) expect(order(id).rarity).toBe('phase');
    void choices;
  });
});

describe('spec 21 R-E16: saves from before PLAN D41', () => {
  it('an old run loads: new fields filled, a removed Order dropped, an old shared event becomes the hero\'s scene', () => {
    const r = begin('coil-aruvi', 'thrumhollow', 3);
    r.at = 'b'; r.phase = 'event';
    const old = JSON.parse(JSON.stringify(r)) as Record<string, unknown>;
    for (const k of ['scene', 'scenes', 'relics', 'hard']) delete old[k];
    old.orders = ['sapper-teams', 'forward-drill'];
    old.event = { id: 'stalled-train', result: [] };
    const m = migrateRun(old as unknown as RunState);
    expect(m.scenes).toEqual([]);
    expect(m.relics).toEqual([]);
    expect(m.hard).toBe(false);
    expect(m.orders).toEqual(['forward-drill']);
    expect(m.event).toEqual({ id: 'b', result: [], chosen: null, pending: [] });
    expect(chooseEvent(m, 0)).toBeNull();
  });
});

describe('spec 21 PLAN D42: the fourth expedition', () => {
  it('opens once the third is won; every hero has chapter four; Kale is every hero\'s boss, the Dominion\'s own included', () => {
    const p = newProfile();
    markWon(p, 'storm-jax', 'rimeglass');
    expect(unlocked(p, 'underroot')).toBe(false);
    markWon(p, 'storm-jax', 'vaskor');
    expect(unlocked(p, 'underroot')).toBe(true);
    for (const h of HEROES) {
      const r = begin(h.id, 'underroot', 4, 7);
      const boss = stop(r, 'z');
      expect(foeName(r, boss), h.id).toBe('Lieutenant Senna Kale');
      expect(foeFaction(r, boss.foe!, 'boss')[0], h.id).toBe('prism'); // no alt: the Dominion fights its own lieutenant
      expect(chapterOf(h.id, 'underroot').title, h.id).toMatch(/^Chapter Four/);
    }
  });

  it('a first win there offers relics of the top tier', () => {
    const p = newProfile();
    let x = 5;
    const rand = () => ((x = (x * 48271) % 2147483647) / 2147483647);
    for (const id of relicOffer(p, 4, rand)) expect(order(id).tier).toBe(3);
  });
});
