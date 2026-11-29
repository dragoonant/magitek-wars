// Brother Hask's campaign story (spec 21 R-E17): the penitent the fire refused, walking home to the debts it would not
// take. Told in the present tense, short and plain, the way he talks: with his hands.
import type { HeroStory } from '../story';

export const STORY: HeroStory = {
  hero: 'ember-torva',
  quest: `Brother Hask walked into the Choir's fire and did not burn. The Choir calls it a miracle; he calls it a refusal, and he walks to Vaskor to pay what the fire would not take: a boy he killed, and a sister he left.`,
  chapters: {
    // ------------------------------------------------------------------ chapter one
    thrumhollow: {
      title: `Chapter One: What the Fire Refused`,
      intro: [
        `The fire at the Hush takes everyone. That is the point of it. Hask walked into it at the spring feast with his arms open and the hymn in his ears, and forty heartbeats later he walked out of the far side with his veil burned away and his skin whole. Not a blister. Not a hair singed on his forearms. The Choir knelt in the ash and called him Unburnt. The Abbess named him a sign. Every novice in the cloister wanted to touch his hands.`,
        `Hask does not think it was a miracle. He thinks the fire looked at him and said no. Before the Choir he was a pit-fighter in the undercity of Vaskor, under the green lantern that hung on his mother's door for six years. He fought to pay it down, and he was good at it. In his last fight the crowd wanted an ending, and the man who held the debt nodded, and Hask gave them one: a boy from Thrumhollow called Aldo Fenn, nineteen, who had come to the pits to send money home. Hask ran that same night. He left the lantern on the door, and his sister Ilka, twelve years old, under it.`,
        `Twelve years he has not said her name aloud. He went into the fire to pay for both of them at once, the boy and the girl, and the fire would not take the payment. So he will pay it the other way, on foot. Cantor Ebbe, who does not argue with signs, gave him leave with a hand on his shoulder and five soft words: "Find out what it wants." A handful of penitents came with him anyway, carrying a censer with a coal of the Hush fire in it, the one stone the Choir keeps. He asked them not to come. They are still here.`,
        `First, Thrumhollow, where Aldo Fenn's mother lives, if she lives. He owes her the truth of how her son died, and he means to say it to her face. But the road is Foreman Otto Brandt's, the town is on strike, and Brandt is breaking the strike to keep his bargain with the Dominion. Hask has no coin for the toll. He has his hands. He has always had his hands.`,
      ],
      battles: {
        a: [
          `A Free Gauge rail patrol holds the cutting above Thrumhollow, rifles slung, a draisine on the rails. The union has called a strike, and the patrol turns back anyone who might be hired to break it. A big man in a Choir veil with scarred knuckles looks exactly like hired help. Hask tells them he has come to see a woman called Wilma Fenn. Nobody sees anybody, they tell him, until the strike is done. He takes off his gloves.`,
        ],
        c: [
          `Sedgekin marsh scouts wait in the reeds where the road crosses the fen, bark-skinned and silent, their spears tipped with glass. They have heard the Choir is on the road again, and they have seen what Choir fires do to the roots that surface here. Hask tells them he carries no torch. Their leader points at the censer his penitents carry and says a coal is only a torch that is waiting. He cannot argue with that. He does not try.`,
        ],
        e: [
          `A Blackwick toll gang under a green lantern, on the cutting below the town. Hask knows the lantern before he knows the faces. These are Mother Agna Vell's people, or people who work for her people, and one of them looks at his hands and his size and says a name Hask has not heard in twelve years: the name he fought under in the pits. The man who owned that name's fights says he ran out on his contract, and the contract was never paid. They mean to collect it here.`,
        ],
        g: [
          `Brandt's strikebreakers hold the gate to the pit-head: union heavies with pick handles, and among them, in grey veils, Choir penitents from a hill cloister who took the Foreman's pay for bread. They know who Hask is. One of them asks him to bless her before she breaks the strikers' line. He tells her to put the club down. She does not. Behind the gate the strikers are waiting, and Wilma Fenn is among them.`,
        ],
        k: [
          `The pump-house guards hold the only bridge over the flooded cut into the lower town, where the strikers are dug in. Gale Exchange hired gunners sit on the gantry above them, and Brandt's orders are to let nobody cross. They think Hask has come to bring the strike a fighter. He has not come for the strike. He has come for one woman on the far side of the water, and the bridge is in the way.`,
        ],
      },
      events: {
        b: {
          title: `The Strike Purse`,
          text: [
            `The strikers' families have made a camp at the crossroads below the town: tents of patched canvas, a soup kettle with nothing much in it, children with coal-black knees. To feed themselves they have roped off a square of cinders and put on fights for the carters who pass, a copper a look and a silver a bet. Their champion is a young miner called Dannel. He is nineteen. He has a fast left hand and no guard at all.`,
            `When they see Hask's knuckles and hear the word Unburnt, the camp goes quiet, and then loud. A Choir miracle in the ring would draw every carter on the road. The purse would feed the camp for a week. Dannel grins at him and puts up his fists, ready, eager, the way a boy is eager.`,
            `Hask looks at the boy for a long time. His penitents look at Hask. He has not been inside a rope since the night he ran from Vaskor, and his hands remember it better than he would like.`,
          ],
          choices: [
            {
              label: `Fight the boy and finish it fast`,
              outcomes: [{ kind: 'scrip', n: 30 }, { kind: 'remove' }],
              after: [
                `Four blows. He is careful with every one of them, and the boy is down and breathing and will be fine by morning. The crowd roars, the purse fills, and Hask feels the old warmth climb up his arms, and hates it. That night one of his penitents leaves for the Hush without a word. He does not blame her.`,
              ],
            },
            {
              label: `Let the boy knock you down`,
              outcomes: [{ kind: 'xp', n: 20 }, { kind: 'scrip', n: -10 }],
              after: [
                `He puts up his stake and lets Dannel hit him. It takes the boy a while; Hask is hard to put down even when he wants to be. When he finally sits in the cinders the camp cheers its champion, and the purse is Dannel's. Hask walks away with a cut lip and his stake gone, lighter than he came.`,
              ],
            },
            {
              label: `Teach the boy to guard his face`,
              outcomes: [{ kind: 'card', id: 'storm-wingcadet' }],
              after: [
                `No fight. He spends the afternoon in the cinders with Dannel, showing him how to keep his chin down and his right hand up, the way he showed another boy once, in another place. At dusk Dannel asks to walk with him into Thrumhollow, where his father is on the barricade. Hask says yes, and is afraid of how much the boy reminds him of Aldo.`,
              ],
            },
          ],
        },
      },
      camp: [
        `They rest on the slag above the town, where the ground hums with the pumps. Sister Wenna, the oldest of his penitents, unwraps his knuckles to dress them, and finds them whole again, as they always are by night. "Why won't you let them call it a miracle?" she asks. He is quiet so long she thinks he will not answer. "Because a miracle's a gift," he says. "And I've never been given anything I didn't owe for." She binds his hands anyway. He lets her.`,
      ],
      boss: [
        `The yard is all lamps and black iron. On one side, a barricade of ore carts and pit props, and behind it the strikers with their picks. On the other, Foreman Otto Brandt and his strikebreakers, and a Dominion train on the main line breathing steam. Hask walks into the space between them and stops.`,
        `"You're the Choir's fire-walker," Brandt says. "Heard about you. You're standing in my yard between my men and my miners, and I'd like to know who's paying you." "Nobody," says Hask. "I've come to see Wilma Fenn."`,
        `Brandt's face changes, a little. "Wilma's behind that barricade with a pick handle. Lost her lad in the Vaskor pits, years back. She's earned a strike if anybody has." He sighs, and it is a long sigh. "But it ends tonight. That train leaves at dawn. If this yard's shut, the Dominion's deal is shut, and the pumps stop, and the lower town floods. I'm breaking this strike so they'll be alive to hate me for it."`,
        `"Then break it on me," Hask says. Brandt looks at the size of him, and at his bare hands. "Toll's two scrip a head, brother, and the same again for trouble. You're trouble." He nods to his men. Hask lets them come.`,
      ],
      victory: [
        `Brandt sits down hard against a pit prop with his lantern in the cinders and his men backing away from the big man in the grey veil. Behind the barricade the strikers start to cheer, and Brandt waves a tired hand at them. "All right," he says, to nobody in particular. "All right. We talk. The train can wait a day." It is the most anyone has got out of him in years.`,
        `Wilma Fenn comes over the barricade last. She is small and grey and has a miner's shoulders, and she looks up at Hask as if she already knows. He tells her anyway. He tells her all of it: the pit, the crowd, the nod, the last blow, and the night he ran. He does not ask her to forgive him. He kneels so she can hit him if she wants to.`,
        `She does not. She stands there a long time. "Aldo wrote me," she says at last. "Every month. He said there was a big quiet fighter in the next cell who talked about his little sister, the one whose hands glowed. He said that fighter was teaching him to keep his guard up." Hask cannot speak. Wilma looks down at him. "I've no use for your sorry," she says. "Where's the girl?"`,
        `He does not know. "Then you're not finished being sorry, are you?" She tells him what every mother in a mining town knows: the Blackwick sells gifted children to the Dominion's caster schools, and the papers cross the Rimeglass Flats on Gale Exchange ships. Captain Dasha Quill carries them, and keeps a copy of everything. Hask gets up off his knees. West, then.`,
      ],
      defeat: [
        `Brandt's men put him out of the yard and into a ditch, all of them at once, and the strike breaks at dawn. He hears the train go out. Wilma Fenn never sees his face. He sits in the ditch with his penitents and looks at his knuckles, which are already healing, as they always do. "The fire wouldn't have me," he says, "and now the yard won't." Sister Wenna hands him a cloth for his mouth. He has walked out of worse places than this. He gets up, and turns back toward the town.`,
      ],
    },

    // ------------------------------------------------------------------ chapter two
    rimeglass: {
      title: `Chapter Two: The Manifest`,
      intro: [
        `The Rimeglass Flats are white to the edge of the world: salt over a field of shattered crystal, the bones of a root that died a hundred years ago. On the horizon a column of smoke stands up into the sky, blue at the base. Cantor Ebbe is out there, burning the field to pay the debt, and every pilgrim on the Flats is walking toward that smoke. Hask walks the other way.`,
        `He has heard what they are saying in the Choir's camps. That the Unburnt is coming. That when he walks into the Cantor's burning field before the faithful and walks out again, the Dominion will see the debt is holy and lay down its arms. Hask did not say any of it. He does not intend to walk into any more fires. The penitents who follow him are fewer now, and they do not ask him about it.`,
        `What he wants is a piece of paper. Somewhere aboard the Halcyon Debt is a Dominion conscription manifest from eleven or twelve years ago, a list of gifted children carried west to the caster schools, and his sister's name is on it, with where they sent her. Captain Dasha Quill owns the crossing and everything that crosses it, and she sells what she knows to anyone who can pay.`,
        `He cannot pay. Worse, the Dominion has put a bounty on the Unburnt, because every pilgrim who hears his story walks into the fire a little more gladly, and Quill has bought that bounty. She would like very much to meet him. He means to oblige her.`,
      ],
      battles: {
        a: [
          `Gale Exchange hired guns come over the salt in white dusters, the bounty notice folded in their hatbands, and riding with them a pair of Free Gauge men from Thrumhollow who wanted the Foreman's strike broken and have not forgiven the big man who stopped it. The guns want the bounty. The Thrumhollow men want a word. Hask has nothing to give either of them but his hands.`,
        ],
        d: [
          `Ashen Choir pilgrims meet him on the salt, a hundred strong, singing, their veils grey with the smoke of the Cantor's burning. They have come to bring the Unburnt to the field, so that he can walk into the fire before the faithful and show them all. Hask tells them no. They have not walked this far to hear no. They mean to carry him there, if they must, and they are many.`,
        ],
        f: [
          `A Dominion strider crew has come hunting the bounty, the walking engine's cab lit red, its guns tracking him across the salt. Walking ahead of it are three Choir penitents in grey, who sold the Unburnt's road to the Dominion for a sack of flour each and the promise of a ride home. They look at Hask and cannot hold his eyes. He does not hate them. He has sold worse for less.`,
        ],
        g: [
          `Salt-flat scavengers rise out of a shard pit with acid jars and hooked poles: Blackwick pickers, and beside them Sedgekin who say the dead root's shards must not be touched or burned. They have nothing in common but the field, and the field has a bounty walking across it. The Blackwick want the scrip. The Sedgekin want the Choir gone from their dead root. Hask is both of those things.`,
        ],
        k: [
          `Kitebarrow marines slide down the cables from a moored barge, boots hitting salt, Free Gauge riggers working the winches above them. They are escorting a strongbox of Dominion paper to the Halcyon Debt, and they have a description of a big man in a Choir veil who has been asking about manifests. They do not ask him what he wants. They have orders, and he is in the way of them.`,
        ],
      },
      events: {
        c: {
          title: `The Woman Who Burned`,
          text: [
            `At the edge of the Cantor's field, in a hollow of salt where the smoke lies low, his penitents find a woman lying on a blanket. She walked into the fire two days ago, as the hymn asks, and the fire did not refuse her. It took her slowly. She is alive, and should not be, and her eyes find Hask and know him at once.`,
            `"Unburnt," she says. Her voice is a dry thread. "They said you would come. Tell me why. Why you and not me? Did I not owe enough?" Her name is Sister Calla. She is perhaps twenty-five. There is nobody else with her; the pilgrims who brought her this far went back into the smoke to sing.`,
            `His penitents look at him. They want an answer too. They have wanted one since the spring feast. Hask kneels down on the salt beside her and finds he does not have one, or not one that she would want.`,
          ],
          choices: [
            {
              label: `Carry her out to the salvage camp`,
              outcomes: [{ kind: 'crystal', n: -3 }, { kind: 'order', id: 'field-surgeons' }],
              after: [
                `He picks her up and carries her eight miles across the salt to the salvage camp, where there is a Gale surgeon who will take payment in coal. They pay in the censer's coal, most of it. Calla lives the night, and the next. The surgeon shows his penitents how to dress burns properly. Hask does not ask if it was enough.`,
              ],
            },
            {
              label: `Tell her the truth about the pit`,
              outcomes: [{ kind: 'xp', n: 20 }, { kind: 'card', id: 'ember-blastminer' }],
              after: [
                `He tells her about Aldo Fenn, and the nod, and the night he ran. "It wasn't that you owed too little," he says. "I owed too much. It wouldn't take it all at once." She listens. When he finishes she laughs, a terrible little sound, and asks to be helped up. She wants to walk with him. She will burn again, she says, and better.`,
              ],
            },
            {
              label: `Sit with her until it is over`,
              outcomes: [{ kind: 'remove' }, { kind: 'crystal', n: 2 }],
              after: [
                `He sits with her on the salt and holds her hand, carefully, because there is not much of it left. He does not talk. Near dawn she stops asking. His penitents bury her in the salt, and one of them, who had followed him since the Hush, does not get up from the grave. She will stay, she says. Somebody should.`,
              ],
            },
          ],
        },
        l: {
          title: `The Ledger-Hand`,
          text: [
            `The night before the crossing a boy comes to their fire under the salt ridge. He is perhaps fourteen, in a clerk's coat too big for him, with ink on his fingers and Quill's sky-dusk ribbon on his sleeve. His name is Teo. He is a junior ledger-hand aboard the Halcyon Debt, he says, and he owes the Captain for his passage, his coat, his food and his schooling, and at his current wage he will owe her until he is forty.`,
            `He knows where the old Dominion manifests are kept: not in the chart room, but in a case Quill carries in her own coat. He knows which page Hask wants, because he copied the index. He will tell Hask everything for twenty scrip. Or, he says, looking at the fire and not at Hask, if the Unburnt would take him off the ship, he would tell it for nothing.`,
            `Hask looks at the boy for a long time. A boy with a debt, offering what he has. He knows exactly what that is.`,
          ],
          choices: [
            {
              label: `Pay him what he asks`,
              outcomes: [{ kind: 'scrip', n: -20 }, { kind: 'fitting' }],
              after: [
                `He pays. The boy tells him: the case is in the left breast of Quill's coat, and she never takes the coat off, and the page is the third of the Harvestmonth sheets. Teo pockets the scrip and runs back to his ship before he is missed. It might buy a month off his debt. It might not.`,
              ],
            },
            {
              label: `Take him off Quill's ship`,
              outcomes: [{ kind: 'card', id: 'tide-marginclerk' }, { kind: 'crystal', n: -2 }],
              after: [
                `He takes the boy. The marines notice by midnight and come looking with lamps and rifles, and the penitents run with the censer, and a shot cracks it before they reach the ridge. Teo walks behind Hask all the next day, writing in a little book, keeping count of what he owes the Unburnt now. Hask asks him to stop. He does not.`,
              ],
            },
            {
              label: `Send him back before he is missed`,
              outcomes: [{ kind: 'xp', n: 15 }, { kind: 'order', id: 'forward-drill' }],
              after: [
                `"Go back," Hask says. "I'll find the page myself. You don't get off one debt by running into another." Teo goes, slowly. At the top of the ridge he stops, and scratches something in the salt with his heel, and runs. In the morning Hask reads it: the case is in the left breast of her coat.`,
              ],
            },
          ],
        },
      },
      camp: [
        `They rest in the lee of a salt ridge with the Cantor's fire burning blue on the horizon. Hask sits apart and looks at his hands. Ilka was always cold, even as a baby. When her veins first lit up, the summer she turned six, her fingers were like river stones, and he used to hold them between his palms in bed to warm them while their mother worked. He was always warm. He still is. Now the fire will not touch him, and somewhere at the end of this salt, she is colder than ever. He does not sleep.`,
      ],
      boss: [
        `The Halcyon Debt hangs over the last ridge, kite-sails furled, guns run out, her mooring cables staked into the salt. Captain Dasha Quill comes down the boarding ladder in a dusk-coloured coat, and the first thing Hask looks at is the left breast of it.`,
        `"The Unburnt," she says. "I hoped you'd come to me, it saves fuel. You want Ilka Hask. Gifted, sold by the Blackwick to the Dominion caster school at thirteen, carried west on one of my ships eleven years ago, I looked it up. Where they put her after is a separate page. Very valuable page." She smiles. "The Dominion's bounty on you is three hundred scrip. The page is four hundred. You're short, Brother."`,
        `"I'll owe you," Hask says. "Everyone owes me," says Quill. "It's the most crowded club in Ardenmoor. I've a counter-offer. Fight for me at Kitebarrow, in the rings above the harbour. A season. The Unburnt would fill every seat. You'd clear the page and the bounty both by midwinter."`,
        `For a moment he can feel it: the rope, the crowd, the nod. "No," he says. "I've fought for a debt before. I killed a boy doing it." Quill looks at him, and something in her face is not a broker's, briefly. Then it is again. "Pity," she says. "I'll take the bounty, then."`,
      ],
      victory: [
        `Quill goes down in the salt and stays there, laughing between breaths, one hand pressed to her ribs. "Sky above," she says. "They should have put the bounty on your fists." She sits up, slowly, and takes a flat leather case out of the left breast of her coat. She sorts through it and holds out a single sheet. "Take it. You've cost me the bounty already. I keep the best map, Brother; I've never been sentimental about paperwork."`,
        `It is a Dominion form, stamped in brass ink. Ilka Hask. Caster. Schooled at the Ninth Hall, graded first class. Posted, two years ago, to the Marshal's own guard at the Great Crystal, Vaskor. Under it someone has written in a neat hand: Cold enough to frost a window.`,
        `"Corrow keeps her best ones close," Quill says. "If your sister's in that guard, she's standing next to the Marshal every day of her life. You'd have to go through the whole Dominion to shake her hand." She gets up and dusts the salt from her coat. "Good luck. Truly. You're terrible for business."`,
        `Behind him, on the horizon, the Cantor's field is still burning, and he can hear the pilgrims singing as they walk into it. Some of them are calling his name. Hask folds the page and puts it inside his shirt, against his skin, and turns his back on the fire. Vaskor. Home. He has not seen it in twelve years. He has never wanted to see it less, or needed to more.`,
      ],
      defeat: [
        `Quill's marines run him off the salt with grapples and nets, and the Halcyon Debt lifts away into the smoke with the page still in the Captain's coat. Her voice comes down through a speaking-trumpet: "Price goes up every time you ask, Brother." Hask lies in a salt hollow with his penitents, and his ribs, and the blue glow of the Cantor's fire on the clouds. Eleven years she has been on that page. She can wait a little longer for him. She has waited longer already, and for less. He gets up, and counts his people, and starts again.`,
      ],
    },

    // ------------------------------------------------------------------ chapter three
    vaskor: {
      title: `Chapter Three: Ember Penitent`,
      intro: [
        `The Greying comes up to the walls of Vaskor like a grey tide: dead grass, dead orchards, refugee camps of canvas and tin where the Greying towns have come to wait for bread. Above them the ring city climbs the caldera in smokestacks, and the Gear Citadel turns its brass wheel, and at the centre of it all the Great Crystal throws its teal light up into the clouds. Hask grew up under that light. In the undercity you could see it through the street grates.`,
        `His sister is up there now, in the Marshal's own guard, at the foot of the Great Crystal. He does not know if she will know him. He does not know what he will say. He only knows that he left her under a green lantern and did not come back, and that he will not do it twice.`,
        `He is not the only one coming. The Choir of the Hush is in the tunnels under the city, led by Abbess Sorrel, who named him a sign. They have bought passage from the Blackwick, and they mean to burn the Great Crystal, and they want the Unburnt at their head when they do. Around the Crystal, where the fire would go first, are the draw-chambers, and in the draw-chambers stand the casters who keep it.`,
        `Marshal Ilse Corrow holds the ring with her striders and her ledger. The Blackwick still holds his old debt. The Dominion still wants his head. Hask walks through the Greying toward all of it with his hands bare, and every blow he takes on the road makes him harder to stop.`,
      ],
      battles: {
        a: [
          `In the camps below the walls a Blackwick press gang is working the crowd: buying the debts of Greying families, roping the debtors, marching them down into the undercity. It is the same trade that sold Ilka. Hask knows how it works, step by step. He knows the knots. He walks up to the man with the rope and asks him, quietly, to let it go, and the man laughs.`,
        ],
        b: [
          `The Choir of the Hush comes up out of a Blackwick tunnel mouth in grey veils, with Blackwick guides at their backs and torches in their hands. Abbess Sorrel walks at their head. "Brother," she says, "you were made for this night." She means the Great Crystal, and the fire, and the casters standing round it. Hask tells her he is going in alone. She tells the choir to bring him.`,
        ],
        f: [
          `Lieutenant Senna Kale's casters hold the inner causeway, with Gale Exchange gunners on the roofs above, and the air around them is so cold the stones ring. Hask looks at every face, one by one, as they raise their hands. None of them is Ilka. "Ilka Hask belongs to the Marshal," Kale says, as if she has read his mind. "Not mine to give." Her breath is white. She does not step aside.`,
        ],
        g: [
          `A strider column comes down the ring road in step, a dozen walking engines in black iron and red lacquer. Their orders are to clear the road of every pilgrim, and they cannot tell one big man in a grey veil from the Choir that wants to burn their city. Hask cannot blame them. He has to go through them anyway, and iron does not bruise.`,
        ],
        j: [
          `The Gear Citadel guard holds the stair: Dominion regulars in brass and black, and Free Gauge engineers who keep the Citadel's lifts and valves running for Dominion wages. One of them is from Thrumhollow. He heard about the strike, and about the big Choir man who stopped Brandt, and he does not want to fight. He has a family under a Dominion roof. He lifts his wrench.`,
        ],
        l: [
          `The Citadel strider stands over the last gate, three times the height of any engine on the road, and round its feet sing Sedgekin root-singers in iron collars, captives kept at Vaskor to coax the dying root under the Great Crystal into giving a little more. The engine is iron. The singers are not. Hask will have to get past both without breaking anyone who did not choose to be here.`,
        ],
      },
      events: {
        c: {
          title: `The Boy in the Ring`,
          text: [
            `In the refugee camp outside the north gate there is a ring. Of course there is. Rope on four posts, cinders, a lantern on a pole, and a crowd of hungry people shouting. The man who runs it has a green lantern stitched on his sleeve. In the ring a boy of sixteen with a split eyebrow is fighting a grown man for a purse that will pay the lantern off his family's tent. He is losing. He keeps getting up.`,
            `Hask stops at the rope. The crowd sees his size and goes quiet, and the ring-man sees the knuckles and smiles slowly, the way the men who held his own debt used to smile. "Well," the ring-man says. "Look who came home."`,
            `The boy gets up again. His guard is down. Hask knows what happens next; he has seen it happen, and once he was the man who made it happen. Up the hill, at the Great Crystal, his sister is waiting, and every hour he spends here is an hour more.`,
          ],
          choices: [
            {
              label: `Step through the rope in his place`,
              outcomes: [{ kind: 'crystal', n: -3 }, { kind: 'xp', n: 20 }],
              after: [
                `He ducks under the rope and takes the boy's fight. The man is good, and fresh, and Hask lets him land blows to keep the crowd honest, and gets harder with every one. When it is done the ring-man marks the debt paid, sourly. Hask's penitents pack his ribs with snow from the camp's ice wagon, and it melts at once.`,
              ],
            },
            {
              label: `Buy the lantern off the boy's tent`,
              outcomes: [{ kind: 'scrip', n: -30 }, { kind: 'card', id: 'ember-pitbrawler' }],
              after: [
                `He pays the ring-man everything the penitents have, and the green lantern comes down off the tent pole. The boy will not go back to his family. He wants to follow the Unburnt, and he has a veil on by nightfall, and his fists up. Hask looks at him and sees himself at sixteen, and cannot make him go.`,
              ],
            },
            {
              label: `Walk on to Ilka`,
              outcomes: [{ kind: 'order', id: 'hero-guard' }, { kind: 'remove' }],
              after: [
                `He walks on. Behind him the crowd starts shouting again. He does not look back, and that is the hardest blow he has taken in years. Sister Wenna, who has followed him from the Hush, stays behind at the rope. "Somebody should," she says. He goes up the hill faster, with his jaw set, and does not say her name again until the gate.`,
              ],
            },
          ],
        },
      },
      camp: [
        `They rest in a dead orchard within sight of the ring. His penitents sleep. Hask sits with the brass-stamped page open on his knee, though he knows every word of it by now. Ilka Hask. Caster. Cold enough to frost a window. He tries to picture her at twenty-four and sees only a girl of twelve standing in a doorway under green light, asking where he was going. He told her he would be back by morning. He has been trying to say that sentence differently for twelve years. He still cannot find the words. He only has his hands, and they are not enough, and they are what he has.`,
      ],
      boss: [
        `The draw-chamber gate is iron, and open, and the Great Crystal's light pours through it so bright he has to squint. Marshal Ilse Corrow stands in the gateway with a ledger under her arm. Beside her stands a caster in Dominion grey with frost on her collar and teal light moving under the skin of her hands. She is taller than he thought she would be. She has their mother's mouth.`,
        `"Brother Hask," says the Marshal. "The Unburnt. Your Choir is in my tunnels with torches, and you are at my gate with your fists. Lieutenant Hask asked to stand here when she heard." She opens the ledger, and reads from a page near the back, plainly, the way she reads everything. "Ninth Hall levy. One gifted child, purchased from the Blackwick, Lantern Row. The house debt paid in full by the Dominion, eleven years ago." She closes it. "Your mother's lantern came down a year after you left, Brother. We paid what you ran from."`,
        `"They told us a man walked through the fire at the Hush," Ilka says. Her voice is very calm, and very cold. "I knew it was you. You always did walk out of things."`,
        `"I didn't come to take you," Hask says. "I came to ask you what you want." Ilka looks at him for a long moment, and the frost spreads across the stones from her feet. "Then win," she says, "and ask me." She raises her hands beside the Marshal's.`,
      ],
      victory: [
        `Corrow goes down against the gatepost with her ledger in her lap, and Hask does not hit her again. Ilka stands between them with her hands lit and her breath white. He does not raise his fists to her. He has not raised them to her once in the whole fight; every blow he took from her he took open-handed, and grew harder, and kept walking.`,
        `Then the singing starts behind them. The Choir of the Hush comes up out of the tunnels into the draw-chamber's light, a hundred torches, Abbess Sorrel at their head, and the hymn rolls ahead of them: what was lent is owed, what is owed is burned. Behind Ilka, in the chamber, stand forty casters at their posts around the Great Crystal's roots. The fire would go to them first.`,
        `Hask turns his back on his sister and stands in the door. The torches come. The fire takes his veil and his sleeves and runs over him like water, and does not take him, and he stands there glowing like a coal in a grate, with his bare hands out to either side of the doorframe. "No," he says. The Choir sees its miracle standing against it, burning and unburnt, and the hymn falters, and breaks, and stops. Sorrel stares at him for a long while. Then she lowers her torch. One by one, the others do.`,
        `Behind him, Corrow gets to her feet. She looks at the man in the door, and the forty casters he stood in front of, and opens her ledger, and writes for a long time. "I keep my accounts," she says at last. Archwright Venn's survey, which every officer in Vaskor has read, gives the Underroot eleven years at the present draw. The Marshal gives an order to her casters, and Ilka is the one who carries it out: the draw on the Great Crystal is banked by a third. Vaskor will be colder this winter, and the Marshal will write that in her ledger too. The Underroot will last longer. How much longer, nobody can say. It is not a cure. It is time.`,
        `Later, when the torches are out and the Choir is sitting in the ash on the causeway, Ilka comes to stand beside him. "You were twelve years late," she says. "I know," says Hask. "What do you want?" she asks, which is his own question, and he thinks about it for longer than he has thought about anything. "To be here," he says. "When you need somebody to hold a door." She takes his hands. Hers are cold as river stones. His are warm. She lets him hold them.`,
        `He stays in Vaskor. He does not go back to the Hush, though the Choir sings about him there now: Hask, Ember Penitent, who walked through two fires and was refused by both. In the undercity, on Lantern Row, there is a roped square of cinders where boys who owe come to fight. Hask stands in the middle of it every evening and teaches them to keep their chin down and their right hand up, and nobody fights for a lantern while he is in the ring. On the seventh day of every week he climbs to the draw-chambers, and his sister lets him in.`,
      ],
      defeat: [
        `The Marshal's guard throws him back down the causeway, and the gate closes, and the last thing he sees through it is his sister's face behind a sheet of frost, not looking away. Behind him in the tunnels he can hear the Choir of the Hush singing, coming closer. He lies on the stones while his ribs knit and his knuckles close, as they always do. The fire would not have him. The Marshal will not. But Ilka did not look away. "Twelve years," he says aloud, to nobody. "One more night won't kill me." He gets up.`,
      ],
    },
  },
};
