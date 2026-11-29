import { L, card, type HeroStory } from '../story';

export const STORY: HeroStory = {
  hero: 'under-sable',
  quest: `Corva Lusk owes Mother Agna Vell for her brother's life, more than any fence can pay. One job would clear it: steal a shard from the heart of the Great Crystal at Vaskor. Her runners keep dying for it.`,
  cast: {
    corva: { name: 'Corva Lusk', card: 'under-sable' },
    jory: { name: 'Jory Lusk', card: 'under-fuserunner' },
    pim: { name: 'Pim', card: 'under-ratwrangler' },
    thrane: { name: 'Old Thrane', card: 'storm-veteranrunner' },
    tank: { name: 'Tank', card: 'under-wireboundthug' },
    nessa: { name: 'Nessa Dace', card: 'under-powdercourier' },
    brid: { name: 'Brid Dace' },
    moth: { name: 'Moth', card: 'under-burnoutrunner' },
    haskett: { name: 'Saul Haskett', card: 'under-syndicatebroker' },
    signal: { name: 'Signalman', card: 'storm-signaller' },
    patrol: { name: 'Patrol Man' },
    scout: { name: 'Marsh Scout', card: 'coil-snare-trapper' },
    guard: { name: 'Pump-House Guard' },
    brandt: { name: 'Otto Brandt', card: 'storm-ness' },
    gun: { name: 'Hired Gun' },
    pilgrim: { name: 'Choir Pilgrim', card: 'ember-pitboss' },
    driver: { name: 'Strider Driver', card: 'prism-vault-captain' },
    scav: { name: 'Scavenger' },
    marine: { name: 'Marine Bosun', card: 'tide-lockkeeper' },
    quill: { name: 'Dasha Quill', card: 'tide-maren' },
    gang: { name: 'Press-Gang Boss' },
    kale: { name: 'Senna Kale', card: 'prism-orrin' },
    citguard: { name: 'Citadel Guard', card: 'prism-tierguard' },
    stoker: { name: 'Cinder Stoker', card: 'under-furnacehand' },
    corrow: { name: 'Ilse Corrow', card: 'prism-tamsin' },
    agna: { name: 'Agna Vell', card: 'under-penn' },
    holdout: { name: 'Holdout' },
    warden: { name: 'Root-Warden', card: 'coil-grove-keeper' },
    rime: { name: 'Rimeguard Caster', card: 'prism-chorus-warden' },
    barge: { name: 'Barge Master', card: 'tide-tidemarkreader' },
    tibby: { name: 'Tibby Marsh' },
    crane: { name: 'Crane' },
  },
  chapters: {
    // ---------------------------------------------------------------- chapter one
    thrumhollow: {
      title: `Chapter One: The Glass-Wire`,
      intro: [
        card(`The Thrumhollow road. Nine runners and a handcart, heading for the pumps.`),
        L('jory', `You've got the tin out again, Cor.`),
        L('corva', `Five stubs. Lew. Wat Farrow. Bel. Dunny. Little Sim. Five runners, five tries at the culverts under the Citadel.`),
        L('jory', `Then why keep going?`),
        L('corva', `Because Mother Vell bought you out of that draw-house, and I signed a note no fence can ever pay.`),
        L('corva', `One job clears it. A shard cut from the heart of the Great Crystal, carried home through the runs.`),
        L('jory', `And nothing cuts heart crystal but <Glass-Wire>.`),
        L('corva', `Right. The only length this side of Vaskor is in the Thrumhollow pump-house. Brandt keeps it.`),
        L('jory', `It's my note too. I'm not going home.`),
        L('corva', `I know you're not.`),
        L('corva', `(Five in the tin. Don't let it be six.)`),
        L('corva', `Come on. We're robbing the most careful man on the line.`),
      ],
      battles: {
        a: [
          L('patrol', `That's her! Corva Lusk, the fence who skims the union's tolls!`, '???'),
          L('jory', `Free Gauge patrol, Cor. Brandt's put your name on every post.`),
          L('corva', `Fair description. Still not stopping. Go!`),
        ],
        c: [
          L('scout', `You dug this tunnel. It drank a root-seep dry. We have waited for you.`, '???'),
          L('jory', `Sedgekin scouts! They've collapsed the far end!`),
          L('corva', `...I did dig it. I'm sorry. I still can't let you have us.`),
        ],
        e: [
          L('haskett', `Lusk! Hand over the glass-wire and I'll take Mother Vell's job off your hands.`, '???'),
          L('jory', `Saul Haskett. He wanted the job and lost it to you.`),
          L('corva', `Blackwick against Blackwick, in a ditch, over a bit of wire. Fine. Come on, Saul.`),
        ],
        g: [
          L('jory', `Brandt's strikebreakers at Pellow's Drift! Choir zealots with them, singing!`),
          L('corva', `Marra Voss is up on that winding gear. She knows the pump-house shifts to the minute.`),
          L('corva', `She's no use to anybody with her skull cracked. In we go!`),
        ],
        k: [
          L('guard', `Gate's shut! Foreman's orders!`, '???'),
          L('jory', `Union men, and Exchange rifles hired to keep the Dominion deal safe. Somebody warned Brandt.`),
          L('corva', `That wire's been paid for five times over. We're having it.`),
        ],
      },
      events: {
        b: {
          title: `The Signal Box at Gannet's Cut`,
          lines: [
            card(`Gannet's Cut. A signal box looks straight down the old run, and the signalman is awake.`),
            L('corva', `Somebody has to pull him out of that box long enough for us to get past.`),
            L('pim', `I'll go! I'm quick, and I'm small. He'll think I'm a pit kid running home.`),
            L('thrane', `If he catches you, it's a thrashing and a union cell. Let me go, Lusk.`),
            L('corva', `Your knees won't outrun his dog, Thrane.`),
            L('jory', `Then I'll--`),
            L('corva', `(There's a fourth way. He's got a price. It comes out of the job money.)`),
          ],
          choices: [
            {
              label: `Send Pim to draw him off`,
              outcomes: [{ kind: 'card', id: 'under-ratwrangler' }, { kind: 'crystal', n: -2 }],
              after: [
                L('pim', `He chased me two miles! Lost three rats, though. And I split my lip.`),
                L('corva', `(I had a wick in my fingers the whole time.) ...You did well, Pim. Thank you.`),
              ],
            },
            {
              label: `Draw him off yourself`,
              outcomes: [{ kind: 'crystal', n: -3 }, { kind: 'xp', n: 20 }],
              after: [
                L('jory', `Cor! The dog got your leg!`),
                L('corva', `It's nothing. I'm sick of other people running for my note.`),
                L('jory', `It's not nothing. You're limping.`),
              ],
            },
            {
              label: `Pay the signalman to look away`,
              outcomes: [{ kind: 'scrip', n: -25 }, { kind: 'card', id: 'storm-signaller' }],
              after: [
                L('signal', `An hour, and I saw nothing. ...Say. A man who knows every signal box to the Flats. Worth something to you?`),
                L('corva', `Maybe. Everyone's got a price. I've just never been the one paying it.`),
              ],
            },
          ],
        },
      },
      camp: [
        L('jory', `I could carry the wire, Cor. It's my note, really.`),
        L('corva', `It's mine. I signed it.`),
        L('jory', `The overseer said a week. Did you even read what you signed?`),
        L('corva', `No. Mother Vell was still writing the sum when I signed it. I'd have signed anything.`),
        L('corva', `(His wrists are glowing again. That's all the draw-house had time to leave him.)`),
        L('corva', `Go to sleep, Jory.`),
      ],
      boss: [
        card(`The deep pump-house at Thrumhollow. Brandt is sitting on the wire cabinet.`),
        L('brandt', `Lusk. Nine runners and a brother, my patrol said. I've been waiting since dusk.`),
        L('corva', `You've got something of mine, Foreman.`),
        L('brandt', `I've got something of the union's. That wire trims the seam-face. No clean face, and the pumps choke on grit.`),
        L('brandt', `The water comes up. Four thousand people, lass. You're not stealing a wire. You're stealing my pumps.`),
        L('corva', `I'll bring it back.`),
        L('brandt', `From the heart of the Great Crystal? Everyone owes Agna Vell. Doesn't mean you get to owe me. Pay the toll or go home.`),
        L('corva', `Every coin I've got goes to her.`),
        L('brandt', `Then go home. There's always another way, lass. It's just dearer.`),
        L('corva', `(Not for me there isn't.) Sorry, Foreman. Runners, go!`),
      ],
      victory: [
        L('pim', `Thrane! Thrane, get up! He took that club for me!`),
        L('corva', `...He's gone, Pim. (Six.)`),
        L('brandt', `If my pumps choke, I'll come to Vaskor and find you.`),
        L('corva', `If your pumps choke, Foreman, I'll have the money to buy you new ones. I mean that.`),
        L('brandt', `...Aye. I can see you do. That's what bothers me.`),
        card(`By morning the Marshal's provost has put eight hundred scrip on Corva's head. Every train south is watched.`),
        L('jory', `So how do we get to Vaskor with a stolen wire?`),
        L('corva', `Across the Rimeglass Flats, under the sky-guild guns. Captain Quill holds the crossing.`),
      ],
      defeat: [
        L('jory', `We got out. All of us. That counts for something on this road.`),
        L('corva', `The wire's still in Brandt's pump-house. The lantern's still on our door.`),
        L('corva', `There's always another way. I'll find it tomorrow.`),
      ],
    },

    // ---------------------------------------------------------------- chapter two
    rimeglass: {
      title: `Chapter Two: The Fourth Crew`,
      intro: [
        card(`The Rimeglass Flats. The glass-wire rides in a lead case strapped against Corva's ribs.`),
        L('jory', `There's frost on your shirt, Cor. Let me carry it.`),
        L('corva', `No.`),
        L('nessa', `Bounty hunters all over the salt. Eight hundred scrip will bring every one of them.`),
        L('jory', `And Quill holds the crossing. Everyone pays her or gets sold.`),
        L('corva', `That's not the only reason we need her. Our runs stop at an old sealed shaft under the Citadel.`),
        L('corva', `The last hundred yards are the Dominion's frost-culverts. That's where our five died.`),
        L('nessa', `And Quill has a map of the culverts?`),
        L('corva', `Quill's meant to have a map of everything. People say she's charming.`),
        L('corva', `(They said that about Mother Vell, once.)`),
      ],
      battles: {
        a: [
          L('gun', `Eight hundred on the fence! And Brandt wants his wire back!`, '???'),
          L('jory', `Exchange guns, and Thrumhollow men with them!`),
          L('corva', `Brandt's lads were told not to come home without it. Fair enough. They're still going down.`),
        ],
        d: [
          L('pilgrim', `You carry a piece of the debt, friend. Give it to the fire.`, '???'),
          L('jory', `Choir pilgrims. They can feel the wire.`),
          L('corva', `My debt can't be burned. It can only be paid. Out of the way!`),
        ],
        f: [
          L('driver', `Strider to the track! Coat, scar, a brother. That's her!`, '???'),
          L('nessa', `A strider crew, with the provost's warrant.`),
          L('corva', `You can't outrun a strider on open salt. You can only make it stop.`),
        ],
        g: [
          L('nessa', `Scavengers. They've been stripping dead runners out here. Lampwell coats, lead cases.`),
          L('scav', `Another case! This one's still got the wire in it!`, '???'),
          L('corva', `(Dead runners in Lampwell coats.) ...Not this one. Not ever.`),
        ],
        k: [
          L('marine', `Down the lines! Take the case and the woman, leave the rest!`, '???'),
          L('corva', `Orders that split me from my crew? Tank! Dace sisters! Here's mine.`),
          L('tank', `With you, Lusk.`),
        ],
      },
      events: {
        c: {
          title: `Moth Wants Out`,
          lines: [
            L('moth', `I'm done, Corva. I want to go home to my mother's in Kitebarrow.`),
            L('corva', `You owe me eighty scrip, Moth. The doctor, two winters back.`),
            L('moth', `I carried Dunny out of the culverts and found him dead when I put him down. I've paid in other ways.`),
            L('moth', `I want my share of the Thrumhollow runs. And I don't think you'll let me go.`),
            L('tank', `Everyone's awake, Lusk. Everyone's listening.`),
            L('corva', `(Lend a runner the price of a doctor and they never leave. I learned that from somebody.)`),
          ],
          choices: [
            {
              label: `Let her walk, note and all`,
              outcomes: [{ kind: 'remove' }, { kind: 'xp', n: 15 }],
              after: [
                L('corva', `There. Note's torn up. Take a flask for the road.`),
                L('pim', `Corva? Could any of us go, if we wanted?`),
                L('corva', `Yes. ...Yes, I mean that.`),
              ],
            },
            {
              label: `Pay her share and part clean`,
              outcomes: [{ kind: 'scrip', n: -20 }, { kind: 'order', id: 'veteran-cadre' }],
              after: [
                L('corva', `Your share, every scrip. Keep the note. Pay me when you can.`),
                L('moth', `...Thank you, Corva. I mean it.`),
                L('tank', `(The whole crew watched that money go. Now they know what their shares are worth to her.)`),
              ],
            },
            {
              label: `Hold her to her note`,
              outcomes: [{ kind: 'card', id: 'under-burnoutrunner' }, { kind: 'crystal', n: -2 }],
              after: [
                L('corva', `You owe. You run it off, same as I do.`),
                L('moth', `...Fine. I'll run point tomorrow.`),
                L('corva', `(She runs like she wants the salt to have her. And I sound just like the old woman.)`),
              ],
            },
          ],
        },
        l: {
          title: `Brid Dace's Climb`,
          lines: [
            card(`Night. The Halcyon Debt rides at anchor, her mooring cables pegged into the salt.`),
            L('brid', `I can climb that cable, Corva. Up the forward line, in at the chart room, out with Quill's map.`),
            L('brid', `No fight. No fee. No eight hundred. I've done chimneys since I was nine.`),
            L('nessa', `...`),
            L('corva', `Four hundred feet, Brid. Marines on deck at the top.`),
            L('brid', `I'm the best climber in the Lampwell.`),
            L('corva', `(She's nineteen. There are six stubs in the tin. And I can climb too.)`),
          ],
          choices: [
            {
              label: `Let Brid make the climb`,
              outcomes: [{ kind: 'card', id: 'under-powdercourier' }, { kind: 'crystal', n: -2 }],
              after: [
                L('brid', `No map. Kitebarrow lock. But I nicked their signal book! Every lamp code they've got!`),
                L('brid', `Next time, eh?`),
                L('nessa', `I thought you'd fallen. Come here.`),
              ],
            },
            {
              label: `Make the climb yourself`,
              outcomes: [{ kind: 'crystal', n: -3 }, { kind: 'xp', n: 20 }],
              after: [
                L('corva', `Kitebarrow lock. Couldn't pick it in time.`),
                L('nessa', `Your hands are torn to pieces.`),
                L('corva', `Then we take the map in the open.`),
              ],
            },
            {
              label: `Nobody climbs tonight`,
              outcomes: [{ kind: 'order', id: 'field-surgeons' }],
              after: [
                L('brid', `You're not serious! It was a good plan!`),
                L('corva', `Nobody climbs. Go to sleep. All of you.`),
                L('corva', `(She's sulking. She's alive. I'll take that.)`),
              ],
            },
          ],
        },
      },
      camp: [
        card(`A salt hollow south of the track. Pim, hunting a lost rat, finds six frozen runners in Lampwell coats.`),
        L('jory', `This one's got a lead case. Snapped glass-wire inside. And a tobacco tin. ...Eleven stubs.`),
        L('jory', `Name in her collar. Marit Dunn. She ran the river quarter. She went away two years ago.`),
        L('corva', `Mother Vell never said I was the first. I never asked.`),
        L('jory', `She'd have sent somebody after us too. Wouldn't she? If we'd died.`),
        L('corva', `She did send somebody, Jory. She sent us.`),
      ],
      boss: [
        card(`The crossing. The Halcyon Debt comes down to the salt.`),
        L('quill', `Corva Lusk! Eight hundred from the provost, and a glass-wire worth three times that. You see my position, love.`),
        L('corva', `I see a woman with a ship named after a debt.`),
        L('quill', `Takes one to know one. You found Marit Dunn back there, didn't you? I sold Marit her map.`),
        L('quill', `You're Mother Vell's fourth crew. The first two, nobody ever found.`),
        L('quill', `Here's my offer. The wire, and your brother walks. He's not on the bounty. Mother Vell sends a fifth crew. She always does.`),
        L('corva', `I need your map of the culverts.`),
        L('quill', `Of course you do. Everybody does, eventually. Sorry, love. It's not for sale to people who can't pay.`),
        L('corva', `(Fourth crew. Not the last one, if I can help it.) Then I'll take it!`),
      ],
      victory: [
        L('nessa', `Brid! Brid, no! They cut her off the cable!`),
        L('corva', `...(Seven.) Nessa. I'm so sorry.`),
        L('quill', `Ow. Fine, it's yours. The culverts, every vent and valve. The last stretch is ice. They flood it with cold.`),
        L('quill', `Marit had that note too. It didn't help her.`),
        L('corva', `Marit didn't have a reason to come back.`),
        L('quill', `...No. I suppose she didn't.`),
        L('corva', `(The last hundred yards, I walk alone. No more stubs. Not for her job, not for mine.)`),
        L('jory', `Vaskor's that way, Cor. Past the grey.`),
      ],
      defeat: [
        L('jory', `Back at the edge of the grass. Everyone's still here. I counted.`),
        L('corva', `Then we cross again. I've come too far to go home to a lantern.`),
      ],
    },

    // ---------------------------------------------------------------- chapter three
    vaskor: {
      title: `Chapter Three: The Last Hundred Yards`,
      intro: [
        card(`Lantern Row, Vaskor. A green lantern on every door, Corva's among them.`),
        L('jory', `I'm coming with you.`),
        L('corva', `No. You and Pim stay on the step. Take the tin.`),
        L('corva', `If I'm not back by the second morning, take it to Mother Vell's door and read her the names. She should hear them once.`),
        L('jory', `...All right, Cor.`),
        L('nessa', `So what's the plan?`),
        L('corva', `Our runs to the sealed shaft. Quill's culverts to the root chamber. Cut the shard. Out before they flood the ice.`),
        L('nessa', `And Marshal Corrow's legions ring the Crystal.`),
        L('corva', `And I meant to go alone. Why are you lot still following me?`),
        L('tank', `We owe you, Lusk. Same as you owe her. Don't make us say it twice.`),
        L('corva', `(Not alone, then. That's the worst of it.)`),
      ],
      battles: {
        a: [
          L('gang', `Young and alone, are you? The draw-houses are buying!`, '???'),
          L('nessa', `They've got my arm-- Corva!`),
          L('corva', `That's how they took Jory. Let her go. Now!`),
        ],
        b: [
          L('tank', `The Choir of the Hush, in our runs! Oil and torches!`),
          L('corva', `And two Lampwell turncoats leading them. I used to pay those two.`),
          L('corva', `A fire down here roasts every runner below the river. Stop them!`),
        ],
        f: [
          L('kale', `Corva Lusk. These culverts are closed. Turn back.`, '???'),
          L('nessa', `Kale's casters. Exactly where Quill's map said.`),
          L('corva', `Lew, Wat Farrow, Bel, Dunny, Little Sim. All died a hundred yards from here. That's five reasons, Lieutenant.`),
        ],
        g: [
          L('tank', `Strider column overhead. The seam's cracking. One more and it comes down on us.`),
          L('corva', `No way round. Up the grate, right under its feet. We stop it.`),
        ],
        j: [
          L('citguard', `Halt! This is the Citadel under-gate!`, '???'),
          L('nessa', `Guards, and chained Free Gauge mechanics. One's wearing Thrumhollow green.`),
          L('corva', `He knows what's in my case. He probably knows Brandt. Let's go.`),
        ],
        l: [
          L('nessa', `A strider at the chamber door. Sedgekin kneeling under it, humming.`),
          L('tank', `What are they doing?`),
          L('corva', `Singing the root to sleep so it can't feel the draw. The wire's pulling towards that door. Come on.`),
        ],
      },
      events: {
        c: {
          title: `The Draw-House on Gutter Lane`,
          lines: [
            card(`Under the draw-house on Gutter Lane. Through the grate: copper vats, teal steam, forty tenders.`),
            L('corva', `This is it. This is where Jory was. Nine days.`),
            L('tank', `Forty on the floor, two overseers. I could have that grate up in a minute.`),
            L('corva', `Then the bells ring, the street comes, and the Citadel looks at the one tunnel we need quiet.`),
            L('tank', `I was a tender too, Lusk. Most of the Lampwell was, one way or another.`),
            L('corva', `(Three hours. That's all I need. And forty people breathing that.)`),
          ],
          choices: [
            {
              label: `Open the grate and let them run`,
              outcomes: [{ kind: 'crystal', n: -3 }, { kind: 'card', id: 'under-furnacehand' }],
              after: [
                L('tank', `They're out! All forty! The bells--`),
                L('corva', `We've lost an hour. ...Who's that following us?`),
                L('stoker', `I'm not going home. I'm coming with you.`, '???'),
              ],
            },
            {
              label: `Buy the youngest out at the door`,
              outcomes: [{ kind: 'scrip', n: -25 }, { kind: 'xp', n: 15 }],
              after: [
                L('tank', `Six notes. The six youngest. Bought.`),
                L('corva', `The way Mother Vell bought Jory. (Is this how it started for her too?)`),
              ],
            },
            {
              label: `Leave them and keep moving`,
              outcomes: [{ kind: 'order' }, { kind: 'xp', n: 10 }],
              after: [
                L('corva', `Not tonight.`),
                L('tank', `...`),
                L('tank', `Next turn's left. That's all I've got to say to you.`),
              ],
            },
          ],
        },
      },
      camp: [
        L('tank', `Why'd you keep the first one? The first stub.`),
        L('corva', `Lew. He was fourteen. He had a lamp when the culvert flooded, and it went out.`),
        L('corva', `I thought, that's what it looks like. Somebody pinched him out. I didn't want to forget I'd done it.`),
        L('tank', `You didn't do it.`),
        L('corva', `Somebody did.`),
        L('corva', `(I keep reaching for the tin. Jory's got it.)`),
      ],
      boss: [
        card(`The root chamber under the Gear Citadel. The base of the Great Crystal, blinding teal.`),
        L('corrow', `Kale said there'd be a runner. Agna Vell's, I suppose. I'm Marshal Ilse Corrow.`),
        L('corrow', `That wire. Cut on the wrong side of the grain and the Crystal rings itself to pieces. Forty million people starve.`),
        L('corva', `Then show me the right side.`),
        L('corrow', `...That's a new answer.`),
        L('corrow', `Every town I've burned is in this ledger. I read it every night. Do you keep a book, Lusk?`),
        L('corva', `A tin. Seven so far.`),
        L('corrow', `Then we both know what we're doing. Let's keep yours short.`),
      ],
      victory: [
        L('nessa', `Corva... Tank's at the door. He's not moving.`),
        L('corva', `...(Eight.) He held it for us. All of it.`),
        L('corrow', `There. The pale green line, low down. Cut along it, not across. It'll heal in a year.`),
        L('corrow', `Your dead won't.`),
        card(`An hour later the shard comes free, the size of a fist and warm. In her parlour, Mother Vell weighs it on brass scales.`),
        L('agna', `This clears your note, dear, with a great deal over. What would you like for the remainder?`),
        L('corva', `Every runner's family's note on Lantern Row. Then I'm burning them in your grate.`),
        L('agna', `Runners follow whoever holds their paper. The runs are yours now.`),
        L('corva', `Then nobody holds it. Jory, get the ladder. The lanterns are coming down.`),
        L('jory', `They're calling you the Queen of the Runs out there, Cor.`),
      ],
      defeat: [
        L('jory', `You came back. That's what matters.`),
        L('corva', `The wire's still in its case. The culverts will be there tomorrow. So will I.`),
      ],
    },

    // ---------------------------------------------------------------- chapter four
    underroot: {
      title: `Chapter Four: The Last Run`,
      intro: [
        card(`Lantern Row, three nights before midwinter.`),
        L('jory', `Cor! Kale's casters came in the night. They took eleven runners from their beds. Pim's one of them.`),
        L('corva', `What's this on my door? It's pinned with ice...`),
        L('corva', `"Your runs. Your runners. I need guides to the heart of the Ninth Root, and something only you carry. S. Kale."`),
        L('jory', `The glass-wire. It's the only thing that cuts the old tap seals.`),
        L('corva', `She wants to open the deep taps. Make the Crystal drink full.`),
        L('jory', `The cut you made's still healing. The Greying's three villages closer. My wrists won't stop glowing.`),
        L('corva', `The Citadel called the theft "settling" and dropped the bounty. That was the deal. Kale isn't having it.`),
        L('jory', `I'm coming. Don't tell me to stay.`),
        L('corva', `I won't. Here. A scrip. You run for pay, and you come back.`),
        L('corva', `(Eight in the tin. The ninth space stays empty.)`),
      ],
      battles: {
        a: [
          L('holdout', `The Queen of the Runs! Down a hole where nobody can see you!`, '???'),
          L('jory', `Overseers who lost their tenders, and provost's men turned off. Kale promised them the old city.`),
          L('corva', `I know whose fault they think it is. Right. Through them.`),
        ],
        c: [
          L('warden', `We felt the wound in the root. We felt the cold thing that made it. Give us the hand that held it.`, '???'),
          L('jory', `Root-wardens! It's you they want, Cor, not the wire.`),
          L('corva', `I'm sorry about the wound. I am. But eleven of mine are down there.`),
        ],
        e: [
          L('jory', `The Choir of the Deep Fire! They've got two of our runners carrying their oil!`),
          L('corva', `Nobody of mine carries anybody's fire. Get them out!`),
        ],
        g: [
          L('rime', `Rimeguard. Hold the gallery.`, '???'),
          L('jory', `Six of ours roped behind the casters! There's frost on their eyes!`),
          L('corva', `No Pim. She's kept him close. Cut them loose!`),
        ],
        i: [
          L('barge', `Two oar-hands here, bought fair. I've a bill of sale.`, '???'),
          L('jory', `They're ours! The holdouts sold them for passage!`),
          L('corva', `I'm not reading your bill. Unchain them.`),
        ],
        k: [
          L('jory', `A strider in the water! It's moving!`),
          L('corva', `It fell in when the engineers drove the taps. Scavengers live in it now. And it's between us and the stairs.`),
        ],
        m: [
          L('jory', `Sappers packing powder above the heart!`),
          L('corva', `That won't cut the seals. It'll crack the heart, and every runner Kale took is fifty feet from it. Stop them!`),
        ],
      },
      events: {
        b: {
          title: `Haskett's Lift`,
          lines: [
            L('haskett', `Lusk. Heard about the note on your door. I know a faster way down. The old engineers' lift.`),
            L('corva', `How much faster?`),
            L('haskett', `Two days. And two days is a long time for eleven runners in Kale's frost.`),
            L('haskett', `My price is a tenth of the runs. Every cargo, for as long as I live.`),
            L('jory', `He'll lend it out, Cor. There'll be notes on the Row again by spring.`),
            L('corva', `(Two days. Eleven runners. And Saul Haskett with a tenth.)`),
          ],
          choices: [
            {
              label: `Give Haskett his tenth`,
              outcomes: [{ kind: 'card', id: 'under-syndicatebroker' }, { kind: 'crystal', n: -2 }],
              after: [
                L('haskett', `Shake on it. Now hold on to something!`),
                L('jory', `My ears-- that was fast!`),
                L('corva', `(Two days saved. I'll pay for this in spring, one lantern at a time.)`),
              ],
            },
            {
              label: `Buy the lift outright in scrip`,
              outcomes: [{ kind: 'scrip', n: -25 }, { kind: 'xp', n: 10 }],
              after: [
                L('haskett', `In coin? You're robbing me, Lusk.`),
                L('corva', `Probably. Drop the cage.`),
              ],
            },
            {
              label: `Take the long way down`,
              outcomes: [{ kind: 'xp', n: 20 }, { kind: 'crystal', n: -3 }],
              after: [
                L('haskett', `Enjoy the walk!`),
                L('jory', `I can't feel my hands, Cor.`),
                L('corva', `Give them here. Inside my coat. We go slow, and we owe Haskett nothing.`),
              ],
            },
          ],
        },
        l: {
          title: `Left in the Ice`,
          lines: [
            L('tibby', `Corva? Is that you? Kale left us here. She said someone would come.`),
            L('crane', `Tibby can't feel her feet. I'm sorry, Lusk. I'm slowing you down.`),
            L('corva', `Crane. You ran for my dad. Don't you apologise to me.`),
            L('jory', `If we carry them, we're hours slower. If we send them up, we lose two runners.`),
            L('crane', `Go on, Lusk. Pim's further down.`),
            L('corva', `(Or leave them a lamp and a promise. I've seen what this place does to promises.)`),
          ],
          choices: [
            {
              label: `Carry them with us`,
              outcomes: [{ kind: 'card', id: 'under-fuserunner' }, { kind: 'crystal', n: -3 }],
              after: [
                L('tibby', `I can feel my feet! Put me down, I'll run point!`),
                L('crane', `Thank you. Thank you, Lusk.`),
                L('corva', `Save your breath for the stairs, Crane.`),
              ],
            },
            {
              label: `Send two runners up with them`,
              outcomes: [{ kind: 'remove' }, { kind: 'xp', n: 15 }],
              after: [
                L('corva', `You two. Get them up top. That's an order.`),
                L('jory', `There's fewer of us now.`),
                L('corva', `It's the right sum. I hate it. Count off, everyone. Out loud.`),
              ],
            },
            {
              label: `Leave them a lamp and come back`,
              outcomes: [{ kind: 'order', id: 'second-wind' }, { kind: 'xp', n: 10 }],
              after: [
                L('corva', `My lamp, my flask, every coat we can spare. And this wick, burning. That's mine. I'll want it back.`),
                L('tibby', `...Then come back for it.`),
              ],
            },
          ],
        },
      },
      camp: [
        L('jory', `Eight stubs. And a space next to them. You leave it empty on purpose.`),
        L('corva', `I leave it empty because nobody's in it.`),
        L('jory', `You're keeping it for somebody.`),
        L('corva', `For nobody. If I ever have to put someone there, I want it to cost me everything.`),
      ],
      boss: [
        card(`The heart of the Ninth Root, ringed with brass taps. Kale stands at the largest. Pim sleeps at her feet.`),
        L('kale', `Corva Lusk. You brought it. Good. The seals are heart crystal. Your wire cuts them clean.`),
        L('kale', `Give it to me, and every runner I took walks home tonight. You have my word. I keep it.`),
        L('corva', `You killed five of mine at the culverts.`),
        L('kale', `Lew. Wat Farrow. Bel. Dunny. A small one called Sim. Every caster keeps a list. It is the only warm thing we carry.`),
        L('kale', `You cut the Crystal, and a hundred villages paid for its healing. Open these taps and forty million eat. That is my list.`),
        L('corva', `And the root dies in ten years.`),
        L('kale', `Then it dies feeding them. I will take the wire, then. I would rather you lived.`),
      ],
      victory: [
        L('jory', `Cor! She's put her hands on the seal! She's freezing herself to it!`),
        L('corva', `Then I cut her off. Along the grain, the way Corrow showed me.`),
        L('kale', `...Why?`),
        L('corva', `Nobody gets my ninth space. Not even you.`),
        L('jory', `What now? Open the taps? Leave it?`),
        L('corva', `I'm a thief, Jory. I'm doing what thieves do.`),
        card(`Corva cuts a living piece from the heart's core, the size of a hen's egg and warm. Then she throws the glass-wire into the drowned seam.`),
        L('jory', `That was the only key to those taps in all Ardenmoor!`),
        L('corva', `And now nobody's opening them. I stole that too.`),
        L('pim', `Corva? ...You came.`),
        L('corva', `Course I did. Everyone up. Every runner, every lamp I left burning. And carry the Lieutenant.`),
        card(`Corva runs the cutting across the Greying to the root-wardens at Sedgemere. They will know in a hundred years if it takes.`),
        L('corva', `(Eight stubs, and the ninth space still empty. Nobody runs for a debt. Everybody comes back.)`),
      ],
      defeat: [
        L('jory', `We're out. Everyone's breathing. Just.`),
        L('corva', `And Pim's still down there in Kale's cold. Get the maps out. We're going back in.`),
      ],
    },
  },
};
