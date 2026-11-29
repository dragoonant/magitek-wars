// The Blackwick (faction id `under`): the lenders, fences, runners and draw-house hands of Vaskor's undercity.
// Voices: docs/WRITING-STYLE.md. Vermin and the big engines do not speak.
import type { FactionBarks } from './types';

export const under: FactionBarks = {
  cards: {
    // Mother Agna Vell: calm, polite, unhurried; "dear"; names every price kindly and never raises her voice.
    'under-penn': {
      play: [`Good evening, dear. I've come about the account.`, `Agna Vell. I think you know why I'm here.`, `Don't get up. I shan't be long.`],
      attack: [`It's due today, dear. I did say.`, `Collect it. Gently, if they'll let you.`, `I've been patient. That's finished now.`],
      block: [`No, dear. Not without paying first.`, `You may go through me. It will cost you.`],
      die: [`Mind... the ledger...`, `Ah... So that's... what it costs...`],
      kill: [`Paid in full. I'm sorry it came to that.`, `That's one page closed.`],
      ascend: [`Every house owes me something. Tonight I collect!`],
      recall: [`I'll step out, dear. The account stays open.`],
      tactic: [`There's a clause for this.`, `Add that to what they owe.`],
      low: [`Our Crystal's failing. I don't write off losses, dear.`],
      foeLow: [`Their Crystal's nearly spent. Close the account.`],
      open: [`Sit down, dear. Let's talk about what you owe.`, `I'd rather have settled this over tea.`],
      win: [`Settled. Write it down, and see to the hurt.`, `Thank you, dear. That's the account closed.`],
      lose: [`I've been refused before. It was never final.`],
      allyDown: [`Oh, my dear... That goes on their bill.`],
      pairs: [
        { on: 'open', vs: 'storm-ness', text: `Foreman. My lantern's still on your hall, dear.`, reply: `And my lads are still under it, Mother. Not today.` },
        { on: 'open', vs: 'tide-maren', text: `Captain Quill. You're behind on your note, dear.`, reply: `Only three payments, love. I'd call that nearly square.` },
        { on: 'open', vs: 'prism-tamsin', text: `Marshal. I've brought the bill. It's a long one.`, reply: `I know what I owe, Mother. I won't pay it to you.` },
        { on: 'open', vs: 'prism-orrin', text: `Lieutenant. I employ bailiffs, dear. I don't obey them.`, reply: `I am not in your employ. Stand aside, Mother Vell.` },
        { on: 'play', with: 'under-sable', text: `Corva, dear. How is that note of yours?`, reply: `Still mine. Still getting paid. Leave my runners be.` },
        { on: 'sees', vs: 'coil-aruvi', text: `Speaker. I buy from the people, never from the root.`, reply: `The root does not know the difference. Nor do I.` },
        { on: 'attack', vs: 'ember-crucible', text: `Cantor. A burned debt is still owed, dear.`, reply: `Then it burns with us, friend. That's the kindness.` },
        { on: 'kill', vs: 'tide-maren', text: `That closes your note, Captain. I'd have taken coin.` },
      ],
    },
    // Corva Lusk: quick, blunt, street-plain; everything is about her runners; she counts them, and her dead.
    'under-sable': {
      play: [`Corva Lusk. Stay close and stay low.`, `I'm in. Count off, everyone.`, `Right. I go first. Nobody runs ahead of me.`],
      attack: [`Go! Before they've counted us!`, `With me! Nobody gets left!`, `Now. Quick and ugly.`],
      block: [`You don't touch my runners.`, `Stop there. I mean it.`],
      die: [`Kh...! Get the runners... out...`, `Don't... put me in the tin...`],
      kill: [`Sorry. It was you or mine.`, `That's one who won't follow us.`],
      ascend: [`These runs are mine. Nobody dies for a debt in them!`],
      recall: [`Pulling back. I'm no use to them dead.`],
      tactic: [`Old runner's trick. Watch.`, `Do it the way we practised!`],
      low: [`Our Crystal's going! Everyone back to it, now!`],
      foeLow: [`It's cracking! Hit their Crystal again!`],
      open: [`Everybody who goes in comes back out. That's the job.`, `Count off. I want the same count after.`],
      win: [`It's over. Count off. Out loud.`, `We got through. Thank you. All of you.`],
      lose: [`Out! Everyone out! I'll come last.`],
      allyDown: [`No! ...Not another one.`],
      pairs: [
        { on: 'open', vs: 'storm-ness', text: `Sorry, Foreman. I can't go home without it.`, reply: `Then you'll not go home, lass. I'm sorry too.` },
        { on: 'open', vs: 'tide-maren', text: `Quill. I'm not for sale. Nor is my crew.`, reply: `Everyone's for sale, love. You're only dear.` },
        { on: 'open', vs: 'prism-tamsin', text: `Marshal. I keep a tin. I know what this costs.`, reply: `Then keep it short, Lusk. Mine is far too long.` },
        { on: 'open', vs: 'prism-orrin', text: `Kale. You've got names of mine on your list.`, reply: `Five. I can recite them. I would rather not add yours.` },
        { on: 'play', with: 'under-penn', text: `Mother Vell. I'm here. Put it against the note.`, reply: `Of course, dear. Every little helps.` },
        { on: 'sees', vs: 'under-penn', text: `That's Mother Vell. Nobody sign anything!` },
        { on: 'play', with: 'under-fuserunner', text: `Jory. Behind me. I mean it.`, reply: `It's my note too, Cor.` },
        { on: 'kill', vs: 'prism-chorus-warden', text: `That's for five of mine, caster.` },
      ],
    },
    // Doctor Hollis Grane: quiet, exact, a doctor's manners; talks of warmth, measures and his vats; never hurried.
    'under-vex': {
      play: [`Doctor Grane. Roll up your sleeve, please.`, `I've brought my instruments. Who is first?`, `The doctor's in. Keep the vats warm.`],
      attack: [`Hold still. It's quicker if you don't fight.`, `I only need a measure. Then you may go.`, `Open the taps. Draw them down.`],
      block: [`Stay where you are. I haven't finished.`, `Steady. I've held livelier patients.`],
      die: [`Cold... I'd forgotten... the cold...`],
      kill: [`Drawn dry. I took what was there.`, `No pulse. Make a note of it.`],
      ascend: [`Their warmth is mine now. I will never cool again!`],
      recall: [`I'll wash my hands. Call me when they're ready.`],
      tactic: [`A small procedure. Hold them down.`, `As I prescribed. Exactly as I prescribed.`],
      low: [`Our Crystal's running cold. I can mend it. Buy me time.`],
      foeLow: [`Their Crystal's fading. Draw off the last of it.`],
      open: [`This needn't hurt. That part is up to you.`, `Let's see how much you have to give.`],
      win: [`There. All drawn. Bank it before it cools.`],
      lose: [`No... I'm cold. I'm cold again...`],
      allyDown: [`Bring them to me! ...No. Too late for my table.`],
      pairs: [
        { on: 'play', with: 'under-sable', text: `Miss Lusk. Your brother left before I'd finished.`, reply: `Nine days in your vats. You stay away from him.` },
        { on: 'play', with: 'under-penn', text: `Mother. The draw-houses are paying on time.`, reply: `I know, dear. I count it every week.` },
        { on: 'sees', vs: 'prism-orrin', text: `A caster. Cold to the bone. Nothing there to draw.`, reply: `Correct, Doctor. You will find me a poor patient.` },
        { on: 'sees', vs: 'prism-ysolde', text: `Archwright. Your figures on my vats were unkind.`, reply: `They were accurate, Doctor. I'm sorry. I checked twice.` },
        { on: 'open', vs: 'ember-crucible', text: `Cantor. You burn it. I bottle it. Mine feeds people.`, reply: `It feeds the debt, friend. I'd spare you that.` },
        { on: 'attack', vs: 'coil-aruvi', text: `Speaker. The root gives more than you admit.`, reply: `It gives nothing. You take. It feels every drop.` },
        { on: 'kill', vs: 'prism-chorus-warden', text: `Frost in the veins. Hardly worth the tap.` },
        { on: 'play', with: 'under-leechoverseer', text: `Overseer. Are the vats full?`, reply: `To the brim, Doctor.` },
      ],
    },
    // Dunstan Graff: slow, heavy, very few words; a collector who always warns first; doors and knocking.
    'under-marrow': {
      play: [`Graff. I knock once. Then I come in.`, `I was sent. You know what for.`, `Evening. I'd open the door, if I were you.`],
      attack: [`That was the knock. This is the rest.`, `I'll take the weak one first. Sorry.`, `Stand aside or go down. You pick.`],
      block: [`No. You stop here.`, `I've held bigger doors shut.`],
      die: [`Hnh... Say I knocked... first...`],
      kill: [`You were warned. I always warn.`, `Stay down. It's finished.`],
      ascend: [`No more knocking. This is the last one!`],
      recall: [`I'll be back. Same door.`],
      tactic: [`Do as you're told and it goes quick.`, `Hold them. I'll do the rest.`],
      low: [`They're at our Crystal. Shut the door on them!`],
      foeLow: [`Their Crystal's cracked. One more knock.`],
      open: [`I'll ask once. Pay up and I go home.`, `I'd sooner you just paid.`],
      win: [`Done. Nobody else needs hurting.`],
      lose: [`Hnh. First door I couldn't open.`],
      allyDown: [`Who did that? Point. Just point.`],
      pairs: [
        { on: 'play', with: 'under-penn', text: `Mother. Whose door is it?`, reply: `All of them, dear. Start at the front.` },
        { on: 'play', with: 'under-sable', text: `Lusk. Keep your runners out from under my feet.`, reply: `Keep your boots off them, Graff.` },
        { on: 'sees', vs: 'storm-ness', text: `Brandt. I've knocked at your hall before.`, reply: `And I didn't answer then either, son.` },
        { on: 'open', vs: 'tide-maren', text: `Captain. Your note's late. I'm what comes next.`, reply: `You're cheaper than the interest, love. Come on, then.` },
        { on: 'block', vs: 'prism-orrin', text: `Cold doesn't stop me, Lieutenant.`, reply: `It will slow you. That is sufficient.` },
        { on: 'sees', vs: 'ember-torva', text: `Big lad. Pity. I'd have hired you.`, reply: `No. My hands are spoken for.` },
        { on: 'kill', vs: 'tide-stillwaterbailiff', text: `Wrong trade for you, bailiff.` },
        { on: 'play', with: 'under-backalleyenforcer', text: `Keep to my left. Hit what I leave.`, reply: `Right behind you, Mr Graff.` },
      ],
    },

    // Pit Tallyman: a careful old clerk who keeps the count. (Teodor Pike in Agna's story.)
    'under-pitaccountant': {
      play: [`I'll keep the count. Somebody must.`, `Book's open. Pen's ready.`],
      attack: [`Forward. I'll enter it afterwards.`],
      block: [`Not past the book!`],
      die: [`Somebody... close the page...`],
      kill: [`One struck off.`],
      pairs: [
        { on: 'play', with: 'under-penn', text: `The book's dry and in the tin, Mother.`, reply: `Thank you, Teodor. Pour the tea, dear.` },
      ],
    },
    // Alley Heavy: quiet muscle who does what he is asked. (Gethin Fallow in Agna's story.)
    'under-backalleyenforcer': {
      play: [`I'm here. Who's in the way?`, `Who needs it explained to them?`],
      attack: [`Explaining it now!`, `Move, or be moved!`],
      block: [`Get behind me. Go on.`],
      die: [`Hnh... Couldn't hold...`],
      kill: [`That's him told.`],
      pairs: [
        { on: 'play', with: 'under-penn', text: `Say the word, Mother.`, reply: `Politely first, Gethin. Then the other way.` },
      ],
    },
    // Fog Runner: young, quick, eager to carry their share. (Jory Lusk in Corva's story; Kell Sope in Agna's.)
    'under-fuserunner': {
      play: [`I know a grate near here!`, `I'm quick. Send me!`],
      attack: [`Running point!`, `They can't catch me!`],
      block: [`I'll hold them! You go!`],
      die: [`I ran... as far as I could...`],
      pairs: [
        { on: 'play', with: 'under-sable', text: `I'm coming, Cor. Don't tell me to stay.`, reply: `I won't. You run for pay, and you come back.` },
        { on: 'play', with: 'under-penn', text: `I can find any grate in the dark, Mother. Honest.`, reply: `I believe you, dear. Stay where Gethin can see you.` },
      ],
    },
    // Rat Herder: a small, quick kid who talks to the rats. (Pim in Corva's story.)
    'under-ratwrangler': {
      play: [`Come on, rats! Stay together!`, `I'm small. They never see me coming.`],
      attack: [`Go on! Bite them!`],
      block: [`You leave my rats alone!`],
      die: [`Somebody... feed the rats...`],
      pairs: [
        { on: 'play', with: 'under-sable', text: `Corva! I've still got all my rats!`, reply: `Good, Pim. Stay where I can see you.` },
      ],
    },
    // Tankbound Bruiser: a former vat tender, loyal, says little. (Tank in Corva's story.)
    'under-wireboundthug': {
      play: [`With you. Say where.`, `I was a tender once. Never again.`],
      attack: [`Through them!`],
      block: [`I'll hold it. Go.`],
      die: [`Held it... didn't I...`],
      kill: [`Down. Next.`],
      pairs: [
        { on: 'play', with: 'under-sable', text: `With you, Lusk. Same as always.`, reply: `Then hold the door and live, Tank.` },
        { on: 'sees', vs: 'under-vex', text: `That's the Doctor. I've been in his vats.` },
      ],
    },
    // Blast Courier: steady hands, careful with the powder she carries. (Nessa Dace in Corva's story.)
    'under-powdercourier': {
      play: [`Powder's dry. Keep your lamps away from me.`, `Careful where you shove. I'm carrying.`],
      attack: [`Lit and running!`],
      block: [`Hit me and we both go up!`],
      die: [`Fuse is... lit... Run...`],
      pairs: [
        { on: 'play', with: 'under-sable', text: `Where do you want it set, Corva?`, reply: `Close, Nessa. Then get clear. I mean clear.` },
      ],
    },
    // Burnt Wick: a worn-out runner who wants to go home and keeps running. (Moth in Corva's story.)
    'under-burnoutrunner': {
      play: [`I'll run point. I always do.`, `One more run. Then I'm going home.`],
      attack: [`Out of my way!`],
      block: [`Fine. Me again.`],
      die: [`Home... I only wanted...`],
      pairs: [
        { on: 'play', with: 'under-sable', text: `I'm still running off that note, Corva.`, reply: `I know, Moth. I haven't forgotten.` },
      ],
    },
    // Cage Fence: a rival fence, greedy and loud. (Ludo Carne in Agna's story; Saul Haskett in Corva's.)
    'under-syndicatebroker': {
      play: [`I'm in. My cut comes off the top.`, `Open the cages. Let them earn.`],
      attack: [`Take it all! We'll sort it later!`],
      block: [`That's my stock. Hands off!`],
      die: [`Kh...! Who gets... my cut...`],
      pairs: [
        { on: 'play', with: 'under-sable', text: `Lusk. A tenth, and I'm on your side.`, reply: `In coin, Saul. Never in runs.` },
        { on: 'sees', vs: 'under-penn', text: `Mother Vell. You're old, and the Citadel pays better.`, reply: `Then you'll be giving them a refund, Ludo.` },
      ],
    },
    // Drawhouse Overseer: twenty years on the vats; works for wages and says so. (Harl Brisk in Agna's story.)
    'under-leechoverseer': {
      play: [`Twenty years on the vats. I know my work.`, `Tenders, to your taps!`],
      attack: [`Open them up! Draw!`],
      block: [`Nobody touches the vats!`],
      die: [`The vats... Don't let them go dry...`],
      kill: [`That one's dry.`],
      pairs: [
        { on: 'play', with: 'under-penn', text: `It's not loyalty, Mother. It's a month's work.`, reply: `That's the better kind, dear. It's written down.` },
      ],
    },
  },
  pools: {
    // collectors, lamplighters, clerks and heavies of the undercity: lanterns, notes, dues, grates
    syndicate: {
      play: [`Lantern's lit.`, `Who owes?`, `Blackwick's here.`, `Up from the grates.`],
      attack: [`Collect!`, `Dues are due!`, `Take what's owed!`, `Out with their lamps!`],
      block: [`Not on our street!`, `Back down the alley!`, `Hold the grate!`],
      die: [`Pinched out...`, `Kh...! My note... Who pays it...`, `Don't leave me... down here...`],
      kill: [`Paid up.`, `One off the books.`],
    },
  },
};
