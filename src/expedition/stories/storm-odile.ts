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
    underroot: {
      title: `Chapter Four: Down the Pit`,
      intro: [
        `It did, for nineteen days. Dov's wages came up from Vaskor in a Dominion envelope, as the Marshal had promised, and Marta Pruett carried them up Scald Hill unopened and left them on the loft table. Then the cost came up the line behind them. With the ring watch gone, the Dominion was blind over the Greying, and Free Gauge gliders came out of the grey and burned forty grain trains in a fortnight. Vaskor was going hungry. Lieutenant Kale sent out a standing order: every kite in the north was a raider. On the eleventh day a flak stand on the Thrumhollow line shot Hal Ince out of the sky over the coal sidings. He lived. He would not fly again.`,
        `On the nineteenth day Speaker Ulla climbed Scald Hill, which no Sedgekin had done in Hettie's lifetime, and sat in the loft doorway. The Ninth Root ran from Sedgemere under Thrumhollow all the way to its heart beneath Vaskor, she said, and it was dying from the bottom up. Kale had taken the last loyal casters and the holdouts of every faction down through the drained galleries to open the deep taps by hand, and bleed the root to keep the Great Crystal full. "If she opens them, your foreman's seam is dead within the year," Ulla said, "and every family whose children you took out of the pit goes down with it."`,
        `Hettie had never been down a pit. Her father went down one at Thrumhollow when she was eight and did not come up, and she had spent her life teaching children to fly so that they would never have to. Bea wanted to come. Hettie put the loft keys in her hand instead. "Somebody has to keep the lofts." "You're going to fly under the ground?" Bea said. "No," said Hettie. "I'm going to walk."`,
        `Down, then: through the undercity, into galleries drained before the Dominion had a name, to the heart of the Ninth Root, where Kale waited at the wheel. Whoever held the heart decided how hard the Crystal drank, or whether anything grew back. There would be no lift down there, and no sky.`,
      ],
      battles: {
        a: [
          `The stair into the galleries began in a Blackwick cellar, and the undercity holdouts held it for Kale: debt-men, and Dominion deserters with no pay since the grain stopped. They knew the name Calloway. She was the woman who had cut the ring watch loose and left the city blind, and every empty belly in Vaskor had her face on it. Hettie did not argue. She had no answer they could eat.`,
        ],
        c: [
          `Where the root ran through the gallery wall like a vein of green glass, the root-wardens of the Ninth barred the way. Hettie told them the Speaker had sent her. They did not believe that a woman from the pit towns spoke for Ulla, and after what the pit towns had done to the root, Hettie could not entirely blame them. She went through them as gently as she knew how.`,
        ],
        e: [
          `Fire in the deep: the Choir of the Deep Fire had come down to burn the heart itself and pay the whole debt in one blaze, and Sedgekin who had given up on the root walked with them, wanting it to end clean. Hettie had not come all this way to watch the last warm thing under Ardenmoor burn out. She stood in their smoke and told them so.`,
        ],
        g: [
          `The walls went white. Kale's rimeguard held the long gallery, casters with frost to the elbow and Gale Exchange riggers behind them on ice-winches, the same men who had cranked her fliers' cables over Vaskor. They had flak stands down here too, aimed at nothing, out of habit. Hettie, who had never once been afraid of cold air, found that she was afraid of this.`,
        ],
        i: [
          `In a drained reservoir as wide as a town, a Gale salvage barge crawled on iron tracks, stripping crystal from the dead galleries to sell to Kale, with Free Gauge crews from Thrumhollow working its cutters. Hettie knew two of them; their children had flown on Scald Hill. They were paid to cut the root their own town lived on. She asked them to stop. They did not.`,
        ],
        k: [
          `A strider had drowned in this gallery forty years ago, when water still ran here. The Blackwick had dragged it upright, packed its chest with a borrowed heart and set it as a gate on the lower stair. A rusted flak stand still turned on its back, tracking anything that moved, and Hettie thought of Hal over the coal sidings. The drowned strider came at her streaming black water.`,
        ],
        m: [
          `Free Gauge sappers had come down from Thrumhollow with Choir fuses and blasting powder: Otto's men, sent to bring the galleries down on Kale and the taps together and cut the Ninth Root off from the Great Crystal for good. It would bury the heart, and everyone near it. Otto had always liked a quick bargain better than a slow one. Hettie meant to see he did not make this one.`,
        ],
      },
      events: {
        b: {
          title: `The Caster's Mother`,
          text: [
            `At the cellar mouth a woman was sitting on an upturned bucket with a lamp in her lap, as if she had been there for days. Greta Vosk was a Dominion widow; her husband had surveyed these galleries for thirty years. Her daughter Lise, nineteen, a caster, had gone down with the Lieutenant. Casters ran cold, and Lise's hands had been grey to the wrist when she left.`,
            `Greta knew Hettie at once. Everyone in Vaskor knew the Loftkeeper now. "You came for your children and took them home," she said. "I don't care what you've come down for. Bring mine." In a tin box at her feet were her husband's gallery maps, every stair and sump between here and the heart, worth more than anything else in the undercity this month.`,
            `Hettie looked at her for a long time. She knew exactly what it was to wait at the top of a long fall for a child who might not come back.`,
          ],
          choices: [
            {
              label: `Promise to bring Lise up`,
              outcomes: [{ kind: 'xp', n: 20 }],
              after: [
                `"I'll bring her up," Hettie said. Greta did not thank her. She gripped Hettie's wrist once, hard, the way Marta Pruett had looked at her on a platform a lifetime ago. Hettie went down the stair carrying one more promise she did not know how to keep, and it weighed more than the dark.`,
              ],
            },
            {
              label: `Let Greta come down with you`,
              outcomes: [{ kind: 'card', id: 'prism-lampkeeper' }, { kind: 'crystal', n: -2 }],
              after: [
                `"Then come and look for her," Hettie said. Greta picked up her lamp and her maps and walked ahead of her down the stair without a word, a Dominion widow lighting the way for a Free Gauge loftkeeper. She knew every turning. She also slowed at every frozen shape in the dark, and Hettie waited each time.`,
              ],
            },
            {
              label: `Buy her husband's gallery maps`,
              outcomes: [{ kind: 'scrip', n: -15 }, { kind: 'order', id: 'forward-drill' }],
              after: [
                `She paid the full price, and Greta took the coins without looking at them or at her. The maps were very good. Hettie learned the galleries from them by lamplight, stair by stair, and every time she unfolded them she saw the woman on the bucket, still waiting, and did not let herself fold them away.`,
              ],
            },
          ],
        },
        l: {
          title: `No Sky`,
          text: [
            `Her lamp gave out on a long stair above the heart, and for the first time in her life Hettie Calloway was in a dark without a sky in it. No stars, no wind, no up or down but the stone under her hand. She stood very still and listened, the way she listened for weather, and heard someone crying.`,
            `He was a rimeguard caster, a boy of seventeen, curled in a niche in the wall with his own frost grown over him like a fleece. He had fallen behind on the way down and the Lieutenant had not waited. His name was Piet. He had a lamp that still worked, and he could not feel his hands, and he was too cold even to be afraid of her.`,
            `Warming him would take hours she did not have. Leaving him would take only the will to walk away.`,
          ],
          choices: [
            {
              label: `Warm him as you warm your fliers`,
              outcomes: [{ kind: 'card', id: 'prism-glint-scout' }, { kind: 'crystal', n: -3 }],
              after: [
                `She broke the rime off him, opened her coat and held him inside it against her chest, and chafed his hands between hers the way she had done for forty years of children coming down out of winter skies. It took most of the night and most of her warmth. In the morning he carried the lamp ahead of her, and would not leave her side.`,
              ],
            },
            {
              label: `Take his lamp and leave him your coat`,
              outcomes: [{ kind: 'xp', n: 15 }, { kind: 'remove' }],
              after: [
                `She wrapped him in her coat, took his lamp and told him to keep moving his fingers until help came. She did not know if any would. She went on down in her shirtsleeves, colder than she had ever been, and for a long time she could hear him calling after her in the dark.`,
              ],
            },
          ],
        },
      },
      camp: [
        `She rested on a landing with no sky above it and whistled the loft call very softly, just to hear something come back. The galleries returned it to her a dozen times, fainter each time, like fliers answering from a long way off. She thought of her father going down a shaft like this one with his lamp and his tin and his whistle, waving to her from the cage. She had been afraid of the dark under Thrumhollow her whole life. She was sixty-three, and still afraid, and still going down.`,
      ],
      boss: [
        `The heart of the Ninth Root filled a cavern bigger than the Citadel: a taproot of green glass, cracked and dim, with the Great Crystal's roots coiled round it like a fist. Iron taps were bolted into it all the way up. At the master wheel stood Lieutenant Senna Kale, frost climbing from her hand to her throat where she had frozen herself to the rim to make it turn.`,
        `"The Loftkeeper," Kale said. "You blinded my city."`,
        `"You shot my boy out of the sky over his own town."`,
        `"I shot a kite over a grain line. Since you cut your children loose, forty grain trains have burned. I can count, Calloway. The Marshal has stopped counting."`,
        `"You froze my granddaughter's buckle so she could never get out of that harness."`,
        `"So she could never fall. The updraft over the Crystal throws anything loose. I kept her alive on that cable for a month." The wheel moved a notch, and the heart dimmed. "Three winters fed, perhaps four. The root goes. Something else will be found. Someone always pays for the winter."`,
        `"I know," said Hettie. "I signed for it once. I sent nine children to pay for Otto's winter."`,
        `"Then you understand."`,
        `"I understand. That's why I came down to stop it."`,
        `Kale almost smiled. "You can't fly down here, Loftkeeper. There's no lift."`,
        `"I know," Hettie said. "I walked." And the cold came down.`,
      ],
      victory: [
        `The rimeguard broke, and Kale did not. She stayed at the wheel with the frost past her throat, turning it a notch at a time with the weight of her body. When Hettie reached her, the Lieutenant's face was white glass and only her eyes still moved. "If I let go," she whispered, "it closes."`,
        `Hettie could not pry her loose. So she did the only thing she knew how to do with anything that had frozen in the air: she put her arms round Kale from behind, and held her, and chafed her hands, and talked to her the way she talked to kites and children.`,
        `"Who feeds them?" Kale asked. "The same people who always have," Hettie said. "Farmers. Mothers. Fools with handcars. It's slower than a Crystal." "It's too slow." "It's what there is."`,
        `Kale's hands came away from the iron at last, because there was no warmth left in them to hold on. Hettie held her until she was still, and closed her eyes, and laid her down by the wheel with her hands folded on her chest.`,
        `Then she turned the wheel herself. Not shut. She had spent her life deciding how much line to let out, and this was the same: notch by notch, with her stiff old hands, down to a trickle. Enough that the Great Crystal still burned, low, so the ring city would be cold and hungry this winter but not dark. Little enough that the root could live.`,
        `As the last tap eased, something touched her face. Warm air, moving. Lift. The heart, no longer bled, was warming, and its breath was rising up through the galleries towards the surface, the first lift Hettie had felt since the Flats. She followed it up, stair by stair, all night.`,
        `At dawn she came out at the shaft-head on the caldera rim, and warm air was pouring out of the earth behind her into the cold over the Greying, a column you could see shimmer. Riding it, of course, was a kite: blue and rust, pulling sideways and up. Bea had not stayed home. Then six more rose behind her, one after another, climbing the warm air out of the pit.`,
        `It would take a lifetime for the root to grow back, and Hettie would not see the Greying green. She went home to Scald Hill, where Hal Ince could not fly any more but could learn to build kites, and there were other ways to raise a flier. She had spent her whole life teaching children to ride warm air up out of a pit. It was the first time she had ever made any.`,
      ],
      defeat: [
        `The cold came down like a lid, and the next thing Hettie knew she was lying on the upper stair with frost in her hair and the rimeguard's lamps moving away below. Kale had not finished her. Kale had not needed to. Far down in the dark the master tap groaned another notch, and the hum of the heart dropped slower, like a pump about to stop. There was still no lift, and no sky. Hettie breathed on her fingers until they would bend, got her bad knees under her, and went back down.`,
      ],
    },
  },
};
