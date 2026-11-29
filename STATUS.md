# Status (2026-11-29)

**Live:** https://dragoonant.github.io/magitek-wars/ is playable: battles against the AI with every deck, a
hero Campaign in the shape of Path of Champions, a deck builder and the card gallery, with music and sound.

## What exists
- Public repo `dragoonant/magitek-wars`; push to `main` runs typecheck, tests and build, then deploys to Pages.
  Licence: all rights reserved (PLAN D19).
- **Engine (PLAN D4):** Annals of Scrivenearth's engine, AI and card data (300 cards, 24 heroes, 6 factions), copied at
  8b4ebac, plus one setup field for runs (`startSpire`, R-X3). `npm run gate` passes: 560 tests, the card audit (332
  faces), the mutation pass, the AI bench and the build.
- **Balance (D30, D31; BALANCE B-6, B-7):** eight overvalued cards toned down (Ironclad Sentry 1|2 Plated, Junior
  Ledger-Hand costs 2, Launch Chief 6, Cantor Ebbe ascends later and smaller, and four more), then every premade
  deck retuned by decklist into a 45-55% band: on fresh seeds all 24 sit at 45.7-53.7% (`tools/tourney.ts`,
  about 1240 games a deck). `tools/cardstats.ts` measures each card's value. Campaign bench unchanged.
- **Heroes (D32):** every hero's level condition is measured with `npm run herosim`: a hero that reaches the Line
  ascends in 50-96% of its games, around round 6-9, on a counter its own nation feeds (before: 11 of 24 under half,
  Otto Brandt 10%, Maudrey Hale 8%). The value pass rerun shrank Hoarhorn's and Maudrey's ascended faces, and 13
  premades swapped cards to stay in D31's band: on fresh seeds 23 of 24 sit at 47.7-53.5% and Floodgate at about
  46-47% (BALANCE B-8). **Not yet played by the owner.**
- **Re-skin (D12, D16, D24):** every card and hero has its Magitek Wars name and text; the Spire is printed as the
  Crystal (each nation's heart crystal) and a glyph as a tactic; the magic substance is crystal, not "gloam"
  (`docs/RESKIN.md`, audit-checked). Card ids and the spec's internal words are unchanged.
- **Title (D13, D45):** Vaskor at dusk with the six faction leads, redrawn together in one picture at the house
  sprite proportion (about 2.8 heads tall) so they share one style and scale, each matching their hero card (owner:
  "much better"). Card pictures keep their mixed proportions for now (owner's call); menu CAMPAIGN, QUICK BATTLE, CONTINUE, DECK BUILDER,
  CARD GALLERY, CREDITS.
- **Quick battle (D17):** 24 premade decks, six single-faction decks and any saved legal deck, against a chosen or
  random foe deck at three AI levels. The battle screen is the **Clockface** (D37): each player is a dial (the
  Crystal at the hub, ten Charge segments around it, three Reserve arcs inside, a brass hand for the Initiative), the
  foe's at the top and yours at the bottom with your hand split around it, Deck and Scrap piles at the corners (click
  to see the cards, D29); holding a card pulses what it would spend. Cards are dragged onto any open slot or target,
  enlarge in place on hover or hold, combat shows on the board, the log is a drawer (LOG or L), and effects play from
  the log (D26, D39: drawn and burned cards fly, tactics dissolve into bolts, units break apart, Crystals crack,
  statuses show on the cards; the campaign has its own; D40: a hit pause on big blows, each faction's tactics have
  their own look, and an Ascension takes over the whole screen). **Clockface not yet play-tested by the owner.** Autosaves after every move;
  CONTINUE reopens it. `?auto&fast` lets the AI play both seats: all 30 decks played a full battle this way with no
  error.
- **Deck builder (D19):** build and save decks from the 300 cards with the engine's deck rules; legal decks show up in
  QUICK BATTLE.
- **Campaign (D33, D34, D41, spec 21; CAMPAIGN on the title menu):** the Path of Champions-style mode. Pick one of
  twelve heroes (the six faction leads and a second hero per faction: Archwright Tobias Venn, Brother Hask, Bram
  Tollhook, Oda, Hettie Calloway, Corva Lusk) and a handmade expedition (The Thrumhollow Road 1 star, Across the
  Rimeglass 2, The Gates of Vaskor 3, The Heart of the Underroot 4 (D42, boss Lieutenant Senna Kale); each opens when
  the one before is won). **Story (R-E17):** every hero has a
  written four-chapter quest told in **dialogue boxes** (D43, `docs/WRITING-STYLE.md`): one box at a time with the
  speakers' faces and a name plate, BACK, SKIP and LOG; about 3,300-4,200 words a hero, every route counted (was
  7,500-9,000 of prose), so a run reads about a third of a chapter. A chapter intro, a short scene before every battle, the
  hero's own scene at every event stop (real choices, printed outcomes, an aftermath), a camp, the boss confrontation,
  victory and defeat, and a journal (LOG) to reread the run (`src/expedition/stories/`, `tools/storycheck.ts`).
  Every speaker's face matches the person (a card's art, or one of ten story portraits drawn for people no card
  shows, D44, made with Gemini from our own portraits as the style reference). **New style and the ten faces not yet
  seen by the owner.** Every hero
  starts each run with an innate Order and ranks up between runs (ranks 1-8: scrip, a signature Order, better rests, a
  signature Fitting, an extra Order, better field repairs, a mastery Order). **Relics (R-E18):** kept for good, earned
  by a hero's first win of an expedition (and first Hard win), carried in slots opened at ranks 2, 5 and 8. Every boss
  has a **second phase** when its Crystal runs low; **Hard mode (R-E19)** opens for any won expedition. Stops: battle,
  elite, boss, rest, depot, story event, command post (Orders), parts cache (Fittings), recruiting post. Balance R-5,
  R-6 (every hero 45-70% across expeditions one to three).
