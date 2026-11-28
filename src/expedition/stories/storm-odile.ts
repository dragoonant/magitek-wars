// Loftkeeper Hettie Calloway's campaign (spec 21 R-E17): nine fliers lost on the Vaskor run, and the keeper who sent them.
import type { HeroStory } from '../story';

export const STORY: HeroStory = {
  hero: 'storm-odile',
  quest: `Nine of Loftkeeper Hettie Calloway's young fliers have vanished on the Vaskor run, her granddaughter Bea the last of them. Hettie signed the contract that sent them, so at sixty-three she is flying after them herself.`,
  chapters: {
    thrumhollow: {
      title: `Chapter One: Empty Perches`,
      intro: [
        `Scald Hill had been smouldering for fifty years. It was an old slag heap at the head of the Thrumhollow line, and the fire deep inside it breathed warm air out of every crack, so that a kite launched from its crown climbed as if a hand were lifting it. Hettie Calloway had kept the lofts there for forty of those years. She took the miners' children nobody else had a use for and taught them to fly instead of going down the pit: first on a tether, then free.`,
        `Every flier had a hook for their kite in the long loft and their name chalked on the beam above it. This season nine hooks hung empty. All nine had gone out on the Vaskor run, carrying the union post to the ring city: Otto Brandt's letters, which kept his deal with the Dominion alive, and the letters of families with sons in Vaskor's foundries. The contract had paid for the winter's coal. Hettie had signed it at Otto's kitchen table.`,
        `Dov Pruett went first, in the spring, and did not come back. Then the Moss twins. Then five more. Three weeks ago her granddaughter Bea, seventeen and the best natural flier Hettie had ever seen, whom she had forbidden outright to fly the run, took a kite down in the night and went after them. She left a note on the loft table. "Somebody has to look, Gran. You'd only have said no."`,
        `Hettie's knees were bad and she needed a lamp to read by. She was also still the best flier on Scald Hill. She took down the big grey kite she had flown since before Bea's mother was born and went down the line to Thrumhollow to ask Otto what he knew. If she had to, she would fly the whole run herself.`,
        `Thrumhollow was not waiting for her. Speaker Ulla of the Ninth Root had come up out of Sedgemere to sit beneath the pump-house, and she said she would drown the mine. The miners had walked out. Half the fliers on Scald Hill had parents in those galleries. Hettie meant to find nine children. She did not mean to step over three hundred more to do it.`,
      ],
      battles: {
        a: [
          `Otto had closed the line into town, and the Free Gauge rail patrol at the Scald Hill junction had orders to turn everyone back. The lad with the lamp was Nat Hollis, whom Hettie had taught on a tether at nine. She would not be turned back by boys she had taught to tie a knot, so she went through them: hard, and nobody badly hurt.`,
        ],
        c: [
          `Where the line ran along the marsh, Sedgekin marsh scouts rose out of the reeds. One carried a kite spar across his back, painted in the blue and rust of the Calloway lofts. They had found it in the mere and would not say where, not to a woman from the town whose pumps were killing their root. Hettie wanted that spar, and the words that went with it.`,
        ],
        e: [
          `At the Drover's Bridge a Blackwick toll gang had hung its green lantern, and beside it, for sale, a kite. It was one of hers; she knew her own stitching on the seams. The fence had bought it off a Gale Exchange deckhand on the Flats and would sell it back for everything she carried. Hettie meant to take the kite and the deckhand's name, and pay for neither.`,
        ],
        g: [
          `On the yard road, Otto's union strikebreakers were driving the striking families back to the shafts: rail toughs, and Ashen Choir penitents hired out of the Hush for bread. Among the strikers stood Ivy Moss, mother of the twins, with a shovel in her hands. Hettie put her grey kite down on the cobbles between the two lines and told the strikebreakers to go home. They did not.`,
        ],
        k: [
          `The pump-house guards held the doors, union armbands beside the white and brass of the Gale Exchange shareholders who owned half the pumps. Nobody was to go down while the Speaker sat below. But if the marsh came up through those galleries it came up through the low town, where half Hettie's fliers were born, and she was going down to stop it.`,
        ],
      },
      events: {
        b: {
          title: `Marta Pruett`,
          text: [
            `Marta Pruett was waiting at the halfway halt, as if she had known Hettie would come this way, and perhaps she had. Dov's mother had not been up to Scald Hill since the spring. She stood on the platform in her good coat with her younger boy beside her: Sam, eleven, two summers on the tether and already too bold by half.`,
            `"Nobody went after Dov," Marta said. "Not you, not Brandt, not the union. Nine children before anyone so much as looked. You signed for that run, Hettie. I saw the contract on Otto's table."`,
            `Sam said nothing, but he had his own kite rolled under his arm, and he was looking at Hettie's grey one the way all of them looked at it at eleven. He was light. He could fly ahead and see what she could not. Marta's hand was tight on his shoulder, and her eyes were on Hettie, waiting.`,
          ],
          choices: [
            {
              label: `Take Sam as your forward eye`,
              outcomes: [{ kind: 'card', id: 'storm-wingcadet' }, { kind: 'crystal', n: -2 }],
              after: [
                `Marta let go of his shoulder. She did not say anything; she did not need to. Hettie took the boy down the line with her, one more child on the Vaskor run because of her, and carried his mother's look the whole way. Every time Sam came back grinning from a bend, she breathed out.`,
              ],
            },
            {
              label: `Promise Marta you'll bring Dov home`,
              outcomes: [{ kind: 'xp', n: 20 }],
              after: [
                `"I'll bring him home," Hettie said. Marta looked at her for a long moment, then nodded once, as if she had been handed something heavy to hold. Hettie walked on alone. In forty years she had never made a flier a promise she could not keep, and she did not know yet whether she had just broken that rule.`,
              ],
            },
            {
              label: `Give Marta the contract money`,
              outcomes: [{ kind: 'scrip', n: -20 }, { kind: 'order', id: 'second-wind' }],
              after: [
                `She took out the purse, what was left of the Vaskor run money, and put it in Marta's hand. "It was never mine," she said. Marta weighed it and did not thank her, and did not throw it back either. Hettie went on lighter by the purse, and lighter, a little, by something else.`,
              ],
            },
          ],
        },
      },
      camp: [
        `That night she slept in the union loft-post on top of the headframe, where the Vaskor run's fliers took on their satchels. The walls were covered in their marks. Bea's initials were there, from the summer she was twelve. Hettie remembered her first tether lesson, at six, on the crown of Scald Hill: how Bea had flown to the end of the line in one long pull, then turned and shouted down, "Cut it, Gran! Cut it!" Hettie never had, not that day and not for years after. It was always too soon. She lay awake under Bea's initials and wondered, for the first time, whether it had been.`,
      ],
      boss: [
        `The deepest gallery under the pump-house was ankle-deep in black water, and the pump rods rose and fell overhead like the breathing of something asleep. Before the old flood adit, on a rusted sluice wheel, sat Speaker Ulla of the Ninth Root. Her people had been cutting the adit's seal for three days.`,
        `"Loftkeeper," Ulla said. "I know your kites. They cross my marsh at dusk like herons."`,
        `"Then you know where my fliers are."`,
        `"Three of your kites came down in the mere this summer. The children were not in them. The harnesses were cut with a blade, not torn. Something took your children out of the air and let the canvas fall. Tell your foreman to stop the pumps, and I will tell you where."`,
        `"I can't stop Otto's pumps. And I won't let you drown the low town to make him."`,
        `"Then we are two old women who will not bend." The Speaker rose, very tall. "The root is my child, Loftkeeper. I have listened to it thinning under this hill for forty years. You of all people should understand."`,
        `"I do," said Hettie, and let out her kite line. "That's why I'm sorry."`,
      ],
      victory: [
        `The Speaker's beasts sank back into the black water, and the seal held, groaning, until the union men came down with timber. Ulla did not run. She sat on her wheel with the water round her knees and looked at Hettie a long while. "Along the eastern edge of the mere," she said at last, "under the track of a white ship that sails the edge of the Flats at evening. That is where your kites fell. Your children went up, Loftkeeper. Not down." Then she walked back into the galleries towards the marsh, and Hettie let her go.`,
        `Otto Brandt found her on the pump-house steps. He had aged ten years since she last sat in his kitchen, and he did not pretend. "The rail office wrote in the spring. My letters weren't arriving. I knew Dov hadn't got through, Hettie, and I sent two more after him. I needed the letters through, or the deal was off and the pumps with it."`,
        `She slapped him once across the face, and he stood and let her. Then he gave her a pass for the brake van of a Dominion ore freight to the edge of the Rimeglass. "I've stopped the run," he said. "I should have stopped it in the spring."`,
        `A white ship at the edge of the Flats. Everyone in the north knew whose ship that was: Captain Dasha Quill's Halcyon Debt, which held the crossing and sold everything that crossed it.`,
      ],
      defeat: [
        `The water came up faster than her old knees could climb, and something vast and patient moved beneath it. The next thing Hettie knew, union men were hauling her up the gallery steps by the arms, and she was coughing marsh and swearing at them for it. She sat on the headframe steps under a blanket, the grey kite soaked beside her. Below, the Speaker's people were still cutting at the seal. Somewhere south, nine children were still missing. Hettie had been knocked out of the sky before. She wrung out her kite and went back down.`,
      ],
    },
    rimeglass: {
      title: `Chapter Two: The White Ship`,
      intro: [
        `From the air the Rimeglass Flats were a sheet of white paper with broken glass spilled across it. Hettie had crossed them twice in her life, both times young and foolish, and she remembered why she had sworn not to again. By day the salt glare killed every thermal, and the great shards sheared the wind into knots that could fold a kite in half. You flew the Flats at dawn and dusk, or not at all.`,
        `So she flew at dawn and dusk, and in between she walked, the grey kite folded on her back and the salt working into the cracks of her hands. Her fliers had crossed this same white plain with the union's post in their satchels and not a coin among them, and everyone who crossed the Flats paid Captain Quill or was sold. Hettie had known that for thirty years. She had simply never thought it would mean her children.`,
        `The Flats were full of people with their own business: Dominion strider lines, Choir pilgrims walking to the Hush, Blackwick scavengers digging crystal out of the salt, Kitebarrow marines who answered to Quill. Above them all, at the edge of every evening, the Halcyon Debt sailed white against the dusk. Hettie meant to stand under it and ask the Captain, to her face, what she had done with them.`,
        `Each night was colder than the last, and each morning her fingers took longer to work the lines. She was sixty-three. Nobody else was coming. She got up and flew.`,
      ],
      battles: {
        a: [
          `Quill's outriders came across the salt on sand-skiffs: Gale Exchange hired guns, and Free Gauge deserters who had found the Exchange paid better than the union. One wore a flying harness with a blue-and-rust stitch at the shoulder. Hettie had stitched it herself, for Hal Ince, the winter he turned fourteen. She did not ask how this man had come by it.`,
        ],
        d: [
          `A file of Ashen Choir pilgrims crossed the crystal field in white veils, singing. They held that riding the warm air off a crystal field was theft from a debt that must be paid, and they had been shooting down anything that flew the Flats' lift: kites, gulls, signal balloons. They stood squarely across the white ship's evening track, and Hettie had come too far to go round.`,
        ],
        f: [
          `The flak opened before she saw the striders: a Dominion strider crew escorting Choir prisoners across the salt, flak stands on their backs for anything in the air. They put three holes in the grey kite before she got it down. In the sergeant's satchel she would find a list in Exchange handwriting: "Free Gauge fliers, receipt pending, collect at the ring watch." First she had to reach it.`,
        ],
        g: [
          `In a hollow thick with shards, salt-flat scavengers were digging fallen kites out of the crust to sell the canvas: Blackwick rakers, and a few Sedgekin come to sing over the dead root. Stretched to dry across a shard was a sail with a name along its hem in Hettie's own lettering: Tansy Ure. They had dug it out, so it was theirs. Hettie disagreed.`,
        ],
        k: [
          `Lines dropped out of the dusk, and Kitebarrow marines slid down them with nets to box her in before the ship landed. Some were Free Gauge riggers gone to Kitebarrow for the wages. One was Joe Tarrant, who had learned to fly on Scald Hill fifteen years ago and left without a goodbye. He looked at her, then at his net. He did not put it down.`,
        ],
      },
      events: {
        c: {
          title: `The Exchange Boy`,
          text: [
            `She found the kite in a salt hollow just after noon, its frame folded under it and its flier lying beside it with his leg bent wrong below the knee. He was not one of hers. He wore Exchange white and a Kitebarrow courier's badge, and he could not have been more than fifteen. The morning glare had thrown him down, and his lips were cracked white with salt.`,
            `When she knelt he tried to crawl away, then saw the loft stitching on her coat and went very still. "You're the Calloway woman," he said. "From Scald Hill. They talk about you on the ship." He knew where the Halcyon Debt took on water. He knew where it took what it caught. He was also a boy with a broken leg on the Flats, a long way from anyone who would come for him.`,
            `Hettie had a splint, a water skin and not much daylight left.`,
          ],
          choices: [
            {
              label: `Splint him and fly him to the mast`,
              outcomes: [{ kind: 'card', id: 'tide-sluicepage' }, { kind: 'crystal', n: -2 }],
              after: [
                `She set his leg while he bit on her glove, lashed him to her own frame and flew him two hours through dying lift to the nearest Exchange mast. It cost her the evening and most of her strength. When he could walk again he followed her, limping, running her messages, and asked every night to learn the loft knots.`,
              ],
            },
            {
              label: `Trade the splint for what he knows`,
              outcomes: [{ kind: 'xp', n: 15 }, { kind: 'order', id: 'forward-drill' }],
              after: [
                `"Tell me where she takes them," Hettie said, "and then I'll set your leg." He told her: the ring watch at Vaskor, a bounty from the Marshal herself. She set his leg, as she had said she would. She did not like the woman who had made him talk first, and she did not stop being her.`,
              ],
            },
            {
              label: `Take his kite and leave him a flare`,
              outcomes: [{ kind: 'card', id: 'storm-gyrekite' }, { kind: 'crystal', n: -1 }],
              after: [
                `She salvaged his flare kite, a fast thing rigged with signal charges, and left him a flare and her water skin. "Fire it at dusk," she said. "Your ship will see it." So would the Choir. She flew on before she could learn which of them came for him first, and she did not let herself turn round.`,
              ],
            },
          ],
        },
        l: {
          title: `Dov's Kite`,
          text: [
            `It lay in the open salt as if someone had put it down carefully: a loft kite, blue and rust, the sail half buried. Hettie knew it before she reached it. She had built that frame with Dov Pruett over a whole winter, the year he was twelve and too shy to speak to anyone but her. His name was stitched along the hem in her own hand.`,
            `The harness straps were cut clean, not torn, just as the Speaker had said: a blade, not the wind. In the spar pocket was his flight log, the little book every flier on Scald Hill kept, its entries growing shorter towards the end. The last page said only: "White ship. Nets."`,
            `The light was going. Marines walked the salt at dusk, the kite was heavy, and she was very tired. There was time to do one thing properly, and only one.`,
          ],
          choices: [
            {
              label: `Mend your kite with Dov's spars`,
              outcomes: [{ kind: 'fitting' }, { kind: 'crystal', n: -1 }],
              after: [
                `She took his frame apart with her own hands, spar by spar, and bound the best of it into the grey kite where the flak and the shards had cracked it. The grey kite flew truer for it the next morning, and she hated how much better it flew. Dov would have laughed at her for that.`,
              ],
            },
            {
              label: `Carry his sail home for Marta`,
              outcomes: [{ kind: 'remove' }, { kind: 'xp', n: 15 }],
              after: [
                `She rolled the sail tight with his name on the outside and strapped it across her back, and to make room she left something of her own behind in the salt. It was heavy all the way to the ship's track. Whatever else Hettie brought home, Marta Pruett would have something to hold.`,
              ],
            },
            {
              label: `Read his log while the light lasts`,
              outcomes: [{ kind: 'order' }, { kind: 'crystal', n: -2 }],
              after: [
                `She sat in the salt and read every page while the sun went down: the winds he had met, the masts he had passed, a joke about Otto's handwriting. She learned the Flats from him in an hour. By the time she shut the book the marines' lamps were close, and she had to fight her way clear in the dark.`,
              ],
            },
          ],
        },
      },
      camp: [
        `She camped in the lee of a shard, frost already forming on the grey kite's spars, and talked to the kite as she always had, because there was nobody else. Her knees were bad tonight. She remembered flying off Scald Hill at seventeen beside a broad, laughing boy called Otto Brandt, before he went down the pit and came up a foreman, before either of them had learned to make bargains. She thought of him standing still for her slap. She was too old for this. She told the kite so, out loud. The kite said nothing, and in the morning she got up anyway.`,
      ],
      boss: [
        `The Halcyon Debt came down out of the dusk like a cloud settling, anchor lines thudding into the salt in a ring around her. Captain Dasha Quill came down the gangway with a ledger under her arm and stopped when she saw the grey kite.`,
        `"Hettie Calloway. I've had your fliers' names in my book all summer. I didn't expect the book to come looking for me."`,
        `"Where are they?"`,
        `"Sold, Loftkeeper. Honestly sold, with receipts. The Marshal pays forty a head for anyone who can hold a tether-kite steady in a crystal updraft, and your children are the best in Ardenmoor. You should be proud."`,
        `"They were carrying the union's post. They paid you nothing because they had nothing."`,
        `"Then they paid the other way. Everybody pays me. I owe Kitebarrow more than this ship is worth, and I don't get to be kind."`,
        `"And Bea?"`,
        `For the first time Quill paused. "The tall one, with your chin. She bit my bosun. She's at Vaskor with the others. Most of the others."`,
        `"Most."`,
        `"Most." Quill closed the ledger. "And here you are, the woman who trained them all. The Marshal would pay as much for you as for all nine."`,
        `Hettie let out her kite line. "Then come and net me."`,
      ],
      victory: [
        `The nets lay tangled in the salt and the marines went back up their lines. Quill was the last aboard, coat torn, salt in her hair. At the top of the gangway she threw something down; it landed at Hettie's feet, a folded sheet of Exchange paper. "The bill of sale," she called. "I keep the best copy. That's the second best. A courtesy between professionals." Then the white ship lifted into the dark.`,
        `Hettie read it by the last of the light. Nine names in a neat Exchange hand, a weight beside each, and a price beside eight of them. Bea Calloway, forty. Hal Ince, forty. Lisbet and Robin Moss, eighty the pair. Tansy Ure. Davit Fell. Ambrose Kettle. Mina Lock. And at the top, the first, Dov Pruett, with no price at all: only a line ruled through his name and a note. "Lost in the net, over the mere edge, spring. Not delivered."`,
        `She read it twice. Then she folded Dov's line inside her coat, against her chest, to carry home to his mother.`,
        `At the foot of the sheet was the delivery: "To the ring watch, Vaskor, by order of Marshal I. Corrow. Held at the tether yards beneath the Great Crystal." Eight living children. One old woman. Hettie shouldered the grey kite and turned south, towards the grey grass and the ring city beyond it.`,
      ],
      defeat: [
        `The net came out of the dusk and closed on the grey kite like a fist, and the salt came up hard. When Hettie could move again she was alone in a hollow, the ropes cut, the Halcyon Debt's lamps sliding away east. Quill had not even bothered to collect her. That stung worse than the fall. She sat in the salt with bloody fingers and mended the torn sail stitch by stitch, the way she had taught every child on Scald Hill to do it. By midnight it would fly again. So would she.`,
      ],
    },
    vaskor: {
      title: `Chapter Three: The Tether Yards`,
      intro: [
        `There was no lift over the Greying. Hettie learned it on the first morning, when she launched from the last rise of the Flats into the grey country and the grey kite dropped like a stone. The air above the dead roots was flat and cold, without a breath of warmth in it. Nothing rose here: not smoke, not birds, not kites. For the first time in forty years she went on foot where she could once have flown, and she hated every mile.`,
        `On the fourth night she reached the caldera rim and saw Vaskor below: a ring city of smokestacks around the Great Crystal, burning teal like a second moon. Above the Crystal, hung in the column of warm air it threw up into the night, was a ring of kites. Each was cabled to a winch on the ring walls, a lamp beneath it, and in each harness a small dark figure watched the Greying for raiders. The ring watch. Eight of them.`,
        `She understood it then. No Dominion caster could fly in that updraft; it sheared and froze and threw grown soldiers out of the sky. It took children who had learned to fly in the treacherous air of a smouldering slag heap. The Marshal had bought the best fliers in Ardenmoor and put them on cables, and on one of those cables was Bea, who had begged her grandmother all her life to cut the line.`,
        `Between Hettie and the tether yards stood the Blackwick press gangs, the Choir out of the Hush, the strider columns, the Citadel guard, and Lieutenant Kale's casters, who kept the winches. And beneath the Great Crystal waited Marshal Ilse Corrow, who had paid forty a head for Hettie's children and kept a ledger of what everything cost.`,
      ],
      battles: {
        a: [
          `At the outer stations the Blackwick press gang worked the road. Anyone who walked out of the Greying alone went into the undercity's books, and an old woman whose hands knew knots and rigging was worth good money to a rope-works under the ring. They had a cart with a cage on it. Hettie had not crossed the Greying to be sold a second time over.`,
        ],
        b: [
          `The Choir of the Hush had come to the caldera rim preaching that the ring watch kites were the Great Crystal's eyes, and that the children in them should be burned out of the sky to blind it. Blackwick hangers-on walked in its train, eyeing the cables as scrap. Hettie stood between them and the ring. Whatever the Crystal was, those eyes were Bea's.`,
        ],
        f: [
          `The winch yards belonged to Lieutenant Kale. Her casters walked the ring walls keeping the cables free of ice, beside Gale Exchange riggers delivered with the children and kept on wages. The ring city's gossip said Kale had frozen one flier's harness buckle shut with a touch, so that the girl could never slip it. A tall girl, they said. She bit people.`,
        ],
        g: [
          `A strider column came up the ring road four abreast between Hettie and the yards, iron feet striking sparks, flak stands swinging up to swat anything that flew and was not on a cable. Hettie had spent a lifetime reading weather. This was weather of another kind: heavy, slow and certain. She found the gaps between their legs and sent everything she had through them.`,
        ],
        j: [
          `The Gear Citadel guard held the yard gate, and among them stood Free Gauge men from Thrumhollow, sent south under Otto's deal to crank the Citadel's winches; they wound her fliers' cables in and out every dawn and dusk. One had a daughter on Scald Hill. He did not lower his rifle, and she did not ask him to. She asked him how he slept.`,
        ],
        l: [
          `The Citadel strider stood over the tether yards, and with it walked Sedgekin root-tenders of a clan long settled in Vaskor. They kept the deep root alive under the city, and they believed that anything troubling the Great Crystal's calm troubled the root all at once. A ring of kites cut loose in its updraft was trouble enough. Hettie had no time to argue it, so she fought.`,
        ],
      },
      events: {
        c: {
          title: `No Lift`,
          text: [
            `The dead town had a chapel with its roof still on, and Hettie sat down in it because her knees would carry her no farther that day. The grey kite lay across two pews. It had flown for forty years. She had built it the winter before her daughter was born, mended it after every storm on Scald Hill, and taught three hundred children to fly by pointing up at it. Here in the Greying it was only weight: canvas and spars that would not lift an inch in the dead air, strapped to an old woman with a long way still to walk.`,
            `At dusk an old farmer came in, the last soul in the town. He had a handcar on the branch line and a grandson to pump it, and he looked at the kite the way men look at a good horse. Hettie looked at it too, for a long time.`,
          ],
          choices: [
            {
              label: `Leave the grey kite in the chapel`,
              outcomes: [{ kind: 'remove' }, { kind: 'xp', n: 20 }],
              after: [
                `She laid it along the altar rail, smoothed the sail flat and tied the lines off neatly, the way she did at the end of any day on Scald Hill. Then she walked out without it. Her back was lighter at once, and something else was lighter too, though it took her a mile to know what it was.`,
              ],
            },
            {
              label: `Carry it on, whatever it costs`,
              outcomes: [{ kind: 'fitting' }, { kind: 'crystal', n: -3 }],
              after: [
                `She hauled it onto her back again and walked out into the grey. By the second day her shoulders were raw and she was stopping every half mile. But at night, when she unrolled it to sleep under, it was still hers, forty years of her life, and she could not have left it behind and stayed herself.`,
              ],
            },
            {
              label: `Trade it for the farmer's handcar`,
              outcomes: [{ kind: 'card', id: 'storm-tailrunner' }, { kind: 'scrip', n: -10 }],
              after: [
                `She put a few coins on top to make it fair, and the farmer shook her hand as if she had given him a daughter's dowry. His grandson pumped the handcar south along the branch all the next day, singing, while Hettie sat on the front with nothing on her back and watched the grey country go by.`,
              ],
            },
          ],
        },
      },
      camp: [
        `She rested where she could see the ring watch, and lay on her back counting its lamps. Eight. She watched them yaw in the updraft, each a little differently, and by midnight she was sure which one was Bea's: the one pulling hardest against its cable, sideways and up, as if it were trying to get loose. It was how Bea had flown the tether at six. Hettie lay with her hands folded and watched it pull all night, and did not sleep, and did not mind.`,
      ],
      boss: [
        `The tether yards beneath the Great Crystal were bright as noon and humming. Eight cables ran up from eight winches into the roaring column of warm air, and at the top of each, very small against the teal glow, flew a kite. Marshal Ilse Corrow stood by the first winch with a ledger under her arm.`,
        `"Loftkeeper Calloway. I have your children's names in here."`,
        `"In the book of towns you've burned?"`,
        `"In the book of what the Crystal costs. I write down everything." Her voice was tired and level. "The Greying moves a mile a month. Free Gauge raiders come out of it on gliders and wreck my grain trains. I need eyes over the grey country, and no caster of mine can hold a kite in that updraft without freezing. Your children can. They eat at my table, and their wages are paid into accounts in their own names. I am not a slaver."`,
        `"You bought them off a pirate."`,
        `"I did. I am honest about that too."`,
        `"Give them back."`,
        `"When the war is over."`,
        `"I've heard that from Otto Brandt," Hettie said. "And from the Exchange. And from my own mouth, the day I signed for the Vaskor run. Everyone means to give the children back when the war is over."`,
        `Corrow looked up at the kites. "And what will you do? Cut them loose over a ring city and hope they remember how to fly?"`,
        `"I taught them," said Hettie. "They'll remember." Behind the Marshal, the striders stood up.`,
      ],
      victory: [
        `The Marshal's line broke at the winches, and Corrow stepped back from the first one, her ledger under her arm, and did not try to stop what came next. Hettie reached the ring wall with her hands shaking. The cables were singing in the updraft, eight long notes, and she knew every one of them.`,
        `She put two fingers in her mouth and gave the loft call, the long falling whistle that brought every flier home to Scald Hill at dusk, and eight faces turned down towards her out of the teal light.`,
        `She cut Hal Ince's cable first. His kite dropped, a long sickening fall, then caught the air and climbed, because he remembered. Then the Moss twins, together, the way they had always flown. Then Tansy, Davit, Ambrose and Mina, one by one, each kite falling and catching and rising free. The Marshal watched from the yard and wrote in her ledger. She did not call the guard.`,
        `Bea's cable was the last. Kale's frost had sealed the harness buckle, and the only way to free her was the one thing Hettie had never once been quick enough to do: cut the line from the ground and let her go. She stood with the knife against the cable for one long breath. Then she cut it. Bea fell a long way. Then she flew.`,
        `The eight of them circled once over the Great Crystal and turned north. Bea came round last and low, dipped her wings over her grandmother on the wall, then took the lead and did not look back. Hettie did not want her to.`,
        `"You could go with them," the Marshal said.`,
        `"There's no lift over the Greying for an old woman. I'll take the train." Corrow nodded and wrote one more line. "The boy who died in the net. Pruett. His wages are in my accounts. I'll see them sent to his mother." Hettie looked at her. "Write it in your book, then," she said, "and do it."`,
        `She rode home on a pass in the Marshal's own hand, in the brake van of an ore freight, her knees aching all the way. Otto met her at the Thrumhollow halt with the Vaskor run contract torn in half. She went on up Scald Hill on foot. Eight kites hung on their hooks in the long loft, eight names chalked above them, and Dov's hook was still empty; she did not wipe his name away. Out on the crown of the hill, Bea was taking the tether class without being asked, shouting at the little ones to trust the air. Hettie sat down on the loft step and, for the first time in forty years, did not get up to take over. Down in the town they had started calling her the Mother of the Lofts. She thought it would do.`,
      ],
      defeat: [
        `The frost came down the cables and the striders closed the yards. The guards carried her out of the gate between them like a sack of meal, not roughly; she was an old woman, and they had mothers too. She woke on the caldera rim in the grey grass. Above the city the ring watch still hung in the updraft, eight lamps on eight cables, and one of them was still pulling hardest against its line. Hettie watched it for a long time. Then she got her bad knees under her, stood up and went back down.`,
      ],
    },
  },
};
