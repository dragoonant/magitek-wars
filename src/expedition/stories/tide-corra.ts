// Bram Tollhook's campaign story (spec 21 R-E17): the anchor-stones that hold Kitebarrow are going grey.
import type { HeroStory } from '../story';

export const STORY: HeroStory = {
  hero: 'tide-corra',
  quest: `The crystal anchor-stones that moor Kitebarrow to the hills are going grey and slipping. Winchmaster Bram Tollhook walks their root east to find what is draining it, before the harbour falls with the dock families who have no ship to flee in.`,
  chapters: {
    thrumhollow: {
      title: `Chapter One: The Sounding Rod`,
      intro: [
        `Kitebarrow hangs over the western hills on forty-one cables, and every one comes down to an anchor-stone: a fist of crystal the size of a barn, grown over a root in the rock so long ago that nobody living remembers it planted. The stones hold the cables, and the cables carry the stones' light up into the harbour's lift-furnaces. For ninety years Kitebarrow has floated above the valley on the strength of them, and for twenty-two of those years Bram Tollhook has kept the winches that keep the cables taut.`,
        `This spring the stones began to go grey. Anchor nine first, from the root upward, like damp climbing a wall; then four; then twelve. Grey crystal crumbles. Last week anchor nine's cable slipped a yard in the night with a sound like a gun, and the Lower Quay, where the porters and winch crews and their families live, tilted until the soup ran out of the pots.`,
        `Bram's father kept the winches before him. He died at winch seven, holding the old Net Quay by hand while its anchor tore loose, and Bram, nineteen, on winch three, heard the cable go. He has not let one slip since. The Harbour Council, who own ships, say the stones will last. Harbourmaster Oren Vey gave him leave and a letter and nothing else.`,
        `So he walks. A root cannot be followed from the air. He goes on foot, east along the rail line, with Dulcie the cable ox pulling a cart of gear, his father's iron crank handle in his belt, and a brass sounding rod that hums when it is pushed into ground above a living root. The hum is thinner every mile. Something is drinking from the far end, and he means to find it and shut it, the way you shut a valve. Behind him his daughter Nell keeps winch three, and writes to him by carrier tern.`,
      ],
      battles: {
        a: [
          `A Free Gauge rail patrol stops Bram at the first signal box: three men, a handcar and a great deal of suspicion. A sky-guild winchmaster walking their line with a brass rod and an ox looks to them exactly like a Dominion surveyor in a borrowed coat. They want the rod and the cart. Bram has explained himself twice. He has not got the time to explain himself a third time.`,
        ],
        c: [
          `Sedgekin marsh scouts come out of the reeds where the anchor-root passes under a mere. They have watched a stranger drive a brass rod into the ground above a living root and listen to it like a thief at a door, and they know what usually follows a man who listens to roots: a mine, a shaft, a dead marsh. Bram means the root no harm. He cannot make them believe it fast enough.`,
        ],
        e: [
          `A Blackwick toll gang has a chain across the road and a ledger of names. Their business this month is Kitebarrow: they are buying up the dock families' berth-rights cheap, seats on ships out that may never sail, and they have heard the winchmaster is walking to save the harbour, which would ruin the market. They would like his letter from the Harbourmaster, and his ox, and for him to stop walking.`,
        ],
        g: [
          `Union strikebreakers are clearing the pithead at Thrumhollow: Brandt's hired men and Choir penitents in grey veils. The pump crews walked out because the ground over the new Dominion shaft shakes at night, and Bram's rod tells him why: the shaft runs straight down onto his root. The breakers have orders to clear the strike. Bram has walked a long way to stand exactly where the strikers are standing.`,
        ],
        k: [
          `The pump-house guards are Brandt's men, and with them a crew of Gale Exchange hired guns in Kitebarrow oilskins. Bram knows their faces. He has winched their ships up into the harbour a hundred times. Their captains hired them out to guard Dominion property for good coin, while the stones their own families hang from crumble. They know him too. Nobody is pleased about it.`,
        ],
      },
      events: {
        b: {
          title: `Letter from Winch Three`,
          text: [
            `A carrier tern finds him at a waystation with a brass tube on its leg and Nell's handwriting inside, small and fast, which is how his daughter writes when she is frightened and will not say so. Anchor nine has slipped another two feet. The Council met last night. They mean to cut the Lower Quay loose from the main deck and let it fall into the valley before it drags the rest of the harbour down. They will move the families up first, they say, onto the trade deck, where there is no room and no work. Then they will cut.`,
            `"The quay cables are on your winches, and the crews won't cut without your word," Nell writes. "I told them you'd say no. Tell me what to do, Da."`,
            `Bram reads it twice in the yard while Dulcie drinks. Cutting the quay would take a third of the load off anchor nine. It would buy the harbour a season, maybe two. It would also take three hundred people's homes and every winch crew's living, and set them down on the trade deck as charity, where the Council could put them on a ship out whenever it pleased, or never.`,
          ],
          choices: [
            {
              label: `Send the order: cut the quay loose`,
              outcomes: [{ kind: 'crystal', n: 4 }, { kind: 'remove' }],
              after: [
                `He writes the order in four plain lines, seals it with his winchmaster's ring and ties it to the tern's leg. The Lower Quay falls in the night, emptied, with a sound the whole valley hears. Nell writes that nobody died and that anchor nine has steadied. She does not write anything else, and he does not blame her.`,
              ],
            },
            {
              label: `Tell Nell to hold it on hand-winches`,
              outcomes: [{ kind: 'crystal', n: -2 }, { kind: 'xp', n: 15 }],
              after: [
                `He writes back that the quay stays, and that winches three and seven go to hand-cranks in shifts, twenty people to a crank, day and night, taking up anchor nine's slip as it comes. It is slow and hard, and it will break hands. Nell writes back one word: "Holding." He reads it every morning after that.`,
              ],
            },
          ],
        },
      },
      camp: [
        `He makes camp under a railway bridge above Thrumhollow, with Dulcie lying against the cart wheel, chewing, and the ground humming up through his boots from the pumps. He takes the sounding rod out and lays it across his knees and does not push it in; he knows what it will say. Instead he unfolds the last letter his father ever wrote him, a list of grease prices and a joke about the Harbourmaster's hat, and reads it by the fire, because it is the only thing he owns that was written before anything slipped. Dulcie snores. In the morning he goes down to the pumps.`,
      ],
      boss: [
        `Foreman Otto Brandt meets him at the head of the Dominion shaft, where a new iron derrick stands over a hole that goes down further than any Thrumhollow seam. The Foreman looks at the sounding rod, then at the ox, then at Bram.`,
        `"You're the winchmaster from the floating town. I heard you were walking."`,
        `"Your shaft's on my root," Bram says. "Right on top of it. I can hear it drinking. Shut it."`,
        `"It isn't my shaft. It's the Dominion's, and it's the price of the trains, and the trains are the price of the pumps, and the pumps are the price of six hundred families not drowning in their beds." Brandt does not raise his voice. "You want me to break the deal so your harbour stays up. I'd want the same, in your boots. But the answer's no."`,
        `"Then I'll shut it myself."`,
        `"You'll pay the toll first. Everyone pays the road." The Foreman's men come out of the derrick shed with pick handles, and Brandt rolls up his sleeves. "And after that you'll not be shutting anything."`,
      ],
      victory: [
        `When it is over, Brandt stands aside, breathing hard, and lets him climb the derrick ladder to the valve wheel. Bram sets his father's crank handle in the spindle and turns it, and turns it, until the shaft's great pump-beam stops with a shudder that goes down through the whole hill. Then he pushes the sounding rod into the ground and listens.`,
        `Nothing changes. The hum is as thin as before. He waits an hour, and then another, while Brandt's men stand silent around him, and it does not change.`,
        `"It's one pipe," Brandt says at last, not unkindly. "That's what the Dominion engineers told me when they sank it. This shaft's a tap on a pipe that's already running. Every root east of your hills runs to Vaskor. You could shut every shaft in Thrumhollow and the Great Crystal would never notice."`,
        `Bram turns the wheel back. The beam starts again, the ground hums, and six hundred families keep their pumps. He will not break a town for nothing. Brandt watches him do it without a word, and then gives him a union pass for the rail east and a sack of oats for the ox.`,
        `That evening a tern brings Nell's letter: anchor twelve has started to go. East of here lie the Rimeglass Flats, and beyond them, at the end of the pipe, Vaskor.`,
      ],
      defeat: [
        `Brandt's men put him on the road west with a split lip and his cart on its side, and they keep the sounding rod "for the Dominion's engineers to look at." Dulcie, who does not like being shouted at, walks most of the way home to Kitebarrow before Bram catches up with her. That night he sits on the cart's tail with a tern's letter in his hand and reads that another anchor has started to slip. Then he gets up, turns the ox around, and starts back east. A rod can be made again. A harbour cannot.`,
      ],
    },

    rimeglass: {
      title: `Chapter Two: The Fuse in the Salt`,
      intro: [
        `The Rimeglass Flats are what a root looks like when it has died: a white plain of salt and shattered crystal sixty miles across, where a root that once fed half of Ardenmoor gave out and left its glass to crack in the sun. Bram has seen them from Kitebarrow's rail on clear days, a pale line on the horizon. He has never stood on them. His sounding rod, pushed into the salt, says nothing at all.`,
        `A mile in, it says too much. The rod screams. Under the salt, the shattered crystal is burning. Cantor Ebbe of the Ashen Choir has come down from the Hush with a thousand singers and set the dead field alight "to pay the debt," and the fire has gone down into the old root-bed and is running along it underground, like a fuse, in every direction the dead root runs.`,
        `One of those directions is west. The dead root of the Flats joins the anchor-root a hundred miles back under the hills; Bram has followed it the other way, and he knows. If the Cantor's fire runs that far, Kitebarrow's anchor-stones will not take a year to go grey. They will take a week.`,
        `So the road to Vaskor has a stop in it now, in the middle of the burn, where an old man with a hand bell stands on a brass engine and sings. Dulcie does not like the smell of the salt. Neither does Bram. They go on.`,
      ],
      battles: {
        a: [
          `Gale Exchange hired guns are camped at the edge of the salt, with Free Gauge riggers on their payroll, waiting for whatever crosses. Their captain knows Bram by name. He also knows that the Harbour Council has posted a fee for whoever brings its winchmaster home, where the Council can stop him frightening people with talk of grey stones. Collecting a fee is easier than listening.`,
        ],
        d: [
          `Ashen Choir pilgrims walk the burn in white veils, feeding the fire from swinging censers, singing the Cantor's hymn. They kneel over the root-lines where the fire runs and pray it on. When Bram drives his rod into the salt to follow the fuse west, they see a man trying to stop the debt being paid, and they rise from their knees and come for him, still singing.`,
        ],
        f: [
          `A Dominion strider crew stands across the burn line, half their machine's red lacquer painted grey: strider men who heard the Cantor's heralds and turned penitent, and officers who did not. They have argued for three days over whether to put the fire out or feed it. A sky-guild man with an ox and a shovel, digging a firebreak, has given both halves something to agree on at last.`,
        ],
        g: [
          `Salt-flat scavengers are picking hot shards out of the burn: Blackwick fences who sell crystal by the sack, and Sedgekin gatherers who carry dead root-glass away to bury it. They have found where Bram cut his firebreak, and the fresh trench has laid bare a seam of unburned shard. They would sooner the fire ran through his break than lose the haul.`,
        ],
        k: [
          `Kitebarrow marines in harbour grey come down onto the salt from a Council cutter, with Free Gauge riggers hired in Thrumhollow at their backs. The Council has read what Bram has been writing home about grey stones and falling harbours, and decided he is spreading panic. Their orders are to bring him back in irons. He knows half of them by name. Some have family on the decks he is trying to save.`,
        ],
      },
      events: {
        c: {
          title: `The Captain's Price`,
          text: [
            `At the western crossing mast, still standing in the smoke, the Halcyon Debt is moored with her gas-bags trimmed and her guns run out, and Captain Dasha Quill is sitting on a cask on the salt eating an apple as if there were no fire at all. Every army that crosses the Flats pays her or is sold. She knows who Bram is. She knows about the stones, of course; she sells news as well as maps.`,
            `"Kitebarrow's going to fall," she says pleasantly, "and when it does, the guild captains will fly off with their own and the dock families will go down with the decks. I can't stop that. But I can sell you berths. Ten families on the Halcyon Debt the day the cables go, at a winter rate, paid now. I'll even keep it quiet."`,
            `Bram has never liked her. Nobody on the winch decks does: she berths high, pays late and laughs at the crews. But she is the only captain in the Gale Exchange who has offered the dock families anything, even at a price, and that tells him something about the Council he did not want to know.`,
          ],
          choices: [
            {
              label: `Buy berths for ten dock families`,
              outcomes: [{ kind: 'scrip', n: -30 }, { kind: 'crystal', n: 4 }],
              after: [
                `He counts the coin into her hand, near enough every scrip he has for the road, and she writes ten berths in a small black book and tears out the page for him. "You're a terrible negotiator, Winchmaster," she says. "Don't ever change." He sends the page home to Nell by tern. Ten families. It is not enough. It is ten.`,
              ],
            },
            {
              label: `Pledge your crews' labour for the berths`,
              outcomes: [{ kind: 'crystal', n: 2 }, { kind: 'remove' }],
              after: [
                `He offers what he has instead of coin: a year of free winch-work on the Halcyon Debt from winch three's crew, Nell's crew, sworn on his name without asking them. Quill writes it in her book with a pleased little smile. He has paid for ten families' lives with other people's sweat, and now he has to write home and tell them so.`,
              ],
            },
            {
              label: `Refuse: Kitebarrow won't fall`,
              outcomes: [{ kind: 'xp', n: 20 }],
              after: [
                `"It isn't falling," he says. "Not while I'm walking." Quill shrugs and takes another bite of the apple. "Everything falls, Winchmaster. The trick is to own the ship." He walks on into the smoke with Dulcie and his rod, angrier than he has been in years, and more certain of where he is going.`,
              ],
            },
          ],
        },
        l: {
          title: `Singers in the Firebreak`,
          text: [
            `Bram has spent two days digging a firebreak across the root-line west of the burn: a trench through the salt down to the dead crystal, wide enough that the fire running in the root will meet open air and go out. Dulcie dragged the spoil. His hands are raw to the wrists. Tonight the fire will reach the break. Tonight it stops, or Kitebarrow's anchors have a week.`,
            `At sunset forty of the Cantor's pilgrims walk out of the smoke and kneel in the trench. They bring buckets of shard and lit censers, and very gently they begin to fill the break in. They do not fight. They sing. A girl of about Nell's age kneels at the near end, her veil scorched at the hem, smiling up at him as if he ought to be glad for her.`,
            `If he leaves them, the break fills and the fire crosses. If he drives them out, someone will be hurt, because they will not go easily. He has a shovel, an ox, and the rest of the night.`,
          ],
          choices: [
            {
              label: `Drag them out of the trench`,
              outcomes: [{ kind: 'crystal', n: 3 }, { kind: 'remove' }],
              after: [
                `He goes down into the trench and lifts them out one by one. They do not fight, but they will not walk, and some burn their hands on the censers trying to stay. By midnight the break is clear, and the fire comes up against it and dies in the salt. He does not sleep. He keeps seeing the girl's face as he set her down.`,
              ],
            },
            {
              label: `Dig a second break behind them`,
              outcomes: [{ kind: 'crystal', n: -2 }, { kind: 'xp', n: 20 }],
              after: [
                `He leaves them their trench, walks a hundred yards west and starts digging again, alone, by lantern, with Dulcie dragging spoil and the hymn at his back. The fire crosses the first break at dawn, as they wanted. The second holds, just. He has lost a day, and most of the skin on both hands.`,
              ],
            },
            {
              label: `Ask the girl to help you dig`,
              outcomes: [{ kind: 'card', id: 'ember-kilnhand' }, { kind: 'crystal', n: -1 }],
              after: [
                `He sits down on the lip of the trench and asks the girl her name, which is Rena, and what the Cantor says a debt is. They talk for an hour while the others sing. At the end of it she gets up, takes his spare shovel and helps him dig the break clear again. She does not go back to them.`,
              ],
            },
          ],
        },
      },
      camp: [
        `They camp on black glass where the fire has already passed, Dulcie lying down with a groan, Bram rubbing salve into her cracked hooves and then, because there is some left, into his own hands. The sky is clear for once, and on the western horizon there is a faint light that might be Kitebarrow's lamps. He thinks of his father, who used to say that a winchmaster's whole art was knowing which way the load wants to go, and not standing in its way. Bram has been standing in front of this load since the spring. He is beginning to think it wants to come down.`,
      ],
      boss: [
        `Cantor Ebbe stands on the step of his great brass reliquary engine in the heart of the burn, firebox open, bells swinging, a hand bell in his grey-bearded fist, and he watches Bram come across the salt with an ox and a shovel the way a farmer watches weather.`,
        `"Winchmaster Tollhook. You dig very good trenches."`,
        `"Your fire's running west in the root. It'll reach the anchor-stones under Kitebarrow. Put it out."`,
        `"I know where it runs." Ebbe's voice is soft, almost sorry. "Your harbour floats on crystal, my son. It burns it, every hour, in its lift-furnaces, to hang in the sky above other people's fields. It drinks from the same root the Great Crystal drinks from, only less. It is not being robbed. It is being presented with the bill."`,
        `"There are three thousand people on that harbour who never owned a furnace. Porters. Winch crews. Children."`,
        `"Then bring them down," says the Cantor, as the hymn rises around him, "before the debt does it for you." His singers walk into the fire between them, and the fire walks toward Bram.`,
      ],
      victory: [
        `The reliquary engine's bells fall silent one by one, and Ebbe's singers lift him down from the step and carry him away into the smoke, still humming. Without his voice the fire seems to lose its way. By nightfall the burn has sunk to embers along the root-lines, and the sounding rod, pushed into the salt west of it, is quiet: not dead, not burning. The fuse is out.`,
        `He should feel relieved. Instead he keeps hearing the Cantor: bring them down. He sits in the salt with the rod across his knees and watches the dead root-lines glow faintly in the dark, and sees, now that the fire has lit them, the shape they make. Every line on the Flats runs east. Every one. They meet on the horizon like the spokes of a wheel, at a hub he cannot see but knows the name of.`,
        `A tern comes in at midnight. Anchor four has failed. Half the Rope Market went with it in the afternoon; Nell got most of the stalls clear, but not all. Eleven people. The Council has voted to leave by ship at the first frost, guild berths first.`,
        `Bram folds the letter very small. Beyond the salt lies the Greying, and beyond the Greying, at the hub of all those spokes, the Great Crystal of Vaskor.`,
      ],
      defeat: [
        `The Cantor's fire drives him back across the salt with his eyebrows singed and his cart burned to the axles, and he and Dulcie walk west out of the smoke with whatever she can carry on her back. For three days the rod sings in the root beneath them, the fire still running toward the hills. Bram does not sleep. On the fourth day he finds a place where the dead root narrows under a ridge of salt, borrows a shovel from a scavenger he once winched up into Kitebarrow, and starts to dig. The Cantor will sing again. So will he.`,
      ],
    },

    vaskor: {
      title: `Chapter Three: The Counterweight`,
      intro: [
        `The Greying is quiet in a way Kitebarrow never is. No cables singing, no winches, no gulls; grey grass to the horizon and grey towns with their doors standing open. Bram pushes the sounding rod into the ground at every mile and it tells him the same thing each time, fainter: the roots under here are dead or nearly, and what is left of them is running east, toward the ring city of smokestacks and the stone at its heart.`,
        `He knows now what is draining the anchor-stones. Not a shaft, not a fire: the Great Crystal of Vaskor itself, the largest ever grown, drinking the Underroot faster than it can refill. And on the salt, from a strider man who turned penitent, he has learned how the Dominion feeds it. In the vaults beneath the caldera, every root that reaches the Great Crystal passes through a draw-gate, an iron sluice the size of a church door, raised and lowered on a chain. Close a gate and that root stops feeding the stone. Close Kitebarrow's, and his anchors stop being drunk.`,
        `Gates on chains are winch-work. He has done winch-work all his life.`,
        `Between him and the vaults stand the Gear Citadel, the strider legions, and Marshal Ilse Corrow, who keeps the gates open because forty million people eat by what flows through them. The Council sails at the frost. Nell has stopped writing how many anchors are grey. She writes only that they are holding, and that she is waiting.`,
      ],
      battles: {
        a: [
          `A Blackwick press gang is working the dead towns on the edge of the Greying, rounding up anyone strong enough to haul for the drawhouses of Vaskor's undercity. A big man in gauntlets with an ox is the best catch they have seen all week. They have a paper that says the Greying's roads belong to Mother Agna Vell, and everyone walking them owes her. Bram owes nobody but Kitebarrow.`,
        ],
        b: [
          `The Choir of the Hush stands on the ring road, white veils among the Blackwick guides who brought them through the tunnels, singing the Cantor's hymn. Word has come from the Flats: the winchmaster who put out the fire is walking to the Great Crystal. They do not know what he means to do there. They know he stopped the debt being paid once, and they will not let him meddle with it again.`,
        ],
        f: [
          `Lieutenant Senna Kale's casters hold the north road into the caldera, frost in their veins, with Gale Exchange hulls flying picket over them: sky-guild captains selling their guns to the Dominion while Kitebarrow's stones crumble. Kale has been told that a man is coming to tamper with the draw-gates. She does not care why. Her duty is the gates, and she is very good at her duty.`,
        ],
        g: [
          `A strider column comes down the ring road in iron and red lacquer, each machine taller than a house, each burning more crystal in an hour than a Kitebarrow lift-furnace burns in a day. Bram stands in the road and does the sum, because winchmasters always do the sum. Then he does the only thing a man with a crank and a coil of cable can do against a walking engine: he goes for its legs.`,
        ],
        j: [
          `The Gear Citadel guard hold the last gate onto the caldera floor: Dominion iron, and Thrumhollow union men lent under Brandt's deal. One of them, a pump-hand from the strike, knows Bram's face. He knows what Bram did at the shaft, and that he turned the wheel back. He would rather not fight him. He has been told what happens to the deal if the Citadel gate falls, and so he will.`,
        ],
        l: [
          `The Citadel strider guards the stair down to the vaults, a walking fortress with a cab higher than Kitebarrow's tallest gantry, and chained to its legs walk Sedgekin root-singers, made to sing the vault roots steady so the draw-gates never shudder on their chains. Bram has spent his life keeping weight from falling on people. He looks at those chains and sees cables, and knows exactly where they would part.`,
        ],
      },
      events: {
        c: {
          title: `The Town That Fell`,
          text: [
            `Two days into the Greying the road passes under a hanging shadow, and Bram looks up and sees cables: four of them, rusted brown, rising from grey stones on the hillside to nothing. Below them, smashed across the valley floor, lie the timbers of Haverwell, a floating market a twentieth the size of Kitebarrow that he remembers from his apprentice days. It fell six years ago. He never heard.`,
            `An old cable-man named Joss Merrow lives in what is left of its winch-house with a dozen others, growing beans in the wreck. He shows Bram the anchor-stones. They went grey, he says, all at once at the end, after a slow year; and when the Dominion moved its draw onto another root the next spring, the stones never came back. "Dead crystal stays dead," says Merrow. "Stop the drinking and it doesn't matter to the grey ones. It's the ones still green you save, if you're quick."`,
            `The survivors have nothing to plough with but their own backs, and the ground is hard. Merrow looks at Dulcie for a long moment, and does not ask.`,
          ],
          choices: [
            {
              label: `Leave Dulcie with Merrow's people`,
              outcomes: [{ kind: 'remove' }, { kind: 'crystal', n: 4 }],
              after: [
                `He takes off her harness himself, puts the lead into Merrow's hand, scratches her between the horns, and does not look back for the first mile. She will plough beans in Haverwell. He walks on toward Vaskor alone with his rod and his father's crank, lighter by an ox and heavier by everything else.`,
              ],
            },
            {
              label: `Salvage Haverwell's winch-gear`,
              outcomes: [{ kind: 'fitting' }, { kind: 'scrip', n: -15 }],
              after: [
                `He spends a day stripping the dead winch-house of its good gear: a ratchet, two pawls, a length of chain worth more than the town, while the survivors watch and Merrow says nothing. They cannot use it; he can. He leaves them his coin for it, and knows that coin is not the same as a way to plough.`,
              ],
            },
            {
              label: `Take Merrow with you to the gates`,
              outcomes: [{ kind: 'card', id: 'tide-eddycourier' }, { kind: 'crystal', n: -1 }],
              after: [
                `Merrow packs a bag that night without being asked. "I couldn't hold mine," he says. "I'll see you hold yours." His people watch him go with faces Bram knows from Kitebarrow's dock decks: the faces of folk whose best hand has walked off to save someone else's town.`,
              ],
            },
          ],
        },
      },
      camp: [
        `He sleeps in the lee of a dead lift-tower near the caldera, where the ground under him trembles faintly with the draw of the Great Crystal, a feeling he knows from the floor of a winch-house under load. He takes out Nell's letters, all of them, and reads them in order by the light of a stub of candle, from "anchor nine is grey to the knee" in the spring to "holding" last week. Then he writes her one back, in case he does not walk out of the vaults. He tells her to have the crews grease every cable in the harbour, every one, and check every brake twice, and not to ask him why yet.`,
      ],
      boss: [
        `The draw-gates stand in a vault cut from the caldera rock beneath the Great Crystal: forty iron sluices in a ring, each as tall as a church door, each on its own chain and drum, and the hum of the roots coming through them is so loud that Bram feels it in his teeth. Marshal Ilse Corrow is waiting by the twenty-third gate with a ledger under her arm. A brass plate on its drum reads KITEBARROW HILLS.`,
        `"Winchmaster." Her voice is level. "Kale tells me you mean to close this one."`,
        `"It's drinking my harbour. Three thousand people hang off those stones."`,
        `"I know what it feeds." She opens the ledger. "Gate twenty-three feeds the southern furnace ring: the Low Ward's bread ovens, two hospitals, the water pumps for two hundred thousand people. Close it this winter and some of them freeze, and I write them in here with the rest." She lays her hand on the page. "I have burned towns for less than you are asking, and I have written every one down, and I would do it again. I do not keep this gate open because I enjoy it."`,
        `"No," says Bram. "You keep it open because it's not your harbour."`,
        `"Everyone's harbour is somebody's," says the Marshal, and closes the ledger. "Step away from the drum."`,
      ],
      victory: [
        `Corrow goes down against the twenty-second gate with her ledger in the dust, and her guard do not come, because her guard are on the vault floor. Bram walks to the drum of gate twenty-three and sets his father's crank handle in its spindle. It fits. Winch-work is the same everywhere.`,
        `He does not turn it yet.`,
        `"Haverwell," he says, without looking round. "You moved your draw off its root six years ago and the stones never came back. Dead crystal stays dead." He looks at the brass plate. "Closing this won't save my grey ones. It saves the green, for a while. Long enough."`,
        `"Long enough for what?" says Corrow.`,
        `"To bring her down." He has known it since the salt, since his father told him a winchmaster's art was knowing which way the load wants to go. "The day Kitebarrow sits on the hills, she stops burning crystal for lift. Nine hundred tons a year. Send your rail and it's yours, every ton, for your Low Ward's ovens." He turns the crank, and the gate comes down a foot at a time, groaning on its chain, and the hum in the vault drops a note. "Every load has a counterweight, Marshal. That's mine."`,
        `Corrow gets up slowly and watches the gate close. "It won't cover all of it," she says.`,
        `"No. It'll cover most. The rest goes in your book and in mine." She opens the ledger there on the vault floor and writes something, and he does not ask what.`,
        `Kitebarrow comes down on the first day of the frost. Every cable in the harbour, greased and checked twice, pays out under its winch, with the dock crews at the cranks and Nell calling the count from winch three and Bram on the high gantry calling it back. When anchor twelve gives way at the last, a hundred feet up, and what is left of the Rope Market tips toward the drop, it is his arm that goes up, and every free cable in the harbour swings across to haul its people up onto the main deck, porters and children and a Council clerk clutching his hat, before the timbers fall. Then the harbour settles onto the green hills with a sound like a long breath let out.`,
        `They call him Tollhook, Lord of Winches, after that, in the ground-floor taverns of Kitebarrow-on-the-Hills, and he lets them, because it makes Nell laugh. No cable slipped on his watch. He let every one of them go.`,
      ],
      defeat: [
        `Corrow's guard drag him out of the vault with his father's crank handle still in his fist, because nobody can prise it out of it, and they put him on the road west into the Greying as a warning to winchmasters. The frost is close. He knows the count of days without a calendar; he can feel it in his shoulders like a cable under load. He sits on a grey milestone and writes Nell a letter that says only: "Not yet. Hold." Then he gets up. The gate is still there. So is he.`,
      ],
    },

    underroot: {
      title: `Chapter Four: The Governor`,
      intro: [
        `Kitebarrow-on-the-Hills spends its first winter on the ground learning how to be a town. The dock families dig drains and argue over plots, the guild captains sulk aboard their moored ships, and nine hundred tons of lift-crystal that will never again hold a harbour in the sky go east by rail to Vaskor's Low Ward, as Bram promised the Marshal. Every morning he walks out to anchor nine, grey to the crown now and holding nothing, and pushes his sounding rod into the hill beneath it. By midwinter, for the first time since the spring, there is a hum, faint as a kettle two rooms away. The root under the hills is coming back.`,
        `Then the hum begins to go again.`,
        `The news comes by tern and by rumour together. Word of what a winchmaster did with a crank in the vaults has run down every dying root in Ardenmoor, and men from grey towns have marched on Vaskor with cranks of their own. Free Gauge sappers have blown the chains on two draw-gates. The Low Ward is colder than ever, because the crystal trains are late and the sappers are cutting rails. And Lieutenant Senna Kale, who never accepted the gate he closed, has gone below the gates altogether. She has taken the last loyal casters, and every holdout who lost something by it, down the drained galleries to the heart of the Ninth Root, where every root in the east begins. She means to open the deep taps by hand and freeze them open, so that no crank in Ardenmoor can ever close one again.`,
        `Below the deep taps, gates don't matter. If Kale opens them, the hum under the hills goes for good, and with it the fields the dock families are digging. Bram leaves Nell the town and the winches, takes his father's crank and his rod, and goes back east, and then down.`,
      ],
      battles: {
        a: [
          `Undercity holdouts block the first stair below Vaskor: Blackwick runners and Dominion furnace-men from the Low Ward, where the ovens have been cold since gate twenty-three came down and the crystal trains began running late. They have his face on a handbill: the winchmaster who shut the bread ovens. He sent them a counterweight. They have not seen it yet, and they are cold now.`,
        ],
        c: [
          `Root-wardens of the Ninth stand where the gallery first meets living root, Sedgekin spear-bearers who have guarded the way to the heart since before Vaskor had walls. They have heard about the man who closes roots with a crank. To them a winch on a root is a winch on a throat, whichever way it turns, and they will not let one more machine near the heart.`,
        ],
        e: [
          `The Choir of the Deep Fire walks down the gallery with censers and pitch, white veils beside Sedgekin who lost their groves to the Greying. They know his name. The Cantor told them the winchmaster heard him on the salt and brought his harbour down. They expect Bram to help them burn the heart and finish paying the debt. When he will not, they decide he was never one of theirs.`,
        ],
        g: [
          `Kale's rimeguard hold the frozen gallery: casters with frost on their sleeves, and Gale Exchange crews in Kitebarrow oilskins, guild captains' men who lost their sky-harbour the day it came down on the hills and never forgave the winchmaster who lowered it. Bram knows these faces too. Most of them he has hauled up off the docks at one time or another. They will not be hauled anywhere today.`,
        ],
        i: [
          `A Gale salvage barge hangs on cables in the great shaft, lowered by Kitebarrow's own guild captains with Free Gauge riggers on the winches. They are stripping the galleries of shard to buy lift-crystal and float the harbour again, over Bram's head and the town's vote. He can see from the ledge that their cables are rigged wrong. He means to tell them so, and then to stop them.`,
        ],
        k: [
          `The drowned strider stands to its hips in black water where a flooded gallery meets the root, a Dominion walking engine sunk before Bram was born and raised again on Blackwick pumps to guard the undercity's claim. Its legs are chained to iron rings in the rock to keep it from toppling. Bram looks at the chains, the rings and the load on them, and starts working out which link to break.`,
        ],
        m: [
          `Free Gauge sappers are setting charges on the heart's lowest taps, with Choir helpers carrying the powder. They learned from Bram that a root can be shut by hand, and they have decided a charge is quicker than a crank. Blow the taps and the heart bleeds out into the galleries in a night. They want his crank as a keepsake, and they want him to stand aside.`,
        ],
      },
      events: {
        b: {
          title: `Gate Twenty-Three`,
          text: [
            `On his way down through the caldera vaults Bram passes the ring of draw-gates, and gate twenty-three is where he left it: shut, its chain slack, its brass plate reading KITEBARROW HILLS. A woman in a hospital matron's grey is sitting on its drum with a lamp. She has been waiting for him. Her name is Orla Ness, and she runs the Low Ward's fever hospital, where there has been no heat for eleven days.`,
            `"The crystal from your harbour is on a train somewhere between here and the hills," she says, "with the rails cut in three places. I don't doubt it's coming. I have forty children in a ward with frost on the inside of the windows. Open it a quarter-turn. Just till the train comes. You've got the crank."`,
            `He has. A quarter-turn would warm the Low Ward within the hour. It would also send a quarter of Kitebarrow's root down the gate, just as the hum under the hills is struggling back. He looks at the drum and does the sum, as winchmasters always do, and does not like either answer.`,
          ],
          choices: [
            {
              label: `Open the gate a quarter-turn`,
              outcomes: [{ kind: 'crystal', n: -3 }, { kind: 'card', id: 'prism-pane-mender' }],
              after: [
                `He sets his father's crank in the spindle and turns it a quarter, and the chain takes the weight, and the gate lifts a hand's breadth. The hum in the vault rises a note. Orla Ness thanks him and runs. Her hospital fitter, a quiet man who mends pipes, stays behind and asks to come down with him. Somewhere under the hills, the hum fades again.`,
              ],
            },
            {
              label: `Buy her Blackwick crystal instead`,
              outcomes: [{ kind: 'scrip', n: -25 }, { kind: 'crystal', n: 2 }],
              after: [
                `He leaves the gate shut and climbs to the nearest green lantern instead, and buys Blackwick crystal for the hospital at the undercity's price, which takes nearly everything he carried down from Kitebarrow. It will keep the ward warm for a week. It came out of some other root. He tries hard not to think about which one.`,
              ],
            },
            {
              label: `Leave it shut: the train is coming`,
              outcomes: [{ kind: 'xp', n: 20 }, { kind: 'crystal', n: -2 }],
              after: [
                `"The train is coming," he says, and leaves the gate shut, and she looks at him the way the Low Ward looks at his handbill. He does not argue. Later, by lamplight, he writes the forty children into the back of his father's letter, under the grease prices, because the Marshal was right: some of it goes in his book.`,
              ],
            },
          ],
        },
        l: {
          title: `Ice on the Chain`,
          text: [
            `A cage lift hangs in a side-shaft on a single chain, sixty feet down and sixty to go, and Kale's rimeguard have frozen it there. The chain is white with frost. Inside the cage are six Free Gauge miners from the dead towns who came down after the heart with picks and hope; Kale's casters caught them halfway and left them as a warning. The chain is singing under the load. Bram knows that note. Frozen iron goes brittle, and this chain will part within the hour.`,
            `There is a hand-winch at the shaft head, seized solid with ice. Freed, it could haul them up slowly, if someone stands at the crank with the frost biting through his gauntlets for the whole climb. Or it could pay them down quickly to the flooded gallery below: a cold swim, but alive, and on the wrong side of the water to follow anyone anywhere.`,
            `Every minute here is a minute Kale spends at the deep taps. The miners have seen him. One of them, a boy, holds up a lamp so that Bram can see his face.`,
          ],
          choices: [
            {
              label: `Haul them up, however long it takes`,
              outcomes: [{ kind: 'crystal', n: -3 }, { kind: 'card', id: 'storm-tailrunner' }],
              after: [
                `He breaks the ice off the winch with his crank handle and hauls, a link at a time, for two hours, until his hands stop feeling the crank at all. The cage comes up white and the miners climb out alive. The boy with the lamp, a handcar pumper from a grey town on the northern line, will not leave his side after that.`,
              ],
            },
            {
              label: `Pay them down to the water`,
              outcomes: [{ kind: 'xp', n: 15 }, { kind: 'remove' }],
              after: [
                `He frees the brake and lets the cage down hand over hand, fast and smooth, the way you lower a load you cannot hold, and it meets the black water with a splash and six voices swearing. They will climb out on the far side, cold and alive and no use to anyone below. He does not wait to watch the boy's lamp go out of sight.`,
              ],
            },
          ],
        },
      },
      camp: [
        `He rests in a dead gallery close enough to the heart that its slow beat comes up through the floor, and out of habit he pushes his rod into the glass and listens. It is the same hum as the hill under anchor nine, only deeper: the same root, the same tired heart, a hundred miles from home. He sits with his back to the wall and works grease into his father's crank by the heart-light, the way his father did on winter nights, into every groove. He thinks of Nell calling the count from winch three. He thinks about how you hold a load that nobody can stand at forever.`,
      ],
      boss: [
        `The heart of the Ninth Root fills a cavern taller than Kitebarrow ever floated: a knot of green glass grown round itself for ten thousand years, beating weak and slow, with the Dominion's deep taps driven into it in a ring of brass. Lieutenant Senna Kale has frozen every one of them open. She stands at the last with her hands on its wheel and the ice climbing her arms, turning it a notch at a time, and the frost spreads from her palms down the spindle into the gear, until the whole tap is one white block that no crank will ever turn again.`,
        `"Winchmaster." She does not look round. "I told the Marshal you would close a gate. I did not think she would let you."`,
        `"She didn't let me. I paid for it. Nine hundred tons a year."`,
        `"On a train with its rails cut in three places." Another notch, and the ice creeps on. "You taught every grey town in Ardenmoor that the gates turn by hand. They are coming with cranks. The sappers are coming with powder. In a year the Great Crystal starves, and forty million starve under it. So I am freezing the taps open, all of them, and myself with them if it comes to that. Nobody turns these back. Not you, not the Marshal, not the Sovereign."`,
        `"You'll drink it dry."`,
        `"In thirty years. Thirty years of bread." Her eyes are pale as the frost. "You brought your harbour down to save it. I am holding mine up. It is the same work."`,
        `"It isn't," says Bram. "I let mine down slow." He takes the crank from his belt. "Step away from the wheel, Lieutenant."`,
      ],
      victory: [
        `Kale falls back from the tap with the frost still climbing her, Rimefall turned on herself, too cold to stand, and Bram catches her before she hits the glass. She weighs almost nothing. Her skin burns his hands through the gauntlets. He sets her down against the heart, where its slow warmth can reach her, and goes to look at what she has done.`,
        `Every deep tap frozen open, and the heart drinking out through all of them, beating slower. He could break the ice and shut them all, and the Great Crystal would starve in a season, and Kale would be right. He could leave them, and the heart would be dead in thirty years and the hills under Kitebarrow grey for good, and Kale would still be right. She has the sum. She has only ever had the one answer to it.`,
        `A winchmaster has another. You do not stand at a load forever. You hang a counterweight on it.`,
        `It takes him four days. He breaks the ice off the great tap a hand at a time with his father's crank, and from drowned chain and salvage cable and the gear of a dead lift he builds a governor: a weighted arm on the tap wheel, balanced against the heart's own swell. When the heart beats strong, the weight lifts, the tap opens, and the Great Crystal drinks. When it beats weak, the weight falls, the tap closes, and the heart rests. Nobody has to stand at it. Nobody can be bribed to turn it, or frightened, or begged at three in the morning by a matron with forty children in a cold ward. It answers only to the root. He rigs the rest of the ring the same way, tap by tap, and on the fourth night the heart's beat steadies, and stays.`,
        `Kale watches him the whole time, wrapped in his oilskin. On the last day she asks him to show her how it is balanced, and he does. Then she asks to stay and keep it greased. He thinks of his father, and says yes.`,
        `He comes home to Kitebarrow-on-the-Hills at the thaw. Nell meets him at anchor nine. He pushes his rod into the hill and they kneel together to listen, and the hum is there, faint as a kettle two rooms away, and this time it does not fade. They still call him Lord of Winches in the ground-floor taverns. He has built the one winch in Ardenmoor that nobody has to turn.`,
      ],
      defeat: [
        `Kale's cold comes off the heart like the bottom of a winter, and Bram wakes in the gallery above with frost in his beard and his father's crank frozen to his glove. Someone has dragged him clear; he never learns who. Below him the heart beats slower than it did. He sits in the dark, pushes the rod into the glass, listens to it fail, and does the sum, and knows near enough how many days he has. Then he thaws the crank against his own chest, gets up, and goes back down. Every load has a counterweight. He only has to get there and hang it.`,
      ],
    },
  },
};
