// Cantor Ebbe's campaign story (spec 21 R-E17): the pilgrimage to burn the Great Crystal, and what it costs the
// people who follow him singing. Told in the past tense, slow, in the cadence of the Debt Hymn.
import type { HeroStory } from '../story';

export const STORY: HeroStory = {
  hero: 'ember-crucible',
  quest: `Cantor Ebbe leads four hundred singing pilgrims to Vaskor to burn the Great Crystal: the last payment on a debt he began himself, forty years ago, when he sold his village's heart crystal to the Dominion for grain.`,
  chapters: {
    // ------------------------------------------------------------------ chapter one
    thrumhollow: {
      title: `Chapter One: The Pilgrim Road`,
      intro: [
        `They left the Hush at first light, four hundred and twelve of them, singing. Cantor Ebbe walked at the front in a veil gone grey at the hem, and he did not sing loudly, because he had never needed to. When he gave them the first line of the Debt Hymn, four hundred voices took it from him and carried it down the burned slope. What was lent is owed. What is owed is burned. What is burned is free.`,
        `Forty years ago Ebbe was the warden of Ostery's Crystal, a stone no taller than a man that kept a village of three hundred warm and lit. In the famine winter the Dominion's buyers came with grain carts, and he sold them the stone, and the village ate. The stone was grafted into the Great Crystal at Vaskor; within ten years the root beneath Ostery died, the grass went grey, and the people he had fed walked away from their houses. He has never told the pilgrims that the debt he preaches began with his own signature. He means to pay it at Vaskor, all at once, by burning the Great Crystal itself.`,
        `Behind him walked the people who believed him: old Brother Amsel, who keeps the hymnal in which every name that walks into the fire is written; weavers with wicker on their backs; novices carrying votive sparks in clay cups; penitents in white with blistered palms. And Linnet, fourteen, from a Greying town called Lessom, who had asked him three times since spring whether she might be the first into the fire at Vaskor. Three times he had smiled and told her to wait. The Choir's own Crystal rode among them in an iron censer on a wicker bier: the one stone they keep, because a fire must have a coal to start from.`,
        `The road runs through Thrumhollow, and Thrumhollow belongs to Foreman Otto Brandt. Every traveller pays his toll, and every Dominion ore train passes his yard untouched; that is his bargain with the empire. A train waits there now, forty wagons of crystal bound for Vaskor's furnaces. Ebbe has told the pilgrims it will be their first payment. He has not told them how many of them it will cost.`,
      ],
      battles: {
        a: [
          `A Free Gauge rail patrol stopped the column at the first signal box, rifles across their chests and a draisine idling on the rails behind them. They had heard what the Choir does to crystal, and the line to Thrumhollow is all the crystal they have. Ebbe asked them, gently, to stand aside. "Not within ten miles of the yard, Cantor," said their sergeant. "Not with four hundred torches." The hymn began again, very soft, and the penitents walked forward into the rifles.`,
        ],
        c: [
          `Where the road skirts the fen, Sedgekin marsh scouts rose out of the reeds, tall and bark-skinned, their spears tipped with green glass. To them crystal is the root's own fruit, and a man who burns it is no better than a man who digs it out. Ebbe told them he had some sympathy with that. Their elder answered that sympathy had never yet put a seed back in the ground, and that Choir fires had scorched three surfacing roots this year alone. Four hundred torches would not cross her fen.`,
        ],
        e: [
          `A Blackwick toll gang had strung a chain across the cutting below Thrumhollow and hung a green lantern from it. They were not Brandt's people; they work the stretch of road where his tolls end, buying the debts of travellers who cannot pay. Their eyes went over the penitents the way a buyer's eyes go over cattle: strong backs, no coin, no one to come looking. They would fetch a fair price in the undercity's labour pits. Ebbe has given his people to the fire. He has never sold one, and he would not begin here.`,
        ],
        g: [
          `Brandt had hired strikebreakers to keep the pits working through the strike, and among the union heavies with their pick handles stood men and women in grey veils: penitents from a hill cloister who had sold themselves to the Foreman's payroll for bread, and called it penance. Ebbe knew two of them by name. He had given one of them her veil himself, nine years ago, and told her the fire would make her free. She would not meet his eyes now. Her orders were to keep pilgrims out of the yard, and she lifted her club.`,
        ],
        k: [
          `The pump-house stands over the deep shafts, its engines hammering, its crystal store behind a riveted door. Without the pumps the mines flood and the lower town drowns within the week. Some of the penitents wanted to burn the store; Ebbe had forbidden it, because the debt is owed by crystal, not by miners' children. The guards and their Gale Exchange hired gunners did not believe a word of it. To them a Choir torch anywhere near the pump-house was the end of Thrumhollow, and they meant to hold the door.`,
        ],
      },
      events: {
        b: {
          title: `The Last of the Stone`,
          text: [
            `At a bend in the road the column came upon a cart with a broken axle and a family sitting in the ditch beside it: a man, a woman, three children wrapped in one coat. They were from a Greying town two valleys over, walking to Thrumhollow to sell the last thing they owned. In the cart, under sacking, lay a basket of crystal chips, teal and cloudy, chipped out of their town's dead heart stone before they left. It would buy them passage on a train and a month of bread.`,
            `The penitents saw the glow under the sacking and went still. Several of them looked at Ebbe. This is what they had walked out of the Hush to do. The woman saw them looking and put her arms around the basket, and the youngest child began to cry, and Linnet, who had been a child in a Greying town herself not long ago, stood very close to Ebbe's elbow and said nothing at all.`,
            `"It is owed," Brother Amsel said quietly, as he had said a thousand times. Ebbe looked at the basket for a long while. He had sold a stone once, to feed a village. He knew exactly what this family was doing, and why.`,
          ],
          choices: [
            {
              label: `Burn it, as the hymn asks`,
              outcomes: [{ kind: 'crystal', n: 3 }, { kind: 'xp', n: 10 }],
              after: [
                `He took the basket from the woman's arms himself, so that no one else would have to, and fed the chips to the censer one handful at a time. The Choir's Crystal drank the fire and burned bright. The family walked on toward Thrumhollow with nothing. Linnet watched them go, then watched Ebbe, and he could not tell which of the two she was learning from.`,
              ],
            },
            {
              label: `Pay them for it, then burn it`,
              outcomes: [{ kind: 'scrip', n: -20 }, { kind: 'card', id: 'ember-kilnhand' }],
              after: [
                `He emptied the alms purse into the man's hands: less than the crystal was worth, more than the Choir could spare. Then he burned the chips. The family's eldest son, sixteen and angry, did not walk on with his parents. He asked for a veil. Ebbe gave him one and wrote his name in his own hand, and felt the weight of it settle.`,
              ],
            },
            {
              label: `Let them keep it and walk on`,
              outcomes: [{ kind: 'remove' }, { kind: 'order' }],
              after: [
                `"Not this one," Ebbe said, and walked on, and the column followed him in an uneasy silence. That night a handful of the strictest penitents left for the Hush, saying the Cantor had gone soft. The father of the family caught up with them at dawn and showed them a goat path around the rail patrol's signal box: a gift for a gift.`,
              ],
            },
          ],
        },
      },
      camp: [
        `They camped on the slag heaps above the town, where the ground hummed with the pumps. Brother Amsel opened the hymnal on his knees and asked, as he asked every night, whether there were names to write. Linnet sat at Ebbe's feet and asked him what his village had been like. "Small," he said. "A chapel, a mill, a stone in the square that glowed in the snow. You could read by it at midnight." She asked what had happened to the stone. He told her it had been taken to Vaskor. That was true, and it was not the whole of the truth, and he lay awake a long time listening to the ground hum.`,
      ],
      boss: [
        `The yard was all lamps and black iron. The ore train stood on the main line, forty wagons heaped with crystal under tarpaulins, the engine already breathing steam. Foreman Otto Brandt stood on its footplate with a lantern in one hand and nothing in the other, and his strikebreakers and his loyal men made a wall along the rails.`,
        `"Cantor," Brandt said. "I've heard you preach. Fine voice. Here's mine. That train leaves at dawn. When it leaves, the Dominion keeps its word: my pumps keep running, my miners get paid, nobody in Thrumhollow drowns or starves this year. You put a light to it and the deal's done. The Marshal sends striders up the line and I bury half my town."`,
        `"And when the root under your seam goes grey, Foreman?" Ebbe asked. "Who keeps their word to Thrumhollow then?"`,
        `"Then I'll be dead, and it'll be somebody else's year." Brandt lifted the lantern. "I've got this one. Toll's two scrip a head. For four hundred, call it nothing. Turn round and it's nothing."`,
        `Linnet stepped out of the column with a lit taper in her hand. Ebbe caught her sleeve without looking at her. "Not yet," he said, and then, to Brandt, as softly as he had ever said anything: "We do not turn round."`,
      ],
      victory: [
        `Brandt went down on the cinders between the rails with his lantern rolling away from him, and his men stood back from the train. The pilgrims came through the gap singing. They pulled the tarpaulins from the wagons, and the crystal caught: not like coal, but like a held breath let go, a white-teal fire that climbed into the night and lit the whole valley. And then, as the Choir has always done, the penitents walked into it.`,
        `Seven of them. Ebbe watched every one. The last was a young woman called Bryn, Linnet's cousin, who had walked beside her all the way from Lessom; Linnet held her hand until the final step and then let go. Amsel wrote seven names in the hymnal, and his hand did not shake, because it never did.`,
        `Brandt sat up against a wagon wheel and watched his bargain burn. "You've killed my town," he said. Not shouting. Too tired to shout. "I am sorry," Ebbe told him, and meant it, and did not stop the fire.`,
        `By morning the Dominion would know. There would be a bounty, and striders on the line, and the road west across the Rimeglass Flats, where Captain Dasha Quill sells the crossing to whoever pays most. Ebbe began the closing verse of the hymn, and the pilgrims sang it back to him, all but one. Linnet stood at the edge of the fire with her face lit white, looking at the place where Bryn had gone, and her eyes were shining. Not with grief. With longing. For the first time in thirty years, Ebbe could not remember the last line of the verse.`,
      ],
      defeat: [
        `Brandt's men drove the column back up the cutting with pick handles and steam hoses, and the pilgrims scattered over the slag in the dark. At dawn Ebbe stood on the hill and watched the ore train pull out of the yard, whole, forty wagons of crystal rolling east toward the furnaces of Vaskor. The penitents bound one another's burns in silence. "The debt keeps, Cantor," Amsel said at last. "It always has." Ebbe nodded. "Then so do we," he said. "We will be on that road again." Linnet was already relighting the tapers.`,
      ],
    },

    // ------------------------------------------------------------------ chapter two
    rimeglass: {
      title: `Chapter Two: The Burning Field`,
      intro: [
        `The Rimeglass Flats lay white to the horizon: salt, and under the salt the shattered body of a root that died a hundred years ago, a field of broken crystal that glittered like frost on a window. The sky-guilds' salvage crews pick it over, shard by shard, and sell what they gather to the Dominion's furnaces. To Ebbe that trade is the hunger's own mouth. On the second day the Choir set the field alight to pay the debt, and it burned the way nothing else burns: low and blue and wide, for miles, and the smoke stood over the Flats like a second sky.`,
        `The pilgrimage was smaller now. Thrumhollow had cost them seven to the fire and more to Brandt's men, and the Dominion's bounty notices had caught up with them on the road: a fine engraving of a man in a veil, and a sum large enough to tempt anyone. Ebbe's voice was still soft. He had begun to notice how quickly they obeyed it.`,
        `Linnet asked him a fourth time, the first night on the salt, with the field burning behind her. He did not answer at all, and she took that for a yes deferred, and went to sit with the weavers. The weavers make the Choir's wicker martyrs, tall figures packed with tinder that walk before the penitents into battle and burn where they fall. Linnet had started to help them. She was good with her hands.`,
        `Between the Choir and the road to Vaskor lies the crossing, and the crossing belongs to Captain Dasha Quill and her airship, the Halcyon Debt. Her salvage crews had been working this field when it caught. She has bought the bounty on Ebbe's head, and she has never in her life let a debt go uncollected.`,
      ],
      battles: {
        a: [
          `The Gale Exchange hired guns came over the salt at a run, salvage-crew muscle in white dusters with rifles bought in Kitebarrow, and with them a knot of Free Gauge men from Thrumhollow who had followed the bounty notice west for their own reasons. The guns wanted the field put out before it reached their barges. The Thrumhollow men wanted the Cantor. Ebbe did not blame either of them, and he did not stop walking.`,
        ],
        d: [
          `A second column of Ashen Choir pilgrims met them at the edge of the burning, from a cloister in the south that has stopped waiting for Vaskor. Last night they burned a salvage camp with the salvagers still inside it, and they sang while they did it. Their deacon called Ebbe soft and slow and old. Ebbe told him the debt is owed by stone, not by the people who dig it, and that a hymn sung over a burning man is not a hymn. The deacon's answer was a torch.`,
        ],
        f: [
          `A Dominion strider crew came hunting the bounty across the salt, the walking engine's cab lit red, and in its shadow marched penitents the Dominion had taken at Thrumhollow, promised their freedom if they fought for it. Some of them believed that promise. Ebbe could see it in the way they held their clubs. He had promised them freedom too, once, in a different shape. Now he had to burn a path through them to reach the engine.`,
        ],
        g: [
          `Salt-flat scavengers were waiting where the fire had not yet reached: Blackwick shard-pickers with acid jars, who sell crystal to anyone, and beside them, strangely, Sedgekin who believe that a dead root's shards, left alone, will one day seed a new one. They agree on nothing else, but they agree that the Choir must not burn this field. For once the Blackwick and the root-singers stood shoulder to shoulder against him.`,
        ],
        k: [
          `Kitebarrow marines slid down the mooring cables from the salvage barges, boots hitting salt, the guild's sky-dusk colours on their sleeves and Free Gauge riggers working the winches above them. The fire was a mile from the barge anchors and moving. The marines did not care about the debt or the hymn or the Cantor's soft voice. They cared that the cables would burn, and the barges would fall, and their families were aboard.`,
        ],
      },
      events: {
        c: {
          title: `The Shard Children`,
          text: [
            `At the unburned edge of the field, where the wind had held the fire back, they found children working: thirty or forty of them, the oldest perhaps twelve, crawling over the salt with sacks and tongs, picking crystal from the cracks. A salvage boss in a white duster sat on a crate under an umbrella and paid them a copper a pound. When they saw the smoke coming they kept working faster.`,
            `"Burn it and they lose the season," the boss said, without getting up. "Leave it and I sell every shard to the Dominion furnaces. Your choice, Cantor. I'm paid either way." The children had stopped to stare at the pilgrims. Several of them were staring at the censer, at the coal in it, the way children stare at a fire in winter.`,
            `Linnet knelt beside a girl of nine and helped her tie her sack. She looked up at Ebbe, waiting, as she always waited now, to see what he would do so that she could do it too.`,
          ],
          choices: [
            {
              label: `Light the field where they stand`,
              outcomes: [{ kind: 'crystal', n: 3 }, { kind: 'xp', n: 10 }],
              after: [
                `The pilgrims set the fire, and the children ran before it, dragging their half-full sacks, and the boss folded his umbrella and swore at them for slowness. The crystal burned blue. The debt was paid a little more. The girl Linnet had helped looked back once from the ridge, and Linnet waved to her, and Ebbe did not.`,
              ],
            },
            {
              label: `Buy the children's season from him`,
              outcomes: [{ kind: 'scrip', n: -25 }, { kind: 'order', id: 'field-surgeons' }],
              after: [
                `Ebbe paid the boss what the children would have earned, and paid it to the children, coin by coin, into their own hands, while the boss protested. Then the Choir burned the field. The pilgrims were hungry for a week, and some grumbled. The children's mothers came out of the salvage camp with salve and clean linen for the penitents' burns.`,
              ],
            },
            {
              label: `Take the ones who would follow`,
              outcomes: [{ kind: 'card', id: 'ember-cinderscamp' }, { kind: 'crystal', n: -2 }],
              after: [
                `A dozen of them wanted to come, and he let them. The weavers gave them small censers to carry, and the children carried them proudly at the head of the column, singing words they did not understand. They burned the field, and the sacks they would not give up went into the fire with it. That night Ebbe watched them sleep around the coal, and for the first time he wondered whose debt he was paying with them.`,
              ],
            },
          ],
        },
        l: {
          title: `The Ones Who Want to Go Home`,
          text: [
            `On the last night before the crossing, eleven pilgrims came to Ebbe's fire together. They were not penitents; they were the cooks and cart-drivers and water-carriers, the ones who walk behind the column and never into the flame. A woman called Hedda spoke for them. Her husband had walked into the burning train at Thrumhollow. Her son had walked into the field on the second day. She had two daughters left, and she wanted to take them home to the Hush before Vaskor took them too.`,
            `"I believe the hymn, Cantor," she said. "I do. I just want my girls to sing it somewhere that isn't on fire." Brother Amsel opened the hymnal and turned it so that Ebbe could see the page. There were a great many names on it now. More than there had been on any pilgrimage he had ever led.`,
            `Behind the eleven, Linnet stood with the weavers, watching. She had never once asked to go home.`,
          ],
          choices: [
            {
              label: `Bless them and give them the alms`,
              outcomes: [{ kind: 'remove' }, { kind: 'scrip', n: -20 }],
              after: [
                `He gave them his blessing and the alms purse, which was nearly everything, and Hedda kissed his hands. They walked away into the dark with a lantern between them, back toward the Hush, and Ebbe stood watching the lantern until it was a star. The column had less to eat, and fewer hands, and was quieter. He did not mind the quiet.`,
              ],
            },
            {
              label: `Ask them to stay for one more fight`,
              outcomes: [{ kind: 'card', id: 'ember-blastminer' }, { kind: 'xp', n: 10 }],
              after: [
                `"One more," he said. "Only across the crossing. Then you may go." They stayed, because he asked, because he always asked softly and they always stayed. Hedda's eldest put on the white of a penitent that same night. Ebbe watched her do it and knew what he had bought, and from whom, and that the price would be paid in fire.`,
              ],
            },
            {
              label: `Tell them the hymn does not need them`,
              outcomes: [{ kind: 'order' }, { kind: 'crystal', n: -2 }],
              after: [
                `"The debt was never theirs to pay," he said, loud enough for the whole camp to hear, and the camp went silent. Some of the penitents looked at him as if he had struck them. Hedda's family left at dawn. Three penitents left with them, and three others, angry, fed the censer so hard it cracked. But Linnet sat by him all that day, frowning, thinking.`,
              ],
            },
          ],
        },
      },
      camp: [
        `They rested in the lee of a salt ridge with the field burning behind them, blue on the underside of the smoke. Linnet brought him tea in a tin cup and sat down to braid wicker. "What did you do," she asked, "before the Choir?" He told her he had kept a stone. "Was it beautiful?" It was, he said. It was the most beautiful thing in the valley. She held up the figure she was weaving, a little wicker martyr with a face of knotted reed. "This one's Bryn," she said. "So she can walk in front of me at Vaskor." He told her it was very fine work, and went to sit alone at the edge of the firelight.`,
      ],
      boss: [
        `The Halcyon Debt hung low over the last ridge of the field, her kite-sails furled, her mooring cables staked into the salt, her guns run out along the rail. Captain Dasha Quill came down the boarding ladder herself, in a coat the colour of dusk, with a speaking-trumpet she did not need once she reached the ground.`,
        `"Cantor Ebbe. Do you know what you've burned this week? Forty thousand scrip of shard. Mine: I bought the salvage rights from the Kitebarrow board in spring. And the Dominion has put a price on your veil that would square two of my creditors at once. So it's you, for the debt you've cost me. There's a sort of poetry in it. You'd know."`,
        `"Everything in this field was owed before you bought it, Captain," Ebbe said. "You sell the hunger its supper."`,
        `"I sell everyone supper. That's what a broker is." She tapped a leather tube on her hip. "Here's a better offer. I have a map that takes your people around the Greying to the north gate of Vaskor in nine days instead of twenty. Best map in Ardenmoor but one, and I keep that one. You come aboard. Your pilgrims walk free, with the map."`,
        `He thought about it. They all saw him think about it. "If I go with you," he said at last, "they will go to Vaskor without me. They will walk into the fire, every one of them, and there will be no one there to tell them to wait." Quill shrugged. "That sounds like your trouble, Cantor, not mine." Behind him, Linnet said, "No," quite clearly, and lit her taper.`,
      ],
      victory: [
        `Quill went down on one knee in the salt, laughing and bleeding, and called up to her ship to cut the cables. The Halcyon Debt lifted with a groan of rope. Before she climbed the ladder she threw the leather tube at Ebbe's feet. "Second-best map," she said. "Don't thank me. I'll put it on your account." Then she was gone into the smoke.`,
        `That night the field burned brightest. Ebbe woke to the sound of a single voice singing, and knew it before he was awake. Linnet was walking toward the fire alone, in the white of a penitent she had sewn herself, carrying the wicker figure she had made of Bryn. He ran. He was sixty-four years old and he had not run in twenty years, and he caught her by the wrist at the edge of the salt, where the heat was already lifting the hair from his arms.`,
        `"You said wait," she said. "I've waited." He heard himself say "No." Not wait. No. He had said the word to no one in thirty years of preaching, and it came out of him like a stone out of the ground.`,
        `He took the wicker figure from her hands and threw it into the fire, and it walked, the way the martyrs walk, three burning steps, and fell. Then he went to the weavers' carts and woke them, and asked them to weave a martyr in the likeness of every pilgrim in the column, and to put each one's name on it. "Let the wicker walk for them," he said. Brother Amsel, standing in his nightshirt with the hymnal under his arm, said quietly, "That is not the hymn, Cantor." Ebbe looked at the fire for a long time. "Then I will write another," he said. "There is one more payment, and it is mine to make."`,
      ],
      defeat: [
        `Quill's marines put out the field with salt-ploughs and grapples, and the Choir was driven back over the ridge with its censer guttering. The bounty went unclaimed only because Linnet and Amsel dragged Ebbe out of the smoke between them, one under each arm. They lay in a salt hollow until dawn, listening to the Halcyon Debt's engines circling overhead. "Next time, Cantor," Quill's voice called down through the trumpet, cheerfully. Ebbe looked at the shards still glittering, unburned, under the grey sky. There would be a next time. The debt does not forget, and neither does he.`,
      ],
    },

    // ------------------------------------------------------------------ chapter three
    vaskor: {
      title: `Chapter Three: The Last Hymn`,
      intro: [
        `Beyond the Flats the Greying began: grass the colour of ash, trees standing dead in their bark, towns with their doors open and nothing inside. The pilgrims walked through it singing, because it was the proof of everything they believed. Ebbe walked through it silent. He knew these roads. Ostery lay a day north of the high road, and he had not been back in forty years.`,
        `The weavers had worked every night since the burning field, and now the martyrs walked with the column: three hundred wicker figures on poles and wheels, each with a name burned into its breast, each the height of the pilgrim whose name it carried. The penitents did not understand them yet. Some resented them. Ebbe had told them only that at Vaskor the wicker would go first. He had not yet told them the rest: that no living pilgrim would walk into the fire at Vaskor at all, except one.`,
        `Brother Amsel knew. He had known since the salt, and he had left the last pages of the hymnal blank without being asked. Linnet suspected. She walked beside Ebbe now instead of behind him, and watched him the way he had once watched the Ostery stone in a snowstorm, as if it might go out.`,
        `Ahead, at the bottom of its caldera, lay Vaskor: smokestacks in rings, the Gear Citadel with its brass wheel, and at the heart of it all the Great Crystal, so bright that its light stood up into the clouds. Marshal Ilse Corrow and her strider legions ring it, and they know the Choir is coming. Somewhere in that light is a stone that once stood in a village square. Ebbe sold it. He means to set it free.`,
      ],
      battles: {
        a: [
          `In the refugee camps below Vaskor's walls a Blackwick press gang was working the crowds, buying the debts of Greying families and marching the debtors down into the undercity in chains. When they saw a column of pilgrims with no coin and a bounty on their leader, they saw the best night's trade of the year. Ebbe walked between them and a family they had already roped, and asked them, softly, to let go of the rope.`,
        ],
        b: [
          `The Choir of the Hush had come to Vaskor ahead of him, through tunnels the Blackwick sold them, with Blackwick guides at their backs. Precentor Dunmore led them, Ebbe's oldest friend in the faith, and they had heard what the Cantor meant to do: walk into the Great Crystal alone and forbid the faithful their fire. They called it theft. They meant to walk into the fire whether he wished it or not, and they would not let him stand in the way of their payment.`,
        ],
        f: [
          `Lieutenant Senna Kale's casters held the inner causeway, with Gale Exchange gunners on the rooftops above, and the air around them was so cold that frost crept across the stones toward the pilgrims' feet. Kale herself stood at their head, her breath white, her veins lit faint teal under her skin. "The Marshal sends her regards, Cantor," she said. "And asks that you come no further." Fire against frost: the oldest argument there is.`,
        ],
        g: [
          `A strider column came down the ring road in step, a dozen walking engines in black iron and red lacquer, their cabs lit, their guns lowering. They had orders to clear the road to the Great Crystal of every pilgrim on it, and the striders do not argue and do not hesitate. Ebbe sent the wicker martyrs forward first, as he had promised, and listened to the engines crush them, and kept his people back.`,
        ],
        j: [
          `At the foot of the Gear Citadel the guard stood ready: Dominion regulars in brass and black, and with them Free Gauge engineers who keep the Citadel's great lifts and valves running for Dominion wages, the way Thrumhollow keeps its pumps. They had heard about the train. Some of them were from Thrumhollow. They had no love for the Dominion, and less for the man who had burned their town's bargain.`,
        ],
        l: [
          `The Citadel strider stood over the last gate, three times the height of any other engine, and around its feet stood Sedgekin root-singers in iron collars: captives the Dominion keeps at Vaskor to coax the dying root beneath the Great Crystal into giving a little more each year. They sang as the strider moved. Ebbe heard in their song the same thing he heard in his own, and could not stop to answer it.`,
        ],
      },
      events: {
        c: {
          title: `Ostery`,
          text: [
            `He went north alone at first, and then not alone, because Linnet followed him and Amsel followed her. Ostery was smaller than he remembered and greyer than he had imagined: the chapel roof fallen in, the mill wheel rusted fast, the square empty except for a stone plinth with four iron clamps still bolted to it, open, holding nothing.`,
            `In the last house with a chimney still smoking lived an old woman called Mardi Coyle, who had been the miller's daughter when Ebbe was the young warden. She came out onto her step with a blanket round her shoulders and looked at him for a long time. "Warden Ebbe," she said. "You sold our stone." She did not say it angrily. She said it the way a person states the weather.`,
            `Linnet looked from one of them to the other. Amsel looked at the ground. Mardi had a garden of grey cabbages that would not grow and a stove that burned the chapel's old pews, and she had stayed, she said, because somebody ought to remember what the square had looked like at night.`,
          ],
          choices: [
            {
              label: `Kneel and ask her pardon`,
              outcomes: [{ kind: 'xp', n: 20 }, { kind: 'crystal', n: 2 }],
              after: [
                `He knelt on her step in the grey mud. Mardi shook her head. "I'm not the one you owe, Warden. I ate the grain, same as everyone." She gave him a coal from her stove, the last fire in Ostery, wrapped in a rag, and he carried it back and fed it to the censer. Linnet said nothing the whole road back.`,
              ],
            },
            {
              label: `Bring her with the pilgrims`,
              outcomes: [{ kind: 'card', id: 'ember-scrapreclaimer' }, { kind: 'scrip', n: -15 }],
              after: [
                `He asked her to come and see the stone set free, and to his surprise she came, on a cart he had to buy from a scavenger at a robber's price. She rode at the back of the column, gathering the ash of the burned martyrs in a bag, saying that someone should keep a little of what was paid. The pilgrims called her Mother Ostery.`,
              ],
            },
            {
              label: `Leave her the column's winter stores`,
              outcomes: [{ kind: 'scrip', n: -25 }, { kind: 'order', id: 'iron-discipline' }],
              after: [
                `He left her the flour and the lamp oil and the good blankets, everything the column had saved against the cold, and the pilgrims went on short rations without complaint because he asked it. Mardi stood on her step and watched them go. "Forty years late," she called after him. "But it's flour." The fasting made the penitents hard and quiet.`,
              ],
            },
          ],
        },
      },
      camp: [
        `They rested in a dead orchard within sight of the city's glow. Amsel sat with the hymnal open on his knees, turning the pages slowly, his lips moving. "One thousand two hundred and six," he said at last. "Since the first year." He turned to the blank pages at the back and smoothed them flat. "I left these," he said, "for whoever needs them." Ebbe asked him how many. "One," said Amsel. "I only need to write one more. I would like it to be the last name in the book, Cantor, if it can be done." Ebbe took the old man's hand and held it, and they sat together until the orchard went dark.`,
      ],
      boss: [
        `The Marshal was waiting for him at the last gate, sitting on the step of her own strider with a ledger open on her knee, as if she had been reading to pass the time. Behind her, beyond the gate, the Great Crystal filled half the sky with teal light. Ebbe stopped ten paces from her, with the hymnal under his arm, and the pilgrims stopped behind him.`,
        `"Cantor," said Marshal Ilse Corrow. "I've read your sermons. You say crystal is a debt. You're right. I am the one who pays it: forty million mouths, every winter, and that stone behind me is the only thing between them and the graves." She turned a page. "This is every town I have burned to keep it lit. Lessom is in here. Fourth of Harvestmonth, two years ago. It rose, and I put it down." She did not look at Linnet. She did not need to; she had seen the girl flinch.`,
        `"I have a book too," said Ebbe, and held up the hymnal. "One thousand two hundred and six. Mine walked into the fire singing. Yours did not get the choice. I do not know which of us sleeps worse, Marshal." Then, in front of all of them, he said the thing he had never told the pilgrims. "There is a stone in your Crystal that stood in a village called Ostery. I sold it to you, for nine carts of grain. Every name in this book began with mine."`,
        `Linnet made a small sound behind him. Corrow closed her ledger. "If you burn it, Cantor, every one of yours burns with it and forty million of mine go hungry." "No," he said gently. "Not today. Today, none of them burn but me." The Marshal stood, and climbed into her strider.`,
      ],
      victory: [
        `Corrow's strider went down on its knees in the gateway with steam pouring from its joints, and the Marshal climbed out of the cab and sat on the stones with her ledger in her lap and did not try to stop him. The gate stood open. The Great Crystal's light poured through it, so bright that the pilgrims' veils glowed, and every voice left in the column began the Debt Hymn and moved forward as one.`,
        `At the threshold Ebbe turned and raised his hand. "Stop singing," he said. He had never said it before. The hymn faltered, and broke, and for the first time in forty years the Ashen Choir was silent. In the silence he could hear the Great Crystal humming, like the ground at Thrumhollow, like a held breath.`,
        `He gave the hymnal to Linnet. "Write one more name," he said. "Then close it, and do not open it again. Take them home. Plant something at the Hush. It is only ash; things grow in ash." She was crying. She did not argue. That was how he knew she had understood.`,
        `The weavers carried the martyrs in first, three hundred wicker pilgrims with their names on their breasts, and stood them in rows around the Great Crystal's roots. Then Ebbe took the coal from the Choir's censer in his bare hand and walked in among them, singing. He sang alone. It was a new hymn, and no one had heard it before, and no one has sung it since. What was lent is owed. What is owed is paid. Go home.`,
        `The fire took the wicker, and the wicker took the grafts, and the old graft-lines in the Great Crystal, where stones from a hundred villages had been fused into one, split open one by one with a sound like river ice in spring. The chamber floor split with them, along the oldest graft of all, and the fire, and the Cantor in the middle of it, went down into the dark beneath the Great Crystal. When the light settled, a third of the Great Crystal had gone dark. It still shone. It still fed Vaskor, but less, and it drank less, and under the Greying the Underroot began, very slowly, to fill.`,
        `There will be a hard winter in the ring city, and Corrow will spend it keeping forty million people alive on two thirds of a stone. She wrote one more line in her ledger that night, below the towns: not a town, but a name. Linnet wrote the same name in the hymnal, the last line on the last page, and closed it, and led the Choir home singing nothing at all. Far below the ring city, in drained galleries where no one had walked for two hundred years, something small was still burning.`,
      ],
      defeat: [
        `Corrow's striders drove the column back into the Greying, and the pilgrims scattered among the dead orchards with the wicker martyrs burning behind them where they fell. Linnet found Ebbe on his knees in the ash with his hands blistered and dragged him up by the collar. "You said none of us," she told him fiercely. "So get up. You can't leave us to do it ourselves." Behind them the Great Crystal shone on, untouched, drinking. Ebbe looked at it for a long while, then at the girl. "No," he agreed. "I cannot." He got up.`,
      ],
    },
    // ------------------------------------------------------------------ chapter four
    underroot: {
      title: `Chapter Four: The Coal in the Dark`,
      intro: [
        `He woke in the dark with the coal still in his fist. Above him, very far up, a crack of teal light showed where the chamber floor had split; around him lay rubble, shards of dead graft-crystal, and the dry bones of galleries the Dominion drained two hundred years ago. His veil was gone. His hands were burned to the wrist. He was alive. He had written himself into the hymnal as its last name, and the book was closed, and he was still breathing, and he did not know what a man does after his last hymn.`,
        `Linnet found him on the third day. She had taken the Choir out through the city gates and put it in Brother Amsel's hands, and then she had come back alone, down a Blackwick stair, with a lamp and the hymnal and a handful of weavers who came because she asked them to. "I'm sorry," she said, kneeling beside him. "I asked them softly. I learned that from you."`,
        `She told him what the light above had cost. Vaskor was living on two thirds of a stone. The outer rings had banked their furnaces; the undercity's heat pipes ran cold; there were bread queues at the Gear Citadel and frost inside the undercity's windows. The Marshal had accepted it and was keeping forty million people alive, barely, the way she had promised. Lieutenant Senna Kale had not accepted it. She had taken the last loyal casters, and every holdout who had lost something by the burning, down to the heart of the Ninth Root, the taproot the Great Crystal drinks from, to open the deep taps by her own hand.`,
        `"If she opens them," Linnet said, "it drinks the way it did. Everything you paid comes undone." Ebbe looked up at the crack of light for a long while. He could climb toward it, and let this be someone else's year. Instead he got to his feet, with the coal in his ruined hand, and turned down the gallery. He had told twelve hundred people that the fire would make them free. He owed it to every one of them to see what freedom cost at the bottom.`,
      ],
      battles: {
        a: [
          `The upper galleries belonged to the undercity holdouts now: Blackwick fences and Dominion deserters who had moved down into the warm rock when the heat pipes failed, and were selling the warmth by the hour to anyone who could pay. They saw an old man in a scorched shirt carrying a live coal through the dark, and every one of them knew what a coal was worth this winter. "Hand it over, grandfather," one said, almost kindly. Ebbe closed his hand.`,
        ],
        c: [
          `Root-wardens of the Ninth stood across the gallery where the green glass of the root first showed through the rock: Sedgekin, tall and silent, who had come down from Sedgemere to keep watch over the dying heart. They smelled the smoke on him before they saw him. To them the man who burned the Great Crystal was the last thing that should come near the taproot, and they were right to think so. Ebbe did not try to explain. He had lost the right.`,
        ],
        e: [
          `The Choir of the Deep Fire found him in a flooded hall: a cell of penitents who had heard that the Cantor burned the Great Crystal and believed the work was not finished. With them walked Sedgekin who say a dying root should be burned clean, as a mercy. They knelt when they saw him, and then rose with their torches lit. "Lead us to the heart, Cantor," their deacon said. "One more payment." It was his own sermon, and he had to fight it.`,
        ],
        g: [
          `Kale's rimeguard held the long stair down, Dominion casters in grey with frost on their collars, Gale Exchange gunners hired with the last of the Citadel's silver at their backs. The walls around them were white with rime, and snow fell from the roof of the gallery where their breath had frozen into the air. Ebbe's coal hissed in it. They had been told what he was: the man who took the bread out of forty million mouths.`,
        ],
        i: [
          `A Gale salvage barge lay at anchor on the black lake that fills the old pump galleries, lamps strung along its rail, Free Gauge winchmen hauling crates of dead graft-shard up out of the rubble that fell with him. The crystal he had burned was still worth money to somebody. The crew had heard there was an old man down here with a fire in his hand, and they wanted the lake clear of fire, and of him.`,
        ],
        k: [
          `The drowned strider stood up to its hips in the flooded gallery, the same engine that had gone down on its knees in the gateway above, and then through the split floor after him. Blackwick strippers had got its engine running again, crudely, and they had painted a green lantern on its cab. It did not walk so much as wade. Where its searchlight found him the water steamed around his coal.`,
        ],
        m: [
          `Free Gauge sappers were laying charges in the last gallery above the heart, with Choir penitents carrying the powder kegs for them, singing. Thrumhollow men, some of them: they meant to bring the roof down on Kale and her taps for good, and they did not care what else lay under it. Ebbe could hear the heart below, humming, faint, like the ground at Thrumhollow. A collapse would kill it, and the Underroot with it. He told them so. They lit the first fuse.`,
        ],
      },
      events: {
        b: {
          title: `The Cold Rows`,
          text: [
            `In a gallery where the rock was still faintly warm, the undercity had come down to live. Families lay in rows on blankets along the walls, wrapped in everything they owned, their lamps turned low to save oil. There was no fire anywhere. Nobody in Vaskor could spare the crystal to make one now.`,
            `A man got up as Ebbe passed with the coal, and stood in his way. In his arms was a girl of five or six with white patches on her cheeks where the cold had bitten. "I know you," the man said. "I saw you go into the light. My street's pipes went cold the same night. You did this." He did not shout. He held the girl out a little, so the Cantor could see her face. "Give her the fire. You owe her that much."`,
            `Linnet looked at Ebbe. The weavers looked at the coal. It was the last of the Choir's fire, the one stone they had kept, and the deep galleries below were colder than this.`,
          ],
          choices: [
            {
              label: `Give the girl the coal's warmth tonight`,
              outcomes: [{ kind: 'crystal', n: -3 }, { kind: 'xp', n: 15 }],
              after: [
                `He sat down among them and opened his hand, and the families crept close, and the coal burned down to a dull red between them through the night. By morning the white patches on the girl's cheeks had gone pink. The man did not thank him. Ebbe found he did not need him to.`,
              ],
            },
            {
              label: `Pay the stair-keepers to take them up`,
              outcomes: [{ kind: 'scrip', n: -25 }, { kind: 'order', id: 'second-wind' }],
              after: [
                `He gave Linnet every coin the weavers had, and she went up the Blackwick stair with the families behind her and bought them a night in the warm halls under the Citadel's furnaces. It took her a day to come back down. When she did, she said the girl had asked who the old man with the burned hands was. "I told her a cantor," Linnet said.`,
              ],
            },
            {
              label: `Tell him it was owed, and walk on`,
              outcomes: [{ kind: 'xp', n: 10 }, { kind: 'remove' }],
              after: [
                `"It was owed," Ebbe said gently, "and I would pay it again." The man looked at him as if he were something on the floor of a mine. Ebbe walked on. One of the weavers did not follow. She stayed behind with the family and wrapped the girl in her own coat, and Ebbe did not call her back.`,
              ],
            },
          ],
        },
        l: {
          title: `The Girl in the Ice`,
          text: [
            `Below the drowned galleries they came on the first of Kale's taps: a brass valve the size of a cartwheel bolted into the green glass of the root, half turned. Frozen to it, up to her waist in clear ice, was a caster in Dominion grey. She was perhaps seventeen. She was alive, and singing, very quietly, a Dominion marching song, to keep herself awake.`,
            `"Don't," she said, when she saw the coal. "I volunteered. The Lieutenant needs this tap held open until the deep ones turn. If I let go it closes." Her lips were blue. Her veins glowed faint teal under the skin of her throat. "Forty million," she said. "That's worth one of me. You of all people know that."`,
            `Linnet made a small sound. Ebbe stood in front of the girl in the ice for a long time. He had heard those words before, in his own voice, from four hundred throats. He had never once, in forty years, tried to talk anyone out of them.`,
          ],
          choices: [
            {
              label: `Burn her free against her will`,
              outcomes: [{ kind: 'crystal', n: -3 }, { kind: 'card', id: 'prism-chorus-warden' }],
              after: [
                `He pressed the coal to the ice and held it there with his burned hand until the ice gave and the girl fell forward into his arms, sobbing with fury and cold. The tap groaned shut. She would not speak to him all that day. By nightfall she was walking beside Linnet, and when the rimeguard came she raised her hands for them.`,
              ],
            },
            {
              label: `Ask her what she wants to be free of`,
              outcomes: [{ kind: 'fitting' }, { kind: 'xp', n: 15 }],
              after: [
                `He sat down on the ice and asked her about her home, and her mother, and the song. It took the whole night. Near dawn she said she did not want to die in a hole for a Lieutenant who would not learn her name. She let go of the valve herself. It closed. He thawed her out slowly, and she thanked him.`,
              ],
            },
            {
              label: `Leave her to the choice she made`,
              outcomes: [{ kind: 'order' }, { kind: 'crystal', n: 2 }],
              after: [
                `"It is your fire," he said at last, "and not mine to put out." He bowed to her, the way he had once bowed to every penitent who walked past him into the flame, and went on down. Behind him she was still singing. Linnet did not speak to him until the next stair, and then only to ask if he had ever been sure.`,
              ],
            },
          ],
        },
      },
      camp: [
        `They rested in a dry gallery where the root's glass ran across the ceiling like a vein, faintly green. Linnet sat with the hymnal on her knees, closed, her hand flat on the cover. "Your name's the last one in it," she said. "Should I cross it out?" Ebbe thought about the man who had sold a stone for nine carts of grain, and walked into a fire to pay for it. "No," he said. "Leave it. That man did burn. He is paid." He held his ruined hands near the coal. "I do not yet know who this one is."`,
      ],
      boss: [
        `The heart of the Ninth Root filled a cavern the size of the Gear Citadel: a single trunk of green glass as thick as a tower, rising out of the dark and vanishing into the rock above, toward the Great Crystal. It still glowed, faintly, the way a coal glows when it is nearly out. Brass taps had been bolted into it all the way round, and at every tap stood a caster with frost to the elbows. Snow fell through the cavern from nowhere, softly. At the great wheel at the centre stood Lieutenant Senna Kale, both hands on the iron, ice climbing her arms to the shoulder.`,
        `"Cantor," she said, without turning. "I saw you burn. I thought it would be the last I saw of you." Her voice was perfectly calm. "You took a third of the bread of forty million people and called it a hymn. I am putting it back. When this wheel turns, the deep taps open, and the Great Crystal drinks the way it did, and nobody starves this winter."`,
        `"And the wheel will take the warmth out of you while it turns," Ebbe said. "And out of every one of them." "Yes," said Kale. "I asked for volunteers. They came." She looked at him then, at last, over her frozen shoulder. "You of all men should understand."`,
        `"I understand it better than anyone alive," Ebbe said softly. "I have watched twelve hundred people walk into the fire for a thing they believed. I sang while they did it. I will not stand here and watch you walk into the ice." Kale almost smiled. "You don't get to stop being a preacher just because you've changed your sermon, Cantor." She lifted one hand from the wheel, and the snow began to fall harder.`,
      ],
      victory: [
        `Kale's rimeguard broke, and her casters let go of their taps one by one and fell to their knees in the snow, and the Lieutenant herself went down against the great wheel with her hands still on it. She would not let go. The ice had her to the shoulders now, and it was still climbing, and the wheel was still turning, a finger's width at a time, drinking her.`,
        `Ebbe knelt and put his burned hands over hers on the iron, with the coal pressed between them. "You do not have to be the one who pays," he said. He had never said those words to anyone. He said them to her now, over and over, softly, the way he had once sung the Debt Hymn, until the ice around her fingers began to soften and run. At last she let go. The wheel stopped. The deep taps stayed shut.`,
        `Then he was alone with the heart, and the coal, and the last temptation of a man who had spent his life burning things. He could see exactly how to do it. One coal, pressed into the green glass where the frost had cracked it, and the heart of the Ninth Root would burn; the Great Crystal would starve to nothing; the debt would be paid to the last grain. And forty million people would pay it for him. "No," he said, to the heart, to himself. "Nothing more is owed." He set the coal down on the stone at the root's foot, and opened his hand, and let it go out. For the first time in forty years the Ashen Choir had no fire anywhere in the world.`,
        `In the dark, where the frost had cracked the root's flank, something showed: a thread of new glass, green, no longer than a finger, growing. The root-wardens of the Ninth came out of the shadows to see it, and one of them broke it gently free and put it in his burned hand. "For the one you sold," she said.`,
        `He walked home. It took him most of the spring, with Linnet beside him and the weavers behind. Ostery was as grey as ever, and the plinth in the square still had its four iron clamps, open, holding nothing. He set the green thread in them, and closed them, and sat down beside it. It will take a hundred years to grow a stone that glows in the snow. He will not see it. He waters it every morning anyway.`,
        `Linnet took the hymnal back to the Hush, closed, and it stays closed. They say that where the ash is deepest, the first green came up that spring, and that the children there are taught one hymn, which they are told never to sing near a fire. It has only three lines, and the old man in Ostery who wrote it does not sing at all now. What was lent is owed. What is owed is paid. He is home.`,
      ],
      defeat: [
        `The snow came down so thick that Ebbe could not see his own hands, and the rimeguard drove the weavers back up the stair with frost on their eyelashes. The coal in his fist shrank to a single red point. Somewhere below, the great wheel was still turning. Linnet found him by that point of light, half buried in rime, and breathed on the coal until it caught again. "Not here," she said, through chattering teeth. "You don't get to stop here, either." Above them the cold crept up the stairs. Below them the heart was still faintly green. They will come back down.`,
      ],
    },
  },
};
