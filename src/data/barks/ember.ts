// The Ashen Choir (faction id `ember`): veiled ascetics, censers, wicker effigies and willing pyres. Voices:
// docs/WRITING-STYLE.md. The `construct` tribe (effigies, censers, reliquaries) has no pool: wicker does not speak.
import type { FactionBarks } from './types';

export const ember: FactionBarks = {
  cards: {
    // Cantor Ebbe: soft, gentle, kind to whoever is in front of him, utterly certain; "friend"; "child" to the young.
    'ember-crucible': {
      play: [`I'm here, friends. Sing with me.`, `Gently, now. There's no hurry in a debt.`, `Light the censers. I'll walk in front.`],
      attack: [`Forgive us. We're coming through.`, `Forward, friends. The wicker goes first.`, `What is owed is burned. Walk on.`],
      block: [`No further, friend. I'm sorry.`, `Stand behind me, all of you.`],
      die: [`Close the book... and go home...`, `Ah... Don't follow me, friends...`],
      kill: [`Go gently, friend. I'll remember you.`, `I'm sorry. It was owed.`],
      ascend: [`One hymn left, friends, and I'll sing it to the end!`],
      recall: [`I'll step back among the singers a while.`],
      tactic: [`Sing the next verse, friends.`, `A small fire. It's enough.`],
      low: [`They've nearly broken our Crystal. Keep singing, friends.`],
      foeLow: [`Their Crystal is almost paid. Finish the verse.`],
      open: [`I bear you no ill will, friend. But we're not turning round.`, `Let's begin, friends. Softly, and all together.`],
      win: [`It's paid. Tend the burned, theirs as well as ours.`, `Thank you, friends. Rest now.`],
      lose: [`Then the debt keeps. Forgive me, friends.`],
      allyDown: [`Oh, friend... Write the name down. I'll say it tonight.`],
      pairs: [
        { on: 'open', vs: 'storm-ness', text: `I'm sorry for what this costs your town, Foreman. Truly.`, reply: `Then don't cost us, Cantor. Turn round.` },
        { on: 'open', vs: 'tide-maren', text: `Keep the price on me, friend. I'm not for sale.`, reply: `I wasn't buying you, love. Only the road you're on.` },
        { on: 'open', vs: 'prism-tamsin', text: `We each keep a book of names, Marshal. Mine sang.`, reply: `Mine weren't given the choice. I know it, Cantor.` },
        { on: 'open', vs: 'prism-orrin', text: `It's very cold near you, friend. Come to the fire.`, reply: `I do not need warming, Cantor. I need you to stop.` },
        { on: 'sees', vs: 'coil-aruvi', text: `Speaker Ulla. I've burned your roots. I won't deny it.`, reply: `The root remembers, Cantor. So do I.` },
        { on: 'play', with: 'ember-torva', text: `Hask. Did you find what the fire wanted, friend?`, reply: `Not yet. Still walking.` },
        { on: 'allyDown', with: 'ember-kessa', text: `Maren... Your light was the brightest we had, friend.` },
        { on: 'kill', vs: 'under-noticeserver', text: `I won't sell one of mine, friend. Not to anyone.` },
      ],
    },
    // Brother Hask, Unburnt: few, plain words; often just "No."; his hands, and what he owes.
    'ember-torva': {
      play: [`I'm here. Point me at it.`, `Just my hands. They'll do.`, `I'll stand in front.`],
      attack: [`Move.`, `I'm going through.`, `Guard up. Here I come.`],
      block: [`No.`, `Hit me. I've had worse.`],
      die: [`Kh...! Not... paid yet...`, `...So it takes me after all.`],
      kill: [`I didn't want that.`, `One more I owe for.`],
      ascend: [`The fire wouldn't have me. So I'll pay with these hands!`],
      recall: [`I'm stepping out of the ring. Not for long.`],
      tactic: [`Do it. I'll hold here.`, `Whatever it takes. Go.`],
      low: [`They're through to our Crystal. Get behind me.`],
      foeLow: [`Their Crystal's almost down. I'll finish it.`],
      open: [`I've no quarrel with you. I'm still coming through.`, `Hands up. Chin down. All right.`],
      win: [`Done. Is anybody hurt?`, `It's over. Put your hands down.`],
      lose: [`I've walked out of worse. I'll be back.`],
      allyDown: [`No! ...I should have been in front.`],
      pairs: [
        { on: 'open', vs: 'storm-ness', text: `I'm not here for your yard, Foreman. I'm not moving either.`, reply: `Then you're trouble, son. I've enough of that.` },
        { on: 'open', vs: 'tide-maren', text: `I won't fight for you, Captain. Not for any price.`, reply: `Pity, love. There's good money in those hands.` },
        { on: 'open', vs: 'prism-tamsin', text: `Marshal. I've only brought my hands.`, reply: `I've seen what they do, Brother. That's why I'm here.` },
        { on: 'open', vs: 'prism-orrin', text: `You're cold right through, Lieutenant. I know that cold.`, reply: `Then you know it does not stop. Neither will I.` },
        { on: 'play', with: 'ember-crucible', text: `Cantor. It still won't burn me.`, reply: `Then it isn't finished with you, friend.` },
        { on: 'sees', vs: 'under-penn', text: `Mother Vell. I ran out on your contract. I know.`, reply: `It's kept quite safe, dear. With the interest.` },
        { on: 'sees', vs: 'prism-chorus-warden', text: `A caster... No. Not her face.` },
        { on: 'block', vs: 'under-backalleyenforcer', text: `I know how your kind hits. Go on.` },
      ],
    },
    // Sister Maren, Kindler: quick, exact, busy; talks in tapers, wicks, flint and tinder; gives brisk orders.
    'ember-kessa': {
      play: [`Sister Maren. Stand clear of the flame.`, `Flint's dry, wick's trimmed. I'm ready.`, `Who needs a light? Quickly, now.`],
      attack: [`Tapers up! After me!`, `While it's burning. Go, go!`, `I've lit it. Now run with it!`],
      block: [`Mind the flame! Back, you!`, `You're not snuffing this one.`],
      die: [`Ah...! Somebody... keep it lit...`, `My taper... it's gone out...`],
      kill: [`It caught. That's all it takes.`, `Out, like a pinched wick. I'm sorry.`],
      ascend: [`I'm the wick now. Stand back, all of you, and watch it catch!`],
      recall: [`I need fresh tapers. Hold my place!`],
      tactic: [`There! It's caught!`, `One spark in the right place. Watch.`],
      low: [`Our Crystal's guttering! Get in front of it!`],
      foeLow: [`Their Crystal's down to a stub. One more light!`],
      open: [`Tinder's laid. Tell me when, and I'll strike.`, `Check your wicks, everyone. We're starting.`],
      win: [`It's burned right down. Good work, all of you.`],
      lose: [`It didn't catch... I laid it wrong. I'm sorry.`],
      allyDown: [`No! Don't let that light go out!`],
      pairs: [
        { on: 'play', with: 'ember-crucible', text: `Cantor. Every taper's trimmed and lit.`, reply: `Thank you, friend. Gently, now. Wait for the verse.` },
        { on: 'play', with: 'ember-yarrow', text: `Deacon, I need more coal than that!`, reply: `You need less than you think, Sister. Here.` },
        { on: 'open', vs: 'coil-halcy', text: `You plant them, girl. I light them. I'm sorry.`, reply: `Then I'll plant faster than you can burn!` },
        { on: 'open', vs: 'tide-maren', text: `I'm not buying, Captain. I've come to burn the stock.`, reply: `Then I'll bill the Choir, love. With interest.` },
        { on: 'sees', vs: 'prism-orrin', text: `That's the frost caster! Shield your tapers!`, reply: `Shield them if you wish. It will not help.` },
        { on: 'kill', vs: 'prism-lampkeeper', text: `That lantern burned crystal. It's out now.` },
        { on: 'allyDown', with: 'ember-torva', text: `Hask!? The fire wouldn't take him. How--` },
      ],
    },
    // Deacon Oriel Tamm: keeper of the Choir's coal stores; slow, careful, thrifty; counts, banks and waits. "Patience."
    'ember-yarrow': {
      play: [`Deacon Tamm. I've brought the coal stores.`, `Patience. A banked fire lasts the night.`, `I'm here. Nothing will be wasted.`],
      attack: [`Now we spend what we saved. Forward.`, `We've waited long enough. Go.`, `The coals are hot. Let them feel it.`],
      block: [`Not one coal of ours. Stand back.`, `I've kept this fire through worse. Hold.`],
      die: [`The stores... somebody keep the count...`],
      kill: [`You burned too fast. I'm sorry for it.`, `That's one I needn't count again.`],
      ascend: [`I've kept every coal for this hour. Open the stores!`],
      recall: [`I'll go back to the stores. Send when you need me.`],
      tactic: [`Spend it carefully.`, `That was saved for today. Use it well.`],
      low: [`Our Crystal's nearly spent. Guard what's left of it.`],
      foeLow: [`Their Crystal's almost ash. Don't hurry it. Be sure.`],
      open: [`There's time. Let them spend theirs first.`, `Count the coal before we begin. Then count it again.`],
      win: [`It's done, and there's coal left over. Good.`],
      lose: [`We spent everything. I counted wrong. Forgive me.`],
      allyDown: [`No... That was one we couldn't spare.`],
      pairs: [
        { on: 'play', with: 'ember-kessa', text: `Sister Maren. Slowly. The coal has to last.`, reply: `It'll last, Deacon. I only burn what I light.` },
        { on: 'play', with: 'ember-crucible', text: `Cantor. The stores will see us there and back.`, reply: `You've never failed us, friend. Thank you.` },
        { on: 'play', with: 'ember-valvetapper', text: `Keeper. How much is banked?`, reply: `Enough for the night, Deacon. I counted twice.` },
        { on: 'open', vs: 'under-penn', text: `Mother Vell. The Choir borrows from nobody.`, reply: `Everyone borrows in the end, dear. I can wait.` },
        { on: 'open', vs: 'prism-ysolde', text: `Archwright. You count what's left. So do I.`, reply: `Then you know the figure, Deacon. I'm sorry.` },
        { on: 'sees', vs: 'storm-ness', text: `Foreman Brandt. You spend it all on this one year.`, reply: `This year's the one my people are in, Deacon.` },
        { on: 'kill', vs: 'under-furnacehand', text: `You fed it too fast, stoker. That was all.` },
        { on: 'allyDown', with: 'ember-crucible', text: `Cantor!? ...Bank the fire. Keep it for him.` },
      ],
    },

    // Bell Novice: young, quick, eager, wants to be first. (Linnet in Ebbe's story.)
    'ember-ringcrier': {
      play: [`I've got the bell! Where do I ring?`, `I'm here! I ran the whole way!`],
      attack: [`Ring it loud! Everybody forward!`, `Me first! Please, me first!`],
      block: [`I'm not scared! I'm not!`],
      die: [`Was that... my turn...?`],
      pairs: [
        { on: 'play', with: 'ember-crucible', text: `Cantor! Is it my turn yet?`, reply: `Not yet, child. Stay by me.` },
      ],
    },
    // Choirmaster: old, plain, exact; keeps the book of names. (Brother Amsel in Ebbe's story.)
    'ember-rivethurler': {
      play: [`All of you, on my beat. Sing.`, `I have the book. I'll keep the names.`],
      attack: [`Louder! Let them hear every voice!`],
      block: [`Stand, choir. Hold the note.`],
      die: [`Write mine... on the last page...`],
      kill: [`One more name. I'll write theirs too.`],
      pairs: [
        { on: 'play', with: 'ember-crucible', text: `All of them singing, Cantor. I counted.`, reply: `Thank you, Amsel. Give them the first line.` },
      ],
    },
    // Ash Gatherer: warm, steady, tends the hurt and keeps what is left; "love". (Sister Wenna in Hask's story.)
    'ember-scrapreclaimer': {
      play: [`I'll gather what's left. Somebody should.`, `Don't mind me. I've brought salve and a basket.`],
      attack: [`I'm coming too. Don't argue.`],
      block: [`Leave them be! They're hurt!`],
      die: [`Somebody... gather mine...`],
      pairs: [
        { on: 'play', with: 'ember-torva', text: `Hold still, love. Let me see those knuckles.`, reply: `They're whole, Wenna. They always are.` },
      ],
    },
    // Ash Novice: new to the veil, earnest, a little frightened. (Brother Tam in Hask's story.)
    'ember-kilnhand': {
      play: [`I've taken the veil. I'm ready.`, `I'll carry the censer. I won't drop it.`],
      attack: [`I'm not afraid of the fire!`],
      block: [`I'll hold! ...I think I'll hold!`],
      die: [`It's... warm...`],
      pairs: [
        { on: 'play', with: 'ember-torva', text: `Brother! I've got the censer!`, reply: `Good. Stay behind me, Tam.` },
      ],
    },
    // Abbess of Brands: commanding, sure of signs, used to being obeyed. (Abbess Sorrel in Hask's story.)
    'ember-pitboss': {
      play: [`The Abbess is here. Veils down, all of you.`, `You were made for this hour. Stand up.`],
      attack: [`Bring them the brand! Go!`, `Front rank, with me. Now!`],
      block: [`You'll not lay a hand on my Choir.`],
      die: [`Lower... your torches...`],
      kill: [`Marked, and paid.`],
      pairs: [
        { on: 'play', with: 'ember-torva', text: `Brother. You were made for this fight.`, reply: `I wasn't made for anything, Abbess.` },
        { on: 'sees', vs: 'prism-tamsin', text: `Corrow herself. Every torch to the front!` },
      ],
    },
    // Precentor of Pyres: old, strict, eager for the fire; holds the hymn harder than its Cantor. (Dunmore.)
    'ember-crucibleherald': {
      play: [`The pyres are built. We only need the fire.`, `Martyrs, to your places. Sing as you go.`],
      attack: [`Walk into it! All together!`],
      block: [`Come, then. The pyre has room for you.`],
      die: [`Don't grieve... I chose this...`],
      kill: [`Another for the pyre.`],
      pairs: [
        { on: 'play', with: 'ember-crucible', text: `Ebbe. Old friend. You've grown soft.`, reply: `Perhaps, Dunmore. Keep them back from the fire.` },
      ],
    },
    // Burning Penitent: has walked into the fire once and means to again. (Sister Calla in Hask's story.)
    'ember-blastminer': {
      play: [`I've walked in once. I'll walk in again.`, `I'm already burning. Stay back from me.`],
      attack: [`Let it take me! Forward!`],
      block: [`Strike me, then. See what it costs you.`],
      die: [`Now... it doesn't refuse me...`],
      pairs: [
        { on: 'play', with: 'ember-torva', text: `Unburnt. Why you, and not me?`, reply: `I don't know, Sister. I'm sorry.` },
      ],
    },
    // Pyre Marshal: the Choir's one drill officer; loud, orderly, all front rank.
    'ember-forgemarshal': {
      play: [`Front rank, form on me. Shoulder to shoulder.`, `The Pyre Marshal has the line. Stand to.`],
      attack: [`Front rank, advance! Don't break step!`],
      block: [`Close up! Nobody passes the front rank!`],
      die: [`Hold the line... without me...`],
      kill: [`Gap's open. Push through it!`],
      pairs: [
        { on: 'play', with: 'ember-pitboss', text: `Abbess. The front rank is yours to brand.`, reply: `Then send me your best, Marshal.` },
      ],
    },
    // Ash Zealot: a ring fighter who took the veil; blunt, young, wants a blessing. (Sister Ida; the ring boy.)
    'ember-pitbrawler': {
      play: [`Give me a veil and somebody to hit.`, `I fought for bread once. Now I fight for this.`],
      attack: [`Come on, then! Just you and me!`],
      block: [`I can take a blow. Try me.`],
      die: [`Ugh... I'm all right... I'm...`],
      kill: [`Stay down. Please stay down.`],
      pairs: [
        { on: 'play', with: 'ember-torva', text: `Unburnt! Will you bless my hands?`, reply: `Keep your guard up. That's all I've got.` },
      ],
    },
  },
  pools: {
    // novices, flingers, weavers, cantors: veiled lay brothers and sisters, singing as they go
    smith: {
      play: [`The Choir is here.`, `Veil's on. Where do I stand?`, `I've come to pay my share.`, `Singing, Brother. I'm singing.`],
      attack: [`For the debt!`, `Into them, singing!`, `Torches forward!`, `What's owed is burned! Go!`],
      block: [`Stand fast, brothers!`, `They're at the censers! Stop them!`, `Not through us!`],
      die: [`Write my name...`, `Kh...! It burns...`, `Keep singing... don't stop...`],
      kill: [`One more paid.`, `Forgive me. It was owed.`],
    },
    // coal keepers, vigils, censer-swingers: quiet people who tend the fire and count the coal
    artificer: {
      play: [`Coal's banked and ready.`, `I'll keep the fire. You do the rest.`, `Censer's lit.`, `I'll watch the coals. Go on.`],
      attack: [`Bring the coals up!`, `Swing it wide! Smoke them out!`, `We've saved enough. Spend it!`, `Mind the embers, and go!`],
      block: [`Keep them off the coal!`, `Don't let them spill it!`, `Back from the fire, you!`],
      die: [`Don't let it... go out...`, `Kh...! The coal... take it...`, `Somebody... bank the fire...`],
      kill: [`That's one fire out.`, `Sorry. You were too near the coals.`],
    },
  },
  // an object, not a person: it stays silent though its tribe has a pool
  silent: ['ember-steamcondenser'],
};
