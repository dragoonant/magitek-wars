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

    // ---------------------------------------------------------------- chapter four
    underroot: {
      title: `Chapter Four: The Last Run`,
      intro: [
        `The cut healed, as the Marshal had said it would. That was the trouble. All that autumn the Great Crystal drank harder to close the wound Corva had made in it, and the hum under the ring city rose half a note, and the Greying crept three villages nearer the caldera before the frost. Jory's wrists glowed brighter on the nights the hum ran high. He said it didn't hurt. She stopped asking.`,
        `The Citadel never said a word about the theft. Corrow's report called it a fault in the stone, settling, and the Citadel was glad to agree; the provost's bounty was quietly withdrawn and nobody came down Lantern Row with a warrant. The runs were Corva's. Her runners ran for pay and came home. For the first time in six years she slept through whole nights, and woke feeling as if she had stolen them.`,
        `Then, three nights before midwinter, Lieutenant Senna Kale's casters came down Lantern Row without a sound and took eleven runners from their beds. Pim was one of them. They left a note on Corva's door, held by a pin of ice that had not melted by morning. Your runs. Your runners. I need guides to the heart of the Ninth Root, and something only you carry. I will return what I don't use. S. Kale.`,
        `The heart of the Ninth Root lay at the bottom of the drained galleries, far below the Crystal, where the old engineers had driven the deep taps and sealed them. Kale had gone down with her last loyal casters and every holdout the settlement had left with nothing, to open them. She wanted the glass-wire, the only thing in Ardenmoor that could cut those seals. Corva took the lead case out from under her floorboards. Jory was already lacing his boots, and this time she did not tell him to stay. She put a scrip in his hand, the way she paid everyone now. "You run for pay," she said, "and you come back."`,
      ],
      battles: {
        a: [
          `The holdouts held the first gallery: draw-house overseers whose tenders had walked out the day Corva burned the Lantern Row notes, and provost's men turned off when the Citadel decided the theft had never happened. Kale had promised them their old city back. Every one of them knew whose fault it was they had lost it. They had been hoping for months that the Queen of the Runs would come down a hole where nobody could see.`,
        ],
        c: [
          `Sedgekin root-wardens of the Ninth stood across the green glass gallery with their palms flat to the walls, listening. They had felt the wound in the Crystal as a wound in the root, and they had felt the cold thing that made it. Their eyes went straight to the lead case under Corva's coat. They did not want the wire, the eldest said quietly. They wanted the hand that had held it.`,
        ],
        e: [
          `The Choir of the Deep Fire had come down to burn the heart before anyone else could drink it, ash-veiled penitents and Sedgekin mourners together, singing. They had found two of Kale's pressed runners wandering lost in the dark and set them to carrying the oil. Corva knew both of them by name. Neither had run for a debt in months. She was not leaving them to carry anybody's fire.`,
        ],
        g: [
          `The frost-gallery was white from floor to roof, and Kale's rimeguard held it: caster officers with their veins burning teal, and Gale Exchange gunners muffled in furs behind them. Behind the casters, roped in a line with frost on their eyelashes, stood six of the Lantern Row runners. Corva counted them twice. Pim was not among them. That meant Kale had kept him close.`,
        ],
        i: [
          `Where the galleries opened onto a drowned seam, a Gale Exchange salvage barge lay at anchor in the black water, Free Gauge hands at its pumps, stripping brass out of the engineers' old workings. Two of Corva's runners were chained at its oars. The holdouts had sold them to the barge master for passage, the way you would sell a pair of mules. He had a bill of sale. Corva had no intention of reading it.`,
        ],
        k: [
          `A strider stood up out of the drowned seam, streaming black water, rusted to the knees, with Blackwick scavengers working its levers from a cab they had lived in for years. It had fallen down here when the engineers drove the taps, and Kale's holdouts had paid crystal to make it walk again. It stood between Corva and the last stair, swinging its searchlight over the water like a man feeling for a lost coin.`,
        ],
        m: [
          `Free Gauge sappers were packing powder into the rock above the heart, with Ashen Choir fire-handlers to keep the fuses lit: Kale's answer if the wire never came. Corva knew powder. A charge that size would not cut the seals. It would crack the heart like a dropped plate, and every runner Kale had pressed was standing within fifty feet of it.`,
        ],
      },
      events: {
        b: {
          title: `Haskett's Lift`,
          text: [
            `Saul Haskett found her at the gallery mouth, as if by accident, smoking and pleased with himself. He had heard about the note on her door. Everyone had. He also knew, he said, of a way down that nobody else remembered: the old engineers' lift, a cage on a chain that dropped straight through four hundred feet of rock to the drowned seam. It would save her two days in the galleries. Two days was a long time for eleven runners in Kale's frost.`,
            `His price was not scrip. He wanted a share of the runs: a tenth of every cargo through the Lampwell's tunnels for as long as he lived. Corva knew exactly what Haskett would do with a tenth. He would lend it out. By spring there would be notes again on Lantern Row, and lanterns on doors she had stood on a ladder to take down.`,
            `Jory watched her with his hands in his pockets. Two days. Eleven runners. One rival who had never in his life lost quietly.`,
          ],
          choices: [
            {
              label: `Give Haskett his tenth`,
              outcomes: [{ kind: 'card', id: 'under-syndicatebroker' }, { kind: 'crystal', n: -2 }],
              after: [
                `They shook on it in the dark, and Haskett worked the cage himself, and it dropped them through the rock so fast their ears bled. Two days saved. He came down with them, to keep an eye on his investment. Corva watched him all the way and knew she would be paying for this in the spring, one lantern at a time.`,
              ],
            },
            {
              label: `Buy the lift outright in scrip`,
              outcomes: [{ kind: 'scrip', n: -25 }, { kind: 'xp', n: 10 }],
              after: [
                `She paid him for the lift in coin, more than it was worth and less than he wanted, and he took it because Haskett never turned money down. The cage dropped them to the seam with a scream of chain. He shouted down after them that she had been robbed. She probably had. For once in her life, she minded less than she expected.`,
              ],
            },
            {
              label: `Take the long way down`,
              outcomes: [{ kind: 'xp', n: 20 }, { kind: 'crystal', n: -3 }],
              after: [
                `"No," she said, and Haskett laughed and wished her a long walk. It was two days in the dark galleries, sleeping in turns, frost growing thicker on the walls the deeper they went. Jory's hands went numb on the second night and she held them inside her coat. They went down slowly, and nobody owed Haskett a thing.`,
              ],
            },
          ],
        },
        l: {
          title: `Left in the Ice`,
          text: [
            `Two of them were still alive. Kale had left them in a side gallery where the frost was thinnest, wrapped in caster greatcoats, with a lamp: Tibby Marsh, fifteen, and old Crane, who had run for Corva's father before her. Used and returned, as the note had promised, except that nobody had come to return them. Tibby could not feel her feet. Crane's lips were blue, and he kept apologising for slowing her down.`,
            `Corva did the sum. Carrying them would cost hours and hands. Sending them up would cost two runners to carry them. Leaving them here, with the lamp, meant a promise to come back, and she had seen what this place did to promises. Down here, a promise froze as fast as a runner did.`,
            `Crane looked at the lead case under her coat and said what she was thinking. "Go on, Lusk. Pim's further down."`,
          ],
          choices: [
            {
              label: `Carry them with us`,
              outcomes: [{ kind: 'card', id: 'under-fuserunner' }, { kind: 'crystal', n: -3 }],
              after: [
                `Jory took Tibby on his back and Corva took Crane, and they went on slower than she could stand. By the next bend Tibby could feel her feet, and by the one after she was running point, furious at having been carried. Crane only said thank you, over and over, until Corva told him to save his breath for the stairs.`,
              ],
            },
            {
              label: `Send two runners up with them`,
              outcomes: [{ kind: 'remove' }, { kind: 'xp', n: 15 }],
              after: [
                `She sent two of her steadiest back up the galleries with Tibby and Crane between them, and the crew was smaller for the rest of the way down. It was the right sum. She hated it. She counted the ones who were left at every turn, out loud, and this time nobody asked her to stop.`,
              ],
            },
            {
              label: `Leave them a lamp and come back`,
              outcomes: [{ kind: 'order', id: 'second-wind' }, { kind: 'xp', n: 10 }],
              after: [
                `She gave them her own lamp, a full flask and every coat the crew could spare, and lit a wick and set it burning on the ledge beside them. "That's mine," she told Tibby. "I'll want it back." It was the first time in her life she had left somebody with a promise instead of a stub.`,
              ],
            },
          ],
        },
      },
      camp: [
        `They rested on a shelf above the black water, so close to the heart now that the glass walls pulsed slow and green, and the wire in its case sang one thin note that never stopped. Jory sat with the tin open on his knee. Eight stubs, and the space beside them where a ninth would go.`,
        `"You leave it empty on purpose," he said.`,
        `"I leave it empty because nobody's in it."`,
        `"You're keeping it for somebody."`,
        `Corva took the tin from him and shut it. "I'm keeping it for nobody. That's the point. If I ever have to put someone in there, Jory, I want it to cost me something. I want it to cost me the lot."`,
      ],
      boss: [
        `The heart of the Ninth Root was a knot of green glass as big as a chapel, grown round on itself like a clenched fist, lit from inside by a light so slow it looked like breathing. The old engineers' brass taps ringed it, each one sealed in lead and heart crystal. Frost had crept across half its face. Lieutenant Senna Kale stood at the largest tap, pale as a candle, and at her feet, asleep against the glass in a caster's greatcoat with frost in his hair, lay Pim.`,
        `"Lusk," Kale said. "You brought it. Good." She held out a gloved hand. "The seals are heart crystal. Powder would crack the root, and my frost only makes them brittle. Your wire cuts them clean. Give it to me, and every runner I took walks home tonight. You have my word, and I keep it."`,
        `"You killed five of mine at the culverts."`,
        `"Lew. Wat Farrow. Bel. Dunny. A small one called Sim." Kale gave the names without hesitating. "Every caster keeps a list, Lusk. It's the only warm thing we carry." She looked up at the heart. "You cut the Crystal, and a hundred villages paid for its healing. The Citadel called it settling and went back to sleep. Open these taps and the Crystal drinks full, and forty million people eat. That's my list."`,
        `"And the root dies in ten years."`,
        `"Then it dies feeding them. Roots are meant to be drunk. People aren't meant to starve." Kale drew her hand back, and the air around her went white. "I'll take the wire, then. I'd rather you lived."`,
      ],
      victory: [
        `Kale did not stop when she fell. She crawled to the largest tap, laid both bare hands flat on its seal, and poured every scrap of cold she had left into it at once, the way a caster only can once. Rimefall, they call it. The lead went white, then glassy, and the seal began to craze. Frost raced over Kale's wrists, her sleeves, her face, fixing her to the heart like a moth in ice.`,
        `Corva had the wire out before she had decided anything. She cut along the grain, the pale green line, the way the Marshal had shown her, and the frost came away from the heart in one sheet with the Lieutenant inside it. Corva dragged her clear, wrapped her in Pim's greatcoat and held her until her lips went from white to blue, which was better. Kale opened her eyes and looked at her as if she were a sum that would not come out. "Why?"`,
        `"Nobody gets my ninth space," said Corva. "Not even you."`,
        `Then she turned to the heart. She could open the taps; the wire was in her hand and the seals were crazed. She could leave it as it was, drinking slowly and dying slowly under a Crystal that would never stop being thirsty. She was a thief, so she did what thieves do. Low down, where the light was strongest, she found the green line again and cut along it, gently, for an hour, until a piece of the heart's living core came free into her palms: the size of a hen's egg, warm, faintly pulsing. Something that could still grow.`,
        `Then she walked to the edge of the black water and threw the glass-wire into it, coil and case and all, and watched it sink glittering into four hundred feet of drowned seam. It was the only key in Ardenmoor that could open the deep taps. Nobody would open them now. She had stolen that too.`,
        `They came up the runs with every runner Kale had taken who was still breathing, picking up every lamp Corva had left burning on the way, and Kale herself on a door between Jory and Nessa Dace, and nobody new in the tin. Then Corva made the longest run of her life: out of the Lampwell and across the Greying in midwinter, with the cutting wrapped in Tank's old scarf against her heart, to the marsh at Sedgemere where the roots break the surface and still glow. The root-wardens took it from her in their bark-skinned hands as if it were a child. Whether it would take, they said, they would know in a hundred years.`,
        `The Lampwell calls her the Queen of the Runs, and these days she answers to it. Her runners carry crystal and cargo and sometimes, in lead-lined cases, cuttings of live root out of places where the roots are dying, to anywhere that will plant them. Nobody runs for a debt. Everybody comes back. In her coat, over her heart, she still keeps the tin: eight stubs, and beside them the ninth space, still empty, and she means to keep it that way.`,
      ],
      defeat: [
        `The heart threw them back up the galleries in the dark, frost-bitten and counting. Corva came out of the runs on Lantern Row with the lead case still under her coat and the crew strung out behind her, every one of them breathing, barely, and Pim still somewhere below with Kale, in a cold that did not care whose he was. She did not sit on the step this time. She sat at her table with the tin open and the empty space staring up at her, and planned the next way in. Kale had said she would return what she didn't use. Corva had no intention of waiting to learn what that meant.`,
      ],
    },
  },
};
