// Speaker Ulla of the Ninth Root (coil-aruvi): the campaign story (spec 21 R-E17). An elder walks south to answer a
// dying root and to pay a debt she has carried for three hundred years. Told in the past tense, slow and plain.
import type { HeroStory } from '../story';

export const STORY: HeroStory = {
  hero: 'coil-aruvi',
  quest: `Speaker Ulla walks to Vaskor to answer the Ninth Root, which is dying beneath the Great Crystal and calling her by name. As a girl, she showed the Dominion where to plant that Crystal.`,
  chapters: {
    thrumhollow: {
      title: `Chapter One: What the Pumps Drink`,
      intro: [
        `In Sedgemere the roots break the surface and glow at night, and for longer than most towns in Ardenmoor have had names, Speaker Ulla of the Ninth Root had sat among them and listened. A root hums, drinks, grows a finger's width in a lifetime; one note of its song can last a season. So when, late in the autumn, the Ninth began to call her by her girl-name, a name nobody living had ever heard, the clans watched her stop eating and knew what she knew. A root only calls when it is dying.`,
        `The Ninth's heart lay far to the south, in a caldera that was a mere when Ulla was young, full of herons and reed-light. In the winter of the long freeze, with her clan boiling bark for soup, Cindral surveyors came with brass rules and grain carts and asked where the root ran nearest the surface. Ulla, the youngest speaker, was the only one who would answer. The clan got grain and a safe road north, and the surveyors set a seed-stone over the Ninth. It was the Great Crystal now, and the mere was Vaskor. She had never told the marsh clans. She had told the root, as she left, that she would come back.`,
        `The root's long northern arm ran under Thrumhollow, where the union's deep pumps drew the water from around it day and night, and Ulla heard each stroke like a blade drawn slowly across bone. She sent word to the miners: come up out of the deep galleries before the new moon. If Foreman Otto Brandt would not stop his pumps, she would let the water back in and drown the seam. Brandt had a Dominion contract and four thousand mouths to feed. He would not stop them.`,
        `Ulla took her staff and went down the rail line toward Thrumhollow, and beyond it the Rimeglass, and beyond that Vaskor. She did not hurry. The root had waited three hundred years.`,
      ],
      battles: {
        a: [
          `A handcar came up the line with four lads on the bar and rifles across their knees: a Free Gauge rail patrol, sent out by the union because word of her message had reached the town before she did. They were miners' sons, chalk-faced and polite. Their orders were to turn back anyone who meant harm to the pumps. Ulla told them, gently, that she did, and set down her staff.`,
        ],
        c: [
          `Sedgekin marsh scouts waited at the reed-cut below the town: Reedmouth clan, who trade peat and eels with Thrumhollow and fear what the Dominion will do to every mere in Sedgemere if a Speaker drowns a human town. Their leader was Kesh Low-Water, whom Ulla had taught to listen when he was small enough to sit in her lap. "Come home, Speaker," he said. "Or we carry you." She did not blame him. She did not go.`,
        ],
        e: [
          `A chain hung across the cutting, and behind it stood a Blackwick toll gang, collecting Brandt's road-toll and a little extra for themselves. They had heard that a Speaker can hear a crystal seam through a mile of rock. "We'd keep you warm," their boss said. "A cellar, a stool, a map to draw." The ground under their boots was sour with spilled acid, and she could hear the root flinch beneath it.`,
        ],
        g: [
          `Half the lower galleries had heeded her and come up, and now they sat on the slag in a strike that cost Brandt a shift a day. His answer was a crew of union strikebreakers with Ashen Choir penitents hired on for bread, driving the men back down the shafts with pick-helves. Ulla had told these people the water was coming. She would not see them drowned because a foreman needed his tonnage. She walked into the middle of it.`,
        ],
        k: [
          `The pump-house stood over the deep shaft like a chapel, and its doors were held by pump-house guards: union men and Gale Exchange hirelings, for the sky-guild that sold Thrumhollow its pumps on credit holds the bond, and every idle hour costs it money. Behind them the great beam-engines rose and fell. With every stroke Ulla heard the Ninth's arm crack a little further, a sound like ice in spring.`,
        ],
      },
      events: {
        b: {
          title: `The Dry Well`,
          text: [
            `On the high ground above Thrumhollow stood a farmstead with a stone well and a field of potatoes going grey at the edges. Ulla knew that grey. She had seen it spread out of the south all her long life, and she had not thought to see it here, a hundred miles from the Great Crystal. A widow named Bettany Gell came out with a lamp and three children behind her skirts and offered the Speaker her table, because she had nothing else to offer.`,
            `The well had been dry since the union sank the deep pumps, Bettany said. Her husband had worked the lower galleries until the roof came in on him. She carried water up from the town in buckets now, two hours a day. Then, looking at the floor, she asked what everyone asks a Speaker once: could Ulla sing it back? Ulla could. The root's arm ran forty feet below the yard, and she could coax a little of its water up into the stone. But the root had so little left to give, and she had so far to go.`,
          ],
          choices: [
            {
              label: `Coax the root to fill her well`,
              outcomes: [{ kind: 'crystal', n: -2 }, { kind: 'card', id: 'storm-tailrunner' }],
              after: [
                `Ulla knelt by the well with her palms on the cold coping and sang until her hands shook. Near midnight the bucket came up wet. The root gave the water the way a sick animal gives milk, and she felt it in her own bones. At dawn Bettany's eldest, Dacre, was waiting with the family's handcar to take her down the back line to the pump-house.`,
              ],
            },
            {
              label: `Tell her the well will not come back`,
              outcomes: [{ kind: 'xp', n: 15 }],
              after: [
                `"Not while the pumps run," Ulla said. "Not for you, and not for your children." Bettany did not weep. She nodded as if she had known, and cleared the plates. Ulla slept by the dead hearth and woke with her resolve set hard as glass. She had come to stop the pumps. Here was why, sitting at a kitchen table.`,
              ],
            },
            {
              label: `Leave her a beast to haul the water`,
              outcomes: [{ kind: 'remove' }, { kind: 'scrip', n: 20 }],
              after: [
                `Ulla left one of the marsh beasts that had walked with her out of Sedgemere tethered by Bettany's door, to carry the buckets up from the town. Bettany pressed her husband's last wage packet into the Speaker's hand for the road-toll and would not take it back. Ulla walked on lighter, and poorer in the ways that mattered.`,
              ],
            },
          ],
        },
      },
      camp: [
        `Ulla rested that night on a slag ridge above the town, with the hum of the pumps coming up through the ground and into her spine. Her mother had taught her to listen with an ear pressed flat to the root at the mere's edge. "Slowly," her mother had said. "A root's song is slow. You must be slower." Ulla had been slow for three hundred years. She wondered, watching the pit-head lamps, whether she had only been late.`,
      ],
      boss: [
        `Foreman Otto Brandt was waiting at the pump-house door with a lamp in one hand and a sledge in the other. He was broad and grey and very tired, and he looked at her the way a man looks at weather.`,
        `"You're the Speaker," he said. "You sent word to my lads to come up out of the deep galleries. Half of them did. Do you know what that's cost me?" He did not wait for an answer. "The Dominion runs its trains through here, and in return we keep our pumps, our wages and our bread. That's the deal. You stop these pumps and the lower town floods by morning, the seam stops producing, and the contract's dead. Then the Marshal sends striders up the line instead of trains."`,
        `"Your pumps are drinking the water from around the Ninth Root's arm," Ulla said. "It is breaking under your town. In twenty years there will be no seam to work, no well, no field. Your grandchildren will walk out of Thrumhollow on grey grass."`,
        `"I can't feed anyone with twenty years. I feed them this week."`,
        `"Then I am sorry, Foreman. I gave your men until the new moon. The moon is new."`,
        `Brandt set the lamp down on the step, carefully, so it would not go out. "So am I," he said.`,
      ],
      victory: [
        `Brandt went down on one knee in the cinders and stayed there. Ulla stepped over his sledge and into the pump-house, but she did not touch the valves. She went first to the tally-board by the cage, where every miner below hangs a brass tag, and she waited. The last cage came up near dawn with nine men in it, swearing, and the last tag went on its hook.`,
        `Then she closed the steam valves one by one, and the engines slowed, and stopped. The water came back into the deep galleries, black and patient. The ground stopped humming, and beneath it, for the first time in years, Ulla heard the Ninth's arm drink: one long slow breath, like a sleeper turning over.`,
        `Brandt sat on the step with his head in his hands. "You know what you've done to us."`,
        `"Yes."`,
        `"The Dominion will come."`,
        `"Yes. Tell them I went south, and tell them it was mine to answer for. They will follow me and leave you be." She meant it, and he could see that she meant it, and it did not help him at all.`,
        `By noon a notice was pasted on the station board: the Cindral Dominion paid four hundred crowns for a Sedgekin elder, tall, bark grey with age, wanted for the drowning of the Thrumhollow seam. Through the stillness under her feet the Ninth was calling, clearer now, from beyond the salt-white Flats where its sister the Fourth Root had died.`,
      ],
      defeat: [
        `Brandt's men carried Ulla to the siding as gently as they could, which was not very, and put her in a freight wagon heading north with a bale of sacking under her head. Behind her the beam-engines kept their beat. She lay in the dark of the wagon and counted the strokes, and with every stroke she heard the root's arm split a little further, and its voice, calling her by a name no one else remembered, grew a little thinner. At the first siding she climbed down, old and sore and unbending, and started back the way she had come.`,
      ],
    },
    rimeglass: {
      title: `Chapter Two: Where the Fourth Root Fell`,
      intro: [
        `Sixty years ago, sitting in the reeds at Sedgemere, Ulla heard the Fourth Root die. It took nine days. She could not eat, and the clans sat around her and sang it down as Speakers do, because nobody can save a root, but someone can see it through. When it was over, the place above it was a plain of salt and shattered teal glass that the maps call the Rimeglass Flats. Now it was the war's great battlefield, cut with trenches, crossed by strider tracks, and watched from above by the kite-borne ships of the sky-guilds.`,
        `Ulla walked out onto the salt with the Dominion's bounty ahead of her. It was pasted on every post and wagon tongue: four hundred crowns for the drowner of Thrumhollow. She was too tall and too old to hide, so she did not try. The Ninth's voice was louder here, coming up from the south through the bones of its dead sister, and it no longer only called her name. Sometimes there was another word under it, in the old tongue of the mere, that she could not quite make out.`,
        `There was one safe crossing of the Flats, and Captain Dasha Quill of the airship Halcyon Debt held it. Everyone who crossed paid her or was sold. Ulla had nothing to pay with but the one thing she had never sold to anyone since that winter on the mere: her ear. A Speaker can hear a living root through a mile of rock. A map drawn from what Ulla heard would show both armies every root in Ardenmoor still worth tapping, and Quill, who sells maps to both armies and keeps the best one, knew exactly what that was worth.`,
      ],
      battles: {
        a: [
          `The bounty had drawn them like gulls to a gutting table: Gale Exchange hired guns with long rifles and brass-capped boots, and among them a handful of Free Gauge men in moss-green union coats. Ulla knew those coats. They were Thrumhollow men whose seam she had drowned, and they wanted the four hundred crowns, and something more than crowns. She did not think them wrong. She called her beasts up out of the salt pools all the same.`,
        ],
        d: [
          `A column of Ashen Choir pilgrims was burning the shattered field, piling glass into pyres and singing as the teal smoke went up. They called it paying the debt. To Ulla it was a second death: the Fourth's bones were still in the salt, and burning them sent the last of it up as soot. Their deacon held out a veiled hand and asked her to join them, as a Speaker surely must. She would not.`,
        ],
        f: [
          `A Dominion strider crew had read the bounty and turned off the line of march to collect it, ten feet of black iron and red lacquer stalking across the salt, with Ashen Choir penitents pressed into service as spotters, roped to its legs. The ground shook at every step. Ulla could not outrun it, and she had no wish to. She set her staff in the salt and sang her largest beasts awake.`,
        ],
        g: [
          `Salt-flat scavengers were digging the Fourth's bones: Blackwick fences with scales and sacks, and Sedgekin from meres gone grey, who dig for whoever pays them. "Where were the Speakers when our water went?" one of them shouted when he saw her. She had no answer that would feed him. They wanted her to point out the richest shards. She would not lead diggers to a grave, and so they came at her with their spades.`,
        ],
        k: [
          `Cables dropped out of the low cloud, and down them slid Kitebarrow marines in steam-white coats, Quill's own and a few Free Gauge sharpshooters hired for the day. They had orders to take the Speaker alive before she reached the crossing's end, because a Speaker with a cut throat hears nothing. Ulla watched them come down, unhurried, and noted that they were very good at their work.`,
        ],
      },
      events: {
        c: {
          title: `The Last Splinter`,
          text: [
            `Half a day into the salt Ulla stopped so suddenly that her beasts walked on without her. Under her feet, among a million dead shards, one was still warm. She knelt and dug it out with her fingers: a splinter of the Fourth Root no longer than her hand, cloudy teal, humming so faintly that only a Speaker could have heard it. Sixty years after its root had died, this last piece of it was still alive, and alone, and it did not know why the song around it had stopped.`,
            `There is a rite for this. A Speaker sits with the last living part of a root and sings it the death-song until it goes quiet, so that nothing of a root dies unheard. It takes a day. But a living splinter is also strength, the kind her great beasts could drink from, and a Gale Exchange buyer at the next water-post would pay well for it, enough for a chart of the safe ground ahead. Behind her, on the horizon, she could see the dust of the bounty hunters.`,
          ],
          choices: [
            {
              label: `Sing it the death-song`,
              outcomes: [{ kind: 'crystal', n: 2 }, { kind: 'xp', n: 15 }],
              after: [
                `Ulla sat in the salt from noon to noon and sang. Near the end the splinter's hum rose a little, as though it had heard her, and then it went still. She wept for the first time in sixty years. The dust on the horizon came a day closer while she sat, and she rose lighter for every hour of it.`,
              ],
            },
            {
              label: `Carry it to feed the beasts`,
              outcomes: [{ kind: 'order', id: 'crystal-tap' }, { kind: 'crystal', n: -2 }],
              after: [
                `She wrapped the splinter in wet moss and tied it at her throat, and her beasts pressed close to drink its warmth. They walked faster for it and fought harder. But it was cold against her skin, and at night she could hear it asking where the others had gone, and she had no answer that would not shame her.`,
              ],
            },
            {
              label: `Trade it for a chart of safe ground`,
              outcomes: [{ kind: 'scrip', n: 30 }],
              after: [
                `The Exchange buyer at the water-post weighed the splinter on a brass scale, whistled, and counted out good money and a chart besides. Ulla watched him pack it in sawdust in a crate stencilled for Kitebarrow. It was the second time in her life she had sold a root's place to a stranger. The chart was accurate. She hated that it was.`,
              ],
            },
          ],
        },
        l: {
          title: `The Men from the Lower Galleries`,
          text: [
            `Near the crossing Ulla came on a column of people walking south: forty miners with their families, bundles on their backs, and a cart with a grandmother asleep in it. They were Thrumhollow folk. The drowned seam had no work in it, and the Dominion paid diggers to entrench the far edge of the Flats, so south they went. Their leader, a big quiet man named Hobb Carrick, knew her at once. He had hung the last brass tag on the tally-board the night she stopped the pumps.`,
            `"You got us all out," he said. "I'll give you that. Then you took everything we had." Behind him men were muttering about the bounty. Four hundred crowns would feed the column for a season. The children stared at her bark-grey hands. Hobb did not look as if he wanted to sell her, but he did not look as if he would stop the others, either. Ulla had drawn the Dominion's anger onto herself to spare these people, and here they were anyway, hungry on the salt.`,
          ],
          choices: [
            {
              label: `Let them take me to the crossing`,
              outcomes: [{ kind: 'crystal', n: -3 }, { kind: 'xp', n: 20 }],
              after: [
                `She held out her wrists. They tied her with cart rope and walked her to Quill's crossing, and the men who had muttered loudest would not meet her eyes. At the post Hobb took the bounty in a canvas bag. Then, without a word, he cut the rope with his clasp knife and walked away. Her wrists were raw. The debt felt a little smaller.`,
              ],
            },
            {
              label: `Give them everything I carry`,
              outcomes: [{ kind: 'scrip', n: -25 }, { kind: 'card', id: 'storm-mastlookout' }],
              after: [
                `Ulla emptied her purse into the grandmother's lap. It was not four hundred crowns, but it was food for the road, and it was given rather than taken. An old headframe lookout named Abel Strand shouldered his long glass and said he would walk with the Speaker a while. Someone ought to see where all this went, he said.`,
              ],
            },
            {
              label: `Send them north to the marsh clans`,
              outcomes: [{ kind: 'remove' }, { kind: 'crystal', n: 2 }],
              after: [
                `She gave Hobb her staff-token, carved with the Ninth's mark, and sent one of her own beasts with them as a guide. "Show this at Reedmouth. They will feed you for cutting peat." Hobb turned the column round. Whether they would be welcome, she did not truly know. She walked on without the beast, and slept better.`,
              ],
            },
          ],
        },
      },
      camp: [
        `That night Ulla made camp in the lee of a shard as tall as a house, with the old toad that had followed her out of Sedgemere settled warm against her side. The moon came up white on the salt, and the Fourth's bones glinted in every direction as far as she could see. "We could not save it," she told the toad. "We only sat with it." The toad blinked, slow as a root. Ulla lay awake a long time, listening south, wondering whether that was all the Ninth had ever wanted of her.`,
      ],
      boss: [
        `The Halcyon Debt rode at anchor over the crossing, her gasbags tight as drums, and Captain Dasha Quill came down a rope ladder to meet the Speaker on the salt, neat in a dusk-blue coat with a pistol she did not bother to draw.`,
        `"Speaker Ulla. The Dominion values you at four hundred crowns, which is an insult. I value you a great deal higher." She smiled. "Here is my offer. Draw me a map. Every living root from here to the coast, how deep, how strong. I'll sell one copy to each army and keep the best for myself, and you fly to Vaskor in my own cabin with a blanket on your knees."`,
        `"A map of the living roots," Ulla said, "is a list of the next things to die."`,
        `"Everything's dying, Speaker. I would just like to be paid before it's done. I owe more than you would believe, to people you would not like."`,
        `"Then we are both in debt, Captain. I am walking to Vaskor to pay mine. I will not pay it with another root."`,
        `Quill sighed, a little sadly, and raised a gloved hand. On the ship above, a dozen rifles came to the rail. "Pity," she said. "I did like you."`,
      ],
      victory: [
        `Quill sat in the salt with her coat torn and her hat gone, laughing in a way that hurt her. "You could have flown," she said. "Warm cabin. Good wine."`,
        `"I have walked for three hundred years," Ulla said. "I can walk a little more."`,
        `The captain wiped blood from her lip and looked at the old woman for a long moment, as if adding something up. Then she took a folded oilcloth from inside her coat. It was not the best map; Quill never gave that away. It was a sketch of the tunnels beneath the Gear Citadel, and in its margin was a badge Ulla had not seen since she was a girl: a wheel with nine spokes.`,
        `"The Marshal keeps Sedgekin down there," Quill said. "Root-tenders. They've worked the Great Crystal's roots for a dozen generations, born to it, father to son. That's their mark. I thought you'd want to know before you got there, since you're so keen on paying debts."`,
        `Ulla knew the mark. It was the old sign of her own clan, of the families who had stayed on the mere for the surveyors' wages when the rest of the clan went north. She had always told herself they had gone their own way. Her bargain had made them. She folded the oilcloth very small.`,
        `Beyond the crossing the salt gave out into grey grass that crumbled underfoot. That night the Ninth called again, and this time Ulla heard the word beneath her name, the one she had not been able to make out. In the old tongue of the mere it meant: come down.`,
      ],
      defeat: [
        `Ulla woke in the hold of the Halcyon Debt with her wrists chained to a cargo ring and the deck swaying under her. Quill came down at dusk with a cup of water and an apology she plainly meant, and then put her off on the northern edge of the Flats, because a Speaker who will not speak is just freight that eats. The bounty hunters were still out there, the crossing was still Quill's, and the Ninth was still calling her, a little fainter than before. Ulla drank the water, stood, and turned south again.`,
      ],
    },
    vaskor: {
      title: `Chapter Three: The Voice of the Root`,
      intro: [
        `South of the Flats the Greying began, and Ulla walked into it as into cold water. She had heard this land die from far away, root by root, over two centuries. Seeing it was another thing. The grass was the colour of ash and broke like sugar under her feet. The towns stood whole and silent, their wells dry, their doors open. In one a child's swing turned slowly in the wind. Nothing sang under the ground at all, and the silence was worse than any sound she knew.`,
        `Ahead, over the rim of the caldera, the smokestacks of Vaskor stood in their ring, and at their centre the Gear Citadel lifted its brass wheel against the sky. Beneath the Citadel, unseen, sat the Great Crystal, and beneath the Crystal the heart of the Ninth Root, where Ulla had stood as a girl among herons and told a woman with a brass rule where to dig. The Ninth's voice no longer came from far off. It filled her. Come down, it said, in the old tongue of the mere, over and over.`,
        `She did not know what it wanted when she got there. Rescue, or revenge, or an end. Copies of Archwright Venn's survey were nailed to the boards of every dead station, posted by deserters: at the present draw, the Underroot dies in eleven years. If Ulla shattered the Great Crystal, forty million people would go hungry this winter. If she left it whole, the root would die under it anyway. Between her and the root stood the strider legions of Marshal Ilse Corrow, and Ulla was very old, and very tired, and she had promised.`,
      ],
      battles: {
        a: [
          `At a crossroads in the grey a Blackwick press gang was loading refugees from the Greying into covered wagons, for work in the tunnels under Vaskor, at wages that would never quite pay the debt they signed for. They saw the Speaker and smiled. An old Sedgekin who can hear roots would fetch more than the whole wagon. Ulla put herself between the gang and the wagons and called up out of the dry ditch whatever would still come.`,
        ],
        b: [
          `The Choir of the Hush was walking to Vaskor to burn the Great Crystal, singing as it went, with Blackwick guides who had sold them a tunnel route for every coin they carried. If they reached the Crystal they would burn the Ninth's heart with it, and the root would die screaming in fire. Ulla did not know yet what the root wanted. She knew it was not that. No one would end the Ninth but the Ninth.`,
        ],
        f: [
          `Lieutenant Senna Kale had taken the Thrumhollow bounty as a personal matter, and her casters met the Speaker in a dead orchard on the caldera's rim, frost forming on their coats in the heat of noon. They breathed crystal vapour drawn from the Great Crystal, which is to say from the Ninth's own sap. When their veins lit, Ulla could hear the root in them, faint and frightened, and it made her very angry.`,
        ],
        g: [
          `A strider column came out of the city on the eastern road, a dozen iron walkers in a line, marching to burn a Greying town that had refused to move. Another name for the Marshal's ledger. Ulla stood in the road and did not step aside. She had drowned one town's living already. She would not stand by while another was burned so that the Crystal could drink a little longer.`,
        ],
        j: [
          `The Gear Citadel guard held the inner gate, Dominion regulars in black and red, and among them men in moss-green union coats under red sashes: Thrumhollow men, signed on as guards when their seam went under the water. Her doing. One of them recognised her and swore softly. Ulla did not ask them to stand aside. She had cost them enough already. She only asked them to forgive what came next.`,
        ],
        l: [
          `The Citadel strider stood over the root-shaft, the largest walking engine Ulla had ever seen, its cab crewed by Dominion engineers and its legs tended by Sedgekin root-tenders with a nine-spoked wheel on their sleeves. Her own clan's mark. They knew who she was; their mothers had told them about the speaker who sold the mere. "You came back," their eldest said bitterly. "Late." Ulla could not argue with that.`,
        ],
      },
      events: {
        c: {
          title: `The Survey Clerk`,
          text: [
            `In the waiting room of a dead station, under a copy of Archwright Venn's survey nailed to the timetable board, Ulla found a young man in a Dominion clerk's coat with the buttons cut off. His name was Wyn Arrow, and he had worked in the Archwright's survey office until he read the numbers he was copying. He had deserted with a satchel of field notes and got exactly as far as this bench before his nerve ran out. He offered her stale bread and a confession.`,
            `He knew the old drainage tunnels that ran under the caldera to the root-shafts beneath the Citadel. He could take her in by a way the Marshal's lines did not watch, if she did not mind bad air and worse dark. But he also carried the field notes the posted copies left out: which roots across Ardenmoor were dying fastest, and which might still be saved if the draw were slowed. In the marsh clans' hands, they might save a dozen meres.`,
          ],
          choices: [
            {
              label: `Take his road under the city`,
              outcomes: [{ kind: 'crystal', n: -2 }, { kind: 'card', id: 'prism-pane-mender' }],
              after: [
                `Wyn led her down a culvert and into the dark, and they crawled for a day through tunnels slick with crystal sludge, the air thin and sour in her chest. He was frightened of everything and steady when it counted, and he could mend a jammed sluice-gate with a bootlace. When they came up inside the caldera, he did not go home.`,
              ],
            },
            {
              label: `Send him north with the field notes`,
              outcomes: [{ kind: 'xp', n: 20 }, { kind: 'crystal', n: 2 }],
              after: [
                `She wrote a few lines in the clan script on the back of the survey and sent Wyn north with it, to Kesh Low-Water at Reedmouth. "Tell him to read it to the Speakers' circle, every word." The boy went, clutching the satchel. Ulla took the long road toward the gates alone, and found the walking easier for it.`,
              ],
            },
          ],
        },
      },
      camp: [
        `Ulla rested within sight of the city, under a dead oak whose roots no longer reached anything. From her pack she took the one thing she had carried out of the mere: a surveyor's brass rule, folding, worn smooth at the hinge, which the woman who planted the seed-stone had given her as thanks. She had kept it three hundred years without knowing why. She turned it over in the firelight and knew now. She meant to give it back.`,
      ],
      boss: [
        `Marshal Ilse Corrow met her at the foot of the root-shaft, under the Great Crystal's teal light, with two striders at her back and a leather ledger in her hand. She was smaller than Ulla had imagined, and older, and her eyes were the eyes of someone who had not slept well in years.`,
        `"Speaker Ulla. You drowned the seam that fed my northern line. My officers tell me you have broken a good deal of iron getting here." She opened the ledger. "I have burned forty-one towns, Speaker. I read their names every night. If you shatter that Crystal, I will have to write the name of every town in the empire."`,
        `"I have not come to shatter it," Ulla said. "I am the reason it stands here. When I was a girl I showed your surveyors where the root ran nearest the surface. I was paid in grain."`,
        `Corrow was quiet a moment. "Then you know what it's worth."`,
        `"I know what it cost. The root is calling me, Marshal. I am going down to answer it. Stand aside."`,
        `"I can't," Corrow said simply. "You know I can't."`,
        `"I know," said Ulla, and the ground beneath them both began to stir.`,
      ],
      victory: [
        `Corrow went down among her broken striders, alive, the ledger still clutched to her chest, and Ulla passed her and went down the root-shaft alone. At the foot of the glass stair, lit from above by the Crystal's glow, lay the heart of the Ninth Root, the colour of old bone, cracked through in a hundred places and still, faintly, singing.`,
        `Ulla laid her palm on it, and the Ninth said her girl-name, and then it said the thing it had been trying to say all winter, the thing under come down. It was not save me. It was not avenge me. In the old tongue of the mere, as near as words can carry it, it said: you came back. I did not want to die without anyone hearing.`,
        `She sat down on the glass. Nobody can save a root; she had known that since Sedgemere. But somebody can see it through, and a root's dying, like its song, is slow, if it is let be slow. So Ulla sang to it the way her mother had taught her, slower than slow, and the Ninth listened, and one by one it began to close the deep ways where the Crystal drank. High above, in a hundred streets of Vaskor, the lamps dimmed and did not go out.`,
        `Corrow found her there at dusk, limping, and Ulla gave her the brass rule. "Your people measured this root once to see what it could give. Measure it again, and take no more than it refills. You will be cold some winters. You will not starve." The Marshal turned the rule over for a long time. Then she opened her ledger to a clean page and wrote something in it that was not the name of a burned town: terms, and a date, and the Speaker's name.`,
        `Ulla did not go home to Sedgemere. The families of the nine-spoked wheel came down to sit with her, and later the marsh Speakers learned the way down too. Over the years the glass crept slowly up her bark, and she let it. In Vaskor, every evening at lamp-lighting, a low hum rises up through the paving stones and the people stop for a moment to listen. Children who never saw a mere call it the Voice of the Root. Ulla kept her promise. She came back, and she stayed.`,
      ],
      defeat: [
        `The striders drove her back up the shaft and out through the gates, and the Marshal's casters followed her a day into the Greying before they let her go. Ulla sat down at last under the dead oak and listened. The Ninth was still calling. It said her name more slowly now, with longer silences between, the way an old voice does near the end. It had waited three hundred years for her; it could wait one more season, she thought, but not many. She got up, leaning hard on her staff, and turned back toward the caldera.`,
      ],
    },
  },
};
