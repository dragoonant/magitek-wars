// Captain Dasha Quill's campaign story (spec 21 R-E17): the debt the Halcyon Debt is named for comes due.
import type { HeroStory } from '../story';

export const STORY: HeroStory = {
  hero: 'tide-maren',
  quest: `The Underwriters' Hall has called in the debt Dasha Quill's airship is named for. To pay it she must fly into Vaskor and take back the last sheet of her mother's chart of the roots, sold to the Dominion twenty years ago.`,
  chapters: {
    thrumhollow: {
      title: `Chapter One: Calling In`,
      intro: [
        `The notice comes up to the Halcyon Debt in a brass tube on the morning winch, which is how the Underwriters' Hall of Kitebarrow likes to deliver bad news: politely, on time, and with a receipt. The war has made sky trade unsafe, Tamsin Rook writes in her neat stitching hand, and so the Hall is calling in its paper on the ship. Sixty thousand in Hall scrip by the first frost on the harbour cables, or the Hall takes the Halcyon Debt, and with her the articles of the eleven crew who signed as guarantors in the lean year because their captain asked them to.`,
        `Captain Dasha Quill reads it twice and goes down to the chart room, where the only thing aboard worth sixty thousand lies in a locked drawer: her mother's Long Chart, eleven linen sheets of soundings, every root of the Underroot that Irena Quill followed from the air with a weighted line and a good ear. Dasha has sold maps to both armies for a decade. She has never sold this one, because it is not finished. The twelfth sheet, the one that shows what lies under Vaskor, her mother sold to the Dominion before Dasha was old enough to ask why. The money bought the ship.`,
        `Complete, the Long Chart would be the only true map of the roots in Ardenmoor, and any army would empty its treasury for it. But Vaskor's guns fire on any hull over the caldera without a Citadel gate-seal, and the nearest seals belong to Foreman Otto Brandt of Thrumhollow, who owes Dasha four thousand for a chart of the deep seams.`,
        `So the Halcyon Debt turns east along the rail line, with a junior ledger-hand of the Hall named Cass Marrick aboard to count what the Hall will be owed if she fails. Everyone who crosses the Rimeglass pays Dasha Quill or is sold. This season, she is the one on the block.`,
      ],
      battles: {
        a: [
          `A Free Gauge rail patrol has seen the Halcyon Debt's shadow cross the line and is waiting at the water tower where she must set down to fill her tanks. Last winter Dasha sold the Dominion a timetable of their raids on the northern line, and the patrol has a long memory. They mean to take the ship's charts as payment. Nobody takes the charts. Not this month.`,
        ],
        c: [
          `Sedgekin marsh scouts rise out of the reeds where the line runs close to the water. Three summers ago Dasha flew low over their root-ways with a sounding line and sold what she heard to a Dominion survey office, and the scouts have since learned what a chart is for. They want the Long Chart sunk in the peat where no army can read it. Dasha would sooner sink herself.`,
        ],
        e: [
          `A Blackwick toll gang has strung a chain across the road where the crew must carry stores up from the mooring. Their leader waves a slip of paper: the Hall, nervous about the war, has sold a sliver of the Halcyon Debt's paper to Mother Agna Vell's people in Vaskor, and the Blackwick would like its interest now, paid in crew. Dasha has never let anyone collect early.`,
        ],
        g: [
          `Union strikebreakers hold the pithead road: Brandt's hired men, and grey-veiled Choir penitents who came to Thrumhollow to preach against the pumps and stayed to break heads for pay. The strikers inside would tell Dasha where the Foreman keeps his gate-seals for the price of a hot meal. The breakers have orders to keep sky-folk away from the strike, and they are paid by the hour.`,
        ],
        k: [
          `The pump-house guards are Brandt's men and a hired crew off the Brass Wager, Captain Merrit Vane's ship, which has been circling the Halcyon Debt's routes for years. Vane has heard the Hall's news. If Dasha falls here, he buys her paper at a discount and her crossing with it. The Foreman pays him to guard the pumps; today Vane would do it for nothing.`,
        ],
      },
      events: {
        b: {
          title: `The Quartermaster's Tea`,
          text: [
            `At the waystation below the mooring a Dominion quartermaster is waiting for her with a pot of tea and a purse, which is how the Dominion's buyers always begin. Major Aurel Penfold is plump, polite and very well informed. He knows the Hall has called her paper. He knows she sold Brandt a chart of the deep seams. He would like a copy, so that the Dominion's own engineers can find the richest seam in Thrumhollow without the union's help, and he will pay in hard coin, today.`,
            `Cass Marrick, at her elbow, has already written the sum down. "That's a good bite out of the debt, Captain," he says, as if she could not count. Brandt's whole bargain with the Dominion rests on one thing: the union knows where the crystal lies and the Dominion does not. Sell the chart, and the Foreman has nothing left to bargain with but his pumps and his people.`,
            `Dasha turns her cup on its saucer. She has sold worse to worse. She has never before had to look the buyer's victims in the face the same week.`,
          ],
          choices: [
            {
              label: `Sell him the true chart`,
              outcomes: [{ kind: 'scrip', n: 30 }, { kind: 'crystal', n: -2 }],
              after: [
                `Penfold counts the coin onto the table in neat stacks and leaves whistling. Marrick enters it in the Hall's book with visible pleasure. By evening the story is in every Thrumhollow tavern, the way such stories always are, and miners spit on the cobbles when the Halcyon Debt's crew walk past. The Foreman will not be in a generous mood.`,
              ],
            },
            {
              label: `Sell him a chart with one seam moved`,
              outcomes: [{ kind: 'scrip', n: 15 }, { kind: 'xp', n: 10 }],
              after: [
                `She draws it for him at the table, true in every line but one, and the one is the line that matters. Penfold pays half his offer for a chart he cannot check. Somewhere in the Dominion a dig crew will spend a winter in dry rock, and one day the Major will come asking why. Debts, always debts.`,
              ],
            },
            {
              label: `Sell the news to the union instead`,
              outcomes: [{ kind: 'scrip', n: 10 }, { kind: 'card', id: 'storm-signaller' }],
              after: [
                `She thanks the Major, sends him off with nothing, and sells the story of his offer to a union siding watchman for a tenth of the price and a favour owed. The watchman, a hard old man named Tobin, decides he likes her, and asks to ride along as far as the pumps. He knows every siding in the valley.`,
              ],
            },
          ],
        },
      },
      camp: [
        `They moor for the night on a slag ridge above the town, where the ground hums up through the grapples like a cat in a lap. Ivo Quarrie, who was first mate to Irena Quill before he was first mate to her daughter, brings two cups of something hot to the chart room and does not ask to see the Long Chart. He never has. "She used to lay it out on nights like this," he says, "and talk to it. Like it owed her money." Dasha is quiet a long while. Then she asks whether her mother ever said why she sold the twelfth sheet. Ivo looks at the drawer. "She said it was the only honest thing she ever sold," he says, "and that was why it went to the wrong buyer."`,
      ],
      boss: [
        `Foreman Otto Brandt meets her at the deep pump-house, under the great iron beam that rises and falls like a slow heart. He has a ledger of his own under one arm and the look of a man who has not slept since the Dominion's first train came through.`,
        `"Four thousand," Dasha says pleasantly. "Or one gate-seal, and I'll call us square and throw in a better chart of your north drift than the one you're digging blind."`,
        `"I haven't got four thousand. I've got six hundred families and a pay chest that's light every month the trains are late." He taps the ledger. "And the seals aren't mine to give. The Dominion lends them so my ore gets through. If a sky-broker sails into Vaskor on one, they'll know where she got it, and then there's no deal, no trains, no wages, and the pumps stop. You know what happens to a mine when the pumps stop?"`,
        `"It floods. I've sold the map of it." She smiles. "And you're tolling my ship for mooring at your mast, Otto, while you owe me. That's bold, even for a union man."`,
        `"Everyone pays the road." He sets the ledger down on the pump casing and takes off his coat. "You too, Captain."`,
      ],
      victory: [
        `Brandt sits down on the pump-house steps with blood in his beard, and for a while neither of them speaks, because the great beam is still rising and falling and the town still needs it to. Then he takes a brass disc from his waistcoat, stamped with the wheel of the Gear Citadel, and turns it over in his thick fingers.`,
        `"Fly in low from the north, behind the ore lighters," he says. "The guns on the north rim are manned by conscripts who can't read a seal at a hundred yards. If anyone asks, you stole it."`,
        `"I'd never let anyone think I'd been given something," Dasha says, and takes it, and leaves the north-drift chart on the step beside him, unpaid for. It is the first map she has given away in ten years. She tells herself it is a sound investment.`,
        `That night, past the edge of the mines, Cass Marrick enters the seal in the Hall's book as an asset of uncertain value. Ahead lie the Rimeglass Flats, Dasha's own crossing, where every army pays her toll. But the evening glass shows a long brown smear lying across the salt from end to end, and the wind from the east smells of hot stone and singing. Something is burning on the Flats, and it is burning her trade with it.`,
      ],
      defeat: [
        `The Halcyon Debt limps off Brandt's mast with her grapples cut and a union toll-chit nailed to her rail, and the crew patch her gas-bags with spare canvas on a hillside west of the valley. Cass Marrick, to his credit, says nothing. He only writes. Dasha watches him write and counts the days to the first frost on her fingers, and then counts them again, because the number is the same. Brandt still owes her. The seals are still in his waistcoat. She has never in her life let a debtor have the last word, and she is not going to start with a union foreman.`,
      ],
    },

    rimeglass: {
      title: `Chapter Two: The Burning Crossing`,
      intro: [
        `The Rimeglass Flats have paid for the Halcyon Debt's sails three times over. Every army that crosses the salt crosses by Dasha's charts, past her mooring masts, under her guns, and she has sold the same safe road to Dominion colonels and Free Gauge cell leaders in the same week without ever letting either see the other's receipt. The Flats are her trade. If she is honest, they are her home.`,
        `Now they are on fire. Cantor Ebbe of the Ashen Choir has come down out of the Hush with a thousand singers and set the shattered crystal field burning end to end, "to pay the debt," his heralds say: the world's debt, the one crystal owes. The smoke stands a mile high and closes the crossing. No army is paying her toll. Her masts are cinders. And word has come along the salt that the Cantor knows what the Halcyon Debt carries in her chart room, and means to burn that too.`,
        `Dasha has Brandt's gate-seal in her coat and twenty-six days until the frost. Vaskor lies beyond the burn. She could fly round it, a week out of her way, through sky the Dominion's flak batteries own. Or she could go through it, the way she has always gone through everything: by knowing the ground better than the people standing on it.`,
        `Cass Marrick, who has never seen the Flats, stands at the rail with his ledger shut for once. "Was all that crystal?" he asks. "It was," says Dasha. "Now it's somebody's sermon."`,
      ],
      battles: {
        a: [
          `Gale Exchange hired guns are waiting at the western edge of the salt, on hulls Dasha knows by their patches, with Free Gauge riggers on the payroll. Word that the Hall has called her paper has gone round every mooring in the sky, and three brokers have pooled their money to be first to the wreck. They are her own guild. That has never stopped anyone in the Gale Exchange from selling a friend.`,
        ],
        d: [
          `Ashen Choir pilgrims walk out of the smoke in white veils, singing, with burning censers swinging on chains. They have been told that the sky-broker carries a chart of every root still living, and that she means to sell it to the hungry. They are not wrong. They do not want her ship or her coin. They want her chart room turned to ash, and they will walk into her guns to get it.`,
        ],
        f: [
          `A Dominion strider crew bars the old crossing. Dasha sold them a route last spring, an honest one; then the Cantor's fire cracked the salt beneath it, and two of their striders went through to the hips and burned. Half of what is left listened to Ebbe's heralds, painted grey over its red lacquer and turned penitent. The other half wants a refund from the broker who sold them a road that caught fire.`,
        ],
        g: [
          `Salt-flat scavengers have cut the stays on Dasha's last standing mooring mast and are stripping it for brass: Blackwick fences buying shards still hot from the burn, and Sedgekin gatherers carrying dead root-glass away to bury it before anyone can sell it. They agree on nothing except that the mast is theirs now, and that a broker's ship would be worth more in pieces.`,
        ],
        k: [
          `Kitebarrow marines in the Hall's grey coats drop out of the smoke on a fast cutter, with Free Gauge riggers hired in Thrumhollow at their backs. Tamsin Rook has heard that the Halcyon Debt is flying into the Cantor's fire with the Hall's collateral aboard, and the Hall does not wait for frost when its security is about to burn. Their orders are to bring the ship home now. Dasha has other plans for it.`,
        ],
      },
      events: {
        c: {
          title: `Two Buyers at One Table`,
          text: [
            `At the last mast standing on the western rim, two envoys are waiting in the same tent, which has never happened before and is entirely the Cantor's fault. One is a Dominion staff colonel with a clean collar; the other is a Free Gauge cell leader with a burned hand. Both armies mean to fight on the Flats inside the week. Both need a road through the smoke, and the only person in Ardenmoor who might know one is Dasha, who has been reading the burn from the air for three days.`,
            `They both know she has always sold to both of them. They have both pretended not to know. Today they cannot pretend, because they are sitting six feet apart, each with a purse on the table and the same question.`,
            `Cass Marrick has done the sum before she sits down. Sell to both, and it is a good part of the frost money. Sell to both, and in a week two armies meet in the smoke on the road she drew for them, and the salt is red as well as white.`,
          ],
          choices: [
            {
              label: `Sell the road to both of them`,
              outcomes: [{ kind: 'scrip', n: 35 }, { kind: 'crystal', n: -3 }],
              after: [
                `She draws it twice, the same road on two sheets, and takes both purses. The colonel and the cell leader leave by different flaps without looking at each other. Within the week, she knows, the battle will begin exactly where her line crosses the old root-bed, and both purses together do not feel as heavy as they should.`,
              ],
            },
            {
              label: `Sell it to the Free Gauge alone`,
              outcomes: [{ kind: 'scrip', n: 10 }, { kind: 'card', id: 'storm-veteranrunner' }],
              after: [
                `She sends the colonel away with a polite lie and sells the road to the cell leader for what his cell can scrape together, which is not much. It will not stop the battle; it only lets the side with less get there first. The cell leader's old brakeman, who reads salt with his boots, asks to ride with her as far as the burn.`,
              ],
            },
            {
              label: `Close the crossing to both armies`,
              outcomes: [{ kind: 'xp', n: 20 }],
              after: [
                `She tells them both, to their faces, that the crossing is closed until the Cantor's fire is out, and that any army she finds on her road will be sold to the other one. They believe her, because she has never before said anything to both of them at once. She earns nothing, and for a few days nobody dies on her road.`,
              ],
            },
          ],
        },
        l: {
          title: `The Ledger-Keeper's Terms`,
          text: [
            `A Hall cutter comes alongside under a white flag in the thinning smoke, and Tamsin Rook herself steps across the gap onto the Halcyon Debt's deck with a ledger under her arm. She has brought no marines. She does not need them. The Hall's ledger-keeper has never in her life raised her voice, and has never lost a debt.`,
            `"You are flying the Hall's security into a fire, Captain," she says. "I will not pretend I like it. So I have terms. Pay what you can now, and I call off the marines until the frost. Or let my clerks copy the Long Chart tonight, so that the Hall holds something of value if the Cantor burns the rest. Or send me away, and take your chances with my guns as well as his."`,
            `Marrick, behind her, nods as though these were the kindest words he had ever heard. Dasha looks through the open hatch at the drawer in the chart room. Nobody but her mother and herself has ever laid eyes on all eleven sheets.`,
          ],
          choices: [
            {
              label: `Pay her what's in the strongbox`,
              outcomes: [{ kind: 'scrip', n: -30 }, { kind: 'crystal', n: 4 }],
              after: [
                `She opens the strongbox and pays the Hall every coin it holds, which is less than Rook wanted and more than Dasha can spare. Rook counts it twice and writes a receipt. "This buys you peace from my marines, Captain, not from the frost." The cutter sheers off into the smoke, and the Halcyon Debt flies on lighter and poorer.`,
              ],
            },
            {
              label: `Let the Hall copy the Long Chart`,
              outcomes: [{ kind: 'remove' }, { kind: 'order', id: 'war-chest' }],
              after: [
                `She lets Rook's clerks lay the eleven sheets on her own chart table and copy them, line for line, by lamplight, while she stands at the wheel and does not watch. The Hall takes its copy as security and calls off its marines. For the first time, someone else holds her mother's chart. It feels like being robbed by an honest woman.`,
              ],
            },
            {
              label: `Send her back across the gap`,
              outcomes: [{ kind: 'crystal', n: -2 }, { kind: 'xp', n: 15 }],
              after: [
                `"Tell the Hall," Dasha says, "that its security is in excellent hands and will be home by frost." Rook looks at her for a long moment, writes something in her ledger, and steps back across to her cutter. The Hall's guns stay run out until the smoke swallows them, and a stray shot from a nervous marine holes the forward gas-bag.`,
              ],
            },
          ],
        },
      },
      camp: [
        `They moor in the lee of a salt ridge where the burn has already passed, and the ground is black glass that rings when the crew walk on it. Grell the bosun cooks on it. Cass Marrick sits on the rail with his ledger on his knees and asks, in a small voice, what happens to the crew's articles if the Hall takes the ship. Dasha tells him the truth: eleven people work the Hall's winches for seven years at a tenth of a wage. Marrick looks at his own columns for a long time. "I didn't know that was what this line meant," he says, and he does not write anything else that night.`,
      ],
      boss: [
        `Cantor Ebbe stands on the top step of a great brass reliquary engine in the middle of the burn, its firebox open and its bells swinging, and he is not shouting. He has never needed to. His voice carries over the crackle of the salt the way a hand bell carries over a field.`,
        `"Captain Quill." He sounds glad to see her. "I am told you carry a map of every living root in Ardenmoor. Eleven sheets, and a twelfth you are flying to buy back."`,
        `"You're well informed for a man who lives in a burned forest."`,
        `"Your guild sells news as well as maps. They sold me yours." He spreads his veiled hands at the fire. "Do you know what you carry? A feeding schedule. Every root on your mother's chart is a meal the Great Crystal has not eaten yet. Sell it, and you tell the hungry where to dig next. Burn it here, with this field, and I will open the smoke for your ship and pray for your debt."`,
        `"I've had better offers."`,
        `"You have had richer ones." He lifts his bell. "Ask yourself, Captain, why your mother sold the last sheet. A mother does not sell her daughter's inheritance for a ship. She sells it to be rid of it." The singers around the engine take up the hymn, and walk forward into the fire.`,
      ],
      victory: [
        `The reliquary engine's firebox gutters and goes out, and the hymn breaks into a hundred separate voices, and then into silence. Ebbe's penitents carry him off the field on a litter of their own veils, still singing under his breath, and the wind, for the first time in a week, blows the smoke east instead of west. The crossing is open. It is hers again, for whatever that is worth with two armies about to meet on it.`,
        `Dasha does not watch them go. She goes down to the chart room, lays out the eleven sheets of the Long Chart and looks at them properly, the way she has not since she was a girl, with the Cantor's question in her ears. Her mother's soundings run in fine brown ink from Sedgemere to the Hush. And on every sheet, in pencil, in the margins, so small she had always taken them for smudges, there are dates. A root sounded strong in one year. Weaker in another. Silent in a third. Every silent root points east, toward the twelfth sheet, toward Vaskor.`,
        `Ivo Quarrie stands in the hatch and says quietly that her mother used to sit up nights doing sums she would show no one. Cass Marrick reads the pencil dates over her shoulder and, for once, does not put a value on them. Eighteen days to the frost. The Greying begins on the far side of the salt.`,
      ],
      defeat: [
        `The Cantor's singers drive the Halcyon Debt back out of the smoke with her canvas scorched brown and two of her crew burned, and she sets down on the cold western salt to patch everything she can. Ebbe's hymn carries for miles behind her. Dasha sits on an upturned water cask with Marrick's ledger on her knee, reading the column with her crew's names in it. Then she shuts it, stands, and tells Grell, her bosun, to strip the forward bag and find her a wind the Cantor cannot sing down. She has crossed these Flats a hundred times. She will cross them again.`,
      ],
    },

    vaskor: {
      title: `Chapter Three: Broker of Skies`,
      intro: [
        `The Greying begins on the far side of the salt like a tide line: green grass, then grey, then nothing that moves. The Halcyon Debt flies over towns with their doors open and their chimneys cold, over fields where the wheat stands upright and colourless and will crumble at a touch, and the crew, who are not given to silence, go quiet at the rails. Dasha has sold maps of this country for ten years. She has never before looked down at it.`,
        `Twelve days to the frost. Brandt's seal is in her coat; the Long Chart is in its drawer with its pencil dates. And she has learned, from a Choir deserter on the salt who once swept floors in the Citadel, exactly where the twelfth sheet is: not in the archive, where the Dominion files what it buys, but in the command post at the foot of the Great Crystal, between the pages of Marshal Ilse Corrow's ledger. The Marshal took it from the archive years ago. She reads it, they say, with the names of the towns she has burned.`,
        `So the plan has changed, as plans do. The plan is now to fly a mortgaged airship into the Dominion's capital on a borrowed seal, past the strider legions, and take a sheet of paper from the most dangerous woman in the empire. Then sell it. Cass Marrick has stopped writing in the Hall's book, Dasha notices. He has started writing in one of his own.`,
        `What she will sell the sheet for, she does not yet know. That is new, too.`,
      ],
      battles: {
        a: [
          `A Blackwick press gang is working the dead towns at the edge of the Greying, taking anyone who cannot pay down to the drawhouses of the undercity. They carry the sliver of the Halcyon paper that the nervous Hall sold to Mother Agna Vell, and they have read its small print: it lets them collect against the crew's articles. They would like eleven able sky-hands, with a captain thrown in, and they are polite about it in the way only debt-collectors are.`,
        ],
        b: [
          `The Choir of the Hush has come out of the burned forest to stand on the ring road, white veils and Blackwick tunnel guides together, because the Cantor's word has travelled faster than the Halcyon Debt. They know she carries a chart of the living roots to the Dominion's door. They would sooner burn her sails, and themselves with them, singing all the while, than see it sold.`,
        ],
        f: [
          `Lieutenant Senna Kale's casters hold the north rim, where Brandt swore the guns were manned by conscripts. They are not conscripts now. Kale's frost-veined officers have hired Gale Exchange crews to fly picket for them, and Dasha knows every one of those hulls; two of their captains owe her money. Kale has studied the gate-seal through her glass and knows exactly whose it is.`,
        ],
        g: [
          `A strider column is marching the ring road toward the caldera gate, red lacquer and black iron, cabs lit from inside like lanterns. Brandt's seal will pass a freight hull through the guns, but not through a column whose officer has orders to search everything flying low tonight. The Halcyon Debt cannot outrun them over open road. Dasha can only make them stop looking up.`,
        ],
        j: [
          `The Gear Citadel guard stand across the last approach to the caldera floor, and among the Dominion's iron ranks are men in patched union canvas: Thrumhollow miners lent to the Citadel under the Foreman's deal. One of them knows the seal's number by heart, because he carried it on the ore lighters. He knows where it came from. He does not want to know, and he will fight so that he never has to say.`,
        ],
        l: [
          `The Citadel strider stands over the stair to the command post, a walking fortress of iron and brass whose cab rises higher than the Halcyon Debt's masthead, and around its feet kneel Sedgekin prisoners, singing low to keep the roots beneath the Citadel quiet. They fight for the Dominion because their elders are hostages. Dasha would buy them out if she had anything left to buy with.`,
        ],
      },
      events: {
        c: {
          title: `Passage Out of the Greying`,
          text: [
            `In a grey market town called Grisby Cross the Halcyon Debt sets down to take on water, and finds forty people living in the corn exchange, the last of a town that was four thousand. They have a cart, a dog, and a schoolteacher who does the talking. The green country is three weeks' walk west. The Halcyon Debt could carry them there in two days, if she were flying west.`,
            `She is not. She is flying east, into Vaskor, with the frost coming and not a day to spare. A ship that turns back may lose everything. A ship that carries forty people into a siege on a borrowed seal gets forty people killed.`,
            `The schoolteacher offers what the town has left: the old exchange's strongbox, worth little now and a great deal to Cass Marrick's column. "We would pay any broker who would take us," she says. "We heard you were the one who sells to everyone." Dasha has built ten years on that sentence. She has never heard it said quite like that.`,
          ],
          choices: [
            {
              label: `Sell them passage on a hull going west`,
              outcomes: [{ kind: 'scrip', n: 25 }, { kind: 'crystal', n: -2 }],
              after: [
                `She takes their strongbox and writes them a letter of passage for a Gale Exchange freighter she knows will pass west within the week. It is a fair price and an honest letter. It is also forty people waiting a week in a dead town for a ship that may not come, and she does not look back at the corn exchange as the Halcyon Debt lifts.`,
              ],
            },
            {
              label: `Carry them west and lose two days`,
              outcomes: [{ kind: 'scrip', n: -20 }, { kind: 'xp', n: 20 }],
              after: [
                `She turns the Halcyon Debt west against every sum in Marrick's book and puts forty grey-faced people down on green grass two days later, and refuses their strongbox, which surprises her more than it surprises them. The coal for the detour comes out of her own purse. Marrick enters the two days in his private book, under a heading she does not see.`,
              ],
            },
          ],
        },
      },
      camp: [
        `They moor in the shell of a dead pumping station on the caldera rim, where the Great Crystal's teal light turns every face the colour of the Long Chart's ink. Down in the hold, Grell and two hired clerks are tracing the eleven sheets by lamplight; Dasha has not said why. Instead she lays the originals out on the station floor and teaches Cass Marrick to read the pencil dates, root by root, east, and the tiny crosses beside some of them: places where, she has come to understand, her mother thought a root could be closed without killing what it fed. At the edge of the eleventh sheet Marrick works out the year the dates are walking toward, and looks up at her. "My mother got there first," Dasha says. "Twenty years before anyone."`,
      ],
      boss: [
        `Marshal Ilse Corrow's command post is a brass-roofed blockhouse at the very foot of the Great Crystal, so close that its light comes through the shutters in bars and the floor hums like Thrumhollow's. The Marshal sits at her table with a ledger open and a sheet of old linen beside it: brown ink, Irena Quill's hand.`,
        `"Captain Quill." Corrow does not stand. She looks tired in the way that has stopped expecting rest. "I wondered when someone would come for this. I had thought it would be the Archwright."`,
        `"It's mine. My mother sold it to your archive. I'm buying it back."`,
        `"With what? A union seal and a ship the Hall owns?" Corrow lays her hand flat on the sheet. "I have read this every night for six years. Your mother sounded the taproot under this city and did a sum in the margin, and the sum ends in a year, and it is not far away. She sold it to us because we were the only buyer who could act on it. We filed it. I found it. I have not acted, because I have forty million people to feed this winter, and the year in the margin is not this winter."`,
        `"So you keep it in your ledger, with the towns."`,
        `"I keep it with the bill." Corrow closes the book and rises, and her guard step back to give her room. "You will not sell it to the Free Gauge, Captain. You will not sell it to anyone. Not while I hold the ring."`,
      ],
      victory: [
        `The Marshal goes down on one knee in the light of the Great Crystal, horns sounding all round the rim, and she does not reach for the sheet when Dasha takes it from the table. She only watches. "The guns will not let you out of the caldera with that," she says. "You know that."`,
        `"I know." Dasha rolls the twelfth sheet carefully, the way her mother would have. "Ivo Quarrie is sitting at a dead pumping station on your rim with four hundred copies of the other eleven, and every carrier tern and dispatch runner between here and the Flats on my wages. If I'm not back by dawn, they fly anyway, with a note saying who holds the twelfth."`,
        `Corrow is silent. Then: "So what are you selling, broker?"`,
        `"The only thing left worth selling. A day." Dasha sits on the edge of the Marshal's table. "Let my ship out under your seal. Marrick traces this sheet tonight, and the copies, all twelve now, wait one day before they fly. You get the whole Long Chart, every pencil date and every place my mother marked where a root could be closed without starving what it feeds, a day before every army in Ardenmoor. Time to close the first ones yourself, before someone blows them for you. Isn't that what you've been buying with all those towns? Time?"`,
        `"And the price?"`,
        `"Sixty thousand in Hall scrip, payable to Tamsin Rook at Kitebarrow, stamped in brass by the Sovereign's seal."`,
        `The Marshal laughs, once, a sound nobody in the post has heard before. Then she opens her ledger to a clean page and writes, under the last burned town, a debt she has paid instead of one she has caused.`,
        `The Halcyon Debt comes home to Kitebarrow on the morning of the first frost with a brass-stamped Dominion warrant in her captain's coat. Rook reads it twice and marks the paper settled. Eleven sets of articles go back to eleven crew, and Cass Marrick resigns from the Hall that afternoon to sign on as purser. The terns are already landing in every town in Ardenmoor, carrying twelve sheets to people who could never have bought them.`,
        `Dasha Quill, Broker of Skies, stands at her wheel in the high wind with one rolled sheet under her arm: the twelfth, the original, with her mother's pencil sum in its margin. She has given away the best map in the world. Everyone has a copy now. Only she has the hand that drew it, and that, she finds, is the one thing aboard she will never sell.`,
      ],
      defeat: [
        `Corrow's batteries throw the Halcyon Debt out of the caldera with her gas-bags torn and her seal revoked, and she comes down hard in the Greying among the grey wheat, the eleven sheets still in their drawer and the twelfth still in the Marshal's ledger. The frost is close enough now to rime the rigging at night. Dasha sits in the chart room with Ivo and Marrick and reads the pencil dates again, all the way east, to the edge of the last sheet, where they stop. Her mother came this far and sold the rest. Dasha means to go the rest of the way herself.`,
      ],
    },

    underroot: {
      title: `Chapter Four: The Back of the Sheet`,
      intro: [
        `The Halcyon Debt has been out of debt for nineteen days when a second brass tube comes up on the morning winch. Dasha almost laughs: it is the same tube the Hall's notice came in, reused, because the Gale Exchange wastes nothing. Inside is a note in Marshal Ilse Corrow's square hand. "You sold me a day, Captain. I used it. Lieutenant Kale has refused the Sovereign's warrant and every order since. She has taken the last loyal casters down the drained galleries to the heart of the Ninth Root, with every holdout who lost by your map, to open the deep taps. If she does, the stone drinks the heart dry and fills itself for thirty years, and nothing your mother marked will ever grow again. I cannot march legions down a hole. You know the way."`,
        `She does. Everyone does; that was the point. In nineteen days the terns have done everything she hoped and several things she did not. Free Gauge sapper cells have read her mother's pencilled crosses as places to set charges. Gale salvage crews are chartering barges to strip the galleries by her lines. The Choir is walking down to burn whatever is at the bottom. She gave the world a map, and the world has gone to look.`,
        `That night she takes the twelfth sheet from its case and, for the first time, turns it over. Marrick traced the front by lamplight; Corrow read it by day for six years; nobody thought to look at the back. Her mother's pencil is there, so faint it shows only when the sheet is held up to a lamp: soundings of the heart itself, a notch marked beside every tap, and under them one line. "Stopped at the heart, it grows back. Nobody would buy that. D., forgive me."`,
        `The Halcyon Debt cannot fly underground. Dasha moors her at the dead pumping station on the caldera rim, buttons the sheet inside her coat, and goes down on foot with Ivo Quarrie, Grell and Cass Marrick, into the dark her map made famous.`,
      ],
      battles: {
        a: [
          `Undercity holdouts hold the stair into the drained galleries: Blackwick collectors whose sliver of the Halcyon paper the Sovereign's warrant paid off at a fraction of what they meant to squeeze from it, and Dominion quartermasters whose crystal ledgers stopped balancing the day the copies landed. They have one thing in common. They lost money by Dasha Quill's honesty, and they have come down here to take it back out of her.`,
        ],
        c: [
          `Root-wardens of the Ninth rise out of the dark where the gallery first opens onto living root: Sedgekin elders and their spear-bearers, who have kept this approach since before Vaskor was a village. They have seen the map. They know every army in Ardenmoor has seen it too. They will not let one more stranger with a chart walk toward the heart, and a broker least of all.`,
        ],
        e: [
          `The Choir of the Deep Fire walks down the gallery with censers and pitch, white veils beside Sedgekin who lost their groves to the Greying and came to the Choir in grief. They followed Dasha's lines to get here. They mean to set the heart alight and pay the debt at its root, and they would like to thank her, before they burn her, for showing them the way.`,
        ],
        g: [
          `Kale's rimeguard hold the frozen gallery ahead, casters with frost climbing their sleeves and their breath hanging in the air, and with them a dozen Gale Exchange captains Dasha knows by name. Map-sellers, all of them. Her free chart made their stock worthless overnight, and the Lieutenant offered them a cause and a wage. They do not look ashamed to see her. They look as if they have been waiting.`,
        ],
        i: [
          `A Gale salvage barge hangs on cables in the great shaft, lowered from the surface by Captain Merrit Vane of the Brass Wager, with Free Gauge riggers working his winches. Her own lines are chalked along its hull. Vane is stripping the galleries of every shard her mother ever sounded and selling it up top by the sack, and he is in no mood to hear from the woman who drew him the route.`,
        ],
        k: [
          `The drowned strider stands to its hips in black water where a flooded gallery meets the root: a Dominion walking engine lost down here before Dasha was born, raised back onto its legs by Blackwick pumps and crewed by the undercity to guard their tunnel claim. Its cab lamps still burn. Its guns still work. Everyone pays this crossing, its crew say. Dasha has heard that line before. She used to say it.`,
        ],
        m: [
          `Free Gauge sappers are setting charges at a root junction, one of the small pencilled crosses on her mother's sheets, with grey-veiled Choir helpers carrying the powder. They have read the crosses the way anyone would who never knew Irena Quill: cut here. Her mother meant close gently, here, and it will mend. Dasha has the back of the sheet in her coat to prove it, and no time at all to explain.`,
        ],
      },
      events: {
        b: {
          title: `A Price on a Free Map`,
          text: [
            `On a landing in the undercity, under a green lantern, a Blackwick fence has a stall of her chart. Her chart: twelve sheets on cheap paper, traced from a tern's copy and sold by the sheet to undercity families who never saw a tern. He has added crosses of his own in red, where his buyers might dig for shard, and written a price on every one.`,
            `He knows who she is. He grins. "Free maps don't feed anybody, Captain. Somebody has to sell them." He taps the stall. "But I hear you've got something nobody's copied. A note on the back. Sell me that, and I'll print it under every sheet. You'd make more on it than you made on the whole chart."`,
            `Cass Marrick, beside her, has gone very still. Ivo is watching her the way he used to watch her mother at a card table. Dasha has the sheet in her coat, and an old warm feeling in her fingers, the one she always gets before a very good deal.`,
          ],
          choices: [
            {
              label: `Sell him the back of the sheet`,
              outcomes: [{ kind: 'scrip', n: 30 }, { kind: 'crystal', n: -3 }],
              after: [
                `She reads him the line, word for word, and he writes it down and pays her well, and by tomorrow it will be under every sheet he sells, with his price on it. It is still true. It is also his now. Walking on down the stair, she finds she can no longer remember why she ever thought owning a thing made it safer.`,
              ],
            },
            {
              label: `Buy his whole stall and give it away`,
              outcomes: [{ kind: 'scrip', n: -25 }, { kind: 'crystal', n: 3 }],
              after: [
                `She buys every sheet at his price, which he doubles once he sees her purse, and has Grell carry the bundle down the landing and hand it out, a sheet to a door, with the red crosses scratched through by Marrick's stub of pencil. The fence counts his money. The undercity gets its map. Dasha gets lighter, in more ways than one.`,
              ],
            },
            {
              label: `Strike out his red crosses`,
              outcomes: [{ kind: 'xp', n: 15 }, { kind: 'crystal', n: -1 }],
              after: [
                `She takes his pen and, sheet by sheet, strikes out every red cross, while his bruisers decide whether to stop her and Grell decides for them. The fence goes on selling. But nobody in the undercity will dig a dry hole on his word this month, and he will remember her name a good deal longer than that.`,
              ],
            },
          ],
        },
        l: {
          title: `The Frozen Gallery`,
          text: [
            `Kale's rimeguard have sealed a side-gallery behind them with a wall of ice three yards thick, and through it, faint as lamps in fog, Dasha can see moving shapes. Merrit Vane's salvage crew, or what is left of it: the Brass Wager's men, caught between Kale's casters and the flooded galleries and sealed in to stop them following. Their air will last a day, perhaps.`,
            `Vane's face comes up to the ice. He has spent ten years trying to buy her crossing out from under her. He mouths something. It might be her name. It might be a price.`,
            `The heart is close now; she can feel it in the floor, a slow beat weaker than Thrumhollow's pumps. Every hour Kale spends at the deep taps is a season taken from the root. Burning through three yards of ice will cost Grell's last charges and most of the night. Ivo says nothing. Cass Marrick has his book open, and for once there is no sum in it.`,
          ],
          choices: [
            {
              label: `Burn them out of the ice`,
              outcomes: [{ kind: 'crystal', n: -3 }, { kind: 'card', id: 'tide-lockkeeper' }],
              after: [
                `Grell sets the charges and they burn the wall down a foot at a time until dawn, and the Brass Wager's crew stagger out half-frozen and astonished. Vane cannot bring himself to thank her. His bosun, a woman with a gaff hook and no patience left for her captain, simply shoulders her pack and falls in behind Grell.`,
              ],
            },
            {
              label: `Make Vane sign over his crossing claims`,
              outcomes: [{ kind: 'scrip', n: 25 }, { kind: 'crystal', n: -2 }],
              after: [
                `She writes the terms on a page of Marrick's book and holds it to the ice: every claim the Brass Wager has on the Rimeglass crossing, in exchange for a night's burning. Vane nods behind the glass, and when the wall is down he signs with a hand too cold to shake. It is the best deal she has ever made, and the first she is ashamed of before the ink is dry.`,
              ],
            },
            {
              label: `Leave them and go on to the heart`,
              outcomes: [{ kind: 'xp', n: 20 }, { kind: 'remove' }],
              after: [
                `She lays her palm flat on the ice for a moment, then walks on toward the heart without looking back, and Grell follows with his charges unspent. Kale will let them out when she is done; the Lieutenant freezes people, she does not waste them. Dasha tells herself so for the next mile, and then stops telling herself anything.`,
              ],
            },
          ],
        },
      },
      camp: [
        `They rest in a dead gallery close enough to the heart that its light comes along the walls like dawn under a door. Ivo finds it first: two letters cut into the glass at shoulder height, I.Q., and a date twenty-five years old, and below them a rusted sounding weight on a rotted line. Her mother came this far, alone, and turned back. "That was the winter she came home and didn't speak for a month," Ivo says. "She sold the sheet in the spring." Dasha sits under the letters with the back of the sheet on her knee. Her mother stopped here because there was nobody to sell the truth to. Dasha has brought it the rest of the way for free.`,
      ],
      boss: [
        `The heart of the Ninth Root fills a cavern the size of the Gear Citadel: a knot of green glass grown round itself for ten thousand years, beating weak and slow, with brass taps driven into it like nails into a hoof. Frost lies thick on every one. Lieutenant Senna Kale stands at the largest with both hands on its wheel and the ice climbing her arms to the shoulder, turning it open a notch at a time, and the heart's light dims with every notch.`,
        `"Captain Quill." Kale does not look round. Her voice is level and very cold. "I read your gate-seal through my glass on the north rim. I knew then you would sell us. I did not think it would be to everyone."`,
        `"I sold the Marshal a day, Lieutenant. The rest I gave away."`,
        `"You gave every sapper in Ardenmoor a map of where to cut the empire's throat, and the Citadel paid you for it." Another notch. "I do not serve that Citadel now. I serve the forty million. When the charges go off at your mother's crosses, the Great Crystal starves in a year, not eleven. So I will fill it first. Every tap open, the heart drunk into the stone above. Thirty years of bread."`,
        `"And after the thirty years?"`,
        `"Someone else's thirty years." Kale turns, and her eyes are the colour of the frost. "Do you imagine I don't know what it costs?"`,
        `Dasha takes the twelfth sheet from her coat and turns it over. "My mother knew what it cost twenty-five years ago. Stopped at the heart, it grows back. You're not filling a larder, Lieutenant. You're selling off the only thing in Ardenmoor that pays interest, at a loss, in a hurry."`,
        `"Nobody buys a harvest a hundred years away when the children starve this winter," says Kale, and lets go of the wheel, and the cold comes off her like a wave.`,
      ],
      victory: [
        `Kale goes down at the foot of the great tap with the frost still climbing her, Rimefall turned on herself, and Dasha does what no broker would: she takes off her own greatcoat, wraps the Lieutenant in it and holds her while Grell gets a lamp burning. Kale's lips are blue. She is still reaching for the wheel.`,
        `"Leave it," Dasha tells her. "I'm not going to shut it."`,
        `She isn't. Shut, the Great Crystal starves and forty million go cold, and Kale is right about that, as she is right about most things that end in a sum. Instead Dasha reads her mother's soundings by lamplight, the ones nobody traced, and turns each tap to the notch Irena Quill pencilled beside it twenty-five years ago: not open, not shut. A draw the heart can bear, a little less each year, so that the stone above is weaned slowly, and the city has time to learn to want less, and the root has time to grow back. A bargain for time, in her mother's hand. Dasha only has to make the delivery.`,
        `Then she does the thing she is best at. She sends Ivo and Marrick back up the galleries with one message for everyone they meet, root-wardens, Choir, sappers, salvagers, the drowned strider's crew and Kale's own casters: come and see. Over the next day they come, warily, weapons in hand, into the light of the heart, and Dasha stands on a frozen tap and reads the back of the sheet aloud to all of them at once. No one owns the setting. Anyone who turns a tap the wrong way will do it in front of everyone else.`,
        `When it is done, she gives the original sheet to the eldest of the Sedgekin wardens, who has kept this place longer than Vaskor has had walls. She decided once that she would never sell it. She never decided anything about giving it away.`,
        `Kale lives. She asks to stay at the heart and keep the taps where they are set, cold and loyal as she has always been, and after a long silence the wardens let her.`,
        `A week later, at Kitebarrow, Dasha has the painters take the last word off the stern. Then she stands at the wheel in the high wind of the first clear day of winter, Broker of Skies, with nothing under her arm at all, and flies the Halcyon out over a country that knows, now, exactly what it owes.`,
      ],
      defeat: [
        `Kale's cold comes off the heart like winter breaking through a door, and Ivo Quarrie carries Dasha back up the galleries with frost in her lungs and the twelfth sheet still buttoned inside her coat. Behind them the floor hums a little harder with every notch the Lieutenant turns. They shelter in the undercity under somebody else's green lantern while Grell finds dry blankets and Marrick counts what they have left, which is not much. Dasha lies awake listening to the hum. Her mother turned back at this point once, and sold the rest. Dasha has already given it away. There is nothing left for her to do but go back down.`,
      ],
    },
  },
};
