import type { HeroStory } from '../story';

export const STORY: HeroStory = {
  hero: 'prism-ysolde',
  quest: `Archwright Tobias Venn walks the first strider he ever built to Vaskor, taking the last soundings of his own survey on the way, to put eleven years in front of the Sovereign himself, since no courier carrying them was believed.`,
  chapters: {
    // ---------------------------------------------------------------- chapter one
    thrumhollow: {
      title: `Chapter One: Pattern One`,
      intro: [
        `Sounding Station Four sits on the north rim of the Greying, above the Thrumhollow road: a hut, a stove, a brass rod driven forty feet into the ground. Archwright Tobias Venn takes his last reading there on a morning cold enough to frost the stopwatch. When the rod touches living root, the crystal filament at its head lights; when he lifts the rod, the light fades, and how long it lingers tells him how much the root is still carrying. A healthy root holds its light for forty seconds. This one held it for nine.`,
        `Fourteen roots in two years, and every one of them gives the same answer. At the present draw of the Great Crystal at Vaskor, the Underroot beneath Ardenmoor dies in eleven years. He has sent the survey to the Gear Citadel three times: once by legion courier, once by registered rail, once in the hands of his own clerk. Three times a brass slip came back with the Sovereign's wheel on it. "The Archwright's figures are noted." Nobody believes a courier. A courier is a man with a satchel, and the numbers in it are somebody else's. So Venn will carry them himself, and make the Sovereign look at the man who built the striders while he says it.`,
        `He will walk, in the Mule. Pattern One: the first strider that ever walked, built twenty-two years ago to carry ore over passes no railway could climb. He built it for ore. The legions watched it walk forty paces across the Works yard and ordered four hundred, and he has never forgiven himself for how quickly he said yes. The survey still has three gaps: the root under Thrumhollow's seam, the dead root of the Rimeglass, and the tap root under the Great Crystal itself. He will take those soundings on the way, so that nobody in the Citadel can call it an estimate.`,
        `The second half of the notebook is in another hand. Ansel Tarr, his apprentice, took the readings with him for two years, until a grey sink opened under station three in the spring and the ground over a dead root gave way like rotten ice. Venn promised him they would carry it to Vaskor together. The road runs through Thrumhollow, and Foreman Otto Brandt tolls everyone who walks it.`,
      ],
      battles: {
        a: [
          `A Free Gauge rail patrol stops the Mule at the cutting below the station, rifles up, a stolen draisine across the rails. They know a Dominion strider when they see one. When one of them reads the maker's plate riveted to its hip, the mood goes from hostile to delighted: the man who designed the engines that burn their towns, alone, on their road. They mean to hang him from his own machine's leg.`,
        ],
        c: [
          `Where the road skirts the fen, the root runs close enough to glow through the peat, and Venn stops to take a reading. He has the rod halfway down when the Sedgekin marsh scouts rise out of the reeds. To them it is not a survey. It is a Dominion engineer driving a spike of brass into their root, and they did not ask what his numbers were for before they lowered their spears.`,
        ],
        e: [
          `A Blackwick toll gang has chained the road at the old weigh-house, a green lantern swinging from the chain. They have no interest in the Archwright. They have a great deal of interest in the Mule's regulator heart, first-grown crystal from the Works' own seed stock, worth more on the undercity market than Thrumhollow earns in a month. Venn needs that heart to reach Vaskor. They need it to retire.`,
        ],
        g: [
          `Brandt's strikebreakers hold the bridge into Thrumhollow, union hard men with pick handles and rivet guns, and with them Ashen Choir zealots who have come down from the Hush to watch the strider-maker burn. Brandt has heard what the Archwright measures. He does not want that number written down in his town, and he has sent the men who once broke a strike for him to keep it unwritten.`,
        ],
        k: [
          `The pump-house guards hold the head of the deep shaft, Free Gauge pumpmen and Gale Exchange rifles hired with the union's wages. The shaft is the only way down to the seam root. Venn tries to explain to them about filaments and stopwatches and the difference between a measurement and an accusation. They let him get halfway through the second sentence, then they open fire.`,
        ],
      },
      events: {
        b: {
          title: `The Well Engine at Mardle Green`,
          text: [
            `Mardle Green is six cottages and a well, and the well has stopped. The villagers have dragged the cover off the engine house and are standing round it with lamps, not knowing what to do. Venn knows at a glance. It is a Pattern Three well engine, his own design, nineteen years old, and its regulator has cracked clean across in the frost.`,
            `The well is deep because the water dropped when the root beneath the village went grey. The engine burns a thimble of crystal a day to lift it. Nobody in Mardle Green has ever thought of that thimble as part of anything larger. Venn has spent two years proving that a great many thimbles are exactly what is killing the Underroot. There is a spare regulator in the Mule's chest, and it is the only spare he has between here and Vaskor.`,
            `A girl of about fourteen, the smith's daughter, has already got the inspection plate off with her own spanner, and is watching him to see whether he will help.`,
          ],
          choices: [
            {
              label: `Fit the Mule's spare regulator`,
              outcomes: [{ kind: 'crystal', n: -2 }, { kind: 'card', id: 'prism-facet-initiate' }],
              after: [
                `He fits the spare by lamplight with the smith's girl holding the light, and the well engine coughs and begins to lift. The Mule will walk to Vaskor with no spare now, and one bad frost could stop it. The girl, Tilda, is waiting by the road in the morning with her spanner and a bundle of bread. He tries to send her home. She comes anyway, and he finds he is glad.`,
              ],
            },
            {
              label: `Rebuild it as a hand pump`,
              outcomes: [{ kind: 'fitting' }, { kind: 'scrip', n: -10 }],
              after: [
                `He spends a day and a night stripping the crystal works out and rigging a lever and crank, buying the iron from the smith. It lifts a third as much water, and someone has to work the handle. The village grumbles. But it will never burn another thimble, and the linkage he worked out at three in the morning turns out to be exactly what the Mule's knee needed.`,
              ],
            },
            {
              label: `Weld the old regulator and take their fee`,
              outcomes: [{ kind: 'scrip', n: 25 }],
              after: [
                `He welds the cracked regulator, which will hold a year if they are lucky, and takes the fee they press on him, because the Mule needs oil and he needs bread. The engine starts. They cheer. He writes in the notebook that night: one thimble, Mardle Green. Ansel would have laughed and called him a hypocrite, and Ansel would have been right.`,
              ],
            },
          ],
        },
      },
      camp: [
        `He rests in a quarryman's hut above Thrumhollow with the Mule's knee open on the floor, the pump-hum of the town coming up through the stones. Twenty-two years ago this knee walked forty paces across the Works yard and the whole yard cheered; the Sovereign herself, younger then and quick on her feet, came down to watch. Afterwards a general asked him how many he could make in a year. He gave the general a figure at once. He has always been good at figures. Ansel used to talk to the Mule while they worked, asking after its bearings as if it were an old dog. Tonight, reseating the knee pin, Venn hears himself doing the same thing, and does not stop.`,
      ],
      boss: [
        `Foreman Otto Brandt is waiting at the deep pump-head with his arms folded, and the whole of the union yard behind him. He knows the Mule. Every Free Gauge man knows Pattern One from the posters.`,
        `"I know what you've been doing up on the rim," he says. "Sticking rods in the ground and writing down how long it's got. You're not doing it here."`,
        `"The number is true whether I write it down or not," says Venn.`,
        `"True's a luxury. My town eats on a deal with your Dominion: we keep the line open, they leave us the pumps and the wages. You put a number on our root and some clerk in Vaskor does the sum. Seam's dying anyway? Strip it now, leave Thrumhollow the hole." Brandt unfolds his arms. "That's the toll on my road, Archwright. Your notebook, in the furnace. Pay it and walk on."`,
        `"It isn't mine to burn," Venn says. "Half of it was written by a dead man."`,
        `"Then we'll do this the hard way," says the Foreman, "and I'll burn it after."`,
      ],
      victory: [
        `Brandt sits on the edge of the pump-head with his hands hanging between his knees, and after a while he says that if the Archwright is going to measure his town's grave, he will do it with the Foreman watching. They go down the deep shaft together in the cage, past the great pumps thudding in the dark, to the bottom gallery where the seam root runs through the rock like a vein of green ice.`,
        `The filament holds its light for six seconds. Worse than the rim. Worse than the survey. The deep pumps are drawing on the root as well as the Crystal, and between them they have perhaps seven years left in it. Venn tells Brandt the number first, before any clerk in Vaskor, and writes him a fair copy on a page torn from the back of the notebook.`,
        `Brandt reads it for a long time by the cage lamp. "What do I do with this?" he asks. Venn says he does not know; that is what he is walking to Vaskor to find out. The Foreman lets him go without a toll. "Go and tell her. And if she does nothing, come back and tell me, so I know whose fault it is."`,
        `South of Thrumhollow the Rimeglass Flats lie white to the horizon. A root died there in one season, before anyone thought to measure how. If the Underroot dies the way the Flats did, eleven years is not a long slope. It is a cliff, and Venn needs to know how close the edge is before he says the word to anyone.`,
      ],
      defeat: [
        `The Mule limps back up the Thrumhollow road on a leg that grinds at every step, and Venn walks beside it rather than ride and make it worse. The union's whistles follow him all the way to the rim. The notebook is safe in his coat; Brandt did not get it into the furnace. But the seam root is still unmeasured, and without it the survey has a hole that any Citadel clerk could drive a decree through. He spends the night in the station hut with the knee open on the floor again, working out how to get past the Foreman next time. He has always been good at working things out.`,
      ],
    },
    // ---------------------------------------------------------------- chapter two
    rimeglass: {
      title: `Chapter Two: Read and Withheld`,
      intro: [
        `The Rimeglass Flats were green once. Thirty years ago the root beneath them died in a single season, and the land above it turned to salt, and the root's crystal shattered upward through the crust in a field of teal shards that crunch underfoot like frost on a pond. Three years ago the Dominion won its great battle here. The wrecks still standing in the salt are his striders, every one, and he knows each pattern by the angle of its legs.`,
        `Nobody measured the root as it died; there was no instrument to do it with until he built one. But at the margins of the Flats the dead root runs out into living ground, and a sounding there, along the edge, will show him how death travels down a root. If it creeps, the survey's eleven years is a slow decline that the Citadel can plan against. If it runs, the eleven years is a fuse, and the Underroot will look healthy until the last year and then go all at once, the way this field did.`,
        `The Works has noticed he is gone. A warrant has gone out along the legion posts, offering crystal for the return of Works property: one Pattern One strider, its regulator heart, a survey notebook, and the Archwright, in roughly that order of value. Every hired gun on the Flats has read it.`,
        `The crossing belongs to Captain Dasha Quill and the airship Halcyon Debt. Quill sells maps to both armies and keeps the best one, and everyone who crosses pays her or is sold. Venn has no money and a very well-known face. He is, he reflects, about the easiest sale she will make this year.`,
      ],
      battles: {
        a: [
          `Gale Exchange hired guns come off the salt-pans on kite-drawn sleds, with a few Free Gauge rifles riding along for the sport. They have the Works warrant pinned to the lead sled's mast. They do not want the Archwright dead; a dead Archwright is worth a third of a live one. They would like his legs to stop working, though, and the Mule's with them.`,
        ],
        d: [
          `Ashen Choir pilgrims walk the shard field in white veils, singing, setting the shattered crystal alight, and the Flats burn behind them in blue sheets. They are burning the very ground he needs to sound. When they see the strider-maker walking towards them in his own machine, the hymn changes key. To the Choir he is the debt in a man's shape, and they mean to pay it.`,
        ],
        f: [
          `A Dominion strider crew stands across the line of march, a Pattern Nine with Works recovery markings, sent to bring home the Archwright and his property under the warrant, with Ashen Choir pilgrims hired as guides across the burning field. Venn knows the machine better than its crew does. Its left hip bearing runs hot after an hour's hard walking. He hates that he knows it, and he aims for it.`,
        ],
        g: [
          `Salt-flat scavengers are working the margin where the dead root meets the living one: Blackwick fences cutting out the last live crystal with acid saws, and Sedgekin who have come to carry the shards home and plant them in the mere. The margin is the one place on the Flats he must sound, and every hour they cut it the reading gets worse. They will not stop for a man with a stopwatch.`,
        ],
        k: [
          `Kitebarrow marines hold the last mile of the crossing under Quill's mooring cables, Gale Exchange boarding crews with grapnels and Free Gauge gunners on half pay. Quill has posted them there so the Archwright reaches her ship tired, his machine scarred and his options few. It is sound business. Venn admires it, in the abstract, while the grapnels come down around the Mule's legs.`,
        ],
      },
      events: {
        c: {
          title: `Serial Four Four One One`,
          text: [
            `The wreck lies on its side in the salt, a Pattern Nine from the great battle, its plates scoured white by three years of wind. Venn reads the serial off the hip out of habit, and then, because the hatch is facing the sky, climbs up and looks in. The crew are still in the cab. Three of them, in legion coats, sitting where they died. The hatch latch is closed.`,
            `He knows that latch. He specified it. It freezes shut below a certain cold, and the Works found that out the first winter the Pattern Nine went north. A fix was drawn, and fitted to new builds only, because the retrofit cost ninety crowns a machine and Venn signed the paper that said ninety crowns was too much. He remembers signing it. It was a Tuesday.`,
            `The Mule's own plates are thin from the road. The wreck has good armour left on its sheltered side, and there is no one else on the Flats to see what he does here.`,
          ],
          choices: [
            {
              label: `Strip the wreck to plate the Mule`,
              outcomes: [{ kind: 'crystal', n: 4 }],
              after: [
                `He unbolts the sheltered plates one by one and fits them to the Mule by evening, and the old machine stands straighter for it. He does not open the hatch. The dead have no use for armour, he tells himself, and he needs to reach Vaskor more than they need burying. He writes the serial in the notebook anyway, so that he will not be able to forget it.`,
              ],
            },
            {
              label: `Cut the crew free and bury them`,
              outcomes: [{ kind: 'crystal', n: -1 }, { kind: 'xp', n: 20 }],
              after: [
                `It takes him four hours with a cold chisel to cut through his own latch. He buries the three of them in the salt, which is hard work for a man of fifty-eight, and reads their names off their tags aloud, because there is nobody else to do it. Then he writes them into the survey, on the page after the Rimeglass, under the heading he had not known he needed: cost.`,
              ],
            },
            {
              label: `Redraw the latch that killed them`,
              outcomes: [{ kind: 'fitting' }, { kind: 'scrip', n: -10 }],
              after: [
                `He sits in the Mule's cab with the dead machine's latch in his lap and redraws it in the notebook margins until the lamp gutters: a lever on the inside, a breaking pin, nothing a frost can seize. He trades a scavenger for the brass to make one. The Mule gets the first. It is ninety crowns' worth of work, and it is three years late.`,
              ],
            },
          ],
        },
        l: {
          title: `The Kite-Post at Saltreach`,
          text: [
            `Saltreach is a Gale Exchange kite-post on the southern edge of the Flats: a mast, a winch house and a postmaster named Orla Brisk who reads everything that passes through her hands and is cheerful about it. She has heard about the Archwright's notebook. Everyone on the Flats has heard about it.`,
            `"Your couriers weren't believed," she says, pouring him tea he cannot pay for. "One courier never is. But ten thousand copies, posted by kite to every town in Ardenmoor in the same week? That gets believed. I can have them in the air by morning." She does not pretend it would be charity. The Exchange would take a fee from every town, and sell the advance copy to whoever profits most from knowing first.`,
            `Venn thinks about what eleven years would do, printed on every post-house door at once: the price of crystal, the riots, the Citadel's reply. He thinks about the Sovereign reading it in a pamphlet before she hears it from him. He has carried it all this way to say it to her face.`,
          ],
          choices: [
            {
              label: `Post it free to every town`,
              outcomes: [{ kind: 'xp', n: 25 }, { kind: 'crystal', n: -3 }],
              after: [
                `He insists on no fee and no advance copy, and Orla Brisk, to her own surprise, agrees. The kites go up at dawn. By the time he reaches Vaskor, the whole of Ardenmoor will know the number, and nobody will be able to withhold it again. He has made it impossible to do this quietly. Every soldier and smuggler on the road now knows his face and why he is walking.`,
              ],
            },
            {
              label: `Sell her one copy and walk on`,
              outcomes: [{ kind: 'scrip', n: 30 }, { kind: 'crystal', n: -1 }],
              after: [
                `He sells her a single fair copy, for a price that keeps the Mule in oil to Vaskor, and lets the Exchange decide what to do with it. That is a coward's compromise and he knows it. Orla Brisk counts out the coins and tells him he is a better businessman than he looks. He finds he does not take it as a compliment.`,
              ],
            },
            {
              label: `Keep the only copy for the Sovereign`,
              outcomes: [{ kind: 'order', id: 'forward-drill' }],
              after: [
                `He folds the notebook back into his coat and thanks her for the tea. "She'll have read it already, you know," Orla says at the door, not unkindly. "Everyone in Vaskor who matters has read everything." Venn says he knows. He says he made a promise to say it to her himself, and that promises are not something you can send by kite.`,
              ],
            },
          ],
        },
      },
      camp: [
        `He rests at the foot of a salt ridge with the Mule's furnace banked and the shard field glinting under the stars, writing up the day's readings by the gauge lamp. Ansel's columns run down the facing page, neater than his own. Ansel asked him once, at station two, whether he would build the strider again, knowing what it became. Venn did not answer; he said something about tolerances. Tonight he answers, out loud, to the Mule, because there is no one else. "Yes," he says. "For the ore. And the second time they asked, I would have said no." The Mule ticks as its plates cool. It is not much of a reply. It is better than the one he gave Ansel.`,
      ],
      boss: [
        `The Halcyon Debt hangs over the crossing on her cables, white canvas and brass, and Captain Dasha Quill comes down to the salt on a winch line with a leather wallet in one hand and a pistol in the other, as if she cannot decide which will be more useful.`,
        `"Archwright. You've walked a long way to deliver a letter that's already been opened." She takes a bundle of pages from the wallet and holds it up. His own survey, in a Citadel clerk's copying hand. "Bought it in Vaskor eight months ago. Sold it to both armies twice since. Look at the last page, if you like."`,
        `"I don't need to look," says Venn. "I know what it says."`,
        `"Not all of it you don't." Quill tucks it away. "The Works will pay me for you. I'd rather you came to work for the Exchange. A man who can tell everyone how long the world has left is the most valuable broker alive, and you'd finally get paid what you're worth."`,
        `"It isn't for sale," Venn says. "It's a measurement."`,
        `"Darling, measurements are the only thing worth selling." Quill cocks the pistol, regretfully. "And I do owe a great deal on that ship."`,
      ],
      victory: [
        `The Halcyon Debt slips her cables and labours away into the white sky with one engine smoking, and Quill's voice comes down from the rail, wishing him luck and promising to send the Works a bill. She drops the wallet as she goes. It may have been a parting courtesy. With Quill it is hard to tell.`,
        `The last page of the copied survey bears the Sovereign's brass wheel and two words stamped beneath it: Read. Withheld. The stamp is dated fourteen months ago, a week after his first courier reached the Citadel.`,
        `He sits in the salt with it a long time. Then he walks the Mule to the margin and takes the sounding he came for, along the line where the dead root runs into the living. The answer is the one he feared. The living root reads strong right up to the line, and then nothing: no fading margin, no slope. A root does not decline; it holds, and holds, and then it fails along its whole length in a single season, as this one did. The eleven years is not a slope. It is a fuse.`,
        `So he is not walking to Vaskor to tell anyone anything. The Sovereign has known for fourteen months and chosen to do nothing. What Venn has, that nobody else alive has, is the Works under the Great Crystal: the draw governors he designed, the valves, the fault plane along which the Crystal would split if anyone knew where to strike. On the inside of the notebook's back cover, in Ansel's hand, are three words written as a joke the night before the sink: Starve. Shatter. Bargain. Venn turns the Mule south towards the Greying, and does not find them funny any more.`,
      ],
      defeat: [
        `Quill's marines drive him back across the shard field with grapnels in the Mule's plating, and he loses a day's walk and most of his oil. But not the notebook, and not the Mule, and not himself; the Halcyon Debt's searchlight hunts the wrecks all night without finding the Archwright crouched in the cab of a dead Pattern Nine, holding very still. In the morning he counts his losses the way he counts everything, in figures. The margin is still unmeasured. The crossing is still Quill's. And Quill still has something in that wallet she wanted him to see.`,
      ],
    },
    // ---------------------------------------------------------------- chapter three
    vaskor: {
      title: `Chapter Three: Master of the Works`,
      intro: [
        `South of the Flats the grass goes grey and stays grey, brittle as ash, whispering when there is no wind. Venn has measured this ground before. Every root under the Greying is dead or nearly; the filament barely glows. Ahead, over the caldera, the sky is teal where the Great Crystal sits inside the ring city of Vaskor, drinking. He can hear it from twenty miles off if he listens: a hum just at the edge of hearing. A crystal under strain sings sharp. This one is nearly a semitone high.`,
        `Under the Crystal lie the Works: the furnace halls, the valve galleries and the governor hall where he set the Great Crystal's draw eighteen years ago, with his own hands, at a rate the Citadel asked for and he did not question. The governor answers to a key he designed. The Works has revoked his. He knows three ways to change what the Crystal drinks: close the valves and starve it, strike the fault plane and shatter it, or reset the governor and bargain for time. Each of them will cost someone dearly. He has a hundred miles of grey grass in which to decide whose cost he can carry.`,
        `The Citadel knows he is coming. His own machines hold the road, strider columns of every pattern he ever drew. Lieutenant Senna Kale waits at the gates with her casters and a warrant for Works property. And inside the inner court stands the Citadel strider, the largest he ever designed and the only one he argued against building.`,
        `The Works' own doors are sealed to him. But under the ring city run the old drainage galleries, down past the Citadel's foundations to the Works' lowest level, and those galleries belong to Mother Agna Vell and the Blackwick. A green lantern at a door means the house owes her. Agna has been buying crystal stolen from Venn's Works for thirty years. She will know exactly what he has come to do.`,
      ],
      battles: {
        a: [
          `A Blackwick press gang is working the grey villages with nets and cudgels, taking anyone who can stand for the undercity's draw-houses, where people breathe crystal vapour all day to feed the Blackwick's taps. They have heard there is a warrant on an old engineer who knows the Works. A man like that sells high under Vaskor, and his machine sells higher. They throw the first net at the Mule's legs.`,
        ],
        b: [
          `The Choir of the Hush has come out of its burned forest to walk the Greying, Ashen Choir singers and the Blackwick runners who sell them lamp oil, setting light to whatever still stands so the land can pay the last of its debt. They know the maker of the striders by sight now. They have been told he is going to the Crystal. They believe he means to feed it, and they will burn him first.`,
        ],
        f: [
          `Lieutenant Kale's casters hold the causeway, frost creeping out across the grey grass from their boots, veins glowing teal at their wrists, and Gale Exchange spotters on kites above them. Kale herself is cold and correct. "I have read your survey, Archwright," she calls across the ice. "My orders do not mention it. They mention you." She is quite sincere. Venn finds that harder to fight than malice.`,
        ],
        g: [
          `A strider column blocks the high road, twelve walking engines in legion red. Pattern Six, Pattern Nine, two Pattern Elevens: his life's work, standing in a row with its guns on him. He knows where every one of them is weak, because he put the weakness there and called it a compromise. He sets his line to break their knees and spare their cabs. He has buried enough crews.`,
        ],
        j: [
          `The Gear Citadel guard holds the last gate inside the ring, Dominion pikemen in brass helms and Free Gauge convicts in grey, pressed into service from the northern towns to work off their sentences. They have been told the Archwright is coming to wreck the Great Crystal and leave Vaskor to freeze. Some of them hope it is true. They have orders to stop him all the same.`,
        ],
        l: [
          `The Citadel strider stands in the inner court, Pattern Twelve, forty feet of red lacquer and black iron, with bonded Sedgekin root-singers in its cab to listen to the Great Crystal's root. Venn drew it under protest for a Sovereign who wanted a guardian. He drew one more thing into it without telling anyone: an access hatch under the left knee, in case it ever had to be stopped. He hoped he would never need it.`,
        ],
      },
      events: {
        c: {
          title: `The Lamp-Seller of Saltry`,
          text: [
            `Saltry clings to the caldera rim on the edge of the Greying, and on its one street is a lamp shop with a bell over the door. Venn has never been inside. He has known the address for eight months. The woman behind the counter is small and grey-haired and has Ansel's way of tilting her head when she listens. Her name is Greta Tarr.`,
            `She knows who he is before he says it. She takes a printed form from a drawer and lays it on the counter: the Works' notice of death, Ansel Tarr, apprentice surveyor, lost in the course of survey duty. Nothing else. No place, no cause. "I've read it every night," she says. "I'd like to know what it means."`,
            `What it means is that Venn sent Ansel out onto ground he had not sounded, because the light was going and he wanted the reading before dark. Ansel's half of the notebook is in his coat. It is the only record of two years of his life.`,
          ],
          choices: [
            {
              label: `Tell her it was his order`,
              outcomes: [{ kind: 'crystal', n: -2 }, { kind: 'xp', n: 20 }],
              after: [
                `He tells her everything, the light, the reading, the sink, his voice quite level. She listens without moving. When he has finished she is quiet a long while. Then she says, "Did he get the reading?" Venn says yes, and she nods. "Then go and finish it," she says. He goes, and it is the hardest walk of the journey.`,
              ],
            },
            {
              label: `Copy his pages and leave her the book`,
              outcomes: [{ kind: 'remove' }, { kind: 'order', id: 'second-wind' }],
              after: [
                `He sits up all night at her kitchen table copying Ansel's columns into a fresh book by her lamp, and in the morning leaves her the original, the readings in her son's own hand. She turns the pages slowly, touching the figures. Venn leaves something of his own behind in Saltry too, though he could not have said what. He walks lighter.`,
              ],
            },
            {
              label: `Take Ansel's brother on to Vaskor`,
              outcomes: [{ kind: 'card', id: 'prism-bracewright' }, { kind: 'scrip', n: -15 }],
              after: [
                `Ansel's younger brother, Brin, a brace fitter at the rail sheds, has been listening from the back room. He asks to come and see the thing finished. Greta does not stop him. Venn pays his debt at the sheds and they go together. Brin has Ansel's hands and none of his patience, and talks to the Mule within the first hour.`,
              ],
            },
          ],
        },
      },
      camp: [
        `He rests within sight of the Crystal, close enough that the hum is a pressure behind the eyes rather than a sound. Ansel used to hum the note it ought to sing, a semitone lower, to annoy him. Venn sits with the Mule's chest plate open and looks at the regulator heart: first-grown crystal from the Works' own seed stock, the only core in Ardenmoor he knows facet by facet, because he cut every one of them himself. He has been thinking about it for a hundred miles. He knows now what it is for. He closes the plate again and does not say it aloud, not even to the Mule.`,
      ],
      boss: [
        `The gallery opens into a vault beneath the Works, lit green. Lanterns hang from the pillars, and under the largest of them Mother Agna Vell sits at a table with a teapot and a debt-book, in no hurry at all.`,
        `"Archwright. I've been buying your crystal for thirty years. Out of your own Works, a pound at a time, through a door your engineers never found." She pours a second cup and pushes it across to him. "So we're in the same trade, you and I. The trade of how long. When the Crystal goes, my business goes with it. I've read your survey. I'd like to make an arrangement."`,
        `"I'm not here to make arrangements," says Venn.`,
        `"Everybody who comes down here is." Agna turns a page. "Set your governor however you like. Give the Blackwick a tenth of whatever you leave flowing, through my taps, and you walk through my galleries to the Works tonight with no one the wiser. A tenth. You'll barely notice."`,
        `"There isn't a tenth to spare," Venn says. "That is rather the point of the arithmetic."`,
        `"There's always a tenth for someone." Mother Agna closes the book and stands. "Very well. Then you'll owe me the toll the other way."`,
      ],
      victory: [
        `Agna Vell's lanterns go out along the vault one by one as the Blackwick withdraws, and the old woman goes last, unhurried. "You'll owe me for the galleries," she says from the dark, and Venn does not doubt she will collect. Beyond the vault an iron stair climbs to a hatch he drew himself eighteen years ago and never expected to use. It opens into the governor hall.`,
        `The hall is the same: the great brass valves, the gauges, the governor in its housing, and at the centre the tap root, a column of green glass as thick as a tower, running up into the Crystal overhead. He drives the rod into it. The filament holds its light for four seconds. Ansel's arithmetic was generous by a season.`,
        `He reads the three words on the back cover once more. Shatter it and Vaskor goes dark forever. Close every valve and starve it, and the granary engines stop with it, and forty million go hungry this winter. So he bargains, the only way an engineer can: he opens the Mule's chest, lifts out the regulator heart, the one crystal he knows well enough to trust, fits it into the governor and keys the governor to it: a lock nobody else alive could pick. He sets the draw to match what the roots can refill. A third of what it was. Then he routes it: the granary engines, the water pumps, the hospitals, the grain rail. Not the striders. Nothing to the striders.`,
        `All night he listens to the ring city change. One by one the strider columns sigh and settle on their knees in the streets, his life's work stopping where it stands. The hum overhead drops, slowly, towards the note Ansel used to sing.`,
        `At dawn Sovereign Maudrey Hale comes down the stair to the Works herself, alone but for one guard, leaning on a stick. She does not ask what he has done; she can hear it. She asks how long. "It isn't a number of years now," he says. "It's a balance. It lasts as long as nobody opens the valves." She asks who can open them. "Only me." She looks at the stopped machines in the court above, and the governor, and him. "Then you will stay," she says, "and you will write the number on that wall every morning where I can't withhold it." It is the first decree of hers he has ever agreed with.`,
        `So the Master of the Works stays. The Mule stands empty in the governor hall, its chest open, a frame with no heart; he has never once thought of moving it. Every morning he drives the rod into the tap root and chalks the reading on the wall. Four seconds. Then four and a half. In the spring, five. On the first page of the new log, in his own hand, is a dedication: for Ansel Tarr, who took the readings. Five seconds is the first number in twenty-two years that Tobias Venn has been glad to write down.`,
      ],
      defeat: [
        `He is driven back out of the ring city with the Mule dragging one leg and his own striders' searchlights sweeping the grey grass behind him. Venn hides the old machine in a collapsed rail shed on the caldera rim and spends the night with his hands in its knee, mending it again, as he has mended it all the way from Thrumhollow. The notebook is safe. The Works are still sealed. Overhead the Great Crystal sings its sharp, strained note, a fraction sharper than last night. He knows the figure now, to the season. He can afford one more attempt. He cannot afford many.`,
      ],
    },
    // ---------------------------------------------------------------- chapter four
    underroot: {
      title: `Chapter Four: What Grows Back`,
      intro: [
        `For a season the numbers were kind. Five seconds in the spring, then five and a quarter, chalked on the governor hall wall each morning under the Sovereign's standing order, where anyone could read them. Not many came to read them. Above, in the ring city, the striders still knelt in the streets where they had stopped, children climbing their legs, crews drawing half pay for machines that would never walk again. The tenement furnaces had burned low all winter. Someone chalked VENN'S WINTER across the Works gate in letters a yard high, and Venn left it there, because it was accurate.`,
        `Then, in the first week of summer, the filament held its light for four seconds and three-quarters. The next morning, four and a half. He checked the rod, the filament, the stopwatch, the governor and his own arithmetic, twice. Everything was sound. Something below the governor was drinking.`,
        `Lieutenant Senna Kale has not been seen since the spring, nor forty of the Citadel's casters, nor a long list of people who lost something by his balance: strider crews, Blackwick tap-men, Works fitters laid off when the engines stopped. Beneath the Works the drained galleries run down to the heart of the Ninth Root, the taproot the Great Crystal has drunk from for two hundred years. The first taps were bored there before there was any governor, any key, any Works. No lock he ever designed reaches them. Whoever holds the heart can undo in a night everything he did.`,
        `He goes down on foot. The Mule stands in the governor hall with its chest open, and he will not take its heart out of the governor to make it walk. So for the first time in twenty-two years Tobias Venn walks into danger on his own two legs: an old man in a Works plate-apron with a sounding rod over his shoulder and a bag of tools, going to find out who has been drinking, and to argue with them in numbers.`,
      ],
      battles: {
        a: [
          `The first galleries below the Works are held by Kale's holdouts: Blackwick tap-men with acid lamps, and laid-off strider crews in legion coats, the men his balance put out of work. One of them was a fitter at the Works for eleven years and knows his old Archwright across the barricade. He shouts the number of children he has. Venn does not doubt the figure. He still cannot let them hold the stair.`,
        ],
        c: [
          `The first living root shows in the gallery wall as a green seam as thick as a pump-house main, and Venn has his rod against it before he hears the staves. The root-wardens of the Ninth have guarded this root from below for two hundred years, Sedgekin in bark and peat-dark wool, while Vaskor drank from above. A Dominion engineer about to drive brass into it is the oldest enemy they have, and they do not wait to hear what the brass is for.`,
        ],
        e: [
          `The Choir of the Deep Fire has carried its lamp oil further down than any pilgrim before it, Ashen Choir singers with Sedgekin who have given up on the root ever healing. They mean to burn the heart and pay the debt in one great fire, root and Crystal together. Venn has done the arithmetic on that fire. It ends with the ring city sinking into the hole where the heart used to be. He would rather they did not.`,
        ],
        g: [
          `Kale's rimeguard hold the frozen gallery, casters in ice-white greatcoats, breath hanging in the lamplight, with Gale Exchange spotters calling the range. The cold off them is so fierce that the brass of his rod sticks to his glove. They know who he is; they have read the chalk on the Works gate. They are here because they believe Kale's arithmetic over his, and frankly he would like a look at it.`,
        ],
        i: [
          `Halfway down, the galleries end at a black sump lake, and on it rides a Gale salvage barge: an Exchange winch-crew and Free Gauge divers grappling the bottom for crystal lost a century ago. The water is falling an inch a day as the deep taps drink, and they mean to strip the lake bed while they can. Venn notes that their winch is carrying twice its rated load. The barge is the only way across. The fare they name is his toolbag, and then him.`,
        ],
        k: [
          `The sump heaves and a strider wades up out of it, black water sheeting off its plates: Pattern Four, one of the first production machines, from the year he said yes. It went down in these galleries twenty years ago. Blackwick salvagers have raised it and fitted a stolen core, and sold it to Kale. Venn knows it by the spacing of its rivets. It is the only one of his engines still walking in Vaskor, and it is walking against him.`,
        ],
        m: [
          `Free Gauge sappers have come down the drainage cuts with blasting powder and Choir firebrands, meaning to bring the galleries down on the heart and bury the taps forever. Their charges are set against the wrong pillars. Venn can see it from fifty yards: they will drop the ring city's foundations along with the taps. He tries to tell them so. Sappers do not take advice from Dominion engineers.`,
        ],
      },
      events: {
        b: {
          title: `The Green Lantern on the Works Door`,
          text: [
            `The collector is waiting at the foot of the Works' own stair, where Agna Vell's door has always been: a narrow man in a good coat, a green lantern in one hand and a debt-book in the other, as polite as a bank clerk. "Mother Agna's compliments, Archwright. You walked her galleries to the governor last year. She said you would owe her for them." He opens the book to a page with Venn's name already written at the top. "She'd like to settle before you go deeper. People who go down to the heart this summer don't always come back up to pay."`,
            `The sum on the page is not money. Agna Vell wants the gauge: the drawings for the filament, the rod and the timing tables, the only instrument in Ardenmoor that can tell how long a root has left. "She's in the trade of how long," the collector says. "She'd like to be better at it." Or, he adds, she will take its worth from the Works chest, which is public money. Or he will hang the lantern on the governor hall door, and the house will owe, and everyone in the undercity will know it.`,
          ],
          choices: [
            {
              label: `Give her the gauge drawings`,
              outcomes: [{ kind: 'card', id: 'under-fuserunner' }, { kind: 'crystal', n: -1 }],
              after: [
                `He draws them out for her on the collector's own paper, every tolerance, and the collector sends a fog runner down with him as a guide, by way of a receipt. By the autumn the Blackwick will be able to price every root in Ardenmoor. On the other hand, someone besides Venn will be measuring them. He finds he cannot decide whether he is sorry.`,
              ],
            },
            {
              label: `Pay her from the Works chest`,
              outcomes: [{ kind: 'scrip', n: -25 }, { kind: 'xp', n: 10 }],
              after: [
                `He counts it out of the Works chest himself and signs for it, and that night he chalks it on the governor hall wall beside the morning reading, where the Sovereign's clerks will see it: paid to the Blackwick, for passage, by the Archwright. If he is going to spend public money on a smuggler, the public may as well know the figure.`,
              ],
            },
            {
              label: `Let him hang the lantern`,
              outcomes: [{ kind: 'crystal', n: -2 }, { kind: 'xp', n: 20 }],
              after: [
                `The green lantern goes up on the governor hall door, over his chalked numbers, and by morning every tap-man in the undercity knows the Works owes Mother Agna. Supplies come late after that, and a fitter or two stops answering his summons. Venn decides he can live with being in debt. The gauge is the one thing in the Works he will not sell.`,
              ],
            },
          ],
        },
        l: {
          title: `The Rod and the Song`,
          text: [
            `Deep in the galleries the root runs through the walls in seams as thick as a man, green and faintly warm. At the next turning the root-wardens of the Ninth are waiting, and not to fight. An old warden named Theyl, so old her bark has gone silver, plants her staff across his path and points at the sounding rod on his shoulder.`,
            `"Every time you drive that into the Ninth, it bleeds," she says. "A little. We have felt every reading you have taken at the governor, Archwright, every morning for a year, like a splinter. Down here at the heart it will be a nail." She does not ask him to give it up. She tells him her people have heard the Ninth's health for two hundred years without a rod, and that if he walks with them, they will tell him what they hear.`,
            `Venn looks at the rod. Every number he trusts came out of it. He has never in his life believed anything he could not measure, and the heart is the one reading that will matter more than all the rest.`,
          ],
          choices: [
            {
              label: `Take the reading anyway`,
              outcomes: [{ kind: 'order', id: 'forward-drill' }, { kind: 'crystal', n: -2 }],
              after: [
                `He drives the rod into the nearest seam and times the filament: three seconds, at the very edge of failing. Theyl closes her eyes as the brass goes in, and when he looks up the wardens have gone back into the dark without a word. He has his number. He walks on alone with it, and it is not as much company as he expected.`,
              ],
            },
            {
              label: `Put the rod away and listen`,
              outcomes: [{ kind: 'card', id: 'coil-bloomcaller' }, { kind: 'xp', n: 10 }],
              after: [
                `He wraps the rod in his apron and ties it with string. Theyl sends a young reed piper with him, who plays the root's note on a reed pipe at every turning so that he can hear how it changes. It is lower than the Crystal's, and steadier, and it is very nearly the note Ansel used to hum to annoy him. Venn does not write anything down for an hour.`,
              ],
            },
            {
              label: `Teach a warden to read the gauge`,
              outcomes: [{ kind: 'fitting' }, { kind: 'scrip', n: -10 }],
              after: [
                `He takes one reading, together with Theyl, her bark hand over his on the rod, and she tells him what she hears while he tells her what the filament shows. They agree to within a quarter-second. Afterwards he files the rod's point down to a needle with a fine rasp, so that it will wound less, and gives her the stopwatch.`,
              ],
            },
          ],
        },
      },
      camp: [
        `He rests in a valve chamber at the foot of a shaft nobody has inspected in a century, and checks its bolts out of habit: three in nine rusted through. He finds that his knees ache in a way the Mule's never did. He is fifty-nine. He has never walked into anything without a machine of his own around him, and the dark down here is very large. The ground over a dying root gives way like rotten ice; he has seen it once, and the whole ring city stands on this one. In the quiet he can hear the root's own note under the Crystal's sharp hum, low and slow, like a held breath. He opens the notebook and writes the first entry of its kind in two years: No reading. Listened.`,
      ],
      boss: [
        `He hears the heart before he sees it: the low held note, and over it the shriek of brass turning that has not turned in two hundred years. The cavern opens round a knot of green glass he puts at sixty yards across, pulsing at four beats a minute, cracked along three planes he would have chosen himself if he had ever wanted to shatter it. The old taps ring it, hand-cut wheels from before there was a Works, crude and beautiful. Three stand open. Lieutenant Senna Kale is at the fourth, frost to her elbows, a sheaf of papers pinned under a lump of ice at her feet.`,
        `"Archwright." She nods at the papers. "The Citadel's ration tables. You'll want to check my arithmetic. I would think less of you if you didn't."`,
        `He reads them by her lamp. They are good tables. "At your balance, two hundred and twelve thousand dead in Vaskor and the grain towns by the end of next winter," Kale says. "The Citadel will not open your valves, and you will not, so I am opening these. You taught all of us that the arithmetic is honest. It is."`,
        `"It is honest," Venn says. "It is also incomplete. You've measured the people. Have you measured the root since you opened those taps? It is failing faster than either of us can count."`,
        `"Then it fails, and they eat this winter, and the next. You are asking forty million people to starve for a root."`,
        `"No," says Venn. "I'm asking you for an hour to find a third number."`,
        `Kale looks at him for a long moment. Then she puts her hands back on the wheel. "I have no orders now, Archwright. I am doing this because I can count. Stop me if you can."`,
      ],
      victory: [
        `When the rimeguard's line gives, Kale's casters back away from the heart one by one. Kale stays where she is. She has frozen herself to the fourth wheel to keep it turning, frost locking her hands to the brass, and if nobody stops her she will freeze solid there, and the tap will stand open behind her forever. Rimefall, the casters call it. Venn has never mended a person. He mends her anyway, the way he mends everything: slowly, with warm tools and the furnace lamp from his bag, a quarter-inch at a time, talking to her the whole while the way Ansel talked to the Mule, until her hands come free of the wheel and she is still alive at the end of them.`,
        `The taps he can shut. That is only brass. The heart is another matter: three seconds from failing, cracked through, and shutting the taps stops the bleeding without closing the wound. Shut everything and the Ninth may live while Kale's two hundred thousand starve. Open everything and they eat for a winter on a root that dies under them. Kale's numbers and his cannot both be met by valves. So for the first time in his life he stops asking how to make the root give less, and asks what it would take to make it give more.`,
        `The root-wardens know. They have always known; in two hundred years nobody asked them. A root grows where crystal is planted in it and sung to. And under the Works, in a vault to which Venn holds the only key, lies the Dominion's seed stock: first-grown crystal kept to start heart crystals, enough to start three. He brings it down the galleries himself in a hand-cart, twelve hours there and back. The wardens show him where the wounds are, and he sets the seed into them the way you set a bone, by measurement, while they sing over it all night.`,
        `Then he goes up and opens the governor one notch. One. Enough to run the granary engines and the grain rail at full through next winter, and not a horsepower more. Kale's tables say it will save most of her two hundred thousand. His say a root that is being fed can bear it. He chalks both on the wall, the root on the left and the ration tables on the right, and every week Kale comes down with fresh tables and argues with him for an hour over a single notch. It is the most useful argument in Ardenmoor.`,
        `The heart takes a year to answer. Then the filament holds its light for six seconds; then eight; by the second spring, eleven.`,
        `Eleven. He stands looking at the chalk for a long while: the worst number of his life, come back meaning something else. He underlines it. Then the Master of the Works takes off his apron and climbs out of the Works into daylight for the first time in two years, and walks across the ring city, past the kneeling striders with grass grown up between the cobbles at their feet, to the Gear Citadel, to tell the Sovereign in person. Some numbers should not go by courier.`,
      ],
      defeat: [
        `The rimeguard's cold drives him back up the galleries with the rod frozen to his glove and his breath coming short, and he reaches the governor hall long after midnight. In the morning the filament holds its light for four seconds and a quarter. He chalks it on the wall, under VENN'S WINTER, which someone has copied in here too. Then he sits beside the Mule's empty frame with his hands in his armpits until they work again, and does the arithmetic. Down there Kale is opening the next wheel. The heart can bear perhaps one more season of it. He can afford one more attempt, and he intends to spend it well.`,
      ],
    },
  },
};
