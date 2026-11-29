import type { HeroStory } from '../story';

export const STORY: HeroStory = {
  hero: 'prism-tamsin',
  quest: `Ordered to burn one more town, Marshal Ilse Corrow carries her ledger of forty-three burned towns the long way back to Vaskor, to learn whether the Citadel will answer for it, or only she will.`,
  chapters: {
    // ---------------------------------------------------------------- chapter one
    thrumhollow: {
      title: `Chapter One: Line Forty-Four`,
      intro: [
        `The decree came up the northern line on a flatcar, as decrees always did: a brass plate the size of a hand, stamped with the Sovereign's wheel. Marshal Ilse Corrow read it standing in the snow beside her command strider while the Second Column waited in its ranks. "The Thrumhollow arrangement is concluded. The deep seam is required in full for the Great Crystal. The town is to be cleared. The Marshal will then report in person to the Gear Citadel." Cleared is the Citadel's word. Corrow has never once used it.`,
        `She keeps a ledger instead, black leather, begun on her first command twenty-two years ago. Forty-three lines. Each line holds a town's name, the date, the souls moved, the souls lost, and the reason she was given. She writes every line herself, the night after, and before every new line she reads the whole book through. Her father taught her that. He was a ration clerk in Vaskor in the Lean Winter, the year the old heart crystal guttered and the ring city ate its horses and then its dogs, and he wrote down the name of everyone who died in his queue. "If it isn't written, it cost nothing," he told her, "and then they'll do it again." She was seven. She has believed ever since that the Great Crystal is the only wall between forty million people and that winter.`,
        `She believes it still. What she no longer believes is that anyone in the Citadel has ever had to look. So when line forty-four is written, she will do what the decree asks and report in person, and she will put the ledger open on the Sovereign's table and make the Gear Citadel read the word burned in its own hall.`,
        `First, the road. Foreman Otto Brandt has kept the Dominion's bargain for six years, even breaking his own union's strike to keep the trains running; the brass plate does not mention that. Between Corrow and his town stand rebel cells, marsh scouts, toll gangs and the union's hard men. Corporal Edda Strand, nineteen, carries the ledger satchel at her side. Edda was born in Fennick Cross. Fennick Cross is line nineteen.`,
      ],
      battles: {
        a: [
          `A Free Gauge rail patrol has pulled up the fishplates on the cutting ahead and waits behind the spoil heaps with stolen rifles and a draisine loaded with blasting powder. They know the red lacquer on her strider's cab; every cell on the northern line has her name on a list. They are not here for Thrumhollow. They are here for her, and they will not stop to hear why she came.`,
        ],
        c: [
          `Sedgekin marsh scouts rise out of the reed beds where the road skirts the fen, bark-skinned and silent, crystal-tipped spears levelled at the column. Lines eleven and twelve of her ledger are marsh villages she cleared for a rail spur that was never built. The Sedgekin remember both. They have no interest in Thrumhollow's quarrel; they mean to make the Marshal pay a little of what she owes before she passes.`,
        ],
        e: [
          `A Blackwick toll gang has strung a chain across the road at the old weigh-house and hung a green lantern from it. They take a cut of everything that moves to Thrumhollow, crystal, grain or soldiers, and they do not care whose army it is. Corrow does not pay smugglers. Every coin they take on this road is a coin the town does not get, and she will not have the Blackwick fattening on line forty-four.`,
        ],
        g: [
          `Brandt's strikebreakers hold the bridge into Thrumhollow: union hard men with pick handles and riveting guns, and with them a knot of Ashen Choir zealots who have come to sing over whatever burns. Brandt sent them the moment he heard the Second Column was on the road. They broke a strike for the Dominion once, and now the Dominion is coming for their town; they mean to show the Marshal what that bargain was worth.`,
        ],
        k: [
          `The pump-house guards stand at the head of the deep shaft, Free Gauge pumpmen and a squad of Gale Exchange rifles Brandt hired with the town's last wages. The pumps are Thrumhollow's life; stop them and the lower galleries flood within a week. The decree wants the seam cut dry, which means the pumps must be taken whole. Corrow has to break the guard without breaking the engines they are guarding.`,
        ],
      },
      events: {
        b: {
          title: `The Goods Shed at Coller's Bend`,
          text: [
            `The column halts at the waystation at Coller's Bend to water the striders, and finds the goods shed full of people. Forty, perhaps fifty, sleeping on sacking between the crates, a cookfire in a cut-down drum. Someone has nailed a printed notice to the shed door. Corrow knows the type before she can read it: the Citadel's clearing notice, Ostry Mill, eleven months ago. Line thirty-eight.`,
            `An old woman comes out to meet her, not shouting, not kneeling. Her name is Hester Lyle and she was the mill's reeve. She does not ask why Ostry Mill was burned; she heard the reason read aloud at the time. She asks one thing. "Is Thrumhollow next? My daughter married a pumpman there." Behind Corrow, Edda Strand has gone very still with the satchel on her hip. The soldiers at the water tower have stopped pretending not to listen.`,
            `Corrow has never lied about a line in the ledger. She has never had to say one aloud before it was written, either.`,
          ],
          choices: [
            {
              label: `Tell her the truth`,
              outcomes: [{ kind: 'crystal', n: -2 }, { kind: 'xp', n: 20 }],
              after: [
                `"Yes," Corrow says. "By order of the Citadel, and by my hand." Hester Lyle looks at her a long while, then nods once, as if a debt has been confirmed. She is gone before dawn, walking the sleepers towards Thrumhollow with the news. Whatever waits at the bridge will be waiting for Corrow by name now. The soldiers heard her say it. None of them can pretend afterwards that they did not know.`,
              ],
            },
            {
              label: `Enlist the able-bodied`,
              outcomes: [{ kind: 'card', id: 'prism-shieldline-cadet' }, { kind: 'scrip', n: -10 }],
              after: [
                `The legion feeds its soldiers. Corrow says it plainly, and pays the enlistment bounty from the column chest. Three boys from Ostry Mill step forward before their mothers can stop them, and a fourth after. Edda writes their names into the muster roll in her neat clerk's hand and says nothing at all, which is worse than anything she could have said. It is how Edda came to the legion too.`,
              ],
            },
            {
              label: `Leave them the grain wagon`,
              outcomes: [{ kind: 'scrip', n: -20 }, { kind: 'card', id: 'prism-pane-mender' }],
              after: [
                `She leaves the second grain wagon and its team, and the column goes on half rations to Thrumhollow. Hester's son, a mill fitter with burns up both forearms, will not take bread he has not earned; he shoulders his tool roll and marches with the striders to work it off. He is the best mechanic in the column by the second day. He never once speaks to the Marshal.`,
              ],
            },
          ],
        },
      },
      camp: [
        `They camp in the lee of a slag heap within sight of Thrumhollow's headframes, and the ground hums under the bedrolls where the deep pumps run. Corrow sits by the command strider's warm leg with the ledger open on her knee and reads it through from line one, as she always does. Tonight Edda asks if she may read it aloud instead. Corrow lets her. Edda's voice does not change at line nineteen. She reads her own town's name, the date, three hundred and ten moved, forty-one lost, reason given: rail embankment, and goes on to line twenty. Afterwards she asks why the Marshal writes the reason given and not the reason. Corrow says that the first is all she has ever been told. Edda says, "Then whose is the second?" Nobody sleeps much after that.`,
      ],
      boss: [
        `Foreman Otto Brandt meets her in the yard of the union hall with his sleeves rolled and coal in the creases of his knuckles. Behind him the whole town stands in its doorways. He does not raise a weapon until he has had his say.`,
        `"Six years," he says. "Six years we kept your line open. I broke my own men's strike for your trains. I put good lads in the lock-up so your crystal could roll south on time. We kept every word of it, Marshal."`,
        `"I know," Corrow says. "The decree says so. It's why the Citadel expects you to leave quietly."`,
        `Brandt laughs, short and tired. "And you'll write us in your book. I've heard about the book. Line whatever-we-are, souls moved, souls lost." He spits in the cinders. "Then write this in it too. Thrumhollow kept its word and the Dominion didn't."`,
        `"I write what happens," Corrow says.`,
        `"Then let's see what happens," says the Foreman, and the union comes off the doorsteps behind him.`,
      ],
      victory: [
        `Brandt goes down on one knee in the cinders and stays there, breathing hard, and the union falls back to its doorways. The torch crews come up behind the striders with their cans of lamp oil and wait for the word. It is the same word Corrow has given forty-three times. She opens the ledger to write the line first, as she has never done before, and finds she cannot make the pen move.`,
        `She thinks of her father in his queue, writing names so that nobody could say the winter cost nothing. Then she thinks of the brass plate, which did not mention six years of a kept bargain, and understands for the first time that the Citadel has been writing a ledger too, and that its ledger has no column for the reason.`,
        `"Stand the torches down," she tells the crews. They hesitate, which they have never done. "Stand them down."`,
        `Line forty-four reads: Thrumhollow. Not burned. Souls moved, none. Souls lost, none. Reason: the Marshal's refusal, against the Sovereign's decree. She signs it. Brandt watches her from the cinders and says nothing, because there is nothing a union man can say to that.`,
        `By morning the telegraph clerk at the pithead will have wired the Citadel. Corrow does not take the train. She turns the Second Column south, across the Rimeglass Flats, on foot: the long way, past the field where her legions won the war's great battle and left half their dead in the salt. She wants every soldier who follows her to Vaskor to have had a hundred miles in which to choose it.`,
      ],
      defeat: [
        `The Second Column falls back up the Thrumhollow road with its wounded on the grain wagons and its striders limping, and the union's whistles shrieking behind it from every headframe. Corrow walks at the rear, as a Marshal should in a retreat. Line forty-four is still blank. She notices that she is relieved, and the relief frightens her more than the defeat. Edda carries the satchel beside her and does not ask what happens now. The decree is still in Corrow's coat, cold against her ribs. Thrumhollow is still standing. Whatever she decides to write there, she will have to come back down this road to write it.`,
      ],
    },
    // ---------------------------------------------------------------- chapter two
    rimeglass: {
      title: `Chapter Two: The Price on the Marshal`,
      intro: [
        `The wire reached the Flats before she did. Every Dominion post from the Thrumhollow road to the salt has the same message tacked to its door: Marshal Ilse Corrow is relieved of command for refusing a sealed decree; officers and men of the Second Column who return to their depots within ten days will be pardoned; those who remain with her will be named deserters. And under it, in the smaller type the Citadel uses for money, a price for the Marshal delivered to the Gear Citadel, payable in crystal.`,
        `The Rimeglass Flats lie white to the horizon, a salt plain over a root that died in a single season, its field of shattered crystal crunching under the striders' feet like frost on a pond. Corrow knows this ground. Three years ago she broke the Free Gauge's great army here and gave the Dominion its war. Line thirty-one is not a town but this field: souls lost, nine thousand and some, reason given: the Crystal's supply line. She has always told herself it was the one line in the book with a reason she could believe.`,
        `The crossing belongs to Captain Dasha Quill and her airship the Halcyon Debt. Quill sells maps to both armies and keeps the best one for herself, and everyone who crosses her flats pays her or is sold. By now she has read the Citadel's wire, and a Marshal with a price on her head is the most valuable cargo that has walked onto the salt in years.`,
        `Corrow did not stop believing in the Crystal at Thrumhollow. She stopped believing that the Citadel tells her the whole of the reason. Somewhere on these flats is the rest of it, and she means to have it before she reaches Vaskor, because she will not stand in front of the Sovereign with half an account.`,
      ],
      battles: {
        a: [
          `Gale Exchange hired guns ride out from the salt-pans on kite-drawn sand sleds, with a few Free Gauge rifles along for the pleasure of it. They have read the Citadel's wire and they can count: a Marshal in crystal is worth more than a season of convoy work. They do not hate her. That makes them worse, because there is nothing to say to people who only want the price.`,
        ],
        d: [
          `Ashen Choir pilgrims walk across the salt in white veils, singing, setting fire to the shattered crystal as they go, and the field she won burns behind them in blue sheets. They have heard who leads this column. Line thirty-one is holy ground to them: nine thousand dead paid to a debt the world owes. They mean to add the Marshal who paid it, and they will walk into her guns singing to do it.`,
        ],
        f: [
          `A Dominion strider crew blocks the crossing, and Corrow knows the cab: the Ironmonger, out of her own Fourth Legion. The crew has gone over to the Choir. Ash is smeared across the red lacquer and a pilgrim rides in the gunner's seat. They walked away from the war after the great battle here and stayed to burn its field. They see the Marshal of that battle coming back across it, and they will not let her pass.`,
        ],
        g: [
          `Salt-flat scavengers work the wreck-field, Blackwick fences with crystal saws and Sedgekin who have come to take the dead root's last shards home. They strip the fallen striders of the great battle for cores and brass, and they have the bones of her old Fourth Legion laid out for sale on blankets. They will fight for their pickings. Corrow will not walk past those blankets.`,
        ],
        k: [
          `Kitebarrow marines hold the last mile of the crossing under Quill's mooring cables: Gale Exchange boarding crews with grapnels and cutlasses, and Free Gauge gunners who will happily shoot a Dominion Marshal for half pay. Quill has posted them here so the Marshal arrives at her ship tired, short of soldiers and ready to bargain. Corrow has never been ready to bargain in her life.`,
        ],
      },
      events: {
        c: {
          title: `Ten Days to Choose`,
          text: [
            `On the third night on the salt, the sergeants come to her tent together, which they have never done. They are carrying the wire. Forty-one soldiers have asked to go back under the Citadel's pardon, and more are thinking of it. Not cowards: men with families in the ring city, conscripts from towns that still stand, a sapper whose wife is expecting in the spring. If they stay past the tenth day they will be named deserters, and in Vaskor a deserter's family loses its ration card.`,
            `The articles of war are clear. A column on the march holds its soldiers; a Marshal may hang a man who leaves it. Corrow wrote half those articles herself. The other half she has enforced, more than once, without a line in any ledger.`,
            `Edda stands at the tent flap with the satchel. "You said you wanted them to choose," she says. "Did you mean it?"`,
          ],
          choices: [
            {
              label: `Release any who ask to go`,
              outcomes: [{ kind: 'remove' }, { kind: 'xp', n: 20 }],
              after: [
                `She signs forty-one passes herself and walks out to watch them go, north towards the nearest depot, in the cold before dawn. Nobody salutes, and she does not ask them to. The column is thinner and slower, but every soldier left in it stayed because they chose to stay. She finds she would rather lead those than any army the Citadel ever gave her.`,
              ],
            },
            {
              label: `Hold them by the articles of war`,
              outcomes: [{ kind: 'order', id: 'iron-discipline' }, { kind: 'crystal', n: -2 }],
              after: [
                `"No one leaves a column on the march," she tells the sergeants, "and the Citadel does not get to buy my soldiers with a ration card." The column holds. It drills hard and fights harder. But the sapper sits alone at his fire every night now, and somebody has started scratching tallies on the strider plates, counting the days past the tenth.`,
              ],
            },
            {
              label: `Read them the ledger, then let them choose`,
              outcomes: [{ kind: 'scrip', n: -15 }, { kind: 'card', id: 'prism-rampart-herald' }],
              after: [
                `She has the whole column stand on the salt and Edda reads the book aloud, every line, for two hours in the wind. Then Corrow pays a month's wage from the chest to anyone who wants to leave with it. Nineteen go. The colour sergeant of the Fourth, who has never spoken to her except to salute, unfurls the column's colours and plants them in the salt beside her.`,
              ],
            },
          ],
        },
        l: {
          title: `A Letter in Frost`,
          text: [
            `A Dominion message kite comes down out of the white sky at noon and lands at her feet with a canister on its frame. The seal is frosted over. Only one officer in the legions writes letters cold enough to frost their own wax: Lieutenant Senna Kale, the best caster Corrow ever trained.`,
            `The letter is short and very correct. Kale commands the casters at the gates of Vaskor now. She writes that the Citadel will pardon the whole of the Second Column, every soldier, no names taken, if the Marshal comes in alone by the southern rail and surrenders herself at the Citadel gate. She writes that she will be the one waiting there. At the bottom, in a hand less steady than the rest: "Please, Marshal. I do not want to be the one who has to stop you."`,
            `Corrow reads it twice. Kale has never asked her for anything before.`,
          ],
          choices: [
            {
              label: `Answer Kale in her own hand`,
              outcomes: [{ kind: 'xp', n: 15 }, { kind: 'order', id: 'heros-banner' }],
              after: [
                `She writes back as the Marshal wrote to her lieutenant for ten years: plainly, without heat. She is coming to Vaskor by the road she chose and will answer at the Citadel, not at the gate. She tells Kale to do her duty, and means it. Then she sends the kite home, and sits a long while afterwards with the pen still in her hand.`,
              ],
            },
            {
              label: `Send the wounded in under the pardon`,
              outcomes: [{ kind: 'remove' }, { kind: 'crystal', n: 4 }],
              after: [
                `The letter says every soldier. Corrow holds Kale to it. She puts her wounded on the slow sleds with a white flag and Kale's own letter pinned to the leading driver's coat, and sends them towards the southern rail. Kale will honour it; Kale honours everything. The column is lighter by a dozen good soldiers, and no longer has to carry anyone who is dying for her.`,
              ],
            },
            {
              label: `Burn the letter unanswered`,
              outcomes: [{ kind: 'scrip', n: 20 }, { kind: 'crystal', n: -1 }],
              after: [
                `She feeds it to the stove in the command strider's cab and watches the frost on the wax burn blue. An answer would only tell Kale which road to watch. The kite's frame and canister are good Citadel brass, and the column quartermaster sells them to a passing scavenger before dark. Edda, who saw the last line, does not speak to her until the next morning.`,
              ],
            },
          ],
        },
      },
      camp: [
        `They make camp in the lee of a dead strider from the great battle, its legs buried to the knee in salt, its cab hatch rusted open on the sky. Corrow does not tell the column whose strider it was. Edda finds out anyway; the name is painted on the plates. They sit together against the cold iron and Corrow tells her about the battle, the real one and not the one the Citadel printed: the order to hold the line until the crystal trains were through, the three days it took, the nine thousand. Every train got through to Vaskor. She has always counted that as the reason, and written it so. Tonight she tells Edda that she never once asked what the Great Crystal did with all that crystal, or whether it was making anything better, and that she does not know why she never asked.`,
      ],
      boss: [
        `The Halcyon Debt rides at her cables a hundred feet over the crossing, all white canvas and brass, and Captain Dasha Quill comes down to the salt on a winch line with a leather map case under her arm, as if she were coming to sell a carpet.`,
        `"Marshal. Or not, these days. I'll be quick, I have a mortgage on that ship that would make your Sovereign weep." She taps the map case. "The Citadel will pay me well for you. But I'd rather trade. I have something in here you want: the Archwright's survey. Tobias Venn's own figures on how long the Underroot has left. I keep the best map; this is the best map there is. And you have a black book with forty-four towns in it that every faction in Ardenmoor would pay a fortune to read."`,
        `"It isn't a book of proof," Corrow says. "It's an account."`,
        `"Everything's an account, darling. The only question is who pays it." Quill smiles. "The ledger for the survey and your passage. It's a fair price. It's more than fair."`,
        `"Those towns are not yours to sell," says Corrow. "And neither am I."`,
        `Quill sighs, and lets the winch line go. "Then I'll have both," she says.`,
      ],
      victory: [
        `The Halcyon Debt cuts her cables and climbs away into the white sky, trailing smoke, and Captain Quill is aboard her, cursing with real artistry. She leaves the map case behind in the salt. Corrow cannot tell whether that was an accident. With Quill, probably not.`,
        `She reads the survey that night in the command strider's cab, by the light of the gauge lamps. Archwright Venn writes like an engineer: no adjectives, only measurements, root after root, soundings taken over two years. At the present draw of the Great Crystal, the Underroot beneath Ardenmoor dies in eleven years. Not the Greying towns. All of it. Vaskor's own root last of all.`,
        `On the last page, in brass, is the Citadel's receiving stamp. It is dated fourteen months ago.`,
        `Corrow sits with it until the lamps burn low. Every line in her ledger since line thirty-five was written after the Citadel knew. Every town she cleared to feed the Crystal bought nothing but time, and not even much time: eleven years, and then her father's winter for everyone, Vaskor last. She knows now what the trains on the Rimeglass were carrying: more fuel for that. She had believed she was holding a wall. She was feeding a furnace that was going out.`,
        `In the morning she tells the column what the survey says, all of it, because she has never lied to them about a line and will not start with this one. Then she turns them south, towards the Greying and the ring city. She is not going to Vaskor to answer for the ledger any more. She is going to make the Citadel answer for it.`,
      ],
      defeat: [
        `The column falls back across the salt with Quill's marines harrying the stragglers and the Halcyon Debt's searchlight sweeping the wreck-field all night. Corrow loses the crossing and half her sleds. She does not lose the ledger; Edda kept the satchel under her own body when the grapnels came down. They camp behind the old battle line, the same ground the Fourth Legion held for three days three years ago while the crystal trains went through. Corrow is not holding anything for anyone this time. Quill still has whatever she was carrying in that map case, and the Marshal means to go back and take it.`,
      ],
    },
    // ---------------------------------------------------------------- chapter three
    vaskor: {
      title: `Chapter Three: The Iron Tide`,
      intro: [
        `South of the Rimeglass the grass goes grey. Not dead the way a field dies in winter: grey all through, brittle as ash, rustling when there is no wind. This is the Greying, and Corrow's ledger is mostly written here. She marches the column through it in order, line by line, because the road goes that way and because she will not go around. Towns she cleared to lay the Crystal's rail, to cut its timber, to quarter its legions. Most are only foundations now. Some have a few chimneys smoking.`,
        `Ahead the sky glows teal over the caldera, where the Great Crystal sits inside the ring city of Vaskor like a lamp in a cup, drinking the Underroot dry. At its heart stands the Gear Citadel and the old Sovereign Maudrey Hale, who stamps decrees in brass and has had the Archwright's survey on her desk for fourteen months. Corrow means to put the ledger and the survey down beside each other on that desk, and make the Sovereign read them both aloud.`,
        `The Citadel knows she is coming. Her own legions hold the road: strider columns she raised, guards she drilled, and Lieutenant Senna Kale at the gates with her casters and her orders. If she must go through them, she has told her column to break legs and not cabs, because she will not walk into the Sovereign's hall with a new page of the ledger in her hand. And even past them, the Citadel's own doors are sealed against her. There is one road into the Gear Citadel that the Sovereign does not hold. It runs underneath.`,
        `The tunnels beneath the ring city belong to Mother Agna Vell and the Blackwick. A green lantern at a door in the undercity means the house owes her, and nobody takes it down. She holds the old drainage galleries that run beneath the ring city and under the Citadel's own foundations, down to the Crystal's roots, and she has been waiting a long time for someone to need them badly enough.`,
      ],
      battles: {
        a: [
          `A Blackwick press gang works the Greying villages with nets and cudgels, taking anyone who can stand to sell to the draw-houses under Vaskor, where people breathe crystal vapour all day for the Blackwick's taps. These are her towns, the ones in the book. The gang has taken a dozen from one of them this morning. Corrow does not have to read the ledger to know which line it is.`,
        ],
        b: [
          `The Choir of the Hush has come out of its burned forest to walk the Greying, Ashen Choir singers and the Blackwick runners who sell them lamp oil, setting fire to what little is left standing so that the land can pay the last of its debt. They have heard the Marshal is coming. They think she has come to finish the work, and they would rather do it first, with her in the fire.`,
        ],
        f: [
          `Lieutenant Kale's casters wait on the causeway, frost spreading out across the grey grass from their boots, veins glowing teal under their skin, with Gale Exchange spotters on kites above them calling the range. Kale stands at their head, cold and correct, the best student Corrow ever had. She has her orders. Corrow taught her that a soldier carries out her orders. Now Corrow has to show her the cost of that lesson.`,
        ],
        g: [
          `A strider column blocks the high road, twelve walking engines in legion red, the same pattern as her own. Their commander served under Corrow on the Rimeglass. He signals that he has orders to stop the deserter column, and that he is sorry. She signals that she understands. Then she sets her line to break his engines' legs and not their cabs, because every crew in that column is a line she refuses to write.`,
        ],
        j: [
          `The Gear Citadel guard holds the last gate inside the ring: Dominion pikemen in brass helms, and beside them Free Gauge men in convict grey, pressed into the guard from Thrumhollow and the northern towns to work off their sentences. They have been told the Marshal comes to burn the Citadel. The Free Gauge men know better than anyone what she burns, and they will not let her near it.`,
        ],
        l: [
          `The Citadel strider stands guard over the Crystal's inner court, the largest walking engine ever built, its plating red lacquer and black iron, and in its cab ride bonded Sedgekin root-singers the Citadel keeps to listen to the Great Crystal's root. It answers to the Sovereign alone. Corrow has stood beneath it at every jubilee for twenty years. She has never seen it walk. Tonight it walks for her.`,
        ],
      },
      events: {
        c: {
          title: `Line One`,
          text: [
            `The road passes through Brannock, and Corrow stops the column without meaning to. Brannock is line one. Twenty-two years ago a young captain with a new commission read a clearing order aloud to its reeve on the steps of the mill, and that night she bought the black leather book in the regimental store.`,
            `The mill is a shell. But there is smoke from the miller's chimney, and an old man in the yard, working a patch of grey earth with a hoe where nothing grows. He looks up at the red lacquer and knows it. He is the reeve. He has come back. Every spring for twenty years he has planted barley here, and every spring it has not come up, and he plants it again.`,
            `He does not seem angry. He goes inside and comes back out with a folded paper gone brown with age, and holds it out to her. It is her clearing order, in her own young hand. "I kept it," he says, "so I would know your name if you ever came back."`,
          ],
          choices: [
            {
              label: `Ask him to stand witness at the Citadel`,
              outcomes: [{ kind: 'card', id: 'storm-veteranrunner' }, { kind: 'crystal', n: -2 }],
              after: [
                `He laughs, the first sound she has heard in Brannock, and fetches his coat. His name is Edric Marr and he was a brakeman on the old line before he was a reeve. He keeps up with the column on foot through the grey grass and will not ride. The march slows to his pace. Nobody complains about it, not even the sergeants.`,
              ],
            },
            {
              label: `Leave a strider crew to break his ground`,
              outcomes: [{ kind: 'remove' }, { kind: 'xp', n: 20 }],
              after: [
                `She leaves him a strider and its crew, ordered to deep-plough the grey earth with the engine's feet and haul fresh soil from the river for as long as he wants them. It is the first order she has ever given in Brannock that he does not have to obey. He watches the striders go to work, and does not thank her, which she finds is right.`,
              ],
            },
            {
              label: `Take the order paper back to Vaskor`,
              outcomes: [{ kind: 'order', id: 'veteran-cadre' }, { kind: 'scrip', n: -10 }],
              after: [
                `She takes the brown paper and folds it into the front of the ledger, before line one, and pays him for it, which he accepts without comment. It is the first page of the account now, the order before the burning. Every soldier in the column has heard the story by nightfall. They walk differently afterwards, like people carrying something that matters.`,
              ],
            },
          ],
        },
      },
      camp: [
        `They rest where the teal glow of the Great Crystal lights the undersides of the clouds and the ring city's smokestacks stand black against it. Corrow sits up with the ledger and the survey side by side and counts. Forty-four lines. Eleven years. She tries to work out how many days of Crystal each town bought, and gives up after line six, because the sum comes out in hours. Edda brings her tea and sits down without asking. "Will they hang you?" Edda asks. Corrow says probably. Edda says that if they do, she will keep the book. Corrow says she knows. It is the first time in twenty-two years that she has been certain someone else would read it.`,
      ],
      boss: [
        `The drainage gallery opens into a vault beneath the Citadel's foundations, lit green. Lanterns hang from every pillar, dozens of them, and under the largest sits Mother Agna Vell at a table laid with tea, a debt-book open at her elbow, as patient as a stone.`,
        `"Marshal Corrow. Sit, if you like. I don't charge for chairs." She does not stand. "Every house in the undercity owes me something. I know the weight of a debt better than anyone in Vaskor, and I've heard about that book of yours. Forty-four towns. That is the largest debt anyone in this city has ever written down, and you wrote down who owes it."`,
        `"It isn't a debt to you," Corrow says.`,
        `"Everything is a debt to me eventually. That's what I'm for." Agna turns a page. "Give me the ledger and I'll hang a green lantern on the Citadel's own door, and the Dominion will pay those towns at last, through me, at my rate. And you'll walk my galleries up into the Citadel and do whatever you came to do. Or keep it, and find another way to the Sovereign. There isn't one."`,
        `"They're owed," says Corrow. "You aren't."`,
        `Mother Agna closes the book. "Then you'll pay the toll the other way," she says, and the lanterns begin to move.`,
      ],
      victory: [
        `Mother Agna Vell's lanterns go out one by one along the gallery, and the Blackwick melts back into the dark it came from. Agna herself leaves last, unhurried, her debt-book under her arm. "You'll owe me for the door," she says, and Corrow believes she will collect it someday. Then the last gallery climbs, stair after iron stair, and opens into the Gear Citadel's lowest cellars, under the brass wheel.`,
        `The Sovereign receives her in the hall of decrees, because Corrow will not be received anywhere else. Maudrey Hale is smaller than Corrow remembers, white-haired, a stick across her knees, and very tired. Kale stands at her shoulder, cold and silent. The hall fills with witnesses because Corrow asks for them: clerks, guards, legion officers, the pressed men from the northern towns, and the Second Column muddy at the back.`,
        `Corrow does not make a speech. She opens the ledger and reads it aloud from line one. Town, date, souls moved, souls lost, reason given. Then the survey, the Archwright's figures, and the Citadel's own receiving stamp, fourteen months old. It takes until dawn. Nobody leaves. The Sovereign does not look away once, and when it is over she is weeping without seeming to notice.`,
        `"I knew," Maudrey Hale says. "I knew, and I could not choose between eleven years and a famine this winter, so I chose nothing, and let you choose for me. Forty-four times."`,
        `"Then choose now," says Corrow. "In brass, where it will last."`,
        `The decree is stamped before the morning bells. The Great Crystal's draw is cut by a third. Vaskor will be colder and hungrier than it has been since the Lean Winter, and the ring city will hate the Sovereign for it, and the roots will live, the survey's own arithmetic says, for thirty years and not eleven. Time enough, perhaps, to grow something better. The legions are not stood down. They are turned around.`,
        `The Iron Tide goes out of Vaskor in spring: strider columns in red lacquer walking north into the Greying, carrying pumps, seed grain and fresh soil instead of torches, and with them every conscript who will come. The Marshal rides at their head. She has offered the Sovereign her commission and her neck; Maudrey Hale refused both and told her she would answer for the ledger the long way, by mending it.`,
        `The ledger rides in Edda's satchel still. Line forty-four is the last line in the old account. On the next page Corrow has ruled new columns: town, date, souls returned, fields broken, reason. Edda wrote the first line herself, in her careful clerk's hand. Fennick Cross.`,
      ],
      defeat: [
        `The column breaks at the edge of the ring city and scatters back into the grey grass, and the strider legions do not pursue; Kale holds them at the gates and lets the Marshal go, which is either mercy or a message. Corrow regathers what is left of her soldiers in the shell of a mill she burned twenty-two years ago. The ledger is safe in Edda's satchel. The survey is safe inside it. The Sovereign is still behind her brass wheel, not yet made to read either one. The Crystal drinks on, a little more each day. Corrow has eleven years to make the Citadel listen, and she does not intend to need more than one more night.`,
      ],
    },
  },
};
