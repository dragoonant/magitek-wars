// Oda, Seed-Sower (coil-halcy): the campaign story (spec 21 R-E17). A young Sedgekin carries stolen root cuttings
// south to plant where the Greying began, and to find her mother. Told in the present tense, close to Oda.
import type { HeroStory } from '../story';

export const STORY: HeroStory = {
  hero: 'coil-halcy',
  quest: `Oda has stolen seven living root cuttings to plant at the foot of the Great Crystal, where the Greying began, and to bring home her mother, who went to Vaskor to sing for the Dominion and stopped writing.`,
  chapters: {
    thrumhollow: {
      title: `Chapter One: Seven Cuttings`,
      intro: [
        `The satchel on Oda's back is lined with clay and packed with wet moss, and in the moss, wrapped like eggs, lie seven cuttings of living root. Each is the length of a finger and the green of deep water, and at night they glow through the canvas, so she sleeps on her side to hide them. She stole them. Nine nights ago she climbed the fence of the Mother Seedbed at the heart of Sedgemere, where the keepers grow slips of the Third Root, the healthiest root in Ardenmoor, and she cut seven while Old Keeper Wynn slept in her hut.`,
        `Oda is nineteen, which among the Sedgekin is barely grown. Her home, Wending Mere, went grey last autumn: the water sank, the reeds died standing, and the glow went out of the ground one night like a lamp blown out. Her mother was not there to see it. Six years ago Imre went south to Vaskor, where the Dominion pays Sedgekin to sing to the root beneath the Great Crystal, and she sent wages home every season, and letters. Two winters ago the letters stopped. The last one said: The root here is so tired, Oda. Every morning they ask us to sing it more awake.`,
        `The Greying began at Vaskor, so that is where Oda means to plant. A new root at the Great Crystal's foot would feed the grey land back to life, she is sure of it, and then nobody would need to sing an old root awake, and her mother could come home. When she asked the keepers, Wynn only said: a cutting needs more than soil, child. Oda thought that was the kind of thing old women say.`,
        `The road south runs down the rail line through Thrumhollow, where Foreman Otto Brandt tolls every traveller and the Dominion inspectors who ride under his contract search every bag. Oda has no scrip for the toll, and a satchel that glows.`,
      ],
      battles: {
        a: [
          `A Free Gauge rail patrol stops her at the first water-tower. Under Foreman Brandt's deal, Dominion inspectors ride the line, and the union searches travellers before the inspectors can, because anything the inspectors find costs the town. Their sergeant wants to see inside the satchel. Oda holds the strap with both hands and says no, and the sergeant sighs and says that is a pity.`,
        ],
        c: [
          `Sedgekin marsh scouts catch up with her at the reed-cut: seedbed wardens sent by Old Keeper Wynn, led by Oda's cousin Tull, who taught her to swim. "They're not yours, Oda," he says. "Seven cuttings is ten years of the seedbed's growing. Give them back and nobody needs to say the word thief." He is right. She knows he is right. She will not give them back.`,
        ],
        e: [
          `A Blackwick toll gang has chained the cutting below Thrumhollow, and one of them, a woman in acid-stained gloves, sniffs the air as Oda comes near. "Live root," she says, delighted. In the undercity of Vaskor a living cutting is worth more than a strider's core, because whoever plants one grows crystal of their own. They do not want her toll. They want her bag.`,
        ],
        g: [
          `In the yards above the pump-houses the miners have struck. Their wells have gone dry since the deep pumps went in, and their children are drinking from the drainage. Brandt has answered with union strikebreakers and Ashen Choir penitents hired for bread, clearing the road with pick-helves. Oda happens to be on the road. Nobody asks whose side she is on before they swing.`,
        ],
        k: [
          `The only bridge over the drainage cut runs past the pump-house, and Brandt has had word of a Sedgekin girl with a glowing satchel. Pump-house guards hold it: union men, and Gale Exchange hirelings whose guild holds the bond on the pumps. Below the bridge the pumped water runs off down the cut to nowhere, all of it pulled out of the ground, and all of it the water her cuttings will need.`,
        ],
      },
      events: {
        b: {
          title: `The Dry Garden`,
          text: [
            `At the top of a row of miners' cottages a girl of about ten is digging in a garden that has nothing in it. The soil is cracked like old plates. Her name is Lettie Marsh, she says, and she is growing beans, or she was, until the ground went hard. Since the deep pumps came, every well on the hill has dried, and the soil with them, because the pumps pull the water down and send it away along the drainage cut.`,
            `Lettie has seen the glow through Oda's satchel, and she asks very politely if it is a lamp. Oda shows her. The girl goes quiet the way people go quiet in a chapel. Then her father comes up the path from the night shift, black to the eyes, and sees the cuttings too, and understands faster than his daughter what they are worth. He does not try to take one. He asks how much. Oda has no scrip for Brandt's toll, and seven is a number she has said to herself every night since Sedgemere.`,
          ],
          choices: [
            {
              label: `Plant a cutting in Lettie's garden`,
              outcomes: [{ kind: 'remove' }, { kind: 'crystal', n: 3 }],
              after: [
                `Oda digs the hole with her hands, lays the cutting in it like a sleeping thing, and shows Lettie how to wet it at dawn with water carried up from the town. She knows it will probably die; the pumps take the water. But Lettie kneels beside it as if it were already a tree, and Oda walks on with six, lighter and less sure.`,
              ],
            },
            {
              label: `Sell a cutting to her father`,
              outcomes: [{ kind: 'remove' }, { kind: 'scrip', n: 30 }],
              after: [
                `He pays thirty in creased union scrip, a month of his wages, and says he will plant it by the dead well. Oda takes the money because she needs it for the toll, and she hates herself all the way down the hill. A thief, and now a seller. She does not let herself count what is left in the satchel.`,
              ],
            },
            {
              label: `Promise to bring her one back`,
              outcomes: [{ kind: 'xp', n: 15 }],
              after: [
                `"When mine's grown," Oda says, "I'll bring you a cutting of my own tree." Lettie spits on her palm and holds it out, and Oda shakes it. All the way down the hill she wonders how many years that will be, and whether she is the kind of person who comes back.`,
              ],
            },
          ],
        },
      },
      camp: [
        `Oda camps in a shepherd's hut above the town and unwraps the cuttings one by one to wet the moss, the way the keepers do. They glow in the dark like green coals. She talks to them softly, because her mother used to talk to the reeds. Then she takes out the last letter and reads it again by their light. Every morning they ask us to sing it more awake. The fold has torn from reading. She wonders, for the first time, what a root sounds like when it is too tired to wake.`,
      ],
      boss: [
        `Foreman Otto Brandt meets her on the bridge by the pump-house with his sleeves rolled and a sledge on his shoulder. He does not ask what is in the satchel. Half the town has seen it glow.`,
        `"Live cuttings," he says. "You know what's under this town, girl? A root arm, drying out, because my pumps keep the water off it so my lads can dig. In twenty years there's no seam. In thirty there's no town." He nods at her back. "You're carrying a future in a bag past a town that hasn't got one."`,
        `"They're for Vaskor," Oda says. "For the Greying."`,
        `"Thrumhollow's going grey. I'm asking you to plant them here." He rubs his face. "And if you won't, I can't let you through with them. The Dominion inspector rides the noon train. If his men find live root stock going through my town unreported, my contract's dead, and it's striders up the line instead of trains."`,
        `"They'd die here," Oda says. "Your pumps take the water."`,
        `"Then I'd slow the pumps."`,
        `"Would you?"`,
        `Brandt does not answer that. He takes the sledge off his shoulder. "Hand them over, girl, or I'll take them."`,
      ],
      victory: [
        `Brandt ends up sitting on the bridge rail with his sledge in the cut below and his breath whistling. The way south is open. Oda could walk past him. Instead she kneels on the planks, opens the satchel, and takes out a cutting, and holds it out to him.`,
        `"It needs water," she says. "Every day, for years. Your pumps take the water."`,
        `Brandt looks at the green thing in his big coal-grained hand for a long time. "Then I'll have to learn which matters more," he says. "My mother's kept the same window-box alive through every dry summer since the pumps went in. I'll give it to her. She's the stubborn one." He does not thank her. She thinks that is probably right.`,
        `Walking on, Oda turns it over in her mind. She thought soil would be enough. Thrumhollow has soil. What it lacks is water, and the water has not vanished; it has been taken, by people who need it for something else, people with reasons she can understand. She did not expect to understand them.`,
        `At noon the inspector's train comes through, and a Dominion officer at a carriage window sees a Sedgekin girl on the embankment with a satchel that glows in daylight. By evening a wire has gone south: live root stock, on the person of a Sedgekin female, nineteen or twenty, making for the Flats. And on the Rimeglass, Captain Dasha Quill buys news the way other people buy bread.`,
      ],
      defeat: [
        `Brandt's men turn her back at the bridge. The foreman himself walks her to the edge of town and lets her keep the satchel. "Take your sticks home, girl, before the inspector sees them," he says, and he means it kindly. Oda sits by the rails until dark. The moss has gone dry at the edges, so she wets it in a ditch with her cupped hands, one cutting at a time, the way Wynn would. They are all still green. So is she, she supposes. She sleeps a little, and at first light she starts down the line again.`,
      ],
    },
    rimeglass: {
      title: `Chapter Two: Nothing Grows in Salt`,
      intro: [
        `The Rimeglass Flats are white to the edge of the world. They are what is left above a dead root, the Fourth, which died sixty years ago and shattered as it went: salt, and a field of broken teal glass glittering in every direction. Nothing grows here. When Oda steps out onto the salt, the cuttings shiver in their moss. She feels it through the canvas, a small cold tremor, as if they know what is buried beneath them.`,
        `The war lives here. Trench lines cut the salt into pieces, strider tracks cross it, and the kite-borne ships of the sky-guilds drift overhead, watching. Every well belongs to an army or a guild. The inspector's wire has reached every post: live root stock, Sedgekin female. Under the Sovereign's brass decree, living root is the property of the Crown, and any officer may take it.`,
        `Worse, the Gale Exchange has heard. A living cutting would let a sky-guild grow crystal of its own and stop buying from anyone, and Captain Dasha Quill, who holds the only safe crossing of the Flats and sells everyone's secrets to everyone else, has put a price on the satchel. Not on Oda; on the satchel.`,
        `At Thrumhollow Oda learned that soil is not enough; a cutting needs water. Out here there is none, and fifty miles of salt to cross, and the moss drying a little more every hour. She is beginning to understand that carrying seeds and keeping them alive are not the same thing, and that the second is much harder.`,
      ],
      battles: {
        a: [
          `Gale Exchange hired guns ride out from the first water-post with a few Free Gauge deserters who know the trenches, all of them following Captain Quill's posted price. The notice does not mention Oda at all. It describes the satchel: canvas, clay-lined, faintly luminous, payment on delivery to the Halcyon Debt. She has never been worth less to anyone, or the thing on her back worth more.`,
        ],
        d: [
          `Ashen Choir pilgrims are burning the shattered field to pay the debt, and when they see the glow from her satchel their singing stops. To them a living cutting is the debt being born again: a new root, a new crystal, a new hunger. A veiled girl Oda's own age begs her, kindly, to give it to the fire for her own sake. Then the others come forward with torches.`,
        ],
        f: [
          `A Dominion strider crew has the inspector's wire and the Sovereign's decree: all living root stock is Crown property, to be surrendered on demand. The strider comes stalking across the salt with Ashen Choir penitents roped to its legs as spotters, and an officer on the cab rail with a speaking-trumpet, reading out the decree. Oda is not inclined to surrender anything.`,
        ],
        g: [
          `The salt-flat scavengers digging the Fourth Root's bones are Blackwick fences and grey-mere Sedgekin, and three of the Sedgekin are from Wending Mere. Oda knows their faces. Old Barro Fenwick taught her to knot a reed-net. They have dug shards for the fences since the mere died, and they know exactly what a living cutting would fetch. "Imre's girl," Barro says, and will not look at her, and picks up his spade.`,
        ],
        k: [
          `Kitebarrow marines slide down cables out of the low cloud, Quill's own in steam-white coats, with Free Gauge sharpshooters hired for the day. Their orders are to take the satchel intact; the girl is optional. Oda puts the satchel behind her and plants her feet in the salt, the way her mother used to stand in the reeds when the wind came over the mere.`,
        ],
      },
      events: {
        c: {
          title: `Water on the Salt`,
          text: [
            `By the third day the moss in the satchel is dry at the edges, and two of the cuttings have gone dull, the green of a bottle instead of the green of a pool. Oda has rationed her own water until her lips have split. Within a day's walk there are three ways to get more. A Gale Exchange tank-seller has a cart at the crossroads and charges by the cup, at prices meant for armies. A Dominion field hospital stands behind the second trench line, with a full water tank and nobody guarding it but orderlies. And there is her own canteen, nearly empty.`,
            `She sits in the salt and takes the cuttings out one by one to look at them. They are not dead yet. A cutting needs more than soil, Wynn said. Here there is not even soil. Whatever Oda chooses, someone goes thirsty. She has to decide who.`,
          ],
          choices: [
            {
              label: `Pour my own water on the moss`,
              outcomes: [{ kind: 'crystal', n: -3 }, { kind: 'xp', n: 20 }],
              after: [
                `Oda pours her canteen into the satchel to the last drop and walks the next day dizzy, seeing heat-ghosts on the salt. By evening the cuttings have their colour back. She has nothing left to drink but the knowledge that she chose, and she finds it is just enough to walk on.`,
              ],
            },
            {
              label: `Buy water from the tank-seller`,
              outcomes: [{ kind: 'scrip', n: -25 }, { kind: 'crystal', n: 2 }],
              after: [
                `The tank-seller, a cheerful man with brass teeth, fills her canteen and the satchel's clay lining and charges her nearly everything she has. "Market rate," he says. "There's a war on." She drinks slowly, and the cuttings brighten, and she wonders who else on the Flats can afford a cup.`,
              ],
            },
            {
              label: `Drain the field hospital's tank`,
              outcomes: [{ kind: 'crystal', n: 4 }, { kind: 'remove' }],
              after: [
                `She fills everything she has from the hospital tank at night. An orderly with bandaged hands catches her at it and, after a long look at the glowing satchel, lets her go. In the morning she leaves one of the beasts that walked with her from Sedgemere to haul water for the wards. It does not pay. She knows whose water it was.`,
              ],
            },
          ],
        },
        l: {
          title: `The Singer Going Home`,
          text: [
            `Near the crossing Oda shares a fire with an old Sedgekin woman walking north alone. Her name is Sallow. Her bark is threaded with thin teal lines, like cracks in glaze, and her hands shake on the cup. For thirty years she was a Crown singer in Vaskor, she says, singing to the root beneath the Great Crystal every dawn so that it would give more than it wanted to. Last month her voice gave out. They let her go because she was no more use.`,
            `Oda asks about Imre, and Sallow's face changes. She knew her. A strong voice, much in demand. "They don't let the strong ones go," Sallow says. "Once the root knows your voice, they say it won't wake for anyone else. So they keep you." She is going home to a mere in the east, to die where there is water. She looks at the satchel, and then away, carefully, as if she has not seen it.`,
          ],
          choices: [
            {
              label: `Give her a cutting for her mere`,
              outcomes: [{ kind: 'remove' }, { kind: 'crystal', n: 3 }],
              after: [
                `Oda puts a cutting in the old woman's hands and closes the shaking fingers over it. Sallow weeps without a sound. "I woke roots for thirty years," she says. "I never once planted one." She goes north at dawn with it held against her chest, and Oda thinks it is the first cutting she has given to exactly the right person.`,
              ],
            },
            {
              label: `Ask her to teach me the waking song`,
              outcomes: [{ kind: 'xp', n: 20 }, { kind: 'crystal', n: -2 }],
              after: [
                `Sallow does not want to. Then she does, in a cracked whisper, line by line, until Oda has it. Singing it, Oda feels the cold go into her own veins and sees them glow faintly teal at the wrist. It is a song that pulls. She understands, now, a little of what her mother does every morning, and what it costs.`,
              ],
            },
            {
              label: `Pay her for a map of the galleries`,
              outcomes: [{ kind: 'scrip', n: -20 }, { kind: 'order' }],
              after: [
                `Sallow draws the Citadel's lower galleries in the ash with a stick: the singers' stair, the hour the guard changes, the door that sticks. Oda presses scrip on her for the road north, and the old woman takes it because she must. Oda stares at the drawing until she can see it with her eyes shut.`,
              ],
            },
          ],
        },
      },
      camp: [
        `That night Oda wets the moss with what water she has left and sits with the satchel open on her knees, the cuttings glowing up at her like faces. She checks them more often than she eats now. She knows each one by its shape. Somewhere north, she thinks, an old woman in Thrumhollow is watering a window-box, and a foreman is deciding about his pumps. She counts the cuttings, and is surprised to find the number matters less to her than it did.`,
      ],
      boss: [
        `The Halcyon Debt hangs over the crossing like a second moon, and Captain Dasha Quill comes down to the salt by rope ladder, neat in dusk-blue, to look at the girl who has cost her so many marines.`,
        `"You must be the satchel," she says. "I was told there'd be a Sedgekin attached." She crouches on her heels. "Here's an honest offer, and I don't make many. One cutting. Just one. And tomorrow I set you down on the Citadel's front step with the rest of them in your arms. No trenches, no salt, no Marshal's pickets."`,
        `It is a good offer. Oda hates how good it is. "Who would you sell it to?"`,
        `"Whoever pays best. A guild with a furnace, likely. They'd plant it under the stokehold and grow their own crystal." Quill shrugs. "Then they'd drink it dry in ten years. That's what people do, sweetheart."`,
        `"A cutting isn't money," Oda says. "It's a promise somebody has to keep for a hundred years. You'd sell it to someone who won't keep it."`,
        `Quill smiles, and it is not an unkind smile. "Everybody sells promises. I've a hold full of them, and most of them are mine." She stands, and on the ladder above her the marines unsling their rifles.`,
      ],
      victory: [
        `Quill ends up sitting in the salt with her coat torn and her hat rolling away on the wind, laughing in a way that clearly hurts. "You know why I'd have flown you?" she says. "I've flown your kind before." From inside her coat she takes a folded paper and holds it out.`,
        `It is a page from a ship's manifest. Sedgekin singers, carried to Vaskor under Crown contract, twelve to a crossing. Halfway down, in a clerk's neat hand: Imre, of Wending Mere. Contract: indefinite. Delivered by the Halcyon Debt, six years ago this spring.`,
        `"Indefinite means they don't come out," Quill says. "I never asked about the return flights. There aren't any. I find I'm asking myself now, which is very inconvenient. Call it a payment on account." She gets up, limping, and climbs her ladder without looking back.`,
        `Oda walks off the south edge of the Flats with the manifest in her fist, into grass the colour of ash. She thinks about it all the way. Her mother is not working for wages. She is being kept, to sing an old root awake every morning so the Great Crystal can drink. And the Great Crystal is the thing Oda meant to plant beside. Anything that grows at its foot will be drunk, the way the Fourth was drunk, the way Wending Mere was drunk. Soil was never the trouble. It was never even water. It was the drinking, and the people who are made to do it.`,
      ],
      defeat: [
        `The marines take a cutting as toll, wrapped in a handkerchief like a sweet for later, and set Oda down at the north edge of the Flats with a canteen of water, which she suspects was Quill's idea. "Market rate," the captain calls down from the ladder, not unkindly. Oda counts what is left with salt-cracked fingers. Fewer than before, and the crossing still Quill's, and the moss still drying. But they are alive, and so is she, and sooner or later Quill will have to come down that ladder again. She wets them, ties the satchel shut, and walks back out onto the white.`,
      ],
    },
    vaskor: {
      title: `Chapter Three: Hands in the Grey Soil`,
      intro: [
        `This is the Greying, the worst of it, the place her cuttings were meant for. The grass is the colour of ash and breaks like sugar underfoot. The towns stand empty with their doors open. Oda kneels on the first morning and crumbles the soil in her fingers. It is not dead, exactly. It is starved. There is nothing underneath it to drink from any more, because the root below was drunk first.`,
        `Ahead, through the smoke of the ring city, the Great Crystal glows at the heart of Vaskor like a teal sun, and under it lies the old Ninth Root, which the Crown singers wake every dawn. Oda knows now what she did not know at Sedgemere. A cutting planted at the Great Crystal's foot would be drunk within a season, like everything else. The soil is not the trouble. The drinking is. And the drinking is done by singers on indefinite contract, and one of them is her mother.`,
        `The satchel is lighter than when she left. Some of the cuttings are in other people's hands now; she tries not to count. Marshal Ilse Corrow's strider legions ring the Crystal, and the inspector's wire reached the Marshal weeks ago, so she will be expecting a Sedgekin girl with a glowing bag. Oda no longer knows exactly what she will do when she gets there. She knows she is going to find her mother first.`,
      ],
      battles: {
        a: [
          `A Blackwick press gang is loading refugees from the Greying into covered wagons, for work in the tunnels under Vaskor at wages that will never quite pay the debts they signed for. One of them recognises the satchel from Quill's posted price on the Flats. "Two prices for one," he says, grinning. "The girl to the tunnels, the bag to the fences." The refugees watch, too tired to run.`,
        ],
        b: [
          `The Choir of the Hush is walking to Vaskor to burn the Great Crystal, and burning the dead Greying fields as it goes, to make the land pay its last debt. Their Blackwick guides have told them about a girl carrying new roots. To the Choir that is a new hunger, to be burned before it can be born. They come at her singing, the grass flaring white around their feet.`,
        ],
        f: [
          `Lieutenant Senna Kale has the inspector's wire and a Crown order for the seizure of live root stock, and she has come out for it herself. Her casters breathe vapour drawn from the Great Crystal, and frost forms on their sleeves in the noon heat. As they come across the field the cuttings dim in the satchel, as if something were drinking them from a hundred yards away.`,
        ],
        g: [
          `A strider column is marching out to burn a Greying town that has refused to move. Its people have nothing left; they stayed because their dead are buried there. Oda has a cutting in her hand and nowhere yet to plant it. She stands in the road with the townsfolk behind her and her beasts around her, and the first strider does not slow down.`,
        ],
        j: [
          `The Gear Citadel guard holds the door to the lower galleries: Dominion regulars in black and red, and Free Gauge men in union coats under red sashes, signed on because the Dominion pays on time. They are not cruel. They are paid. Behind them is the stair that goes down to the singers, and somewhere at the bottom of it is her mother. Oda has come too far to be turned back by wages.`,
        ],
        l: [
          `The Citadel strider is sung forward. Crown singers ride in a cage on its back, Sedgekin with teal threaded through their bark, and their voices wake the root-fed engine in its belly so that it walks. Oda listens for her mother's voice among them and cannot tell if it is there. She has to fight it anyway, and every blow her beasts land might fall on someone she loves.`,
        ],
      },
      events: {
        c: {
          title: `The Last Green Yard`,
          text: [
            `In a dead town called Hessle, every door open and every well dry, one yard is green. Oda smells it before she sees it: wet earth, the first she has smelled since the Flats. Behind a low wall an old woman named Margery Thorne is watering a square of beans and two apple trees with a tin can. She is Dominion born, a soldier's widow, and when the town went grey nine years ago and everyone left, she stayed. She carries water from a spring three miles off. Twice a day. Nine years.`,
            `She does not ask Oda for anything. She gives her tea and a seat in the shade of the apple trees, and when she sees the satchel she only says, "Ah. Those will want looking after." Oda sits a long time. This is what Wynn meant, she thinks. Not soil, and not only water, but someone who carries the water, twice a day, for nine years, and does not leave.`,
          ],
          choices: [
            {
              label: `Leave a cutting in her keeping`,
              outcomes: [{ kind: 'remove' }, { kind: 'crystal', n: 4 }],
              after: [
                `Margery takes the cutting in her earth-brown hands as if it were an egg, and picks a spot for it at once, by the wall where the morning sun comes. "I'll have to walk a bit further for water," she says, pleased. Oda leaves Hessle with one cutting fewer and the first certainty she has felt since Sedgemere.`,
              ],
            },
            {
              label: `Ask her to come to Vaskor with me`,
              outcomes: [{ kind: 'card', id: 'coil-grove-keeper' }, { kind: 'crystal', n: -2 }],
              after: [
                `It is a terrible thing to ask, and Margery knows it. She looks at her trees a long time. Then she ties on her bonnet. "Those sticks of yours want a keeper, and you've not the patience," she says. They leave the yard behind them, and by the caldera's rim Oda knows that it has already begun to die.`,
              ],
            },
            {
              label: `Stay a day and carry her water`,
              outcomes: [{ kind: 'xp', n: 20 }],
              after: [
                `Oda walks the three miles to the spring and back, twice, with a yoke of cans across her shoulders. By evening her back is on fire and she has spilled a third of it. Margery laughs at her and says she will get the knack in a year or so. Oda goes on in the morning knowing what nine years weighs.`,
              ],
            },
          ],
        },
      },
      camp: [
        `Within sight of the city Oda makes a cold camp and practises what she will say to her mother. Every version begins with "come home", and none of them sound right any more. She opens the satchel. There are fewer cuttings than she left Sedgemere with, and that does not frighten her now; each one missing is in somebody's hands. She reads the last letter once more, then folds it away for good. She does not need to read it again. She knows how tired the root is.`,
      ],
      boss: [
        `Marshal Ilse Corrow waits at the head of the singers' stair in the Great Crystal's light, a leather ledger under her arm and two striders at her back. She looks at the satchel, not at Oda.`,
        `"Live root stock," she says. "Do you know what my Archwright's gardeners could do with those? Graft them to the Ninth Root under us. Fresh glass. It might buy the Crystal two years, perhaps three." She opens the ledger. "I have burned forty-one towns so this city can eat. Three years of bread for forty million people is not a small thing to ask of a girl with a bag."`,
        `"Grafted to that," Oda says, "they'd be drunk in a season. Like everything here. Like my mother."`,
        `The Marshal is quiet. "Your mother."`,
        `"Imre, of Wending Mere. Contract indefinite."`,
        `For a moment Corrow looks very tired. "She has the strongest voice on the stair. The root wakes for her when it won't wake for anyone else. If she stops, the lamps go dim in half the city." She closes the ledger. "I'm sorry. I need her, and I need those."`,
        `"So do I," says Oda.`,
      ],
      victory: [
        `Corrow goes down among her striders, alive, and Oda runs past her and down the stair. At the bottom is a long gallery lit teal from above, and in it forty Sedgekin stand in a ring around a great pale root, singing the waking song into the dark. Oda walks the ring, looking at every face, and the fourth time round she finds her.`,
        `Imre does not know her at first; Oda was thirteen when she left. Then she does, and the song falters in her throat.`,
        `"You stopped writing," Oda says.`,
        `"I couldn't hold the pen," says her mother. "They said the root needed me."`,
        `"It's so tired, Mam. You wrote that."`,
        `Imre looks down at the root under her hands. "I sang it awake every morning," she says. "I thought I was feeding children."`,
        `"You were," says Oda. "Now let it sleep a little."`,
        `Her mother stops singing. Beside her, one by one, the others stop too, until the gallery is silent, and in the silence the old root lets out a long breath, the way a body does when a weight is lifted off it. High above, the Great Crystal dims, and all across the ring city the furnaces cough and run cooler. Vaskor will be colder now, and hungrier, and it will have to learn to live on what the root can spare.`,
        `Oda opens the satchel. She and her mother climb up into the caldera, to the grey soil at the Great Crystal's foot, and they plant the cuttings Oda has left, together, with Imre's hands doing most of it: hands that for six years have only woken roots, planting one. Corrow watches from the stair-head. Then the Marshal unbuckles her canteen and pours it, without a word, over the nearest of them. By morning it has put up a single glass shoot.`,
        `"I'll stay," Imre says. "I've taken from this root for six years. Let me give something back." The other singers say the same. So the seedbed has its keepers, and Oda goes home without her mother after all, and finds she minds less than she ever thought she would. She walks north with an empty satchel, to tell Old Keeper Wynn what she stole and ask for more, and for keepers. On the way she stops at Thrumhollow, where the foreman shuts down his pumps one night in seven, and an old woman's window-box has something in it the green of deep water. A cutting needs more than soil, Wynn said. It needs someone who stays. Oda of the Seedbeds has found the work she is for: finding them.`,
      ],
      defeat: [
        `The striders drive her back up the stair and out through the gate, and Kale's casters follow her a day into the Greying before they let her be. At dawn, lying in the grey grass with the satchel under her cheek, Oda hears it: the waking song, rising faintly out of the city as the singers begin their day, and among the voices one she is almost sure she knows. She is close, closer than she has been in six years. The cuttings are still alive. She wets the moss, gets up, and walks back toward the gate.`,
      ],
    },
    underroot: {
      title: `Chapter Four: The Slip from Thrumhollow`,
      intro: [
        `Thrumhollow has a green window now. Old Agathe Brandt, the foreman's mother, keeps it on the sill of a terrace house above the pump-yard, and the cutting Oda gave her son has grown into a glass sapling as tall as a hand, with three side-shoots, in a box of peat that Agathe waters from the drainage cut every evening. The pumps stop one night in seven. On those nights, Agathe says, you can hear it drink. She lets Oda take three slips from it with a kitchen knife, and wraps them in a dish-rag soaked in her own tea.`,
        `That is where the letter finds her. It comes by the Dominion mail, and it is in her mother's hand: shaky, the letters too large, but hers. Oda reads it standing in the street. The shoot at the Crystal's foot has gone grey. The furnaces of the ring city are roaring again all night, and the Great Crystal is drinking as hard as it ever did, because something far below the city has opened the old deep taps the terms sealed. The singers say it is Lieutenant Kale. Imre is going down after her. Come if you can, the letter says. I would like you to see the heart.`,
        `The heart of the Ninth Root lies at the bottom of galleries the Dominion drained two hundred years ago, and whoever holds it decides how hard the Crystal drinks, or whether anything grows back. Kale has taken the last loyal casters down there, and everyone the terms left with nothing. She believes forty million people will starve under what Oda and her mother did. She may be right. Oda puts the slips in her empty satchel and turns south through the Greying, for the third time. It is a long way. She finds she does not mind it now.`,
      ],
      battles: {
        a: [
          `The gallery mouths under the caldera are held by undercity holdouts: Blackwick drawhouse men whose trade in bled crystal died with the terms, and Dominion pipe-engineers turned out of their posts, keeping the stair for Kale in exchange for the old draw back. One of them sees the dish-rag glow through her satchel. "Living stock," he says, interested. "Kale's not paying us yet. That would."`,
        ],
        c: [
          `Root-wardens of the Ninth hold the second stair, Sedgekin with a nine-spoked wheel on their sleeves, whose families have tended the Great Crystal's taps for twelve generations. Their eldest, Fenna of the Wheel, has heard what Oda carries. "A slip from another root, in our root's heart? We don't graft strangers into the Ninth, girl." Kale has promised them their taps back. They will not let her pass.`,
        ],
        e: [
          `The Choir of the Deep Fire has come down after the opened taps with pitch and lamp-oil, meaning to pour fire down the pipes to the heart and end the debt there. Some of them are Sedgekin from grey meres, in white veils. One is Liss, who raced Oda across the shallows of Wending Mere every summer until the water went. "It's kinder, Oda," she says, and lights her torch.`,
        ],
        g: [
          `Kale's rimeguard hold a hall of frost: her own casters, breathing straight from the opened taps until their veins shine like lamps through their sleeves. The cold comes off them in waves. In Oda's satchel the slips dim and curl, the way the cuttings did on the Flats when the moss dried, and she knows that if she stands here long the cold will drink them too.`,
        ],
        i: [
          `On the black water of the flooded galleries a Gale salvage barge is hauling casks of bled sap up from the taps to sell in the city above, Exchange salvors with Free Gauge hands on the poles. Quill's old notice is pinned to the wheelhouse, curled with damp: the satchel, payment on delivery. The barge captain grins at her across the water. "Price has gone up," he says.`,
        ],
        k: [
          `Something walks in the drowned galleries: a strider that went into the water when the lower levels flooded years ago, raised by the Blackwick, weed-hung and rotten, its furnace re-fired on raw sap straight from the taps. Every step it takes is a drink. Oda watches it come up out of the black water, streaming, and thinks of the grey shoot at the Crystal's foot. She calls her beasts.`,
        ],
        m: [
          `Free Gauge sappers are packing the gallery roof above the taproot with charges, Ashen Choir penitents carrying the powder. Bring the roof down, they say, and the Crystal is cut off from the root forever; let the Dominion learn what starving is. It would bury the heart, and everyone at it, and her mother is at it. Oda walks into their lamplight with her hands open, and then not open.`,
        ],
      },
      events: {
        b: {
          title: `The Grey Shoot`,
          text: [
            `Before the stair, Oda climbs to the Great Crystal's foot to see for herself. The seedbed is where she left it, in the grey soil of the caldera, ringed with stones the singers carried up. The glass shoot that came up the morning after Corrow fell is grey to the root, and the cuttings around it are as dull as bottle-ends. The Crystal above them blazes. Six of the singers who stayed sit round the bed in blankets, cupping their hands over the shoot to keep it warm, the way you would shelter a candle. They have done it in turns for three days.`,
            `Their eldest, a stooped man called Corwen Reedy, tells her that Imre went down the stair three days ago with a lamp and no coat, and would not let anyone go with her. He looks at the satchel. One of those slips, planted here now, might hold until the taps are shut. Or the singers could come down with her, and leave the bed to the cold.`,
          ],
          choices: [
            {
              label: `Plant a slip in the seedbed`,
              outcomes: [{ kind: 'remove' }, { kind: 'crystal', n: 3 }],
              after: [
                `Oda plants a slip beside the grey shoot, and Corwen and the others close their hands over both. "We'll keep it," he says. "You go." She goes down the stair with fewer slips than she came with, and a feeling that is new to her: something behind her, held by other hands.`,
              ],
            },
            {
              label: `Ask the singers to come down with me`,
              outcomes: [{ kind: 'card', id: 'coil-spore-herald' }, { kind: 'crystal', n: -2 }],
              after: [
                `Corwen comes, and two others, coats over their blankets. "Imre would have our hides," he says, "but she'd have yours worse." Behind them the seedbed is left to the wind. Oda does not look back at it, because if she does she will stay.`,
              ],
            },
            {
              label: `Leave them my scrip for coal`,
              outcomes: [{ kind: 'scrip', n: -20 }, { kind: 'crystal', n: 2 }],
              after: [
                `She empties her purse into Corwen's hands for a brazier and a sack of coke from the nearest yard. It is everything Agathe Brandt pressed on her for the road. It may keep the shoot alive three nights more, or it may not. It is the most she can do, and she is learning that the most is sometimes small.`,
              ],
            },
          ],
        },
        l: {
          title: `The Singers in the Rime`,
          text: [
            `Near the heart the gallery walls are white, and in the white there are people. Kale's casters have frozen the singers who would not wake the root at the opened taps: a dozen Sedgekin standing where they were left, rime to the waist, breathing, just. Their eyes follow her lamp. Her mother is not among them; Oda checks every face twice. The youngest is a boy of fourteen with a reed pipe frozen to his lip.`,
            `The ice could be thawed. Her beasts could lie against it, and it would take hours, and every hour the taps stay open the Crystal drinks deeper and her mother, somewhere ahead, stands nearer to Kale. Or she could go on, and come back for them after, if there is an after. A singer at the end of the row, an old woman, moves her lips. Oda leans close. "Go on," the old woman says. "Your mother sang for us."`,
          ],
          choices: [
            {
              label: `Stop and thaw them`,
              outcomes: [{ kind: 'crystal', n: -3 }, { kind: 'card', id: 'coil-bloomcaller' }],
              after: [
                `It takes until her lamp burns low. One by one they come out of the ice, blue and shaking, and the boy with the reed pipe will not leave her side after. "I can play the root asleep," he says. "I know how." Ahead, the taps drink on. Oda tries not to count the hours.`,
              ],
            },
            {
              label: `Go on to my mother`,
              outcomes: [{ kind: 'xp', n: 20 }],
              after: [
                `Oda puts her hand on the old woman's frozen one, then goes on. It is the hardest thing she has done, harder than the theft, harder than the salt. Their eyes follow her lamp to the bend. She promises herself she will come back. She knows now what promises weigh, and makes it anyway.`,
              ],
            },
            {
              label: `Leave a beast to warm them`,
              outcomes: [{ kind: 'remove' }, { kind: 'crystal', n: 2 }],
              after: [
                `She leaves the warmest of her marsh beasts pressed against the ice, its slow breath already misting it, and goes on with fewer beside her. Behind her, far off, she hears the first crack of thaw. It is not a rescue. It is a start, and she is learning that most good things are.`,
              ],
            },
          ],
        },
      },
      camp: [
        `Oda rests in the last dry gallery above the heart, her back to a wall where a dark band shows the waterline of the mere that was here before the city. She takes out her mother's letter. The old one, about the tired root, is folded away for good; this one is new. I would like you to see the heart. She thinks of a girl who climbed a seedbed fence believing seven sticks in a bag could mend a country. That girl was not wrong, exactly. She was only early, and alone.`,
      ],
      boss: [
        `The heart of the Ninth is a column of pale glass as broad as a tower, plunging into the dark, with nine brass tap-wheels driven into it like nails. Four stand open. Around it in the frost a ring of singers is waking the root to the taps with what voices they have left, and at the front of them, rime to the shoulder, stands Imre. Her mouth moves. No sound comes out of it any more. Lieutenant Senna Kale stands beside her with one gloved hand on her shoulder, and the frost spreads from it.`,
        `"The seed-sower," says Kale. "Your mother came down to sing it asleep against my taps. She has the strongest voice on the stair, so I asked her to use it the other way."`,
        `"Let her go."`,
        `"I can't. Your terms give forty million people a hungry winter, and then another. The Marshal signed them because she was tired, and the Citadel because it was frightened. I am neither." Kale holds up her free hand; the fingers are white to the knuckle. "I stopped feeling these on the Flats. I'll freeze the rest for this if I must. So will she. So will you."`,
        `"You'll drink the root dry in eleven years."`,
        `"Eleven harvests. And your answer is a twig in a bag?" Kale looks at the satchel. "I read the inspector's wire, girl. Seven cuttings, to feed a country. How many are left?"`,
        `"Enough," says Oda, who does not know if it is true.`,
        `Kale takes her hand from Imre's shoulder and turns, and the frost turns with her.`,
      ],
      victory: [
        `Kale goes down on one knee in the frost and stays there, breath white, veins dimming. Oda runs past her to her mother. Imre is cold as the glass, rime in her hair, and alive. When Oda puts her arms round her she tries to say her name, and cannot, and laughs instead without a sound, which is worse and better.`,
        `The root-wardens of the nine-spoked wheel have come down behind her, and their eldest, Fenna of the Wheel, stands looking at the four open taps. "Close them," Oda says. Fenna looks at her a long time. Then she puts her own hands to the first wheel, and her people to the others, and one by one the deep taps shut. High above, the furnaces of the ring city cough and run cooler again.`,
        `Oda lays her palm on the heart. It is hollowing; the old root has given too much for too long to grow back by itself. But at the very centre, where the taps never reached, the glass is soft as a cut stem. It could take a graft. Corrow wanted Oda's cuttings grafted here to feed the Crystal. Oda means to graft one here to feed the root.`,
        `"Not a stranger," she tells Fenna. "A slip from Thrumhollow, off a cutting from the Third Root, off the Mother Seedbed at Sedgemere. Kept by a foreman's mother in a window-box, and watered with tea." She cuts into the soft centre with Agathe Brandt's kitchen knife, sets the slip in it, and binds it with her mother's singing-scarf. Nothing happens. Then, slowly, the way a root does everything, the old glass closes round the new.`,
        `"How long?" Kale asks from the floor. "Before it feeds anyone."`,
        `"Fifty years. More."`,
        `"They'll starve."`,
        `"Some, maybe," Oda says. "Fewer than in eleven years, when there's nothing." The Lieutenant has no answer to that. She is shaking with cold. Oda takes off her coat, puts it round her, and leaves it there.`,
        `Fenna kneels by the graft. Her families have kept this root for twelve generations; they will keep this too. Seeds need someone who stays, and this time it is not Oda, and not her mother. Oda takes Imre's arm, and they walk north out of the Greying together, slowly. At Sedgemere Oda tells Old Keeper Wynn what she stole. Wynn hears her out and says, "And?" "And it took," says Oda, and Wynn gives her the seedbed knife. At Wending Mere, where the water has not come back yet and will, if someone waits, Oda of the Seedbeds digs her first bed in the dry shallows, and her mother sits beside it in the dead reeds, humming a song that is not the waking song. Oda set out to bring her mother home. She has.`,
      ],
      defeat: [
        `Kale's rimeguard drive her back up the stair, and the frost follows her into the dry galleries and lies on the floor where she falls. Oda lies there with the satchel under her cheek and listens. Far below, the singers are still waking the root, and in their ring of voices there is a gap where one voice should be: her mother's, which cannot sing any more. The slips are still alive, faintly green in the dark. So is she. She wets the rag from her canteen, gets up, and goes back down the stair.`,
      ],
    },
  },
};
