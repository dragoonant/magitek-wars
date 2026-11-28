# Status (2026-11-28)

**Live:** https://dragoonant.github.io/magitek-wars/ is playable: battles against the AI with every deck, a
hero Campaign in the shape of Path of Champions, a deck builder and the card gallery, with music and sound.

## What exists
- Public repo `dragoonant/magitek-wars`; push to `main` runs typecheck, tests and build, then deploys to Pages.
  Licence: all rights reserved (PLAN D19).
- **Engine (PLAN D4):** Annals of Scrivenearth's engine, AI and card data (300 cards, 24 heroes, 6 factions), copied at
  8b4ebac, plus one setup field for runs (`startSpire`, R-X3). `npm run gate` passes: 498 tests, the card audit (332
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
- **Title (D13):** Vaskor at dusk with the six faction leads; menu CAMPAIGN, QUICK BATTLE, CONTINUE, DECK BUILDER,
  CARD GALLERY, CREDITS.
- **Quick battle (D17):** 24 premade decks, six single-faction decks and any saved legal deck, against a chosen or
  random foe deck at three AI levels. The 512 x 448 battle screen draws attack and block lines, floating damage and
  repair numbers, a log viewer (LOG or L) and a Scrap viewer (click a Scrap count). Autosaves after every move;
  CONTINUE reopens it. `?auto&fast` lets the AI play both seats: all 30 decks played a full battle this way with no
  error.
- **Deck builder (D19):** build and save decks from the 300 cards with the engine's deck rules; legal decks show up in
  QUICK BATTLE.
- **Campaign (D33, D34, D37, spec 21; CAMPAIGN on the title menu):** the Path of Champions-style mode. Pick one of
  twelve heroes (the six faction leads and a second hero per faction: Archwright Tobias Venn, Brother Hask, Bram
  Tollhook, Oda, Hettie Calloway, Corva Lusk) and a handmade expedition (The Thrumhollow Road 1 star, Across the
  Rimeglass 2, The Gates of Vaskor 3; each opens when the one before is won). **Story (R-E17):** every hero has a
  written three-chapter quest, about 5,300-6,300 words each: a chapter intro, a passage before every battle, the
  hero's own scene at every event stop (real choices, printed outcomes, an aftermath), a camp, the boss confrontation,
  victory and defeat, and a journal to reread the run (`src/expedition/stories/`, `tools/storycheck.ts`). Every hero
  starts each run with an innate Order and ranks up between runs (ranks 1-8: scrip, a signature Order, better rests, a
  signature Fitting, an extra Order, better field repairs, a mastery Order). **Relics (R-E18):** kept for good, earned
  by a hero's first win of an expedition (and first Hard win), carried in slots opened at ranks 2, 5 and 8. Every boss
  has a **second phase** when its Crystal runs low; **Hard mode (R-E19)** opens for any won expedition. Stops: battle,
  elite, boss, rest, depot, story event, command post (Orders), parts cache (Fittings), recruiting post. Balance R-5.
- **Old campaign (D18, spec 20):** the map roguelike is hidden from the menu since D37; its code, tests and save slot
  remain.
- **Zoom (D36):** every card on the Campaign and Expeditions screens opens large from its lens, a right-click or a long press; heroes show both faces.
- **Look (D25):** the interface no longer looks 8/16-bit: real type (Cinzel headings and buttons, Fira Sans text,
  sentence case), smoked-glass panels in brass frames, brass buttons, rounded card frames with stat badges, a crystal gem
  for each Crystal and painted, darkened battlefields behind the menu screens (`src/ui.ts`, ART-STYLE section 7). The
  trained LoRA art is unchanged. **Not yet seen by the owner.**
- **Screen (D21-D23):** the frame fills the window at any size and shape, sharp at in-between scales; battles spread across wide screens, other screens sit in the middle with a soft fill at the sides. Art is drawn in full detail by default; ART: PIXEL on the title menu (or P) brings back the snapped 16-bit art. **Phone:** a tap acts on release and a 400 ms hold inspects a card. Checked at 390 x 844.
- **Art (D3, D14, D15, D20):** style LoRAs `mkw16_v1`-`v3` (v3 is the house LoRA, `lora/RUNS.md`); card art for all
  332 faces, 48 hero portraits (base and ascended), six emblems, seven battlefields; picks in `tools/art/picks.md`.
- **Sound (D20):** seven music tracks (title, calm, battle, tense, victory, defeat, ascend) and twelve effects
  rendered on the local Audio Studio, levelled to one loudness (`tools/audio/`, `public/audio/`); M mutes. Kinds
  without a sample keep their synthesized voice. Measured and decoded in the browser, **not yet heard by anyone**.
- **Elsewhere:** KB entry `magitek-wars.md` in `dragoonant/tabletop-kb`. Flux Studio LoRA support on branch
  `feat/flux-studio-lora` of `dragoonant/local-ai-studio` (not merged).

## Waiting on the owner
- Listen to the music and effects; play-test the B-6 card changes and the retuned premades (B-7), whether heroes now ascend often enough (D32), the battles, the campaign's difficulty (R-2), the Campaign (D37: the twelve stories, the six new heroes, relics, boss phases and Hard mode; difficulty R-5) and the deck builder.
- Q2 interface concept and Q5 re-skin map (`PLAN.md`), kept as built for now.
- ElevenLabs: its CLI sign-in needs the owner's approval in the browser before it can replace the local sound.
- Flux Studio: merge `feat/flux-studio-lora` (fast-forward) and restart the studio.
- Verdict on LoRA v3 (`lora/runs/v3-compare.webp`).

## Next
1. Campaign: owner play-test of D37. Weak spots by the bench (R-5): Mother Agna Vell against the three-star boss,
   Captain Dasha Quill and Bram Tollhook on the two-star map; strongest: Venn and Hask. Next content: a fourth
   expedition (would need a chapter four for every story), relic and Order art, Campaign music.
2. Art: a prompt pass for cards that drifted to modern-war looks, now with v3.
3. Sound: hero voice lines (the manifest's voice list is empty), once the owner picks ElevenLabs or local voices.
