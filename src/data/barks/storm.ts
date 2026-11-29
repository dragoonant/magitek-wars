// The Free Gauge (faction id `storm`): rail and mine towns, union crews and kite lofts. Voices: docs/WRITING-STYLE.md.
import type { FactionBarks } from './types';

export const storm: FactionBarks = {
  cards: {
    // Wren Ashby: quick, young, plain; rail words; calls people by name; says sorry and means it.
    'storm-jax': {
      play: [`I know this line. Follow me.`, `Wren Ashby. I'm on the footplate.`, `Points are set. Let's go.`],
      attack: [`Now! While the signal's ours!`, `Full regulator. Go!`, `No brakes this time.`],
      block: [`Not past me. Not on my line.`, `I'm not running.`],
      die: [`Kh...! Pell... I didn't run...`],
      kill: [`That's one off the line.`, `Sorry. You were in the way.`],
      ascend: [`I know every siding there is. You won't catch me now!`],
      recall: [`Backing up. I'll take the next train.`],
      tactic: [`Throw the points!`, `I've done this run before.`],
      low: [`Our Crystal's cracking. I'm not leaving it.`],
      foeLow: [`Their Crystal's nearly gone. One more run!`],
      open: [`Clear road ahead. Keep up with me.`, `I'm scared. I'm going anyway. Come on!`],
      win: [`We did it. Everyone's going home.`, `We're through! ...Is everyone still with me?`],
      lose: [`No... I should have been faster.`],
      allyDown: [`No! Hold on, I'm coming!`],
      pairs: [
        { on: 'open', vs: 'coil-aruvi', text: `Speaker Ulla. I didn't come to rob your root.`, reply: `Then walk softly, child. The root is listening.` },
        { on: 'open', vs: 'tide-maren', text: `Captain Quill. I'm not for sale. Not today.`, reply: `Good for you, love. Somebody's already paid for me.` },
        { on: 'open', vs: 'prism-tamsin', text: `Marshal Corrow. I'm not here to bargain.`, reply: `Then one of us loses today. I am sorry for it.` },
        { on: 'open', vs: 'prism-orrin', text: `Lieutenant Kale. I'm not running this time.`, reply: `Good. It saves me the pursuit.` },
        { on: 'play', with: 'storm-ness', text: `Foreman. Am I still barred from your town?`, reply: `Not today, lass. Get out front.` },
        { on: 'play', with: 'storm-veteranrunner', text: `Pell! Stay where I can see you.`, reply: `I taught you this line, girl. Go on.` },
        { on: 'block', vs: 'prism-orrin', text: `You're not taking anyone else, Kale!` },
        { on: 'allyDown', with: 'storm-odile', text: `Mrs Calloway!! Somebody catch her!` },
      ],
    },
    // Foreman Otto Brandt: plain, weary, short sentences; his town and his people first; "son", "lass", "lads".
    'storm-ness': {
      play: [`All right. I'm here. Back to work.`, `The union's with you. So am I.`, `Somebody has to stand at the front.`],
      attack: [`Together now. The whole shift!`, `Push, lads. All of us at once.`, `Come on, then. I'll go first.`],
      block: [`You'll not get by me, son.`, `Hold. I've held worse.`],
      die: [`Keep the pumps... running...`],
      kill: [`I took no joy in that.`, `You should have stayed home, son.`],
      ascend: [`One town? No. The whole union stands here!`],
      recall: [`I'm needed at the pumps. I'll be back.`],
      tactic: [`The union voted. This is how we do it.`, `Pass the word down the line.`],
      low: [`That Crystal keeps four hundred families warm. Hold it!`],
      foeLow: [`Their Crystal's failing. Finish it clean.`],
      open: [`I'd sooner be talking. But here we are.`, `That's far enough. Turn round and nobody's hurt.`],
      win: [`It's done. See to the hurt first.`, `We're still here. Back to your shifts, lads.`],
      lose: [`Get the families out. Go on, leave me.`],
      allyDown: [`Carry them back. Gently, mind.`],
      pairs: [
        { on: 'open', vs: 'prism-tamsin', text: `Marshal. How many of my towns are in that ledger?`, reply: `Every one I have burned, Foreman. I read them nightly.` },
        { on: 'open', vs: 'coil-aruvi', text: `Speaker. My pumps or your root. I can't save both.`, reply: `The root does not bargain, Foreman. It only dies.` },
        { on: 'open', vs: 'tide-maren', text: `Captain Quill. Everyone pays the road. You too.`, reply: `I'll pay in news, love. It's worth more than coin.` },
        { on: 'open', vs: 'ember-crucible', text: `Cantor. Put the taper down and we can talk.`, reply: `It was owed, friend. Talking won't pay it.` },
        { on: 'sees', vs: 'under-penn', text: `Agna Vell. The union owes you nothing.`, reply: `Not yet, dear. Not yet.` },
        { on: 'play', with: 'storm-odile', text: `Hettie. I've no right to ask. Are the lofts with us?`, reply: `Every kite we've got, Otto. We'll talk after.` },
        { on: 'play', with: 'storm-corvane', text: `Ada. How many kites can you put up?`, reply: `All of them, Otto. Count them back in for me.` },
        { on: 'allyDown', with: 'storm-jax', text: `Wren! ...Pull her out, lads! Mind her!` },
      ],
    },
    // Loftkeeper Hettie Calloway: warm, firm, practical; "pet"; decisions start with "Right."; weather and kite terms.
    'storm-odile': {
      play: [`Right. Let's see what the wind's doing.`, `I'm up. Stay close to me, pets.`, `Sixty-three, and still the best flier you've got.`],
      attack: [`Right. Down we go!`, `Wind's behind us. Now, pets!`, `Dive with me! Keep your lines clear!`],
      block: [`Not past my kite, you don't.`, `Get behind me, pet. I'll take this one.`],
      die: [`Kh... my line's gone... fly on, pets...`, `...Somebody keep the lofts...`],
      kill: [`Down you go. I'm sorry for it.`, `You shouldn't have come at my fliers.`],
      ascend: [`Come up under my wing, all of you! I'll hold the air!`],
      recall: [`Back to the perch. I've a sail to mend.`],
      tactic: [`Just like I taught you. Go on.`, `Read the wind first. Then go.`],
      low: [`Our Crystal's failing. Close in round it, pets!`],
      foeLow: [`Their Crystal's going. One more pass and we're done!`],
      open: [`Right. Up we go, and everyone comes back down.`, `Check your buckles. Then follow me up.`],
      win: [`Right. Count the kites. ...All home? Good.`, `That's enough. Down you come, pets. Gently.`],
      lose: [`I'm too old for this... Get the young ones away!`],
      allyDown: [`Oh, no. No! Somebody get under them!`],
      pairs: [
        { on: 'open', vs: 'coil-aruvi', text: `Speaker Ulla. I won't bend. I'm sorry for it.`, reply: `Nor will I, Loftkeeper. The root is my child.` },
        { on: 'open', vs: 'tide-maren', text: `Captain. I've come for what you netted.`, reply: `Then bring coin, love. Nothing on my ship is free.` },
        { on: 'open', vs: 'prism-tamsin', text: `Marshal. My fliers aren't yours to keep.`, reply: `I pay for what I keep, Loftkeeper. I always have.` },
        { on: 'open', vs: 'prism-orrin', text: `Lieutenant. You'll not freeze another buckle of mine.`, reply: `I will freeze what my orders require.` },
        { on: 'play', with: 'storm-ness', text: `Otto. You and I aren't finished talking.`, reply: `I know, Hettie. After this. I promise.` },
        { on: 'play', with: 'storm-jax', text: `Wren Ashby. Hands off my kites this time.`, reply: `I brought the last one back mended!` },
        { on: 'play', with: 'storm-wingcadet', text: `Stay on my wing, pet. No further.`, reply: `But I can see more from up ahead!` },
        { on: 'sees', vs: 'tide-maren', text: `Captain Quill. Close up, pets. She sells what she nets.` },
      ],
    },
    // Kitemaster Ada Rusk: raid leader of the kite wings; low, exact, few words; counts her fliers out and back.
    'storm-corvane': {
      play: [`Rusk, on the wing. Lamps out.`, `Quiet now. Wait for my whistle.`, `I've counted you out. I'll count you back.`],
      attack: [`Whole wing, with me. Drop!`, `Now. Every kite, down on them!`, `Stoop on my mark. ...Mark!`],
      block: [`Close the canopy. Nothing gets through.`, `This one's mine. Hold formation.`],
      die: [`Kh...! Wing's yours... count them back...`, `...One short. It's me...`],
      kill: [`One down. Wing, keep your spacing.`, `That one won't follow us home.`],
      ascend: [`Black canvas over the whole sky! Wing, with me!`],
      recall: [`Pulling out. I'll come round again.`],
      tactic: [`On the whistle. Not before.`, `Change of heading. Follow my tail.`],
      low: [`They're on our Crystal. Wing, back over it. Now.`],
      foeLow: [`Their Crystal's open. All kites on it.`],
      open: [`Counted and checked. Wait for the wind.`, `No noise until the whistle. Then all at once.`],
      win: [`All counted back. Good flying, wing.`, `Done. Fold the canvas. We go home together.`],
      lose: [`Break off. Scatter and get home. That's an order.`],
      allyDown: [`One of ours is down. Mark where they fell.`],
      pairs: [
        { on: 'open', vs: 'prism-orrin', text: `Lieutenant Kale. You shoot at every kite. Try mine.`, reply: `I shoot at raiders. You will do.` },
        { on: 'open', vs: 'prism-tamsin', text: `Marshal. You won't see us until we're over you.`, reply: `I do not need to see you. I know where you must land.` },
        { on: 'play', with: 'storm-odile', text: `Hettie. Do your fliers know my signals?`, reply: `They do, Ada. Bring every one of them back.` },
        { on: 'play', with: 'storm-ness', text: `Otto. Say when, and I'll put the wing over them.`, reply: `When they're looking at me, Ada. Not before.` },
        { on: 'play', with: 'storm-jax', text: `Ashby. You take the rails. I'll keep the sky off you.`, reply: `Thanks, Ada. I'll be quick.` },
        { on: 'sees', vs: 'tide-maren', text: `Quill's nets. Wing, stay above her rigging.` },
        { on: 'allyDown', with: 'storm-odile', text: `Hettie's down. Wing, get under her. Go!` },
      ],
    },
    // Old Brakeman: a lifetime on the line, steady, a little gruff. (Pell Garrity in Wren's story.)
    'storm-veteranrunner': {
      play: [`Forty years on this line. One more shift.`, `I'll mind the brake. You mind the road.`],
      attack: [`Brakes off! Let her run!`],
      block: [`Steady. I've stopped heavier.`],
      die: [`Shift's over... at last...`],
      kill: [`Should've minded the signal, son.`],
      pairs: [
        { on: 'play', with: 'storm-jax', text: `Slow down, Wren. You'll burn the bearings.`, reply: `I'll slow down when we're there, Pell.` },
        { on: 'block', vs: 'prism-orrin', text: `Not the girl, Lieutenant. You'll deal with me.` },
      ],
    },
    // Mailbag Cutter: a young line courier, quick and keen, a bit out of breath. (Kit Mallory in Wren's story.)
    'storm-tickettaker': {
      play: [`Bag's cut and I'm through! What next?`, `I'm quick. Put me where it's tight.`],
      attack: [`In and out before they turn!`],
      block: [`I'll hold them! ...I think I can hold them!`],
      die: [`Kh...! My leg... go on without me...`],
      pairs: [
        { on: 'play', with: 'storm-jax', text: `Wren! Which way? I'll call the ballast.`, reply: `Stay on my left, Kit. And keep up.` },
      ],
    },
    // Siding Watchman: a stationmaster's lad with a lamp; careful, watches and reports. (Ida Tolley's boy.)
    'storm-signaller': {
      play: [`Lamp's lit. I've got the siding.`, `I'll watch this end. Nothing passes unseen.`],
      attack: [`Signal's green. Go, go!`],
      block: [`Red lamp! Stop right there!`],
      die: [`Lamp's... going out...`],
      pairs: [
        { on: 'play', with: 'storm-jax', text: `Mam says I'm to carry your word back north.`, reply: `You will. Stay behind me till I've got one.` },
      ],
    },
    // Satchel Dropper: a bold young flier who wants off the tether. (Bea Calloway in Hettie's story.)
    'storm-galecourier': {
      play: [`I'm up! Tell me where to drop it!`, `Satchel's full. Give me something to aim at.`],
      attack: [`Dropping now! Heads down below!`, `Straight down the middle. Watch me!`],
      block: [`Come on, then! I bite!`],
      die: [`Kh--! My line... I'm falling...!`],
      kill: [`Got him! Did you see that?`],
      pairs: [
        { on: 'play', with: 'storm-odile', text: `Cut the line, Gran! I'm ready!`, reply: `Not yet, pet. ...Right. Go on, then.` },
        { on: 'sees', vs: 'tide-maren', text: `The white ship! I'm not going in a net again!` },
      ],
    },
    // Slag-Heap Cadet: a child on a first kite, eager, light, trying not to be scared. (Sam Pruett in Hettie's story.)
    'storm-wingcadet': {
      play: [`I'm light. I'll go ahead and look!`, `First launch off the heap. I'm not scared.`],
      attack: [`Me too! I'm going in with you!`],
      block: [`I won't move! You can't make me!`],
      die: [`Kh...! I'm coming down... sorry...`],
      pairs: [
        { on: 'play', with: 'storm-odile', text: `Mrs Calloway! I checked my buckles twice!`, reply: `Good lad. Now check them once more.` },
      ],
    },
    // Handcar Pumper: a union hand on a handcar; all arms and breath, proud of his shift.
    'storm-tailrunner': {
      play: [`Handcar's on the rails. Pumping!`, `Hop on. I'll get us there.`],
      attack: [`Faster! Pump, pump, pump!`],
      block: [`Brake's on! I'm not shifting!`],
      die: [`Arms... gave out...`],
      kill: [`Ran him right off the track!`],
      pairs: [
        { on: 'play', with: 'storm-ness', text: `The whole shift's behind me, Foreman!`, reply: `Then don't stop pumping, son.` },
      ],
    },
    // Yard Boss: runs the shunting yard; loud, brisk, gives orders by road and roster.
    'storm-switchforeman': {
      play: [`Listen up. I run this yard now.`, `Shunt them into line. Move it!`],
      attack: [`Second road's clear. Send them again!`, `Out of the yard, the lot of you! Go!`],
      block: [`Yard's shut. Go round.`],
      die: [`Who's... got the roster...`],
      kill: [`Clear that off my track.`],
      pairs: [
        { on: 'play', with: 'storm-ness', text: `Yard's ready, Foreman. Every road's set.`, reply: `Good man. Send them when I'm in.` },
      ],
    },
    // Flight Teacher: a loft instructor; patient, talks to the class even in a fight.
    'storm-glidetutor': {
      play: [`Class, on me. Watch how it's done.`, `Small wings first. I'll bring you up.`],
      attack: [`Nose down, wings level. Follow me in!`],
      block: [`Behind me, class. Watch and learn.`],
      die: [`Keep... your nose up...`],
      pairs: [
        { on: 'play', with: 'storm-odile', text: `Loftkeeper. The tether class is ready.`, reply: `Then let out some line. They'll manage.` },
      ],
    },
    // Launch Chief: officer of the winches and launch rails; shouts over the noise, lives by the word "launch".
    'storm-stormcaller': {
      play: [`Winches manned! Launch crew, stand by!`, `I say when you fly. Wait for it.`],
      attack: [`Launch! Everything up, now!`, `Clear the rails! Away all kites!`],
      block: [`Hold the ramp! They don't touch the winches!`],
      die: [`Launch... without me...`],
      kill: [`Target's down. Next!`],
      pairs: [
        { on: 'play', with: 'storm-corvane', text: `Wing's on the rails, Kitemaster. Your word.`, reply: `Wait for the wind, Chief. ...Now.` },
      ],
    },
  },
  pools: {
    // rail crews, couriers, fliers, union hands, engine and airship crews: plain working talk, short reports and alarm
    courier: {
      play: [`Clocking on.`, `Where do you need me?`, `Union's here.`, `On the line and ready.`],
      attack: [`For the Gauge!`, `Down the grade, go!`, `All together! Go!`, `Now, while they're looking the other way!`],
      block: [`Road's closed!`, `Not through this yard!`, `Hold here! Don't give way!`],
      die: [`Tell the lodge...`, `Kh...! Off the rails...`, `Keep going... don't stop for me...`],
      kill: [`That's one of them down!`, `Got one! Keep moving!`],
    },
  },
};