- **Unit talk (D46, spec 21 R-E20):** units and heroes speak in battle, in speech bubbles (smoked glass, brass frame,
  a tail to the speaker; a commander speaks from their dial with a name). Occasions: played, attacking, blocking,
  destroyed, destroying an enemy, recalled, Ascending (the line is on the Ascension screen); and for each side's
  commander the opening, a tactic, a Crystal running low, a friendly hero lost, victory and defeat. All 24 heroes have
  full sets, 50 story companions and officers have their own, and the rank and file share nine pools by faction and
  tribe: 983 lines. Beasts, effigies, kites and uncrewed machines stay silent (66 units). **248 pair lines:** two
  people who know each other from the stories say something meant for the other, and are answered (every campaign
  hero has one for each boss they face). **Campaign lines:** all 208 story choices carry what the hero says of the
  choice as the next battle opens and what the chapter's boss says of it as the boss battle opens. A hero always
  speaks when played, destroyed or Ascending; other lines come up about one time in three. The lines are printed in
  the LOG drawer too; MENU has UNIT TALK: everyone, heroes only, off. Text only, no voices. Driven by the log
  (`src/match/barks.ts`), checked by `tools/barkcheck.ts`. **Not yet read or seen by the owner.**
- **Old campaign (D18, spec 20):** the map roguelike is hidden from the menu since D41; its code, tests and save slot
  remain.
- **Zoom (D36):** every card on the Campaign and Expeditions screens opens large from its lens, a right-click or a long press; heroes show both faces.
- **Look (D25):** the interface no longer looks 8/16-bit: real type (Cinzel headings and buttons, Fira Sans text,
  sentence case), smoked-glass panels in brass frames, brass buttons, rounded card frames with stat badges, a crystal gem
  for each Crystal and painted, darkened battlefields behind the menu screens (`src/ui.ts`, ART-STYLE section 7). The
  trained LoRA art is unchanged. **Not yet seen by the owner.**
- **Screen (D21-D23):** the frame fills the window at any size and shape, sharp at in-between scales; battles spread across wide screens, other screens sit in the middle with a soft fill at the sides. Art is drawn in full detail by default; ART: PIXEL on the title menu (or P) brings back the snapped 16-bit art. **Phone:** a tap acts on release and a 400 ms hold inspects a card. Checked at 390 x 844.
- **Art (D3, D14, D15, D20):** style LoRAs `mkw16_v1`-`v3` (v3 is the house LoRA, `lora/RUNS.md`); card art for all
  332 faces, 48 hero portraits (base and ascended), six emblems, seven battlefields; picks in `tools/art/picks.md`.
- **Sound (D38, D39):** all of it is ElevenLabs now: seven music tracks (title, map march, battle, tense, victory,
  defeat, ascend sting) and seventeen effects, six of them Crystal hits picked at random (D28). Generated by
  `tools/audio/eleven.mjs`, levelled by `level.mjs` (effects -18 LUFS, music 6 dB under); M mutes. Four effects are
  mixed from separately generated layers. Takes were chosen by measurement and a Gemini listening pass (effects rate
  4-5 of 5 against their prompts, music 3-5). Kinds without a sample keep their synthesized voice. Decoded in the
  browser, **not yet heard by the owner**.
- **Elsewhere:** KB entry `magitek-wars.md` in `dragoonant/tabletop-kb`. Flux Studio LoRA support on branch
  `feat/flux-studio-lora` of `dragoonant/local-ai-studio` (not merged).

## Waiting on the owner
- Unit talk (D46): play a few battles and a Campaign chapter and say whether the bubbles are too many, too few or in the way, and whether the heroes sound like themselves. Known loose end: Foreman Brandt's town is "four hundred families" in the style guide and his lines, but "six hundred" in the two Gale Exchange stories; say which is right.
- Listen to the new ElevenLabs music and effects (D38); play-test the B-6 card changes and the retuned premades (B-7), whether heroes now ascend often enough (D32), the battles, the Campaign (D41: the twelve stories, the six new heroes, relics, boss phases and Hard mode; difficulty R-5) and the deck builder.
- Q2 interface concept and Q5 re-skin map (`PLAN.md`), kept as built for now.
- Flux Studio: merge `feat/flux-studio-lora` (fast-forward) and restart the studio.
- Verdict on LoRA v3 (`lora/runs/v3-compare.webp`).

## Next
1. Campaign: owner play-test of D41 and D42 (the fourth expedition and chapter four). By the bench (R-6) Captain
   Dasha Quill is the weakest hero and Mother Agna Vell the strongest; Hard mode is untuned. Next content: relic and
   Order art, Campaign music, a fifth chapter only if the owner wants the stories to go on.
2. Art: a prompt pass for cards that drifted to modern-war looks, now with v3.
3. Sound: spoken hero lines for the barks (D46 stage 4; the manifest's voice list is empty), with ElevenLabs voices if the owner wants them.
