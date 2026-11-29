// Wren Ashby's campaign (spec 21 R-E17): the stolen core, the sealed survey and the brakeman she left behind.
import type { HeroStory } from '../story';

export const STORY: HeroStory = {
  hero: 'storm-jax',
  quest: `Wren Ashby stole a strider's crystal core and a sealed survey off a Dominion train, and lost the brakeman who raised her doing it. She is carrying both to Vaskor to buy him back, if she can decide whose they really are.`,
  chapters: {
    thrumhollow: {
      title: `Chapter One: What the Train Carried`,
      intro: [
        `The plan was simple, which is why Pell Garrity liked it. Six of the northern line cell, one Dominion supply train, the long dark of Sallow Cut where the grade slows everything to a walk. Uncouple the parts wagon, roll it back down the siding, be gone before the escort woke.`,
        `The escort was not asleep. Lieutenant Senna Kale was riding in the brake van, and when she stepped down into the cutting the rails went white under her boots. Wren got the wagon door open and got one sack and one leather case out. Then Pell was in the van door with a coupling pin in his fist, shouting at her to run, and she ran. The last she saw of him he was on his knees in the frost with the Lieutenant's hand resting on his shoulder, almost gently, as the train pulled away south towards Vaskor.`,
        `In the sack is a strider's crystal core, as big as a loaf and still warm, humming against her spine like a kettle about to sing. In the case is a survey under the Archwright's brass seal, addressed to the Sovereign herself. Wren does not know what it says. She knows what it is worth: on the northern line, anything sealed in brass is worth a man's life, and the Dominion keeps its prisoners in Vaskor.`,
        `So, down the line to Thrumhollow, where she grew up between the coal tenders. Foreman Otto Brandt runs the union there, and the toll, and the town's quiet deal with the Dominion; he will want her skinned, because Dominion trains are the price of his pumps. But Brandt knows every buyer in the north. And the word coming up the line is worse: Speaker Ulla of the Ninth Root has come out of Sedgemere to sit under the pump-house, and says she will drown the mine.`,
        `Pell had a saying. "A thief keeps what she carries. A courier hands it over at the other end." Wren always meant to be the second kind. Tonight, with his life in her sack, she is the first.`,
      ],
      battles: {
        a: [
          `A handcar comes up the line: a Free Gauge rail patrol, Brandt's men, half of them known to Wren by name. They keep the line quiet for the Dominion, because quiet pays for the pumps, and Sallow Cut was not quiet. They want whoever did it and whatever was taken. Not yet. She means to knock them off that handcar, not into the ground.`,
        ],
        c: [
          `Where the line skirts the marsh, the reeds part and the Sedgekin marsh scouts step out, tall and unhurried, spearbill waders at their knees. They do not look at Wren. They look at the sack. "The stone is crying," one says. They have followed its hum for the Speaker, and if they take it, it goes into the mere and Pell stays in his cell.`,
        ],
        e: [
          `A green lantern hangs on the parapet of the Drover's Bridge: a Blackwick toll gang up from Vaskor's undercity, collecting on a road that is not theirs. Their leader already knows what is in her sack. A core like that would buy a street, he says, and offers her a third of a street for it. When Wren laughs, the alley heavies push off the parapet.`,
        ],
        g: [
          `The miners walked out of the deep galleries the day the Speaker came, but the Dominion wants ore. So Brandt has hired union strikebreakers: rail toughs, and Ashen Choir penitents out of the Hush who will break any line for bread. They are driving the strikers back to the shafts, and behind that barricade are people Wren grew up with. She cannot walk past.`,
        ],
        k: [
          `Half the deep pumps belong to Kitebarrow shareholders, so the pump-house guards wear Gale Exchange white beside union armbands. They have sealed the doors while the Speaker sits below, and a Gale factor among them has already priced the core in Wren's sack. The only road down to the Speaker runs through that door. Through it, then.`,
        ],
      },
      events: {
        b: {
          title: `The Platelayers' Hut`,
          text: [
            `There is a light in the platelayers' hut below the Cut, and Wren nearly runs past it. Then she hears the cough. Kit Mallory, fifteen, the youngest of the six, is curled by a cold stove with his trouser leg cut open. A frost-bolt took him through the calf, and the skin round it is white and hard as candle wax. He has been here two nights, eating snow off the window ledge.`,
            `He saw the rest of it. The Lieutenant walked Pell to the cell car herself, and before she put him in she asked him who the girl was. Pell said there was no girl. Kit tells it through chattering teeth, then looks at the sack on her back. "He said if it went bad you'd sell that and run. Are you going to?"`,
            `He cannot walk. Brandt's patrol will be along by morning, and the Dominion behind it. Wren has a long road, a heavy sack and no time at all.`,
          ],
          choices: [
            {
              label: `Carry Kit down the line`,
              outcomes: [{ kind: 'card', id: 'storm-tickettaker' }, { kind: 'crystal', n: -2 }],
              after: [
                `She takes him on her back with the core strapped across her chest, and every mile costs twice what it should. Kit swears at her the whole way and steers her round the soft ballast like a stationmaster. When the road levels out he grins down at her. "No girl," he says. "Pell's a liar."`,
              ],
            },
            {
              label: `Leave him your scrip and a flare`,
              outcomes: [{ kind: 'scrip', n: -15 }, { kind: 'order', id: 'forward-drill' }],
              after: [
                `She empties her purse into his hand for the patrol's doctor and fires the flare from the hut door, red over the cutting, so Brandt's men find him before the cold does. It also tells every eye on the line where she has been. She runs light and fast after that, and does not look back at the red light fading.`,
              ],
            },
            {
              label: `Ask what Kale said, then go`,
              outcomes: [{ kind: 'xp', n: 15 }, { kind: 'remove' }],
              after: [
                `She makes him tell it again: every word the Lieutenant said, where the cell car was coupled, which train. Then she leaves him the water and the last of the bread, and goes. Kit does not call after her. She walks three miles before she lets herself think of his face in the doorway, and then she walks faster.`,
              ],
            },
          ],
        },
      },
      camp: [
        `She sleeps in the lamp room of the old signal box above Thrumhollow, where she hid as a child from the yard foreman. The core lights the walls teal when she unwraps it. Pell found her asleep in a coal tender at seven and never once asked where she came from. At twelve she stole a kite from Hettie Calloway's lofts on Scald Hill, and Pell marched her back up with it mended to say sorry to the old woman's face. "You can keep a thing," he told her, "or you can keep your name." She runs her thumb along the survey's seal. Sealed, it is worth more. She leaves it shut.`,
      ],
      boss: [
        `The deepest gallery under the pump-house is ankle-deep in black water. The great pump rods rise and fall overhead, slow as a heartbeat, and the whole hill hums with them. Before the old flood adit, on a rusted sluice wheel, sits Speaker Ulla of the Ninth Root, taller seated than most miners standing. Her people have been cutting the adit's oak-and-iron seal for three days.`,
        `"You walk loudly, child," Ulla says. "That stone in your sack was cut from the Ninth Root, under this hill. It has been crying since the train."`,
        `"It's a strider core. I stole it fair."`,
        `"It was grown from my root, dug by your miners, sold by your foreman. Every stroke of those pumps draws the root a little drier. I have listened to it thin for forty years. I will not listen to it die."`,
        `"You open that adit and you drown three hundred people in the low town."`,
        `"They can climb the hill. The root cannot."`,
        `"There's a man on a cell car going to Vaskor. That core is all I've got to buy him back."`,
        `"Then you and I want the same stone," says the Speaker, rising, "and only one of us wants it for herself." Behind her the seal groans, and the water begins to climb.`,
      ],
      victory: [
        `The Speaker's beasts sink back into the dark water, and the seal holds, groaning, until Brandt's men come splashing down with timber to brace it. Ulla does not run. She sits on her wheel with the water round her knees and watches Wren the way the hill watches the weather. "You have kept your town another season," she says. "Ask the paper in your coat how many it has left." Then she walks back into the galleries towards the marsh, and nobody stops her.`,
        `Brandt finds Wren on the pump-house steps, soaked to the waist. He is a big, tired man with coal in the creases of his hands. "Sallow Cut nearly cost me the pumps. You've just saved them. Call it even and get out of my town." He gives her a pass for the brake van of a Dominion ore freight, the one train south no patrol will search. "They've posted your brakeman's name in Vaskor. Somebody between here and there will try to buy what you took, and somebody will try to take it. Decide which before they decide for you."`,
        `That night, in the swaying dark of the brake van, Wren breaks the Archwright's seal. The first line reads: "At the present rate of draw, the Underroot of Ardenmoor fails in eleven years." She reads on until the lamp burns out.`,
      ],
      defeat: [
        `The water comes up faster than she can run. Something huge and patient moves under the surface, and the next thing Wren knows she is being hauled up the gallery steps by her collar, coughing marsh, with Brandt's foremen cursing on either side. The sack is still strapped across her chest; the core is still humming. Below, the Speaker's people are still cutting at the seal. It held this time. It will not hold forever. Somewhere south a cell car is still rolling towards Vaskor with Pell in it. Wren wrings out her sleeves and goes back down.`,
      ],
    },
    rimeglass: {
      title: `Chapter Two: Eleven Years`,
      intro: [
        `The ore freight stops at the edge of the Rimeglass, where the Dominion has taken the line, and Wren walks the rest. The Flats go on for ever: a salt-white plain where a root died long ago and left a field of shattered crystal, shards as tall as houses leaning in the glare. This is what the whole of Ardenmoor looks like at the end of the Archwright's numbers.`,
        `She has read the survey three times now. Venn measured everything: every heart crystal, every great seam, how much each draws from the Underroot and how slowly the root refills. The Great Crystal at Vaskor is first on the list by a long way. Third is the Thrumhollow seam. Her town. Her yard. And in the margin of the last page, in pencil, the Archwright has written: "Dominion or no Dominion. The draw is everyone's."`,
        `Everyone on the Flats wants what she carries. The Dominion wants its core back and its survey buried. The Choir would read the survey aloud at the Hush, then burn it. The Blackwick would sell it to all of them. And above the salt, holding the only safe crossing, is Captain Dasha Quill of the airship Halcyon Debt, who sells maps to both armies and keeps the best one. Word on the freight was that Quill holds the Marshal's own notice: Pell Garrity, alive, for the core and the survey, delivered to the Gates of Vaskor. Quill would like to be the one who delivers them.`,
        `So the only question left is the one under Brandt's: who does it belong to? Until this week Wren would have said whoever is holding it. She is holding it now, and it is the heaviest thing she has ever carried.`,
      ],
      battles: {
        a: [
          `They come out of the glare on sand-skiffs: Gale Exchange hired guns, and Free Gauge deserters who found that Exchange coin spends better than union promises. One of them used to buy Pell a drink on pay nights, and he knows Wren's face at once. Their orders are to bring her to Quill with the satchel unopened. They are a few days late for unopened.`,
        ],
        d: [
          `White veils cross the crystal field, singing, burning shards in iron censers: Ashen Choir pilgrims bound for the Hush. They have heard of the survey. They call it the Bill, the paper that says the debt comes due, and they want to read it at their altar and burn it with the core. They do not threaten. They simply turn towards her, still singing.`,
        ],
        f: [
          `A Dominion strider crew has been hunting Choir penitents across the salt for a day. Then the core's hum carries to them on the wind, and both sides of the running fight turn towards Wren. The crew wants its stolen heart back; the penitents want to see it burn. For one strange hour the Dominion and the Choir are on the same side.`,
        ],
        g: [
          `In a hollow thick with shards, the salt-flat scavengers are at work: Blackwick rakers digging crystal for the Vaskor market, and Sedgekin who come to sing to the dead root under the salt. The Sedgekin hear the core first; the Speaker's word has travelled ahead of Wren. The Blackwick hear the price a moment later. For once they agree.`,
        ],
        k: [
          `Lines drop from the glare, and the Kitebarrow marines slide down them with nets and hooks to box Wren in before Quill lands. Some are Free Gauge riggers who learned to fly on Scald Hill and now fly for Exchange wages. They are not cruel; they are being paid. That is the whole argument of the Flats, and Wren is tired of losing it.`,
        ],
      },
      events: {
        c: {
          title: `The Signal Mast`,
          text: [
            `An old Exchange signal mast stands alone in the salt, a lattice of brass and rope with a mirror-lamp at the top. The keeper is long gone, but the mirror still turns when Wren climbs up and works the handle. From the platform she can see the next mast north, and the one after that: a chain running all the way back to the headframe at Thrumhollow. A flash from here would be read in her town by nightfall.`,
            `She sits with the survey on her knees and the wind tugging at its pages. She could send its first line north, and every lamp man on the chain would read it on the way. She could flash an asking price instead and let every buyer on the Flats bid against the others. Or she could smash the mirror and go on unseen, and nobody would know where the girl with the core had gone.`,
          ],
          choices: [
            {
              label: `Flash the survey's first line north`,
              outcomes: [{ kind: 'xp', n: 15 }, { kind: 'crystal', n: -2 }],
              after: [
                `Fourteen words, letter by letter, flash by slow flash. She watches the next mast take them and pass them on, and knows every keeper on the chain is reading as he sends. It is the first thing she has ever given away for nothing. It also tells the whole of the Flats exactly where she is standing.`,
              ],
            },
            {
              label: `Flash an asking price to every buyer`,
              outcomes: [{ kind: 'scrip', n: 30 }, { kind: 'crystal', n: -3 }],
              after: [
                `She names a price no one could pay, and waits. By dusk three couriers have come to the foot of the mast with earnest money to hold a place in the bidding: Exchange coin, Blackwick paper, a Dominion purse with no name on it. By nightfall the hunters have come too. The bidding, it turns out, is also a map.`,
              ],
            },
            {
              label: `Smash the mirror and go on unseen`,
              outcomes: [{ kind: 'order', id: 'hero-guard' }],
              after: [
                `One blow with the crank handle and the mirror falls in a glitter to the salt. Nobody will follow her by this mast. Nobody else will use it either: the salt farms signal for water carts along this chain, and she has just cut them off. She tells herself someone will mend it. She does not believe it.`,
              ],
            },
          ],
        },
        l: {
          title: `The Prisoner Wagon`,
          text: [
            `A Dominion prisoner wagon is grinding across the salt towards Vaskor, iron-sided, hauled by a steam tractor and guarded by six bored soldiers who have not seen anything move on the Flats in days. Through the bars Wren can see union caps and a rail man's jacket. These are line men taken in this season's raids. Some of them will have ridden the cell car with Pell.`,
            `She lies flat behind a shard and counts the guards twice. She could break it open: six guards, a locked door and a long open plain to run across afterwards. She could walk up with her purse out and ask the sergeant about one brakeman named Garrity. Or she could let it pass, follow its tracks, and not risk the only thing that might buy Pell out for a dozen men she has never met.`,
          ],
          choices: [
            {
              label: `Break the wagon open`,
              outcomes: [{ kind: 'card', id: 'storm-veteranrunner' }, { kind: 'crystal', n: -3 }],
              after: [
                `It goes badly, and then it goes well. When the door gives, the prisoners scatter across the salt, and only one stays: a grey-bearded brakeman who rode the cell car with Pell for two days. "He talked about you the whole way," he says. "Said you'd come. I'd like to see it."`,
              ],
            },
            {
              label: `Pay the sergeant for word of Pell`,
              outcomes: [{ kind: 'scrip', n: -20 }, { kind: 'xp', n: 15 }],
              after: [
                `The sergeant takes her coin and looks at her as if she were mad. Garrity, yes. Alive. Held in the Citadel's own cells, not the common pens, and the Marshal reads his file herself. "You're the girl," he says. She is already walking away, and the wagon rolls on with all its line men in it.`,
              ],
            },
            {
              label: `Let it pass and follow its tracks`,
              outcomes: [{ kind: 'order' }],
              after: [
                `She lets it go. All afternoon she walks in its ruts, out of sight behind it, using the tractor's smoke as her marker across the salt. At dusk the wind carries a union song back to her from inside the iron walls, the one they sing on pay nights, and she walks the last hour with her hands over her ears.`,
              ],
            },
          ],
        },
      },
      camp: [
        `She sleeps in the lee of a shard that glows faintly where the core rests against it, as if the dead stone remembers. Eleven years. She will be thirty, and the yards will be grey. She tears the back off a dispatch form and writes a list: Brandt. The Marshal. Quill. The Speaker. The Choir. Pell. She looks at it until the stars move. At the bottom she writes "everyone", then crosses it out, because you cannot sell a thing to everyone. Then she sits up, because you can give it to them.`,
      ],
      boss: [
        `The Halcyon Debt comes down out of the glare like a cloud deciding to land, anchor lines thudding into the salt in a ring around Wren. Captain Dasha Quill walks down the gangway with a brass-stamped notice in one gloved hand.`,
        `"Wren Ashby. You're smaller than your price."`,
        `"What's my price?"`,
        `"Your brakeman. The Marshal is very particular: one survey and one strider core at the Gates of Vaskor, and Pell Garrity walks out of the Citadel. I'm offering to carry them for you. For a fee."`,
        `"And open the case on the way and sell what's inside twice."`,
        `"Three times. I always keep the best copy." Quill tilts her head. "You've broken the seal. I can see it from here. That changes the price."`,
        `"It changes who it's for."`,
        `"Paper isn't for anyone, darling. It's for whoever's holding it. I carry debts on this ship you couldn't count in a week, and that case clears every one. Give it to me, your brakeman goes free, and you fly anywhere you like."`,
        `Wren tightens the satchel strap across her chest. "Pell taught me that one. Whoever's holding it." She looks up at the marines on the rails. "Come and hold it, then."`,
      ],
      victory: [
        `The marines go back up their lines faster than they came down, and the Halcyon Debt's anchors tear free of the salt. Quill is the last aboard, coat torn, salt in her hair, and laughing, which Wren had not expected. "Deliver it yourself, then," the Captain calls. "But read the notice first, courier, and see what she really wants for him." She flicks the brass-stamped sheet down to the salt, and the ship lifts away into the glare.`,
        `Wren reads it standing in the wind. The terms are as Quill said, in neat Dominion type. But below the type, in a hand that presses hard into the paper, Marshal Ilse Corrow has added a line of her own: "And the courier will state before witnesses, on the Citadel steps, that the survey is a Free Gauge forgery."`,
        `So that is the price of Pell. Not the paper: a lie about the paper, told before the whole ring city, so that nobody believes the numbers until it is far too late to use them.`,
        `She folds the notice into one pocket and the survey into the other. Ahead, the salt gives way to grey grass, and beyond the grey grass is Vaskor. For the first time since Sallow Cut, Wren does not know what she will do when she gets there.`,
      ],
      defeat: [
        `The net comes down out of the glare, and the salt comes up to meet her. When Wren can breathe again she is lying in a hollow with the ropes cut, the satchel clutched under her, and the Halcyon Debt's shadow sliding away east across the shards. Quill has not even bothered to land. She knows exactly where Wren has to go, and the Flats will soften her up on the way. Wren spits salt and checks the core, the survey and her legs, in that order. Then she gets up, because Pell would have, and starts again.`,
      ],
    },
    vaskor: {
      title: `Chapter Three: Ghost of the Line`,
      intro: [
        `South of the Flats the grass goes grey, then the trees, then the towns. The Greying is quiet the way a held breath is quiet. The northern line runs on through it towards Vaskor, past stations where the clocks have stopped and the noticeboards still carry timetables for trains that no longer run.`,
        `At the first dead station, without quite deciding to, Wren sits under the stopped clock and copies the survey's first page by lamplight: the eleven years, the list of draws, the Archwright's pencil note. She pins it to the board and moves on. She tells herself it does not count; the original is still in the case, and the case is still the price. At the fifth station someone has copied her copy and pinned it beside hers. By the tenth, rail men she never sees are carrying the pages ahead of her. In the last towns before the caldera they have started to talk about a ghost on the northern line, who posts the end of the world on station boards and is gone before morning.`,
        `Vaskor fills the caldera ahead: a ring city of smokestacks around the Great Crystal, which burns teal against the night like a second moon. At its centre rises the Gear Citadel with its brass wheel, and somewhere in the Citadel's cells is Pell. The Marshal's terms are in Wren's pocket: the core, the survey, and a lie told on the Citadel steps.`,
        `Between her and those steps stand the Blackwick press gangs, the Choir out of the Hush, the strider columns, the Citadel guard, and Lieutenant Kale, who took Pell at Sallow Cut. At the foot of the Great Crystal waits Marshal Ilse Corrow, who keeps a ledger of every town she has burned and reads it. Wren has to choose: Pell, or the truth, or some way to keep both that nobody has thought of yet.`,
      ],
      battles: {
        a: [
          `At the junction outside the caldera the Blackwick press gang works the road: anyone who walks out of the Greying alone goes into the undercity's books, and no name comes out again. They have heard there is a courier on the line worth a great deal to the Marshal. They want Wren at a street price, and the core at a far better one.`,
        ],
        b: [
          `The Choir of the Hush has found her pages on the station boards and read them as scripture: the debt comes due in eleven years, as the Cantor always said. Now the procession wants the original and the core to burn on its altar, with Blackwick hangers-on in its train to sell whatever does not burn. The grey grass smokes where they step.`,
        ],
        f: [
          `The frost reaches her before the casters do. Lieutenant Kale's casters hold the gate road, Gale Exchange gunners on the rooftops behind them, and at their centre stands the Lieutenant, pale as a candle, her breath not steaming in the cold. Her hand rested on Pell's shoulder at Sallow Cut. Kale does not bargain. Last time, Wren ran. Not this time.`,
        ],
        g: [
          `The strider column comes up the ring road four abreast, each cab lit by a crystal heart like the one in Wren's satchel. Her core came out of one of these machines, and the crews know the hum of a stolen heart; their guns swing towards it like dogs to a whistle. There is no going round a strider column, only between the legs, fast.`,
        ],
        j: [
          `The Gear Citadel guard holds the outer stair, and among them stand Free Gauge men from Thrumhollow, sent south under Brandt's deal to crank the Citadel's lifts. One taught Wren to throw points when she was eight. "Go home, Wren," he says, and means it kindly. His family eats on Dominion wages. Hers is in the cells at the top of these stairs.`,
        ],
        l: [
          `The Citadel strider walks the foot of the stair, its cab as high as a signal box. With it walk Sedgekin root-tenders of a clan that made its peace with Vaskor long ago: they keep the deep root alive beneath the city, and say a thief with a singing stone has no business near it. They may be right. Pell is on the other side of them.`,
        ],
      },
      events: {
        c: {
          title: `The Last Station`,
          text: [
            `The last station before the caldera still has a stationmaster. Ida Tolley is seventy, deaf in one ear and furious about it, and she has a sheaf of Wren's pages on her counter, copied in a dozen different hands. "You're the ghost," she says. It is not a question. In the back room, under a tarpaulin, is the press that printed the line's timetables before the trains stopped.`,
            `"A thousand copies," Ida says. "The whole survey, tables and all. My boy runs the last mail train north tomorrow. By the end of the week it's in every union hall from here to Thrumhollow, and nobody in the Citadel can call it a forgery with a thousand of them pinned up."`,
            `It is everything Wren has been half doing for a fortnight. It is also the Marshal's terms broken before she reaches the Gates, with Pell still inside them.`,
          ],
          choices: [
            {
              label: `Print a thousand copies`,
              outcomes: [{ kind: 'xp', n: 20 }, { kind: 'crystal', n: -2 }],
              after: [
                `The press thumps all night, and Wren inks the plates until her hands are black to the wrist. At dawn a Dominion patrol comes asking about the noise, and they have to fight their way out through the goods yard with the last bundles. By noon the mail train has gone north with a thousand copies aboard. It cannot be undone.`,
              ],
            },
            {
              label: `Ask her to wait for your word`,
              outcomes: [{ kind: 'scrip', n: -20 }, { kind: 'card', id: 'storm-signaller' }],
              after: [
                `Wren pays for the paper and ink and asks Ida to set the type and hold it. "Until I know about Pell." Ida looks at her a long time and says nothing. Her son, a quiet siding watchman, walks south with Wren to carry the word back to the press, whichever word it turns out to be.`,
              ],
            },
          ],
        },
      },
      camp: [
        `Wren camps in a dead orchard under the caldera rim. The apples are grey and hard as river stones, and the Great Crystal's light comes over the rim and turns the branches to frost. She lies on her back and practises what she will say to the Marshal, and none of it sounds like her. She thinks of Pell on the buffers of a coal tender, teaching her the northern line at nine years old, singing the names of the sidings so she would never forget them. She says them now, under her breath, all the way to the end of the line.`,
      ],
      boss: [
        `The strider yard at the foot of the Great Crystal is bright as noon, and the ground hums with the Crystal's drinking. Marshal Ilse Corrow stands before a rank of striders with a ledger under her arm. Two guards bring Pell out in irons. He is thinner, two fingers of his left hand are black with frostbite, and he is grinning.`,
        `"Wren Ashby," says the Marshal. "Lieutenant Kale described you. She was generous. My terms stand: the core, the survey, and tomorrow you tell my city from the Citadel steps that those numbers are a Free Gauge forgery. Then he goes home with you."`,
        `"You've read it. You know they're not."`,
        `"Eleven years is time, girl: time to ration, to build, to find another way. Panic is not time. If my city believes your station boards, the grain trains stop this winter, and I will be writing a great many more names in this." She lays her hand flat on the ledger.`,
        `"Don't you dare, Wren," Pell says hoarsely. "Don't you dare say it."`,
        `"He taught me a thief keeps what she carries," Wren says.`,
        `"And?"`,
        `"I've carried it all the way down the line. It isn't mine to keep."`,
        `The Marshal closes the ledger. "Then I am sorry for both of you." Behind her, the striders stand up.`,
      ],
      victory: [
        `The last strider goes down on its knees with its crystal heart guttering, and the Marshal's line breaks around it. Corrow does not run. She stands in the wreck with a cut along her jaw and her ledger still under her arm. "Strike his irons," she tells the guard. The man stares. "Strike them. I do not trade with a courier who will not sell. I lose to her." She writes something, slowly, while the chains fall from Pell's wrists. "Post it, then. All of it. And when the riots come, remember that I told you."`,
        `"When they come," Wren says, "they'll come with eleven years to do something. You'd have given them none."`,
        `She climbs the Citadel's outer stair with the survey in her hand, past guards who do not stop her, to the great brass wheel where the Sovereign's decrees are posted for every clerk in Vaskor to read at the start of the day. She pins the Archwright's survey to the decree board, under his own seal, and leaves it there. The core, still humming, she gives to the Sedgekin root-tenders at the foot of the stair, and asks them to carry it home to the Ninth Root and tell the Speaker the courier sends it back.`,
        `They ride north on the buffers of the first freight out, the way they did when she was nine. Pell's hand is wrapped in rag and cannot grip, so she holds on for both of them. At every station the pages are up on the boards in a dozen hands, and people stand in front of them reading. Some are crying. Some are angry. Some are making lists.`,
        `"You gave it away," Pell says.`,
        `"I delivered it."`,
        `He laughs until he coughs. "Courier," he says, like a title. She can never go back to the Thrumhollow yards; Brandt's deal will not shelter her now, and every patrol in the empire knows her face. The war is not over, and the Underroot is still dying, eleven years and counting. But the satchel on her back is empty for the first time since Sallow Cut, and it is the lightest thing she has ever carried. In the waiting rooms of the Greying they still talk about the Ghost of the Line, who came out of nowhere, gave the end of the world away for nothing, and was gone before morning.`,
      ],
      defeat: [
        `The frost takes her legs out from under her, and the striders close the yard. The last thing Wren sees as the guard drags her through the gate is Pell being walked back into the Citadel, looking over his shoulder and shaking his head at her: not yet, not like this. She wakes on the caldera rim in the grey grass with the satchel still on her back. Down the line behind her, the pages are still up on the station boards, and the Marshal's terms are still in her pocket. Nothing is decided. Wren rubs the feeling back into her hands and starts down the rim again.`,
      ],
    },
    underroot: {
      title: `Chapter Four: Standing Still`,
      intro: [
        `The Ghost of the Line is not gone for long. Nineteen days north of Vaskor, at Coldwell Junction, the news comes up the wire the way the Marshal said it would. The ring city is rioting. The grain trains have stopped at the caldera. In the Greying there are bread queues under the station boards where Wren's pages hang, and on one of them someone has painted, in letters a yard high: GHOST'S WINTER.`,
        `Then the worse news. Lieutenant Senna Kale did not accept the Marshal's surrender. She has taken the last loyal casters and the holdouts of every faction the survey ruined, and gone down through the drained galleries beneath Vaskor to the heart of the Ninth Root, the taproot the Great Crystal has drunk from for two hundred years. She means to open the deep taps by her own hand: draw the root so hard that the Crystal burns full and the grain moves this winter, and the eleven years become three. The deep taps were built to open only to a heart cut from the root's own grain. The root-tenders Wren gave her core to carried it down, not north, because the heart is the root's true home, and Kale caught them in the galleries and froze them where they stood. The thing Wren stole is the key.`,
        `Pell sits on the junction bench with his ruined hand in his lap and does not try to stop her. "You ran from her at Sallow Cut because I told you to," he says. "I'm not telling you now."`,
        `So Wren goes back south alone, down past the Citadel, down through the undercity, into galleries that were drained before the Dominion had a name. Somewhere at the bottom, a woman who has never once lied to her is turning a wheel. Whoever holds the heart decides how hard the Crystal drinks, or whether anything grows back.`,
      ],
      battles: {
        a: [
          `The stair into the galleries starts in a Blackwick cellar, and the undercity holdouts hold it for Kale: debt-men whose prices died with the survey, and Dominion deserters whose pay stopped with the grain trains. Kale has promised them wages when the taps open. Some of them have Wren's pages stuffed in their boots for warmth. They know exactly who she is, and they have been waiting.`,
        ],
        c: [
          `In a gallery where the old root runs through the wall like a vein of green glass, the root-wardens of the Ninth stand across the way. The tenders Kale froze were their kin, carrying Wren's core home at Wren's asking, and they died for it. The wardens will not let the girl who sent them down any deeper. Wren does not blame them. She cannot let them stop her either.`,
        ],
        e: [
          `Fire in the deep: the Choir of the Deep Fire has come down to burn the heart itself and pay the whole debt in one blaze, and Sedgekin who have given up on the root walk with them, wanting it to end clean rather than be tapped dry. They hate Kale. They would burn Wren's answer with hers. The galleries fill with smoke and singing.`,
        ],
        g: [
          `The walls go white. Kale's rimeguard hold the long gallery, casters with frost climbing their sleeves and Gale Exchange riggers working ice-winches behind them. Two of them rode the train at Sallow Cut; Wren knows the scar on one man's chin, because she gave it to him. Last time she ran from this cold. Down here there is nowhere to run to.`,
        ],
        i: [
          `In a drained reservoir as wide as a town, a Gale salvage barge crawls on iron tracks, stripping crystal from the dead root-galleries to sell to Kale, with Free Gauge crews from the northern line working its cutters for Exchange pay. Its factor offers Wren passage to the bottom for the price of her silence. The answer is the same as it was on the Flats.`,
        ],
        k: [
          `A strider drowned in this gallery forty years ago, when the water still ran here. The Blackwick have dragged it upright, packed its chest with a borrowed heart and set it walking again as a gate on the lower stair. The drowned strider's cab streams with black water, and its core hums like hers did. Wren has stopped one of these machines before. Never one this old, or this angry.`,
        ],
        m: [
          `Free Gauge sappers have come down from the northern line with Choir fuses and enough blasting powder to bring the galleries down on Kale, the taps and the heart together. They are Wren's own people. Some of them sat in the Sallow Cut cell with Pell. If they blow it, Kale is buried, and so is the root, for ever. Wren will not let them, and she is sorry for it.`,
        ],
      },
      events: {
        b: {
          title: `The Bread Queue`,
          text: [
            `At the head of the galleries, in a cellar market under the ring city, a bread queue winds past a noticeboard. Wren's pages are pinned to it, a dozen of them, in a dozen hands. Somebody has drawn a ghost on one in charcoal, with a noose around its neck. The baker sold out two hours ago, and the queue has not moved.`,
            `A woman with a baby on her hip is reading the eleven years aloud to the people behind her, slowly, because most of them cannot read. "So we starve now," a man says, "so somebody else's grandchildren don't." Someone says the Ghost is a Free Gauge girl, small, quick, with a satchel. Heads turn along the queue. Wren's satchel is on her back.`,
            `Nobody has grabbed her yet. The crowd is hungry, frightened and very close, and the stair down to the galleries is on the far side of it.`,
          ],
          choices: [
            {
              label: `Tell them you're the Ghost`,
              outcomes: [{ kind: 'xp', n: 20 }, { kind: 'crystal', n: -2 }],
              after: [
                `"It's me," she says, loud enough for the whole cellar. "I posted it. It's true." For a moment nobody moves. Then the bread queue becomes a crowd, and Wren takes a bruise for every page. But the woman with the baby keeps reading aloud through all of it, and when Wren gets clear, people are still listening.`,
              ],
            },
            {
              label: `Give the queue everything you carry`,
              outcomes: [{ kind: 'scrip', n: -20 }, { kind: 'order' }],
              after: [
                `She empties her purse on the baker's counter and buys the last sack of flour from the back room at a thief's price, and the baker cuts it into the queue a handful at a time. It feeds forty people for one day. It changes nothing. She does it anyway, and goes down the stair with her pockets empty.`,
              ],
            },
            {
              label: `Tear the pages down to calm them`,
              outcomes: [{ kind: 'order', id: 'iron-discipline' }, { kind: 'remove' }],
              after: [
                `She pulls her own pages off the board, every one, and stuffs them in the stove, and the cellar calms as if a window had been shut. Nobody looks at her twice. She goes down the stair with ash on her fingers, and understands the Marshal a little better than she ever wanted to.`,
              ],
            },
          ],
        },
        l: {
          title: `The Frozen Tenders`,
          text: [
            `She finds the root-tenders where Kale left them, in a side gallery above the heart: three tall Sedgekin frozen to the wall in a sheet of rime, their hands still raised as if they had been singing when the cold came. These are the ones she gave the core to at the foot of the Citadel stair. She asked them to carry it home.`,
            `Two are dead. The third, the youngest, Orrel, opens his eyes when her lamp touches the ice. His lips move. The frost has him to the chest, and the ice is thinner over his heart, where he has been warming it from inside for days.`,
            `Breaking him out will take hours and every scrap of lamp oil she has, and Kale is turning the wheel below. He knows the way to the heart and the shape of the taps. Wren kneels in the cold and makes herself decide.`,
          ],
          choices: [
            {
              label: `Break Orrel out of the ice`,
              outcomes: [{ kind: 'card', id: 'coil-bloomcaller' }, { kind: 'crystal', n: -3 }],
              after: [
                `It takes the night, the oil and the skin off her knuckles. When he comes free he falls into her arms, and he weighs almost nothing. At dawn, if there is dawn down here, he stands, and sings once to the root in the wall, and follows her down, piping the way through the dark.`,
              ],
            },
            {
              label: `Take his word and go on`,
              outcomes: [{ kind: 'xp', n: 15 }, { kind: 'order' }],
              after: [
                `She puts her ear to the ice, and he tells her through it: the master tap, the cradle where her core sits, the crack in the heart where it can go back in. "Go," he breathes. "Carry it home." She leaves him her lamp against the ice, and goes, and the dark closes behind her.`,
              ],
            },
          ],
        },
      },
      camp: [
        `She rests beside a dead root-vein in the wall, and with her ear to it she can hear the heart below, a slow hum like the pumps at Thrumhollow, faltering. There are no stars and no wind. She thinks of Kale's hand on Pell's shoulder in the frost at Sallow Cut, almost gentle. Of everyone she has met on the whole length of the line, only the Lieutenant has never once lied to her. It does not make her less afraid. It makes her sure she has to go and stand in front of her.`,
      ],
      boss: [
        `The heart of the Ninth Root fills a cavern bigger than the Citadel: a taproot of green glass, cracked and dim, with the Great Crystal's roots coiled around it like a fist. Iron taps are bolted into it all the way up. At the master wheel stands Lieutenant Senna Kale, frost climbing her arm to the shoulder where she has frozen her own hand to the rim to make it turn. In the cradle at the wheel's heart, humming, sits Wren's core.`,
        `"The courier," Kale says. "I wondered which of you would come. I hoped it would be you."`,
        `"You took Pell."`,
        `"I took a brakeman who hit me with a coupling pin. I would take him again." The wheel moves a notch, and the heart dims. "Your pages put forty million people in a bread queue. The Marshal signed her name under yours. The Citadel folded. I have not. These taps will carry the Crystal through the winter. Then the next. Three years, perhaps four. Long enough for someone cleverer than either of us."`,
        `"And then nothing grows anywhere, ever again."`,
        `"Then nothing. But nobody starves this winter because a thief learned to read." Kale looks at her, pale as a candle. "You ran from me at Sallow Cut, Ashby."`,
        `Wren unslings her empty satchel and lets it drop on the stone. "I'm not running."`,
        `"No," says Kale, almost gently. "Couriers deliver." And the cold comes down.`,
      ],
      victory: [
        `When the rimeguard break, Kale does not. She stays at the wheel with the frost past her shoulder and up her throat, turning it a notch at a time with the weight of her own body, and the heart goes dimmer with every notch. Wren reaches her as the last tap groans. The Lieutenant's face is white glass. Her eyes still move.`,
        `Wren could leave her there. Nobody would ever know. Instead she puts her bare hands over Kale's frozen ones, the hands that rested on Pell's shoulder at Sallow Cut, and holds them until her own fingers burn with cold and Kale's come loose from the iron. Kale falls against her, light as a sack of snow. "Why," she says.`,
        `"Somebody has to carry you up."`,
        `Then Wren lifts her core out of the cradle. It is warm, and it knows her. For the whole length of the line she has asked one question of everything she carried: whose is it? The survey belonged to everyone, so she gave it to everyone. This is not hers, or Kale's, or the Citadel's. She climbs the taproot to the crack where the deep taps first went in and presses the core back into the green glass, and the heart takes it the way water takes a stone. A thread of light runs out from it, a hand's breadth, then a yard. It will not save Ardenmoor. It is a start.`,
        `The wheel she does not wreck. She gives its key to the root-wardens who come down out of the dark behind her, the root's own people. "It was yours to begin with," she says. "Decide how hard it drinks. You'll hear it better than us."`,
        `She carries Kale up every stair in the undercity on her back, and hands her, alive, to the Marshal at the gallery mouth, and walks away before either of them can thank her or arrest her. The bread queues are still there. The winter will be hard. Eleven years is time.`,
        `Pell is still on the bench at Coldwell Junction when she comes up the line on the buffers of an empty freight. "What did you take this time?" he asks.`,
        `"Nothing," says Wren, and sits down beside him. "I put something back."`,
        `She runs the northern line after that, between the root-wardens in the deep and the towns of the Greying, carrying word of how far the light has spread each month, pinned under the stopped clocks. The station boards still call her the Ghost. She has stopped minding. A ghost, Pell says, is just a courier nobody has caught yet.`,
      ],
      defeat: [
        `The cold closes over her like black water, and the next thing Wren knows she is lying on the upper stair with frost in her eyelashes and the rimeguard's lamps moving away below. Kale did not finish her. Kale did not need to. Far down in the dark, the master tap groans another notch, and the hum of the heart drops, slower now, like a pump about to stop. Her core is still in the cradle, turning the key against its own root. Wren breathes on her hands until they work, and goes back down.`,
      ],
    },
  },
};
