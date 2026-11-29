import type { HeroStory } from '../story';

export const STORY: HeroStory = {
  hero: 'under-sable',
  quest: `Corva Lusk owes Mother Agna Vell for her brother's life, more than any fence can pay. One job would clear it: steal a shard from the heart of the Great Crystal at Vaskor. Her runners keep dying for it.`,
  chapters: {
    // ---------------------------------------------------------------- chapter one
    thrumhollow: {
      title: `Chapter One: The Glass-Wire`,
      intro: [
        `The tin was a tobacco tin, dented, with a cockerel on the lid that had mostly worn away. Corva Lusk kept it in the inside pocket of her coat, over her heart, which Jory said was dramatic and she said was where the pocket was. Inside were five wick-stubs, black at one end. Lew. Wat Farrow. Bel. Dunny. Little Sim. Five runners, five tries at the culverts under the Gear Citadel. Each time one didn't come back, she lit a lamp-wick, pinched it out, and kept the end. It was the only accounting she trusted.`,
        `Six years ago a press gang had lifted her brother off the street at thirteen and sold him into a draw-house to tend the vapour vats. She had gone to Mother Agna Vell, because everyone did, and Mother Vell had bought Jory's note from the overseer before his veins could light for good. The price was Corva's own note, for a sum no fence could run in a lifetime, at an interest that grew faster than she could run. A green lantern had hung at her door on Lantern Row ever since.`,
        `This spring the old woman had offered terms. One job. A shard the size of a fist, cut from the heart of the Great Crystal and carried out through the Blackwick's galleries to the Lampwell. Do it, and the note was torn up, the lantern came down, and Jory was nobody's property. The biggest theft in Ardenmoor. So far it was five stubs in a tin.`,
        `Nothing cuts heart crystal but glass-wire, drawn from heart crystal itself, and there was one length of it this side of Vaskor: in the deep pump-house at Thrumhollow, where the union used it to trim the seam-face clean. Foreman Otto Brandt kept it. Corva had nine runners left, a brother who would not go home, and a plan that began with robbing the most careful man on the line.`,
      ],
      battles: {
        a: [
          `A Free Gauge rail patrol picked them up at the first culvert: six men on a handcar with a tally board and a description. Corva Lusk, fence, runs crystal under the line and skims the union's tolls. Brandt had her name on every post from here to the pumps. She had been skimming for years, so it was a fair description. It was not going to stop her.`,
        ],
        c: [
          `The run under the marsh edge had been dry for three years. Now its mouth was full of Sedgekin marsh scouts, tall and bark-grey, standing where her tunnel had leaked a root-seep dry. They had already collapsed the far end. They had spears, and the patience of people who had waited a long time for whoever dug it to come back. Corva had dug it herself.`,
        ],
        e: [
          `Saul Haskett had wanted Mother Vell's job and lost it to Corva, and he had never once lost quietly. His toll gang waited on the cart road with green lanterns and crowbars and a rumour: Lusk is going for the glass-wire, so take it off her, sell it to the old woman yourself, and the job is yours. Blackwick against Blackwick, in a ditch, over a piece of wire. Lovely.`,
        ],
        g: [
          `At Pellow's Drift the strike was being broken: union hard men with pick handles driving the strikers off the winding gear, and Ashen Choir zealots behind them, singing hymns as they swung their staves. Marra Voss was up on that winding gear. Marra was a pumpman who knew the pump-house shifts to the minute, and she was no use to anybody with her skull cracked. Corva sent the runners in.`,
        ],
        k: [
          `The deep pump-house was ringed with more guards than she had counted on: union men with pick handles, and Gale Exchange rifles in white dusters, hired out of Kitebarrow to keep the Dominion's deal safe. Somebody had warned Brandt. Somewhere past that gate, in a locked cabinet by the seam-face, lay the only glass-wire this side of Vaskor. Her runners had already paid for it five times over.`,
        ],
      },
      events: {
        b: {
          title: `The Signal Box at Gannet's Cut`,
          text: [
            `Brandt's road had a signal box every two miles, and the one at Gannet's Cut looked straight down the old run they needed. The signalman was awake. He had a lamp, a telegraph key to the next post and, by the look of him, nothing better to do all night than watch the cutting. Somebody had to pull him out of that box long enough for nine runners and a handcart to get by.`,
            `Pim volunteered first, because Pim always did. He was twelve, quick as one of his rats, and small enough to pass for a pit-child running home late. If the signalman caught him it would be a thrashing and a union cell, probably. Probably was the word Corva had used for Lew, and for Little Sim. Old Thrane offered to go instead, and Thrane's knees would not outrun a signalman's dog. Jory said nothing, which meant he was about to offer too.`,
            `There was a fourth way. The signalman had a price. Everybody on the line had a price, and Corva knew roughly what his was, because she knew what Brandt paid him. It would come out of the money she was saving for the job.`,
          ],
          choices: [
            {
              label: `Send Pim to draw him off`,
              outcomes: [{ kind: 'card', id: 'under-ratwrangler' }, { kind: 'crystal', n: -2 }],
              after: [
                `Pim ran a trolley full of rats down the far line, shrieking like a whistle, and the signalman went after him with the dog. They got through clean. Pim came back two hours later with a split lip, a grin and three fewer rats. Corva had a wick ready in her fingers the whole two hours. She put it back in her pocket unlit and did not tell him.`,
              ],
            },
            {
              label: `Draw him off yourself`,
              outcomes: [{ kind: 'crystal', n: -3 }, { kind: 'xp', n: 20 }],
              after: [
                `She went herself, because she was the fastest, and because she was sick of other people running for her note. The dog got her calf before she made the far cutting. She bound it with her scarf, walked on it for a week, and told Jory it was nothing. He did not believe her, and he watched her limp with his jaw set.`,
              ],
            },
            {
              label: `Pay the signalman to look away`,
              outcomes: [{ kind: 'scrip', n: -25 }, { kind: 'card', id: 'storm-signaller' }],
              after: [
                `The signalman took her money, counted it twice and looked the other way for an hour. Then he looked back and asked, very casually, whether a man who knew every signal box from here to the Flats might be worth more to her than Brandt's wages. Corva thought he might. Everybody had a price. She had simply never been the one paying it.`,
              ],
            },
          ],
        },
      },
      camp: [
        `They camped in a dead adit above the valley, where the hum of the pumps came up through the rock and set the tin cups trembling. Pim slept curled among his rats. Jory sat by Corva and turned his hands over in the firelight, the way he did when he thought she wasn't looking, at the faint teal threads under the skin of his wrists: all the draw-house had had time to leave him.`,
        `"I could carry the wire," he said. "It's my note, really."`,
        `"It's mine. I signed it."`,
        `She remembered Mother Vell's parlour, the lamp, the teapot, the old woman writing the sum without looking up, and how Corva had signed it before she finished writing, because the overseer had said a week. "Go to sleep, Jory." He didn't. Neither did she.`,
      ],
      boss: [
        `They got into the pump-house through the drain, which was clever, and found Brandt sitting on the wire cabinet, which was not. He had a lamp beside him, a mug of tea, and the look of a man who had been waiting since dusk. Over his head the beam engines nodded and heaved, dragging black water up out of the deep seam with a sound like slow breathing.`,
        `"Lusk," he said. "Nine runners and a brother, my patrol said. You've lost weight."`,
        `"You've got something of mine, Foreman."`,
        `"I've got something of the union's." He rapped the cabinet with his knuckles. "That wire trims the seam-face. Without a clean face the pumps choke on grit inside a month, the water comes up, and the Dominion stops buying from a town it can't mine, and stops sending the grain. Four thousand people. You're not stealing a wire, Lusk. You're stealing my pumps."`,
        `"I'll bring it back."`,
        `"From the heart of the Great Crystal?" Brandt laughed, not unkindly. "Everyone owes Agna Vell. Half this town does. That doesn't mean you get to owe me as well. Pay the toll, or go home."`,
        `"Every coin I've got goes to her."`,
        `"Then go home."`,
        `He stood and set his mug down on the cabinet, and behind him the pump-house guard came out of the steam. "You're not the first to tell me there's no other way, girl. There's always another way. It's just dearer."`,
      ],
      victory: [
        `Old Thrane didn't get up. He had gone in under a guard's club to keep it off Pim, and the club had found him instead, and now he lay by the beam engines with his eyes open and his cap still on. Corva closed his eyes. She lit a wick off the pump-house lamp, let it burn a breath, and pinched it out. Six.`,
        `Brandt sat against the cabinet holding his ribs and watched her lift the wire out: a coil the thickness of a bootlace, glittering, so cold it burned frost onto her gloves. "If my pumps choke," he said, "I'll come to Vaskor and find you."`,
        `"If your pumps choke, Foreman, I'll have the money to buy you new ones." She meant it. He could see that she meant it, and it seemed to bother him more than the theft.`,
        `They buried Thrane in the slag above the valley. By morning the word was on every telegraph key on the line: the glass-wire was gone from Thrumhollow, and the Marshal's provost had put eight hundred scrip on Corva Lusk's head. Every train south was watched. The only way to Vaskor with a stolen wire was the way nobody took on purpose: across the Rimeglass Flats, under the guns of the sky-guilds, where Captain Dasha Quill held the crossing and sold whatever came over it.`,
      ],
      defeat: [
        `They got away with nothing but their lives, which on the Thrumhollow road counted as a good night. Corva sat in a dead adit with Jory asleep against her shoulder and the tin open on her knee, turning the stubs over one at a time. The glass-wire was still in Brandt's pump-house. The lantern was still on her door. Mother Vell's terms had no date on them, only a price, and the price had not changed. She snapped the tin shut. Tomorrow she would find another way in. There was always another way. It was just dearer.`,
      ],
    },

    // ---------------------------------------------------------------- chapter two
    rimeglass: {
      title: `Chapter Two: The Fourth Crew`,
      intro: [
        `The glass-wire rode in a lead-lined case strapped under Corva's coat, against her ribs, and it was cold the whole way. Not winter cold: the cold of a caster's hands, a cold that drank. By the second day there was frost in the seams of her shirt and her breath smoked in the noon sun. Jory offered to carry it. She told him no in a voice that ended the conversation.`,
        `The Rimeglass Flats lay white to every horizon, salt crust and shattered crystal, the bones of a root that died before she was born. Three years of war had left wrecks everywhere: striders on their knees, burned airships, carts with the mules still in the traces. Bounty hunters worked the salt like crows, and eight hundred on her head was enough to bring every one of them. Corva had eight runners left, a handcart with a sail on it, and Pim's rats in a crate.`,
        `Two things lay ahead. The first was the crossing. Captain Dasha Quill held it from the deck of the Halcyon Debt; everyone who crossed paid Quill or was sold, and Quill would know to the scrip what a wanted fence with a stolen glass-wire was worth. The second was what Corva needed from her. The Blackwick's galleries ran under the Citadel as far as an old sealed shaft, and there they stopped. The last hundred yards to the Great Crystal ran through the Dominion's frost-culverts, and five runners had died learning that. Quill was said to own a map of the culverts. Quill was said to own a map of everything.`,
        `Corva had never met her. She had heard that Quill was charming. She had heard that about Agna Vell, once.`,
      ],
      battles: {
        a: [
          `Gale Exchange hired guns came over the salt in skiffs at dawn, with a handful of Free Gauge men among them in Thrumhollow union green. The Exchange men wanted the provost's eight hundred. Brandt's men wanted the wire back, and had been told not to come home without it. Corva respected that. She was still going to leave them on the salt.`,
        ],
        d: [
          `A column of Ashen Choir pilgrims was walking the salt barefoot, stopping at every heap of shattered crystal to set it alight and sing over the smoke. They felt the glass-wire before they saw it. Their leader turned her scarred face towards Corva's coat and smiled. "You carry a piece of the debt," she said. "Give it to the fire." Corva's debt could not be burned. It could only be paid. She told them so.`,
        ],
        f: [
          `A Dominion strider crew stood astride the track on two iron legs, searchlight sweeping the salt, with a gang of Choir penitents marched ahead of it to sweep the shards from its path. The provost's warrant would be in the cab with her description: the coat, the scar on her chin, the brother. You could not outrun a strider on open salt. You could only make it stop.`,
        ],
        g: [
          `The salt-flat scavengers who stripped the old battlefield worked under a Blackwick licence, with Sedgekin bone-pickers who knew where the dead lay. Lately they had been stripping runners out on the salt, Lampwell coats and lead-lined cases, and selling the cases in Vaskor. Then they saw the one under Corva's coat. They decided another would fetch a better price with the wire still inside.`,
        ],
        k: [
          `Kitebarrow marines slid down the Halcyon Debt's mooring lines in harnesses, cutlasses out, with a few Free Gauge riggers among them in borrowed blue. Their orders were to take the case and the woman and leave the rest. Corva had a rule about orders that split her from her crew. She had Tank, the Dace sisters, and orders of her own.`,
        ],
      },
      events: {
        c: {
          title: `Moth Wants Out`,
          text: [
            `On the third night Moth came to Corva's fire with her pack already on and said she was done. Moth had run with Corva four years, and she owed Corva too: eighty scrip for a doctor, two winters back. That was how most of the crew had come to her. You lent a runner the price of a doctor, and they ran it off, and you never had to ask twice. Corva had learned that from somebody.`,
            `Moth was no coward. She had been at the Citadel culverts the night Bel didn't come back, and she had carried Dunny out over her shoulder and found him dead when she set him down. She wanted to go home to her mother's in Kitebarrow, and she wanted her share of what the crew had made on the Thrumhollow runs, and she said, very carefully, that she did not think Corva would let her.`,
            `The others had stopped pretending to sleep. Whatever Corva did now, they would all remember it on the night of the culverts.`,
          ],
          choices: [
            {
              label: `Let her walk, note and all`,
              outcomes: [{ kind: 'remove' }, { kind: 'xp', n: 15 }],
              after: [
                `Corva tore Moth's note up in front of the fire and gave her a water flask and a handful of salt-crackers for the road. Moth walked north into the dark without looking back. Nobody said anything. In the morning Pim asked whether they could all go, if they wanted to. "Yes," Corva said, and found that she meant it.`,
              ],
            },
            {
              label: `Pay her share and part clean`,
              outcomes: [{ kind: 'scrip', n: -20 }, { kind: 'order', id: 'veteran-cadre' }],
              after: [
                `She counted Moth's share out of the crew's purse, every scrip of it, and kept the note. "Pay me when you can," she said. Moth went. The others watched the money go, and there was something steadier in the way they packed up next morning, as if they had just learned what their own shares were worth to her.`,
              ],
            },
            {
              label: `Hold her to her note`,
              outcomes: [{ kind: 'card', id: 'under-burnoutrunner' }, { kind: 'crystal', n: -2 }],
              after: [
                `"You owe," Corva said. "You run it off, same as I do." Moth stood there a long moment, then took her pack off. She ran point the next day, fast and reckless, as if she wanted the salt to have her. Corva watched her go and felt the old woman's hand on her own shoulder, and did not like it at all.`,
              ],
            },
          ],
        },
        l: {
          title: `Brid Dace's Climb`,
          text: [
            `The Halcyon Debt rode at anchor over the crossing that night, a long dark hull under furled kite-sails, her mooring cables pegged into the salt a quarter-mile apart. Brid Dace lay on her belly beside Corva at the lip of a hollow, watching the riding lamps, and said she could climb a cable. She had done chimneys in the ring city since she was nine. Up the forward cable, in at the chart-room port, out with Quill's map before the watch changed. No fight. No fee. No eight hundred.`,
            `Nessa, her sister, said nothing, which meant she hated it. Corva measured the cable with her eye: four hundred feet of tarred wire, swaying, with marines on the deck at the top of it. Brid was the best climber in the Lampwell. She was also nineteen, and there were six stubs in the tin.`,
            `There was another way up that cable. Corva was a fair climber herself, and nobody's sister but Jory's.`,
          ],
          choices: [
            {
              label: `Let Brid make the climb`,
              outcomes: [{ kind: 'card', id: 'under-powdercourier' }, { kind: 'crystal', n: -2 }],
              after: [
                `Brid went up like smoke and came down an hour later with rope-burned hands, no map, and the Halcyon's signal book stuffed down her shirt: every lamp code Quill's marines used. The chart room had a Kitebarrow lock she could not open in time. "Next time," she said, grinning. Nessa held on to her for a long while.`,
              ],
            },
            {
              label: `Make the climb yourself`,
              outcomes: [{ kind: 'crystal', n: -3 }, { kind: 'xp', n: 20 }],
              after: [
                `Corva went up the cable herself, hand over hand, with the cold case strapped to her ribs and the salt four hundred feet below her boots. The chart room had a Kitebarrow lock she could not pick in the time she had. She came down with torn palms, nothing else, and the certainty that the map would have to be taken in the open.`,
              ],
            },
            {
              label: `Nobody climbs tonight`,
              outcomes: [{ kind: 'order', id: 'field-surgeons' }],
              after: [
                `"Nobody climbs," Corva said, and Brid swore at her for a quarter of an hour in a furious whisper. Then they slept, all of them, for the first time in days. In the morning Brid was still sulking, and alive, and Corva found that she would take sulking over most things in the world.`,
              ],
            },
          ],
        },
      },
      camp: [
        `They camped in a salt hollow south of the track, and Pim, hunting for a strayed rat, found the other crew. Six of them, frozen into the crust under a drift, runners in Lampwell coats with their lamps still on their belts. One had a cracked lead case at her hip with a snapped coil of glass-wire inside. She had a tobacco tin in her pocket. Corva opened it. Wick-stubs. Eleven.`,
        `Jory read the name stitched inside the woman's collar. "Marit Dunn. She ran the river quarter. She went away two years ago." Corva sat down on the salt. Mother Vell had never said Corva was the first. Corva had never asked.`,
        `"She'd have sent somebody after us too," Jory said quietly. "Wouldn't she. If we'd died."`,
        `"She did send somebody," said Corva. "She sent us."`,
      ],
      boss: [
        `The Halcyon Debt came down to the crossing like a cat coming down a wall, slow and pleased with herself, and Captain Dasha Quill stepped off the bottom rung of her ladder onto the salt with her hands well away from her pistols. Behind her the marines spread out in a crescent.`,
        `"Corva Lusk," she said. "Eight hundred scrip from the provost, and a glass-wire against your ribs worth three times that to any foundry in Kitebarrow. You see my position."`,
        `"I see a woman with a ship named after a debt."`,
        `Quill laughed, delighted. "Takes one to know one, love. Whose lantern's on your door? No, don't tell me." She tilted her head. "You found Marit Dunn back there, didn't you, in the hollow. I sold Marit her map. You're Mother Vell's fourth crew. The first two, nobody ever found."`,
        `Corva said nothing. Quill's voice gentled, which was worse. "Here's my offer, and it's a good one. Give me the wire and your brother walks; he's not on the bounty. You come with me to the provost, and I tell him you were helpful. Mother Vell sends a fifth crew. She always does."`,
        `"I need your map of the culverts."`,
        `"Of course you do. Everyone does, eventually." Quill drew one pistol, almost apologetically. "It's not for sale to people who can't pay."`,
      ],
      victory: [
        `Brid Dace fell from a marine's cable forty feet up, cut loose in the fighting, and hit the salt without a sound. Afterwards her sister Nessa sat beside her and would not let anyone near. Corva lit a wick off the Halcyon's riding lamp and pinched it out and put the stub in the tin. Seven. Marit Dunn's had held eleven. Corva was beginning to understand how a tin filled.`,
        `Quill, bleeding from the scalp and somehow still in possession of her hat, gave up the map without being asked twice. It showed the frost-culverts under the Citadel in a Dominion engineer's hand, every vent and valve, and at the end a note in Quill's own: the last stretch is ice, and they flood it with cold when the casters are on watch. "Marit had that note too," Quill said. "It didn't help her."`,
        `"Marit didn't have a reason to come back."`,
        `Quill looked at Jory, then at Corva, and for once said nothing clever.`,
        `That night Corva made a decision and told nobody. The last hundred yards, the ice, the culverts under the Citadel: she would walk them alone. No more stubs. No more runners for Mother Vell's job, or for hers. Beyond the Flats the grass was already grey, and beyond the grey lay Vaskor, the Lampwell, the lantern on her door, and the Great Crystal humming under the Marshal's guns.`,
      ],
      defeat: [
        `The salt sent them back the way they had come, limping, the lead case still strapped to her ribs and frost thick in her collar. The bounty hunters picked at their heels for two days and gave up at the edge of the grass. Corva counted her runners every hour, out loud, until Jory asked her to stop. They were all still there. That was something. The Flats would still be there too, and the crossing, and the culverts at the end of it. She would cross again. She had come too far for a stone she had never seen to go home to a lantern.`,
      ],
    },

    // ---------------------------------------------------------------- chapter three
    vaskor: {
      title: `Chapter Three: The Last Hundred Yards`,
      intro: [
        `Vaskor smelled the way it always had: coal smoke, crystal steam, and the sour green tang of the acid vats in the Lampwell. Corva had been born under it. She brought the crew in across the grey country and down through an old grate behind a tannery, and the galleries took them in like a pocket.`,
        `Lantern Row was quiet when she walked up it. A green lantern on every door; hers among them, six years burning. She left Jory and Pim on the step. Jory argued. She let him finish, and then she put the tin in his hands. "If I'm not back by the second morning, take this to Mother Vell's door and read her the names," she said. "All of them. She should hear them once." He stopped arguing then.`,
        `Then down. The plan had not changed, only its cost: the Blackwick's runs under the ring city to the old sealed shaft; Quill's culverts from the shaft to the root chamber under the Gear Citadel; the glass-wire; the shard; and back the way she came before the casters flooded the ice. Somewhere above, Marshal Ilse Corrow's strider legions stood in a ring around the Great Crystal, and the Marshal herself kept the watch inside the Citadel.`,
        `Corva had meant to go alone. Tank, Nessa Dace and the rest had followed her down the grate anyway, and when she rounded on them in the dark, Tank only said, "We owe you, Lusk. Same as you owe her. Don't make us say it twice." So she was not alone. That was the worst of it.`,
      ],
      battles: {
        a: [
          `A Blackwick press gang was working the outer alleys with a cage-wagon, sweeping up anyone young and alone for the draw-houses. It was how Jory had gone, six years ago, and the gang-master had the same face, or one just like it. They took Nessa Dace by the arm at a corner and found out who she ran with. Corva had no time for this. She made time.`,
        ],
        b: [
          `Somebody had come down into the old runs before them: the Choir of the Hush, thirty veiled penitents with oil-skins on their backs and torches unlit, led by two Lampwell turncoats Corva had once paid to carry for her. The Choir wanted the Great Crystal burned, roots and all. A fire down here would roast every runner below the river and close the way in for good. The turncoats saw her face and went pale.`,
        ],
        f: [
          `Quill's map was right to the yard. Where the runs met the frost-culverts the air turned to needles, and Lieutenant Senna Kale stood in the ice-mouth with her casters, frost growing on their sleeves wherever they had touched the walls. Somebody in the Exchange had sold them the night. Lew, Wat Farrow, Bel, Dunny and Little Sim had died within a hundred yards of here. Corva had Tank, Nessa, and five reasons.`,
        ],
        g: [
          `Overhead a Dominion strider column was changing guard on the ring road, and each footfall shook grit through the roof of the runs like flour through a sieve. The old seam under the road was cracking along its length; one more column and it would come down on the crew. There was no way round. Corva took them up a street grate into the lamplight, right under the iron feet.`,
        ],
        j: [
          `The last stair down to the culverts began behind the Citadel's under-gate, and the gate had a guard: red lacquer, bayonets, and a gang of chained Free Gauge mechanics who kept the draw valves turning. One of the mechanics wore Thrumhollow green under the soot. He saw the lead case under Corva's coat and his eyes went wide, because he knew what used to hang in Brandt's cabinet. He probably knew Brandt.`,
        ],
        l: [
          `The root chamber's door had a strider for a doorkeeper, two storeys of black iron standing still as a statue, and around its feet a ring of Sedgekin root-singers kneeling with their eyes shut, humming the deep root to sleep so it would not feel the draw. The hum got into Corva's teeth. Inside her coat the glass-wire pulled towards the door like a dog that smells home.`,
        ],
      },
      events: {
        c: {
          title: `The Draw-House on Gutter Lane`,
          text: [
            `The run to the sealed shaft passed under the draw-house on Gutter Lane, the same one, through a culvert that carried off its waste. Corva had not known that when she planned the route. She knew it when she smelled the vapour. Through the bars of the grate above she could see the vat floor: rows of copper tanks venting teal steam, and among them the tenders, pressed men and children breathing it in shifts until their veins lit and their hands went cold for good.`,
            `Jory had been one of them for nine days. Nine days, and his wrists still glowed when he was tired. There were forty on the floor tonight, two Blackwick overseers, and a grate Corva could have open in a minute with the right bar.`,
            `Opening it would bring the overseers, and the overseers' bells would bring the street, and the street would bring the Citadel's attention to a stretch of tunnel she needed quiet for the next three hours. Tank looked at her. He had been a tender too, once. Most of the Lampwell had, one way or another.`,
          ],
          choices: [
            {
              label: `Open the grate and let them run`,
              outcomes: [{ kind: 'crystal', n: -3 }, { kind: 'card', id: 'under-furnacehand' }],
              after: [
                `The grate came up, forty tenders came down into the runs in a cold, glowing stream, and the overseers' bells rang the whole length of Gutter Lane. Corva lost an hour to the noise and very nearly lost the route. One of the tenders, a stoker with arms like pump-rods, did not run for home. He followed them instead.`,
              ],
            },
            {
              label: `Buy the youngest out at the door`,
              outcomes: [{ kind: 'scrip', n: -25 }, { kind: 'xp', n: 15 }],
              after: [
                `She sent Tank round to the front door with every scrip in the crew's purse and a runner's word, and he came back with the notes of the six youngest tenders. Bought, the way Mother Vell had bought Jory. Corva watched the children go off up the lane and wondered whether this was how it had started for the old woman, too.`,
              ],
            },
            {
              label: `Leave them and keep moving`,
              outcomes: [{ kind: 'order' }, { kind: 'xp', n: 10 }],
              after: [
                `"Not tonight," she said, and the words sat in her mouth like stones. They went on under the grate in silence, past forty people breathing the vapour, and the route stayed quiet, exactly as she needed. Tank did not speak to her for an hour. When he did, it was only about the job.`,
              ],
            },
          ],
        },
      },
      camp: [
        `They rested in a dry run under the river quarter, close enough to the Great Crystal that the rock hummed against their backs and the glass-wire sang faintly in its case. Tank sat beside her with his bad leg out straight. Corva reached for the tin out of habit and remembered Jory had it.`,
        `"Why'd you keep the first one?" Tank asked. "The first stub."`,
        `She thought about it. "Lew. He was fourteen. He was carrying a lamp when the culvert flooded, and the lamp went out, and I thought, that's what it looked like. Somebody pinched him out." She turned the case over in her hands. "I didn't want to forget I'd done it."`,
        `"You didn't do it," said Tank.`,
        `"Somebody did," said Corva.`,
      ],
      boss: [
        `The root chamber was a cavern ribbed with brass, hot and loud with a hum she felt in her back teeth, and in its middle the base of the Great Crystal rose out of the floor, teal and vast and so bright she had to squint. The glass-wire was screaming cold in its case. Marshal Ilse Corrow stood between her and the Crystal with her guard at her back and a black ledger open in one gloved hand.`,
        `"Kale said there'd be a runner," Corrow said. "Agna Vell's, I suppose. They always are." She looked at the case under Corva's coat. "Do you know what that wire does to it? Cut on the wrong side of the grain and the whole stone rings itself to pieces. Forty million people. I'd be writing you in this book as the woman who starved them."`,
        `"Then show me the right side."`,
        `Corrow almost smiled. "That's a new answer."`,
        `She lifted the ledger. "Every town I've burned is in here. I read it every night, so I never forget I did it. Do you keep a book, Lusk?"`,
        `Corva thought of the tin in Jory's hands, on the step on Lantern Row. "Seven," she said. "Seven so far."`,
        `"Then we both know what we're doing," said Corrow. She handed the ledger to her aide and drew her sword. "Let's keep yours short."`,
      ],
      victory: [
        `Tank held the chamber door against the last of the guard while Corva fought, and when it was over he was sitting against the door with his chin on his chest and the bar still in his hands. She knew before she touched him. She had no tin to put him in. She pinched a wick off the guard's lamp anyway and held the stub so hard it marked her palm. Eight.`,
        `Corrow sat propped against the Crystal's root with blood on her collar and her sword out of reach, alive. She watched Corva uncoil the wire, and after a while she spoke, very quietly. "There. The pale green line, low down. Cut along it, not across. It'll heal over in a year." She closed her eyes. "Your dead won't."`,
        `The cut took an hour. The Crystal rang the whole time, one long low note through the floor and up into the Citadel, and once Corva felt it shiver and thought she had killed the city. Then the shard came away into her hands: the size of a fist, and warm, which nothing else in that room was. She wrapped it in Tank's scarf and ran.`,
        `She came up the grate on Lantern Row at dawn of the second morning with Nessa Dace and the others still standing, and Jory was on the step with the tin, exactly where she had left him. Mother Agna Vell weighed the shard in her parlour on brass scales, poured the tea, and wrote a sum in her book without looking up. "That clears your note," she said, "with a great deal over. What would you like for the remainder?"`,
        `Corva knew. She bought the notes of every runner's family on Lantern Row: Tank's mother, Thrane's widow, the Daces, Lew's father, Marit Dunn's sister, all of them. Agna sold every one without a flicker. "You'll find the runs are yours now," the old woman said. "Runners follow whoever holds their paper."`,
        `"Then nobody holds it," said Corva, and fed the notes into Agna's own grate while Agna watched, interested, and did not stop her.`,
        `That morning she took the green lantern down off her door, and Jory took down the next, and the Dace house's after that, until a long stretch of Lantern Row stood dark and the street came out to stare. They call her the Queen of the Runs now, in the Lampwell; she pretends not to hear it. Every runner who comes to her hears the same thing first: nobody runs for a debt. You run for pay, and you come back. She still keeps the tin. Eight stubs, and room for a ninth that she means to keep empty for as long as she runs.`,
      ],
      defeat: [
        `The Citadel threw them back into the runs, and the runs very nearly kept them. Corva came up the grate on Lantern Row with the glass-wire still in its case and the crew strung out behind her, bleeding, counting off in whispers. Jory was on the step with the tin. He didn't ask. She sat down beside him under the green lantern and watched the Great Crystal's light leak from the cracks of the Citadel, as it had every night of her life. It was still there. So was she. The culverts would be there tomorrow.`,
      ],
    },
  },
};
