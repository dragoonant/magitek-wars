// The Sedgekin (faction id `coil`): bark-skinned marsh clans, root-singers, seedbed keepers and the beasts of the
// meres. Voices: docs/WRITING-STYLE.md. Beasts, plants and the root-grown machines do not speak.
import type { FactionBarks } from './types';

export const coil: FactionBarks = {
  cards: {
    // Speaker Ulla: slow, patient, never a contraction; short sentences with weight; the root is alive and hurting.
    'coil-aruvi': {
      play: [`I am here. The root sent me.`, `I walked slowly. I have arrived.`, `Stand close to me. The ground knows us.`],
      attack: [`Go now. The root is with you.`, `Forward. Slowly, and all together.`, `I do not want this. Go.`],
      block: [`I will not be moved.`, `Stop there. I am old, and I am patient.`],
      die: [`The root... I can still hear it...`, `...Hush. I am only tired...`],
      kill: [`I am sorry. Go back to the ground.`, `It did not have to end so.`],
      ascend: [`The root speaks, and I am its voice. Rise, all of you!`],
      recall: [`I will step back and listen a while.`],
      tactic: [`Listen. The root is answering.`, `I asked the ground. It said yes.`],
      low: [`Our Crystal is hurting. I feel every crack.`],
      foeLow: [`Their Crystal is failing. End it gently.`],
      open: [`I did not come to fight. I will, if I must.`, `The ground is listening. Let us begin.`],
      win: [`It is over. Let the ground rest.`, `Enough. Lay them down kindly.`],
      lose: [`I was too slow. Forgive me.`],
      allyDown: [`No. I heard that one fall.`],
      pairs: [
        { on: 'open', vs: 'storm-ness', text: `Foreman. Your pumps are breaking the root.`, reply: `They're feeding my town, Speaker. I'll not stop them.` },
        { on: 'open', vs: 'tide-maren', text: `I have nothing to sell you, Captain.`, reply: `Everyone's got something, love. You've got ears.` },
        { on: 'open', vs: 'prism-tamsin', text: `Marshal. The root under your city is calling me.`, reply: `Then it must wait, Speaker. Forty million cannot.` },
        { on: 'open', vs: 'prism-orrin', text: `Lieutenant. I can hear the root in your blood.`, reply: `It keeps the line. I will not give it back.` },
        { on: 'play', with: 'coil-halcy', text: `Oda. Plant slowly, child. The root is watching.`, reply: `I'll try, Speaker. I'm not very good at slow.` },
        { on: 'play', with: 'coil-brakk', text: `Old one. You came when I called.`, reply: `Hrrmh.` },
        { on: 'sees', vs: 'ember-crucible', text: `Cantor. You will not burn this root.`, reply: `It's owed, friend. I'm only here to pay it.` },
        { on: 'kill', vs: 'under-taplinecolossus', text: `It will drink from no more roots.` },
      ],
    },
    // Hoarhorn, the Old Bull: a beast. Deep, slow sounds; snorts and bellows; no words.
    'coil-brakk': {
      play: [`Hhrrrnnh.`, `...Hruh.`, `Mmmmrrh!`],
      attack: [`HRRROOOH!!`, `Hrrgh! Hrrgh!`, `Brrraaah!`],
      block: [`Hnnngh.`, `...Rrrh!`],
      die: [`Hrrh... hhh...`, `Mmmuh...`],
      kill: [`Hmph!`, `Fffhh.`],
      ascend: [`MRRROOOAAH!!`],
      recall: [`...Hrm.`],
      tactic: [`Rrruh?`, `Hruh!`],
      low: [`Hnnn...! Hnnn...!`],
      foeLow: [`Hrrr... Fff! Fff!`],
      open: [`...Fffh.`, `Hrrmph.`],
      win: [`Hooooh.`, `...Mrrh.`],
      lose: [`Hhhuh...`],
      allyDown: [`Mrrraaah!?`],
      pairs: [
        { on: 'play', with: 'coil-aruvi', text: `Mrrh.`, reply: `Yes, old one. I hear you too.` },
        { on: 'play', with: 'coil-halcy', text: `Hrrf. Hrrf.`, reply: `Mind the saplings, Hoarhorn! Please!` },
        { on: 'play', with: 'coil-nyra', text: `Mrrf!`, reply: `Don't snort at my hounds, old one.` },
        { on: 'sees', vs: 'ember-crucible', text: `Hhh! Hhh!`, reply: `Hush, friend. The fire isn't for you.` },
        { on: 'block', vs: 'prism-aegis-colossus', text: `Hnnnrrgh!!` },
        { on: 'kill', vs: 'prism-crystal-bulwark', text: `Hmmf. Fffh.` },
      ],
    },
    // Oda, Seed-Sower: young, quick, earnest, full of contractions; "Mam"; talks to her saplings; talks herself round.
    'coil-halcy': {
      play: [`I'm here! Mind the saplings, please.`, `Right. Roots down, everybody.`, `In you go, little one. I've got you.`],
      attack: [`Go on, go on! Before I lose my nerve!`, `Come on, all of you. Together!`, `I'm not waiting any more. Go!`],
      block: [`No! You're not trampling these!`, `I'm small, but I'm not moving.`],
      die: [`Mam...!`, `Keep them green... please...`],
      kill: [`Sorry! ...No. No, I'm not sorry.`, `Oh! I didn't think that would work.`],
      ascend: [`Look at you all! Grow! Every bed's ours now!`],
      recall: [`Wait, wait. I need to check on them.`],
      tactic: [`I've been saving this one!`, `Here, drink up. All of you.`],
      low: [`Our Crystal's cracking! I can't mend that!`],
      foeLow: [`Their Crystal's nearly out! Keep growing!`],
      open: [`All right. Deep breath. I can do this.`, `Stay green, little ones. Here we go.`],
      win: [`We did it! And they're all still green!`, `I can't believe that worked. Well. I can.`],
      lose: [`I'm sorry... I couldn't keep them alive.`],
      allyDown: [`No! Get up, please get up!`],
      pairs: [
        { on: 'open', vs: 'storm-ness', text: `I'm not opening the bag, Foreman.`, reply: `Then I can't let you by, lass. I'm sorry for it.` },
        { on: 'open', vs: 'tide-maren', text: `They're not for selling, Captain!`, reply: `Shame, love. I had a buyer and a fair price.` },
        { on: 'open', vs: 'prism-tamsin', text: `I know what you need them for, Marshal. No.`, reply: `I need them all the same. I am sorry.` },
        { on: 'open', vs: 'prism-orrin', text: `You're not having them, Lieutenant!`, reply: `I hold a Crown order. I will take them.` },
        { on: 'play', with: 'coil-spore-herald', text: `Mam? Sing with me. Just this once.`, reply: `I'm here, love. I'll sing.` },
        { on: 'play', with: 'coil-aruvi', text: `Speaker Ulla! I, um. I took some cuttings.`, reply: `I know, child. Plant them well.` },
        { on: 'play', with: 'coil-grove-keeper', text: `Margery! Would you watch these for me?`, reply: `Go on, pet. I'll not let them dry.` },
        { on: 'sees', vs: 'under-penn', text: `That lantern... She wants my cuttings, doesn't she?`, reply: `Only at a fair price, dear.` },
      ],
    },
    // Sefa Reedwhistle: a hunter and pack-mother; low, curt, practical; scent, trail and wind; talks to her hounds.
    'coil-nyra': {
      play: [`Sefa Reedwhistle. The pack's with me.`, `I've got the scent. Stay behind me.`, `Quiet now. Hounds, heel.`],
      attack: [`Hounds, go! Run them down!`, `They're limping. Now!`, `On my whistle. ...Go!`],
      block: [`Hold. Let it come to us.`, `Not past the pack, you don't.`],
      die: [`Go home, girls... go home...`, `Kh...! Who'll feed them...`],
      kill: [`Clean. That's how it should be.`, `One down. The pack's earned its meat.`],
      ascend: [`Every hound to me! The whole marsh hunts with us!`],
      recall: [`Falling back. I'll pick up the trail again.`],
      tactic: [`Watch the reeds. That's my signal.`, `An old hunter's trick. It still works.`],
      low: [`Our Crystal's bleeding. Close up round it!`],
      foeLow: [`Their Crystal's lame. Bring it down.`],
      open: [`Wind's in our favour. Stay low.`, `Nobody runs ahead of the pack. Clear?`],
      win: [`Good hunt. Count the hounds, then rest.`, `That's done. Easy, girls. Easy.`],
      lose: [`Scatter! Get the pups out. Go!`],
      allyDown: [`No! Mark the one that did it. It's mine.`],
      pairs: [
        { on: 'play', with: 'coil-aruvi', text: `Speaker. Where's the root hurting?`, reply: `Ahead of us, Sefa. Walk softly.` },
        { on: 'play', with: 'coil-brakk', text: `Easy, old bull. The hounds know you.`, reply: `Hrrrh.` },
        { on: 'play', with: 'coil-halcy', text: `Oda. Keep your saplings off my trail.`, reply: `They can't move, Sefa! ...Sorry. I'll plant wide.` },
        { on: 'sees', vs: 'prism-orrin', text: `That one's cold. The hounds won't go near her.`, reply: `They are wise. Call them off.` },
        { on: 'open', vs: 'under-penn', text: `Vell. Your trappers have been in my reeds.`, reply: `They paid for the skins, dear. Ask them.` },
        { on: 'attack', with: 'coil-packwolf', text: `There's my girls. Run!` },
        { on: 'kill', vs: 'tide-brineboundsage', text: `Nobody puts a price on my hounds.` },
      ],
    },
    // Reed Trapper: a young marsh hunter, loyal to the clans, a bit anxious. (Kesh Low-Water in Ulla's story, Tull in Oda's.)
    'coil-snare-trapper': {
      play: [`Snares are set. Watch your feet.`, `The clans sent me. Where do you want the nets?`],
      attack: [`Out of the reeds! Now!`, `They're tangled. Go!`],
      block: [`Come on, then. Step right there.`],
      die: [`Tell the clan... I held...`],
      kill: [`Caught. That one's not getting up.`],
      pairs: [
        { on: 'play', with: 'coil-aruvi', text: `Speaker! Have you eaten today?`, reply: `Later, Kesh. The root comes first.` },
        { on: 'play', with: 'coil-halcy', text: `Oda. I'm not here to take them back.`, reply: `Thanks, Tull. I mean it.` },
      ],
    },
    // Spore Caller: a root-singer, warm and tired, sings others stronger. (Imre in Oda's story; Kesh sings beside Ulla.)
    'coil-spore-herald': {
      play: [`Breathe in. I'll sing you all stronger.`, `The circle sent a singer. Here I am.`],
      attack: [`One voice, all together. Forward!`, `Louder! Let the root hear us!`],
      block: [`I'll hold this note. I'll hold here too.`],
      die: [`My voice... it's gone...`],
      pairs: [
        { on: 'play', with: 'coil-halcy', text: `Oda. Oh, love, you've grown.`, reply: `Mam! Stay close to me. Please.` },
        { on: 'play', with: 'coil-aruvi', text: `I'm with you, Speaker. I'll sing beside you.`, reply: `Your voice is too quick, Kesh. Slower.` },
      ],
    },
    // Dawn Tender: an old seedbed keeper, patient, a little dry. (Old Keeper Wynn in Oda's story.)
    'coil-sprout-tender': {
      play: [`Old hands, wet moss. That's all it takes.`, `Don't mind me. I'm only here for the seedbed.`],
      attack: [`I'd sooner be watering. Go on, then.`],
      block: [`Mind the bed! Step somewhere else!`],
      die: [`Keep the moss wet... child...`],
      pairs: [
        { on: 'play', with: 'coil-halcy', text: `A cutting needs more than soil, child.`, reply: `I know, Wynn. I'm starting to know.` },
      ],
    },
    // Seedbed Warden: a keeper who carries the water and doesn't leave. (Margery Thorne in Oda's story; the Wheel
    // Elder who blames Ulla in hers.)
    'coil-grove-keeper': {
      play: [`I'll keep them. That's what I do.`, `Water's carried. Now, who needs watching?`],
      attack: [`Off the beds! Go on, out!`],
      block: [`You'll not put a boot on this bed.`],
      die: [`Somebody else... carry the water...`],
      kill: [`That's what comes of trampling.`],
      pairs: [
        { on: 'play', with: 'coil-halcy', text: `Let me get my bonnet, pet. I'm coming.`, reply: `Thank you, Margery. They need a keeper.` },
        { on: 'play', vs: 'coil-aruvi', text: `So you came back, Speaker. Late.`, reply: `I cannot argue with you. I am late.` },
      ],
    },
    // Peat Planter: proud, blunt, from an old planting family. (Fenna of the Wheel in Oda's story.)
    'coil-furrow-hand': {
      play: [`One in the peat. It'll take.`, `My mothers planted before me. I plant now.`],
      attack: [`Spades up! Off our ground!`],
      block: [`You won't pass. Not over this row.`],
      die: [`It's planted... that's enough...`],
      pairs: [
        { on: 'play', with: 'coil-halcy', text: `What now, sower?`, reply: `Dig, Fenna. I'll hand you the slips.` },
      ],
    },
    // Reed Piper: a boy with a reed pipe, scared and brave about it. (The piper boy in Oda's story.)
    'coil-bloomcaller': {
      play: [`I know the tune! I can play them braver.`, `I've got my pipe. I'm not scared.`],
      attack: [`Keep step with the pipe! Go!`],
      block: [`I'm not moving! I'm not!`],
      die: [`My pipe... I dropped my pipe...`],
      pairs: [
        { on: 'play', with: 'coil-halcy', text: `I can play the root asleep. I know how.`, reply: `Then stay by me, and play.` },
      ],
    },
  },
  pools: {
    // marsh clansfolk, planters and shepherds of the seedbeds: peat, reeds, meres; short reports and alarm
    gardener: {
      play: [`Up from the mere.`, `The clans are here.`, `Where's the planting?`, `Reeds are with you.`],
      attack: [`For the meres!`, `Through the reeds, go!`, `Drive them off the root!`, `Now, while the ground holds them!`],
      block: [`Not over the seedbeds!`, `Hold the bank!`, `Stand in the peat! Stand!`],
      die: [`Lay me... in the mere...`, `Kh...! The beds...`, `Sing the root... for me...`],
      kill: [`That one's for the grey meres.`, `Back to the peat with you.`],
    },
  },
};
