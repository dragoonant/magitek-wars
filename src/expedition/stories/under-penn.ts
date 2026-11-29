import type { HeroStory } from '../story';

export const STORY: HeroStory = {
  hero: 'under-penn',
  quest: `Mother Agna Vell has spent a year buying the claims of every town the Great Crystal drained. She carries them to Vaskor to present the largest bill ever written, and to settle one old debt of her own.`,
  chapters: {
    // ---------------------------------------------------------------- chapter one
    thrumhollow: {
      title: `Chapter One: The Collection Road`,
      intro: [
        `The goods train out of the north moves at the pace of a funeral, and Mother Agna Vell has never once asked it to hurry. She sits in the last boxcar on a cane chair her collectors carried up from the Lampwell, a rug over her knees and a pot of tea on the stove, and on her lap lies a book bound in green leather gone black at the edges. Her clerk, Teodor Pike, calls it the Long Ledger. She calls it the account.`,
        `Each page is a town. What the Great Crystal's draw has cost it is set down in plain figures: acres of dead field, wells gone to glass dust, herds, harvests, and children who went cold one winter and did not warm. At the foot of each page is a headman's mark and her own, and between them a small sum she paid in advance. For that sum the town has sold her its claim against the Cindral Dominion. Two hundred and twelve towns, a year of grey roads. When she presents the bill in Vaskor she will collect on all of them at once; the towns will have their share and the Blackwick its tenth. It is not charity. Nobody has ever accused Agna Vell of charity. It is simply the largest debt in Ardenmoor, and nobody else has thought to collect it.`,
        `One page is still blank. Thrumhollow sits on the richest seam on the line, and its deep pumps hum through your boots a mile out. A ledger that speaks for grey villages is a petition. A ledger that speaks for Thrumhollow is a bill. Foreman Otto Brandt runs the town, and Brandt has a deal with the Dominion: their trains pass, his pumps run, his people eat. He will not want his town's name on a bill sent to the people who hold his bread. He also owes her eleven hundred in scrip, and a green lantern has hung on his union hall for six years.`,
        `There is one more lantern, which Teodor never mentions. It hangs at Agna's own door on Lantern Row, and she lit it herself forty-one years ago. Nobody in the undercity has ever asked her what she owes, or to whom.`,
      ],
      battles: {
        a: [
          `The train stops at a toll-post of sleepers and sheet iron, and a Free Gauge rail patrol scrambles down the bank with rifles and a tally board. Brandt's road, Brandt's toll: every traveller pays at the post. Agna lent the union the money that laid half this track, and she does not pay tolls on her own iron. The patrol sergeant has never heard of her. He is about to.`,
        ],
        c: [
          `Sedgekin marsh scouts wait where the line bends along the reeds, tall and bark-grey, spears levelled at the boxcar. They have heard what her book holds and decided it is wicked: a merchant buying the deaths of roots page by page, as if a root could be owned. Agna would explain that she buys nothing from the roots, only from the people living over them. The scouts have not come to listen.`,
        ],
        e: [
          `Green lanterns hang on poles along the cart road ahead, one every hundred yards, and under them a Blackwick toll gang is charging carters in Mother Vell's name. Not one of those lanterns is hers. A counterfeit lantern is the one crime the Lampwell never forgives, because once a lantern means nothing, no debt in Vaskor can be called. These are her own people by trade. That makes it worse, not better.`,
        ],
        g: [
          `At the Coldwater pit Brandt's strikebreakers are clearing miners off the headframe, union men in moss-green with Ashen Choir zealots singing behind them. The Coldwater crews struck over pay, and last spring, before Brandt knew, they signed her ledger. A signed debtor is a client, and Mother Vell looks after her clients. She has the train halted at the pit siding, where the strikebreakers can see the green lantern hung from her boxcar door.`,
        ],
        k: [
          `The deep pump-house stands over the seam like a brick chapel, steam leaking from every joint. The guards at its gate are union men and Gale Exchange hirelings, paid by Dominion brokers to see that nothing troubles the deal. Brandt is inside with his engines. Agna has come a long way to put a page in front of him, and she will not do it through a gate.`,
        ],
      },
      events: {
        b: {
          title: `A Claim Sold Twice`,
          text: [
            `Hollin's Well is a grey village of forty roofs beside the line, and its headwoman, Bett Calder, signed the ledger last spring for eighty scrip. Teodor finds the trouble before the tea is poured. A Gale Exchange broker came through in summer and bought the same claim again, for a hundred and twenty, on a paper that says the grievance of Hollin's Well against the Dominion now belongs to the Exchange. The broker's clerk is still here, waiting on a cart that has not come: a nervous young man with ink to his wrists.`,
            `Bett Calder does not pretend. The winter will be hard, the wells are dust; they took both sums and spent both. "You'd have done the same," she says. Agna would not have, and both women know it. A claim sold twice is worth nothing to either buyer: the Dominion's clerks will find the second paper and throw out the first. The rule of the Lampwell is old and simple. A bad debt is called in, or the next village learns it need not keep its word.`,
            `Behind Bett a child watches the old woman in black with the lantern case. Teodor waits, pen raised.`,
          ],
          choices: [
            {
              label: `Call in the advance`,
              outcomes: [{ kind: 'scrip', n: 25 }, { kind: 'crystal', n: -2 }],
              after: [
                `Bett Calder pays the eighty back in coin and seed-corn, and the village stands in the lane and watches it loaded. Nobody throws anything; Hollin's Well is too tired for that. Teodor enters the page as closed. Word will run down the line that Mother Vell's paper holds, which is what she wanted. The child does not watch her leave.`,
              ],
            },
            {
              label: `Buy out the broker's paper`,
              outcomes: [{ kind: 'scrip', n: -25 }, { kind: 'card', id: 'tide-ripplescribe' }],
              after: [
                `Agna pays the broker's clerk more than his master paid for the claim, and he signs the Exchange paper over to her with shaking relief. Then, unasked, he says his master will never forgive the price, and wonders whether she needs a man who reads contracts. Teodor looks over the boy's handwriting and nods once. The village keeps its claim, and the ledger gains a clerk.`,
              ],
            },
            {
              label: `Tear the page from the book`,
              outcomes: [{ kind: 'remove' }, { kind: 'xp', n: 15 }],
              after: [
                `She cuts Hollin's Well out of the ledger with Teodor's penknife and hands the page to Bett Calder. The village keeps both sums and loses its share of everything after. It is the cleanest answer and the coldest, and Agna gives it without raising her voice. The book is one page lighter. She feels the difference in its weight the rest of the road.`,
              ],
            },
          ],
        },
      },
      camp: [
        `They camp in the lee of a slag heap above the Thrumhollow valley, where the pumps come up through the ground like a held note. Gethin Fallow, her doorman for twenty years, builds the fire; Teodor reads the day's pages by it, lips moving. Near midnight he closes the book. "You've never put Thrumhollow's worth at less than the whole ledger," he says. "Why that town?"`,
        `Agna watches the pump-house lamps below. "Because it is not grey yet. Every other page is a bill for what was taken. Thrumhollow is a bill for what is being taken. The Dominion can argue with the dead, Teodor. It cannot argue with a town that is still humming."`,
        `He writes nothing down. After a while he asks about the other lantern, the one at her own door, and she lets the fire answer for her.`,
      ],
      boss: [
        `Brandt meets her on the pump-house floor between the great beam engines, sleeves rolled, a lamp in his fist. He is a heavy grey man who looks as though he has not slept since the deal was signed. Above him the pumps rise and fall, each stroke lifting a ton of black water out of the seam.`,
        `"Mother Vell. I'd have sent a cart if I'd known you were coming yourself. You'd have paid the toll on it."`,
        `"I have never paid a toll on iron I bought, Foreman," says Agna. Teodor opens the ledger on a crate between them, at the blank page. "Thrumhollow's claim. Sign, and the lantern comes down off your hall today. The eleven hundred is forgiven."`,
        `Brandt looks at the page for a long time. "You know what that is? That's my town's name on a bill to Vaskor. Their trains stop. The coal for my pump furnaces stops, and the grain with it. These engines run dry inside a fortnight, the water comes up, and four thousand people learn what a drowned mine smells like."`,
        `"The root under you is dying either way," she says. "I am offering you a share of the price."`,
        `"And I'm not selling next year to pay for this winter." He sets the lamp down on the crate, very carefully, beside her book. "Hang your lantern on the pumps if you like, Mother. But you'll take my name out of here over my lads."`,
      ],
      victory: [
        `The fighting ends among the beam engines, and the pumps never miss a stroke. Brandt sits on a coil of hose with blood in his beard and watches Teodor pick the ledger up off the floor. Agna does not put the pen in his hand. A name taken by force is worth nothing in a Dominion court, and she has not come this far for paper she cannot collect.`,
        `"Here are my terms," she says instead. "Your name goes in sealed. Teodor stitches the page shut, and it is opened in Vaskor or not at all. If they close the line because of it, the Lampwell pays for your coal and your grain until they open it again. In writing. I will owe Thrumhollow."`,
        `Brandt laughs, the first time she has heard him do it. "You? Owe?"`,
        `"It has been known," says Agna.`,
        `He signs. Teodor sews the page shut with black thread, and Agna takes the green lantern down from the union hall with her own hands, which nobody in Thrumhollow has ever seen a Blackwick do. That evening a boy runs up from the railhead with a card printed with a white kite and four lines in a quick, elegant hand. Captain Dasha Quill of the Halcyon Debt has heard that Mother Vell carries a book, and would very much like to read it. The road to Vaskor runs over the Rimeglass Flats, and Quill holds the crossing.`,
      ],
      defeat: [
        `The Thrumhollow road turns her back. Her collectors carry the wounded onto the goods train, the ledger comes away dry in its wrappings, and the pumps go on humming in the valley as though she had never come. Teodor counts the damage aloud, out of habit: men hurt, scrip spent, Thrumhollow's page still blank. Agna lets him finish. Then she tells him to find a faster train, because they are coming back, and in forty years she has never once let a debtor believe that time was on his side. Patience is the one thing she has more of than Brandt.`,
      ],
    },

    // ---------------------------------------------------------------- chapter two
    rimeglass: {
      title: `Chapter Two: The Note on the Halcyon`,
      intro: [
        `South of Thrumhollow the grass gives out, and then the soil, and then there is only the Rimeglass: a plain of white salt crust strewn with shattered crystal, mile on mile of it, every shard the dead heart of a root that broke long ago. Armies have fought over it for three years and their wrecks lie where they fell. Agna crosses it on a hired salt-sledge behind a crawler engine, the ledger in a tin box under her seat and Thrumhollow's sealed page sewn into its spine.`,
        `The book is heavier now than paper ought to be. Word of it has run ahead of her, as word does. Dominion assessors have posted a warrant for "a ledger of seditious claims", and in the broking houses of Kitebarrow men are guessing what it would fetch. To the Dominion it is more than two hundred witnesses to burn. To anyone else it is a lever under the Gear Citadel.`,
        `Captain Dasha Quill holds the crossing from the deck of the Halcyon Debt, and everyone who crosses the Flats pays her or is sold. Agna knows the Halcyon well. Nine years ago she lent Quill the money to buy her, at a rate Quill called robbery and signed anyway, and a green lantern has hung over the Halcyon's mooring at Kitebarrow ever since. Quill has made three payments. A debtor who wants your property, Agna has always found, is the most dangerous kind there is.`,
        `She has another reason to dislike the Flats, and she does not give it to Teodor. She has not crossed them in forty-one years. She knows exactly how long.`,
      ],
      battles: {
        a: [
          `Gale Exchange hired guns ride down out of the glare on salt-skiffs, with a handful of Free Gauge deserters among them who have learned there is better money in bounties than in rails. Some Kitebarrow broker has put a price on the ledger without asking its owner. Agna does not bargain with hirelings. She bargains with whoever pays them, and to reach that person the hirelings must first be set aside.`,
        ],
        d: [
          `Ashen Choir pilgrims walk the salt in white veils, burning heaps of shattered crystal and singing over the smoke that the world's debt must be paid in fire. When they learn what her book is, they want it on the pyre. A debt written down, their cantor says gently, is a debt kept alive. Agna has heard the argument before. It is always made by people who are owed nothing.`,
        ],
        f: [
          `A Dominion strider crew comes out of the haze on two iron legs, red lacquer chipped white by the salt, with Ashen Choir prisoners roped behind it to clear the shards from its path. Its commander carries an assessor's warrant for her ledger, signed and stamped in Vaskor. He is only doing his duty. So is she. A strider's legs are the one thing on the Flats that cannot be bought, so they will have to be stopped.`,
        ],
        g: [
          `The salt-flat scavengers who strip the old battlefield work under a Blackwick licence, hers, with Sedgekin bone-pickers who know the ground. Their boss, Mag Tench, has always paid her share. This season Tench has found a richer buyer: the Dominion's quartermaster pays well for a ledger, and Tench reckons an old woman a long way from the Lampwell cannot call in much. Agna means to correct the reckoning.`,
        ],
        k: [
          `Kitebarrow marines drop from the Halcyon Debt's cables in a ring around the sledge, hooks and carbines and a few Free Gauge riggers who sold their skills to Quill. Their orders are to take the tin box and leave the old woman on the salt. Agna has always valued a clear instruction. She has one of her own for Gethin Fallow and her collectors, and it is shorter.`,
        ],
      },
      events: {
        c: {
          title: `The Last Chimney in Marrowby`,
          text: [
            `Half a day into the Flats the crawler passes a stump of brick standing out of the salt, then another, then the shape of a street. Teodor reads the old marker by the track: Marrowby. Smoke rises from one hut at the end of the street, a shelter of salt blocks roofed with strider plate, and an old woman comes out to watch them pass. She is the only person who lives here. She has lived here, she says, since the root broke.`,
            `Her name is Dagny Orr, and when she hears what the book is, she asks to sign it. Marrowby was the first village to go, forty-one years ago, before anyone had a word for the Greying, and nobody has ever written down what it lost. Agna has not moved since the marker. Dagny looks at her a long moment, at her face and her hands, and says quietly, "I know you. You were the tunnel girl from Vaskor. You came through with the Dominion engineers, the summer before."`,
            `Teodor's pen stops. When Agna speaks, her voice is perfectly level. "Write her claim," she says. Then, to Dagny Orr: "What price?"`,
          ],
          choices: [
            {
              label: `Pay Marrowby's claim in full`,
              outcomes: [{ kind: 'scrip', n: -30 }, { kind: 'xp', n: 20 }],
              after: [
                `Agna empties the strongbox onto Dagny's table, every coin the sledge carries, and writes Marrowby on a clean page in her own hand. Dagny counts none of it. "That's not what it's worth," she says. "No," Agna agrees. "It is what I have with me." Teodor says nothing for a very long way, and keeps glancing at her when he thinks she cannot see.`,
              ],
            },
            {
              label: `Write it at the standard rate`,
              outcomes: [{ kind: 'scrip', n: -10 }, { kind: 'order', id: 'iron-discipline' }],
              after: [
                `She pays the same eighty she paid Hollin's Well and every town after, and Dagny Orr takes it without a word. A rule is a rule because it does not bend for the hand holding the pen. Agna believes that. She believes it all the way across the Flats, with her jaw set, and it costs her something every mile to keep believing it.`,
              ],
            },
            {
              label: `Leave Marrowby out of the book`,
              outcomes: [{ kind: 'remove' }, { kind: 'xp', n: 10 }],
              after: [
                `"Not this one," Agna says, and Teodor closes the book. Dagny Orr laughs, a dry sound like salt underfoot. "No. You'd never make it add up." The crawler moves on. Behind them the smoke goes up from the last chimney in Marrowby, and Agna does not look back at it once, which Teodor notices and does not mention.`,
              ],
            },
          ],
        },
        l: {
          title: `The Sovereign's Tenth`,
          text: [
            `On the last night before the crossing a Dominion courier rides out to the sledge under a white pennant: a careful man in a grey greatcoat with a letter case stamped with the brass wheel of the Citadel. He does not threaten. He has an offer, and it bears the seal of Sovereign Maudrey Hale herself. The Dominion will pay every town in the ledger one tenth of its claim, in scrip, before the winter, if the ledger is delivered to the Citadel and the claims released.`,
            `Teodor works the sum in his head and goes pale. It is more money than most of those villages have seen in a generation, and it is certain, and it is now. The full price, collected in Vaskor, might be ten times as much. It might be nothing, if the Marshal simply shoots the woman presenting it. "A tenth in the hand, Mother Vell," the courier says reasonably, "is a great deal more than nothing later. You of all people know what a sure payment is worth."`,
            `She does. It is her whole trade.`,
          ],
          choices: [
            {
              label: `Sell him the smallest towns' pages`,
              outcomes: [{ kind: 'scrip', n: 30 }, { kind: 'remove' }],
              after: [
                `She cuts out the forty smallest villages, the ones that would starve first, and sells the courier their claims for the Sovereign's tenth. They will eat this winter. The book that goes on to Vaskor speaks for fewer people, and the courier rides away pleased with himself, which Agna dislikes far more than the arithmetic.`,
              ],
            },
            {
              label: `Send him back with the full price`,
              outcomes: [{ kind: 'xp', n: 15 }, { kind: 'crystal', n: -2 }],
              after: [
                `Agna names the whole sum, every page, and tells the courier the Sovereign may have it in writing whenever she likes. He leaves empty-handed and offended. An hour before dawn a Dominion battery on the far ridge drops three shells near the sledge, close enough to crack the salt, not quite on it, which is the Citadel's way of answering a letter.`,
              ],
            },
          ],
        },
      },
      camp: [
        `They camp in the lee of a dead strider, its cab open to the stars, and the salt glows faintly blue around them where the shattered crystal still holds a little light. Teodor cannot sleep. He sits by Agna with the ledger on his knees and says, carefully, that he has kept her books for thirty years and has never found the page that matches the lantern at her door.`,
        `"There is no page," she says. "I never wrote it down." She looks out over the glittering ground. "I was nineteen. I ran the galleries under the caldera for anyone who paid, and the Dominion's engineers paid very well." She stops there, and Teodor does not push. In the morning she is up before him, looking south at the long shadow of the Halcyon Debt against the sunrise.`,
      ],
      boss: [
        `The Halcyon Debt rides at anchor over the crossing, a long brass-ribbed hull under three kite-sails, her cables pegged into the salt. Quill comes down a rope ladder to meet the sledge in a dusk-blue greatcoat, a pistol on each hip and a chart case under her arm, and bows to Agna as low as the coat allows.`,
        `"Mother Vell. I'd ask after your health, but you look as though you'll outlive us all out of spite."`,
        `"Captain. You are four payments behind."`,
        `"Three, I'd have said, but you're the one with the book." Quill taps the tin box with her boot. "I have a buyer for that. The Marshal's quartermaster. Enough to clear my note with you in full and own the Halcyon outright. You'd be paid, Mother. Only with your own property."`,
        `"It is not for sale."`,
        `"No. I didn't think so. So I brought something else." Quill unrolls a map along the sledge rail: the caldera under Vaskor, the old galleries in brown ink, and one deep shaft drawn in a Dominion engineer's hand forty years old. Beside it, a note. Way to the deep root shown by the runner girl A. Vell. Paid in full.`,
        `"Best map I own," says Quill. "Present your bill in Vaskor and I sell this to every newssheet in the ring city. Everyone learns who showed them the way down. Your book will be worth what a confession's worth." Agna looks at the map a long time. Teodor looks at her. "Then we have each brought something to the table," she says. "Let us see whose is worth more."`,
      ],
      victory: [
        `Quill ends the fight sitting in the salt with her hat gone and a marine's cutlass across her knees, laughing at herself. "Well. That's the Halcyon repossessed, I suppose."`,
        `"No," Agna says. "I want the map."`,
        `Quill stares. Agna has Teodor bring the Halcyon's note out of the tin box, nine years of interest on it, and tears it in half in front of her: the whole debt, for the map and Quill's word that there is no copy. Quill, who has sold copies of everything she ever owned, gives her word and for once in her life means it. "You could have burned the map and kept the note," she says. "That's what I'd have done."`,
        `"I know," says Agna.`,
        `That night, by the dead strider's cab-lamp, she opens the Long Ledger to its first page, which has always been blank, and writes in her own hand: Agna Vell, of Lantern Row, for the way to the deep root: owing. She writes no sum. She does not know one large enough. Teodor reads it over her shoulder and puts his hand on hers, which he has not done in thirty years.`,
        `South of the Flats the grass is grey all the way to the horizon. Beyond it lie the ring city, the Gear Citadel, the Great Crystal and the Marshal who guards it. Agna has a bill to present. Now it has a name at the top.`,
      ],
      defeat: [
        `The Rimeglass turns her back. The crawler limps north across the salt with a cracked firebox and two of her collectors laid out on the tin box for want of anywhere else, and Teodor sits up all night keeping the ledger dry. The Flats glitter around them, every shard catching the moon. Agna watches them and does not sleep. She knows this ground better than she has told anyone, Teodor included, and she will cross it again, with a stronger crawler and a better price. Some debts can wait forty years. This one has waited long enough already.`,
      ],
    },

    // ---------------------------------------------------------------- chapter three
    vaskor: {
      title: `Chapter Three: The Bill Presented`,
      intro: [
        `The Greying begins a day out from Vaskor and does not end: grass the colour of cold ash, orchards dead in their rows, villages with their doors open and nobody inside. Agna has driven through it all her life, and for most of that life she could tell herself it was the Dominion's doing alone. She knows better now, and so does Teodor, and the first page of the Long Ledger says so in her own hand.`,
        `Then the caldera rim, the smokestacks, and the ring city sunk inside it, black iron and brass and soot, with the Gear Citadel stepped at its centre and the Great Crystal's teal light leaking from every crack in its face. Beneath the ring city lies the Lampwell, and beneath the Lampwell lie the galleries. They are hers. Every grate and culvert and worked-out seam under Vaskor answers to a green lantern, and the oldest and deepest of them, the Blind Shaft, runs down to the deep root where the Great Crystal drinks. She knows the way. She sold it once.`,
        `The bill is ready. Its price is plain: the Dominion pays the drained towns a tithe of every weight the Great Crystal draws, the draw is cut by a third, and the Blackwick takes its tenth for the collecting. If the Citadel refuses, the Blackwick closes the Blind Shaft, and the Great Crystal starves on the thin roots above it. The Crystal, or its price. She has never offered anyone a third choice.`,
        `Marshal Ilse Corrow rings the Great Crystal with her strider legions, and the Marshal does not bargain. Agna has never needed anyone to bargain. She has only needed them to understand what they owe.`,
      ],
      battles: {
        a: [
          `In the alleys of the outer ring a Blackwick press gang is loading men into a cage-wagon for the draw-houses, the way that trade has always run. The gang belongs to Ludo Carne, who holds the river quarter and tells anyone who will listen that Mother Vell is old, her ledger is bad business and the Citadel pays better than the dead. The Citadel has paid him to stop her at the gates. He has sent his best.`,
        ],
        b: [
          `In the old galleries under the caldera rim the Choir of the Hush is singing, white veils grey with soot, carrying oil down towards the Great Crystal behind Blackwick guides who sold them the way. They mean to burn it and pay the world's debt in one fire. A shattered Crystal pays nobody and starves forty million. Agna wants the Dominion to pay, not to die. The guides will answer to her afterwards.`,
        ],
        f: [
          `Where her galleries meet the Citadel's frost-culverts, Lieutenant Senna Kale waits with a cordon of caster officers, breath white, veins glowing teal under the skin. A Gale Exchange informer sold them the route for a good price. Kale is loyal and cold and very good at her work, and no ledger written will move her an inch. She will have to be moved some other way.`,
        ],
        g: [
          `A Dominion strider column is walking the ring road above the galleries, forty tons to a leg, and every step brings soot and grit down from the roof. Her runners say the old seam under the road will not hold through another column, and her way to the Citadel runs through that seam. She has the street grates opened, and her collectors climb up into the road to stop the column on the iron.`,
        ],
        j: [
          `At the Gear Citadel's lowest gate, under the brass wheel, the Citadel guard stand in red lacquer beside pressed Free Gauge engineers in leg-irons, the men who keep the draw running. Agna does not need to pass the guard, only the gate behind them, which opens on the stair down to the root chamber. Half those engineers come from towns that are pages in her ledger. Some of them may remember signing.`,
        ],
        l: [
          `The Citadel strider guards the last door: a walking engine of black iron two storeys high, with Sedgekin root-singers kneeling in its shadow, singing the deep root quiet so it will not feel the draw. The Dominion pays their clans in seed-grain for the song. Agna has heard it in the galleries for forty years without knowing what it was. Tonight she knows, and she means it to stop.`,
        ],
      },
      events: {
        c: {
          title: `Lantern Row`,
          text: [
            `The quickest way from the outer ring to the Blind Shaft runs down Lantern Row, the oldest street in the Lampwell, and Agna walks it on foot. Every door on the Row has a green lantern. Every house owes. The people come out to watch her pass, as they always do, quietly, because they know her face and the face of the man with the book.`,
            `At the bottom of the Row, Mirrin Sope waits in her doorway with her son. Her husband died in a draw-house two winters ago; Agna paid for the burial, and the note is still open, and Mirrin has paid on it every week since. The boy, Kell, is twelve and quick. Mirrin has heard where Agna is going. She asks, chin up, whether Kell can run with the collectors tonight and work the note off in one night instead of ten years, as the Lampwell sometimes allows. Kell says he can find any grate in Vaskor in the dark.`,
            `Agna's own door is ten houses up the Row. Its lantern is burning. Mirrin's eyes go to it, and then away.`,
          ],
          choices: [
            {
              label: `Take the boy as a runner`,
              outcomes: [{ kind: 'card', id: 'under-fuserunner' }, { kind: 'crystal', n: -2 }],
              after: [
                `Kell runs ahead of them into the dark with a shuttered lamp, and he is as good as he said, better. Twice he finds a grate Gethin swears was bricked up years ago. The note will be closed by morning, if he lives to morning, as agreed. Mirrin Sope does not thank her. Agna did not expect it. A bargain is a bargain, and she has never pretended hers are kind.`,
              ],
            },
            {
              label: `Close the Sope note unpaid`,
              outcomes: [{ kind: 'scrip', n: -20 }, { kind: 'xp', n: 15 }],
              after: [
                `Agna has Teodor strike the Sope note through as paid, and lifts the green lantern off Mirrin's door herself. It is not mercy, she tells Mirrin; it is a payment on account. Mirrin does not understand, and Agna does not explain. The whole Row watches her walk on. Ten houses up, her own lantern is still burning.`,
              ],
            },
            {
              label: `Let the note stand as it is`,
              outcomes: [{ kind: 'scrip', n: 15 }, { kind: 'order' }],
              after: [
                `"The note stands, and the boy stays home," Agna says. "He is no use to me dead, and you would never pay it then." Mirrin hands over the week's coins, as she does every week, and Teodor writes them in. It is the kindest thing Agna can think of that is still business. She is not certain it is kind.`,
              ],
            },
          ],
        },
      },
      camp: [
        `They rest in a dry culvert under the Lampwell, close enough to the Great Crystal that the stone hums faintly against their backs. Gethin keeps the watch. Teodor asks her, at last, what she means to pay.`,
        `"Everything," Agna says. "My houses on the Row. My strongrooms. What I was paid for the way down forty-one years ago, and all I made from it after, with interest. And the Shaft itself. I showed them the way to the deep root. I will shut it with my own hands, as far as it can be shut."`,
        `Teodor is quiet a while. "That is not a good bargain, Mother." She very nearly smiles. "No. It is a fair one. I have made a great many good bargains, Teodor. I should like, once, to make a fair one."`,
      ],
      boss: [
        `The root chamber lies under the Gear Citadel like the inside of a bell: a vault of black rock and brass bracing, and in its middle the base of the Great Crystal rising out of the floor and up through the ceiling towards the city, teal and enormous and humming. Marshal Ilse Corrow waits beside it with her guard, a black oilcloth ledger open in her hands.`,
        `"Mother Vell. I was told you'd come up through the floor." She closes the book on one finger. "Every town I've burned is in here. I read it every night. I expect yours is longer."`,
        `"Longer," Agna agrees, "and with one more at the front." Teodor opens the Long Ledger on the brass rail beside the Crystal, at the page in her own hand. Corrow reads it, and something in her tired face shifts a little.`,
        `Agna lays out the price as she would to any debtor: a tithe of every weight drawn, paid to the towns; the draw cut by a third; the Blackwick's tenth for collecting it. "Refuse," she says, "and I close the Blind Shaft tonight. The Crystal starves on the upper roots, and you explain to forty million why."`,
        `"Close it and they starve," Corrow says. "Your towns along with mine."`,
        `"Then you had better pay."`,
        `Corrow shakes her head slowly. "I don't bargain with the Crystal, Mother. I guard it. That book doesn't leave this room." She hands her own ledger to her aide and draws her sword.`,
      ],
      victory: [
        `Corrow goes down on one knee by the Great Crystal, her guard scattered and her sword on the brass floor, and does not rise. She is not dead. Agna has no use for a dead Marshal. A debt needs somebody alive to pay it.`,
        `Agna does not close the Blind Shaft, not all the way. She goes down into it instead, with Gethin's lamp and Teodor's arm, down the iron ladder she first climbed at nineteen with three Dominion engineers behind her, to the valve wheel at the bottom where the Great Crystal's taproot drinks from the deep root. The wheel is stiff with forty years of rust. She turns it a third of the way herself, until her palms bleed, and far above them the Crystal's hum drops by a note. Not starved. Not shattered. Drinking slower. Teodor has read the Archwright's survey, and he works the sum aloud on the ladder: eleven years becomes something nearer thirty. Time bought. Not given.`,
        `When they climb back up, Corrow is sitting against the Crystal's root with her own ledger open, listening to the new note of the hum. Teodor gives her the figures. She has read the survey too; she knows what eleven years means, and what thirty means. She is quiet for a long time. Then she takes Agna's book and signs the bill at the foot of its last page, under every town in it, and sends it up to the Sovereign under her own seal. "She'll stamp it," the Marshal says. "She'd rather pay you than explain to the city why the Crystal went quiet." Three days later the decree comes down to the Lampwell in brass. The Blackwick takes its tenth. Agna never pretended it would not.`,
        `The rest she pays herself. Her houses on Lantern Row are sold into the towns' fund, her strongrooms are emptied into it, and so is every scrip she ever made from the way down, with interest that Teodor works to the last copper. It takes him a week. At the end of it she is not poor, exactly. She is even.`,
        `On the eighth night she walks up Lantern Row alone, to her own door, where a green lantern has burned for forty-one years. She lifts it off its hook. It is lighter than she expected. She blows it out.`,
        `They call her something new in the undercity now: Agna Vell, Whom Every House Owes. Every house in Ardenmoor that will see thirty winters instead of eleven owes her the difference, and the Dominion owes her a tithe on every weight it draws. She means to collect, of course. Slowly, in a different coin. She has always been patient.`,
      ],
      defeat: [
        `Vaskor turns her back at its gates. Her collectors carry her down into the Lampwell, and the city above goes on burning crystal by the ton as though no book had ever been written. Teodor binds her hands and keeps the ledger dry. The towns are still on its pages, her own name is still at the front, and the Blind Shaft still runs down to the deep root, waiting for her. The Marshal will not have forgotten her face. Good. Agna Vell has never let a debt be forgotten, and she does not intend to let the Dominion forget this one.`,
      ],
    },

    // ---------------------------------------------------------------- chapter four
    underroot: {
      title: `Chapter Four: Principal and Interest`,
      intro: [
        `Winter comes early to Vaskor, and colder than anyone living can remember. The Great Crystal drinks a third less than it did, and the ring city feels every weight of it: furnaces banked at night, trams running half their routes, bread a copper dearer on every street. The tithe carts go north each week under the Marshal's seal, as the decree promised, and the grey towns eat. The ring city, for the first time in two hundred years, does not eat quite so well.`,
        `The Lampwell feels it first, as the Lampwell always does. The draw-houses on Lantern Row have closed for want of vapour to sell, and their tenders stand in doorways with nothing to tend. Ludo Carne tells the river quarter that Mother Vell sold their wages to pay the towns, and he is not entirely wrong. Agna lives in two rooms over a chandler's shop now. The hook by her door is empty. People still lower their eyes when she passes; they are no longer quite sure why.`,
        `Then, on the longest night of the year, Gethin Fallow comes up out of the Blind Shaft with frost to his elbows and two fingers he will not keep, and tells her that Lieutenant Senna Kale has gone down. Kale and the last casters loyal to the old answer, and with them every holdout the settlement ruined: Carne's men, broken Citadel clerks, salvors, sappers and zealots. They have gone past the valve wheel, down the drained galleries to the heart of the Ninth Root itself, where the old engineers drove the deep taps and sealed them. Kale means to open them by her own hand. She has taken Teodor Pike, because he is the only man alive who carries the figures in his head.`,
        `Agna puts on her coat. A debt that has been paid and is then unpaid is the worst kind there is. And Teodor has kept her books for thirty years. She does not intend to let anyone else close them.`,
      ],
      battles: {
        a: [
          `The holdouts hold the head of the Blind Shaft: Ludo Carne's collectors in soot-black coats, and beside them Citadel clerks and draw-house overseers in good wool gone shabby, men the settlement put out of work. Kale promised them the old city back. They have heard that Agna paid the towns with their wages, and none of them has ever had the chance to say so to her face. They mean to take it now.`,
        ],
        c: [
          `Below the valve wheel the galleries narrow and turn green, and Sedgekin root-wardens of the Ninth stand across the way, bark-skinned and silent, their hands flat to the glass walls. They came down when they heard the root cry out under Kale's frost. They have also heard of the tunnel girl from Vaskor who showed the engineers this road, and they see no reason to let her walk it twice.`,
        ],
        e: [
          `In a cavern lit by their own torches the Choir of the Deep Fire is singing: Ashen Choir penitents, and Sedgekin who would rather see the heart burn clean than be drunk dry. They are carrying oil down towards it, to end the drinking for good. Agna has spent a year arranging for the Dominion to pay. A burned heart pays nobody and starves everyone, and she will not stand aside for it.`,
        ],
        g: [
          `The gallery ahead is white from wall to wall, frost thick as fleece, and Kale's rimeguard hold it: caster officers who would not stay above, their veins burning teal under the skin, with Gale Exchange gunners hired to cover them. Their breath does not steam. Somewhere beyond them Teodor is being made to read figures aloud. The rimeguard have orders to let nobody through, and they have never yet failed an order.`,
        ],
        i: [
          `Where the drained galleries open onto a flooded seam, a Gale Exchange salvage barge is working by lamplight, Free Gauge hands at its pumps, stripping brass from the old engineers' workings and charging passage across the black water. Kale's people crossed an hour ago and paid well to make sure nobody follows. The barge master knows exactly who Agna is. He has simply decided she is worth less than his fee.`,
        ],
        k: [
          `Forty-one years ago, the summer Agna led the engineers down, a strider fell through the gallery floor into the flooded seam and never came up. She heard it go. It stands in the water now, rust-red and streaming, with Blackwick scavengers who have lived in its hull for years working its levers, and Kale's holdouts have fed it crystal to make it walk. Agna has owed that wreck a look for a very long time.`,
        ],
        m: [
          `Free Gauge sappers out of the northern pits are packing powder into the rock above the heart, with Ashen Choir fire-handlers to keep the fuses lit. Kale hired them at triple wages to break the seals if her frost will not. Some of their towns are pages in the Long Ledger; their share is coming, over thirty years, and they need the money this winter. Agna understands them perfectly. She cannot let them light it.`,
        ],
      },
      events: {
        b: {
          title: `The Tenders at the Shaft`,
          text: [
            `The Lampwell knows where she is going before she reaches the Shaft, and forty people are waiting at its head in the cold. Draw-house tenders, mostly: men and women who breathed vapour for a living until the draw was cut and there was none left to breathe. Their spokesman is Harl Brisk, who ran the vats on Lantern Row for twenty years and paid her rent on time for every one of them. He does not shout. He asks her what they are supposed to eat.`,
            `Kale's holdouts have been down the Row, Harl says. They promised that when the deep taps open, the draw-houses open with them, and wages come back by spring. Half the tenders went down after them. These forty stayed, because the Row has always waited to hear what Mother Vell says before it does anything, and they want to hear it now.`,
            `Agna has a great many answers. Most of them are true. None of them is bread.`,
          ],
          choices: [
            {
              label: `Pay them a month's wages`,
              outcomes: [{ kind: 'scrip', n: -25 }, { kind: 'card', id: 'under-leechoverseer' }],
              after: [
                `She pays every tender a month's wages out of what the Blackwick's tenth has brought in, and Harl Brisk counts it out to them himself. Then he buttons his coat and says he will come down with her, since he knows the old vat pipes better than any map. It is not loyalty, he tells her. It is a month's work, and he means to earn it.`,
              ],
            },
            {
              label: `Walk through them without a word`,
              outcomes: [{ kind: 'crystal', n: -3 }, { kind: 'xp', n: 20 }],
              after: [
                `She walks through them, and they let her, because they always have. At the shaft-head somebody throws a lump of coal. It catches her above the eye, and she goes down the first ladder with blood on her collar. She does not look back. They have every right to throw it. She has every right to keep walking.`,
              ],
            },
            {
              label: `Sign them onto the tithe carts`,
              outcomes: [{ kind: 'scrip', n: -10 }, { kind: 'order', id: 'quick-muster' }],
              after: [
                `She signs them onto the tithe carts on the spot, every one, at a carter's wage out of the Blackwick's tenth: hauling grain north to the towns their vapour once helped to grey. Harl Brisk reads the paper twice. "That's a fair bargain," he says, as though it surprises him. A dozen of them follow her down the first ladder anyway.`,
              ],
            },
          ],
        },
        l: {
          title: `The Engineers' Hut`,
          text: [
            `Beyond the flooded seam the gallery climbs into a dry chamber she remembers, and in it, untouched for forty-one years, stands the engineers' hut: a box of riveted plate with a stove, a drawing table, three bunks and a tin of biscuits gone to dust. She was nineteen and slept on the floor of this hut for a week. On the table, under a skin of crystal grit, lies the head engineer's day-book. She opens it before Teodor can stop her, except that Teodor is not here to stop her.`,
            `Her own name is in it, as she knew it would be: Runner A. Vell, guide, paid in full. Beneath it is a line she has never seen, in a hand she half remembers. The girl says the root is thin past the second bend and will not bear a tap. Noted. Overruled by order of the Citadel; proceed.`,
            `She had warned them. She had forgotten it, or made herself forget, in forty years of believing the Greying was her doing. It was not only hers. It was written down. Agna stands in the cold hut with the book in her hands and finds that, for once in her life, she does not know what a page is worth.`,
          ],
          choices: [
            {
              label: `Take the page as evidence`,
              outcomes: [{ kind: 'scrip', n: 30 }, { kind: 'crystal', n: -2 }],
              after: [
                `She cuts the page out with her penknife and folds it into the Long Ledger. In a Dominion court it might win back half of what she paid. She is not sure she will ever show it to anyone. Some evidence is worth more kept than spent, and she has not yet decided which kind this is. It sits in the book like a stone.`,
              ],
            },
            {
              label: `Burn the day-book in the stove`,
              outcomes: [{ kind: 'xp', n: 20 }, { kind: 'crystal', n: 2 }],
              after: [
                `She lights the old stove with the day-book, page by page, and warms her hands at it. She chose to pay that debt in full, warning or no warning, and she will not have it discounted now by one line in a dead man's hand. The hut is warm for the first time in forty-one years. She lets herself sit in it a minute.`,
              ],
            },
            {
              label: `Add the Citadel to the bill`,
              outcomes: [{ kind: 'order', id: 'war-chest' }, { kind: 'xp', n: 10 }],
              after: [
                `She opens the Long Ledger to a fresh page and writes a new claim in her own hand: the Citadel, for an order given over a warning, with forty-one years of interest. Beneath it she copies the engineer's line word for word. It is not revenge. It is accounting. The Citadel will be surprised how much forty-one years comes to.`,
              ],
            },
          ],
        },
      },
      camp: [
        `They rest on a ledge above the black water, close enough to the heart that the glass walls pulse faintly green, slow as a sleeper's breath. Her collectors lie in a row with their boots on. Agna does not sleep. She sits with the Long Ledger on her knees and turns its pages without reading them, because Teodor always read them aloud to her, and the silence where his voice should be is louder than the root.`,
        `Her mother kept a pawnshop on the river before there was a Lampwell, and taught her one rule before any other. You may live on the interest. You never spend the principal, because once the principal is gone, so is everything after it. Agna was eight. It is strange, she thinks, how long it can take to understand the first thing you were ever taught.`,
      ],
      boss: [
        `The heart of the Ninth Root fills a cavern as large as the Citadel's hall: a knot of green glass grown round on itself like a fist, lit faintly from within, ringed with the old engineers' brass taps, each sealed in lead. Frost has crept over half its face. Lieutenant Senna Kale stands at the largest tap with her bare hand on the seal, and the lead has gone white and brittle under her palm. Teodor Pike sits on a crate beside her, wrapped in a caster's greatcoat, with a slate of figures on his knees.`,
        `"Mother Vell." Kale does not take her hand from the seal. "Your clerk has been very helpful. He reads figures beautifully."`,
        `"He has always read them better than I do. Let him go, Lieutenant."`,
        `"When I'm finished." Kale looks at her with pale, untroubled eyes. "You've seen his figures. Thirty years for the root. I've seen the ration rolls. Forty million people on a third less, through a winter like this one, and the next. The Dominion owed those people bread long before it owed your towns a single scrip. That is the senior debt, Mother. You paid the junior one out of it."`,
        `Agna has never heard the case put better, and she says so. "And when the taps are open?"`,
        `"The Crystal drinks full. The city eats for ten years."`,
        `"And then?"`,
        `"Then I'll be dead," says Kale, "and somebody wiser will think of something. Nobody wiser has come down here yet." Frost crawls another inch across the heart. "I'm not a debtor, Mother. I'm the bailiff. Stand aside."`,
        `"I do not stand aside for bailiffs," says Agna Vell. "I employ them."`,
      ],
      victory: [
        `Kale falls at the foot of the heart, and her cold breaks all at once. The frost on the cavern roof lets go and comes down over all of them like snow, soft and endless; rimefall, her casters call it, and lower their hands. She is not dead, but her lips are blue and the teal has gone out of her veins, and when Agna kneels beside her she is colder than the glass. The seal under her palm has held. Agna puts her own coat over her. A bailiff, like a debtor, is no use dead.`,
        `Teodor sits down on his crate and weeps, quietly, for about a minute. Then he wipes his spectacles and asks for the ledger.`,
        `They work at the heart for the rest of the night, the old woman and the old clerk, the slate between them and the root's slow light on the page. Agna does not open the taps, and she does not seal the heart off; those are only Kale's answer and the Choir's, in different coats. She does what she has done all her life with a debt too large to be paid at once. She writes a schedule. The valve wheel at the foot of the Blind Shaft will turn one notch a year, every year, from the third where she left it, until the Great Crystal draws no more from the heart of the Ninth Root than the root grows back. Interest, never principal. Thirty years to reach the line: thirty years for the Dominion to learn to eat without drinking its own foundations, for the towns to be paid, for the heart to stop shrinking. Teodor checks every figure twice. They come out even.`,
        `When Kale wakes, Agna gives her the schedule, written fair, and the brass key to the valve house. "You are the bailiff," she says. "Then enforce it. If the city starves on it, come and tell me, and we will renegotiate. That is what a schedule is for." Kale reads it a long time with her blue fingers. Then she folds it inside her coat, against the skin, where a caster keeps the few warm things she carries. Kale has never broken her word. She will not break this.`,
        `Before they climb, Agna takes a green lantern from a collector's pack, lights it, and hangs it on the largest of the brass taps. The Dominion's house owes. It will owe for thirty years. Nobody takes it down.`,
        `She is very old now. Every year, on the night the first town went grey, she goes down the Blind Shaft with Teodor carrying the lamp, turns the wheel one notch, and writes it in the book, and every year the ladder is a little longer than it was. The Lampwell still calls her Whom Every House Owes, and it is truer now than when they started: every house in Ardenmoor owes her something it will be paying off for decades. She has arranged, at last, for them to pay it slowly enough to live.`,
      ],
      defeat: [
        `The galleries give her back to the Lampwell half frozen, her collectors carrying her up the Blind Shaft's ladders one rung at a time. Below, the frost goes on spreading over the heart of the Ninth Root, and Teodor is still down there with his slate, reading figures to a woman who means to spend the principal. Agna sits by the chandler's stove with her hands in a bowl of warm water and does not let anyone see them shake. She has been refused before. She has never once in her life accepted a refusal as final.`,
      ],
    },
  },
};
