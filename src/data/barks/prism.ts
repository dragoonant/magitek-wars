// The Cindral Dominion (faction id `prism`): engine legions, caster officers, the Works. Voices: docs/WRITING-STYLE.md.
import type { FactionBarks } from './types';

export const prism: FactionBarks = {
  cards: {
    // Marshal Ilse Corrow: clear orders in full sentences; states the cost and owns it; tired, never cruel; her ledger.
    'prism-tamsin': {
      play: [`Marshal Corrow, taking the field. Form on me.`, `I'm at the front. I'll see what this costs myself.`, `Column, close up. I'll give the orders from here.`],
      attack: [`Advance in line. Nobody goes ahead of the line.`, `Forward. I'll answer for what follows.`, `The whole column, together. Go.`],
      block: [`They stop here. That's my order and my place.`, `Stand fast. I'm standing with you.`],
      die: [`Kh...! Someone... write it down...`],
      kill: [`One more for the ledger. I'll write the name tonight.`, `It had to be done. I won't call it clean.`],
      ascend: [`Every soldier who can stand, with me. The Tide marches!`],
      recall: [`I'm pulling back to the column. Hold until I return.`],
      tactic: [`New orders. Listen carefully, then carry them out.`, `We drilled this. Do it the way we drilled it.`],
      low: [`Our Crystal is breaking. Everyone back to it, now.`],
      foeLow: [`Their Crystal is failing. Finish it, and no more than that.`],
      open: [`I'd rather not fight you. I will. Form the line.`, `Whatever this costs today, I'll write down all of it.`],
      win: [`It's over. Count our losses, then count theirs.`, `We've won. See to the wounded on both sides.`],
      lose: [`The field is lost. That's mine to answer for.`],
      allyDown: [`Get them out of the line. I'll cover the gap myself.`],
      pairs: [
        { on: 'open', vs: 'storm-ness', text: `You kept your word, Foreman. I know what I'm doing to it.`, reply: `Then don't do it, lass. That's all I've ever asked.` },
        { on: 'open', vs: 'tide-maren', text: `I'm not for sale, Captain. Neither is the book.`, reply: `I'd never sell you, love. Only where you'll be.` },
        { on: 'open', vs: 'under-penn', text: `I owe a great deal, Mother Vell. None of it to you.`, reply: `Debts move about, dear. They usually move to me.` },
        { on: 'open', vs: 'prism-orrin', text: `Lieutenant. I taught you this. I'll answer for that too.`, reply: `You taught me well, Marshal. That is the difficulty.` },
        { on: 'play', with: 'prism-rank-drummer', text: `Corporal Strand. Is the ledger with you?`, reply: `Under my coat, Marshal. Same as every day.` },
        { on: 'play', with: 'prism-oren', text: `Sovereign. You'll see what your decrees cost today.`, reply: `That's why I came, Marshal. Don't spare me.` },
        { on: 'sees', vs: 'storm-jax', text: `That's Ashby, the courier. Watch the flanks. She's fast.` },
        { on: 'allyDown', with: 'prism-orrin', text: `Senna! ...Carry her back. Carefully.` },
      ],
    },
    // Archwright Tobias Venn: polite, careful, apologetic; thinks in figures; gentle with machines, hard on himself.
    'prism-ysolde': {
      play: [`Excuse me. I'll see to the machines, if I may.`, `Tobias Venn. I built most of these. I'm sorry.`, `Let me look at that bearing before we start.`],
      attack: [`Forward, please. Mind the left knee.`, `I'd rather not. But I've done the arithmetic. Go.`, `Plates forward. A steady pace, no faster.`],
      block: [`I'm afraid I can't let you past.`, `These plates will hold. I checked them myself.`],
      die: [`Oh... I hadn't... allowed for that...`],
      kill: [`I'm sorry. I truly am.`, `It worked as I drew it. I take no pride in that.`],
      ascend: [`Every engine here is my work. I'll answer for all of them!`],
      recall: [`I'll step back and check my figures. Excuse me.`],
      tactic: [`I've worked this out twice. It should hold.`, `Just as it's drawn, please. Thank you.`],
      low: [`Our Crystal's singing sharp. It can't take much more.`],
      foeLow: [`Their Crystal's nearly done. A little more, I'm sorry to say.`],
      open: [`I'd hoped we could avoid this. I'm sorry we couldn't.`, `I've checked every bearing. We're as ready as I can make us.`],
      win: [`It held. Thank you, all of you. Is anyone hurt?`],
      lose: [`My figures were wrong. I'm so sorry.`],
      allyDown: [`Oh no. Somebody help them, please!`],
      pairs: [
        { on: 'open', vs: 'storm-ness', text: `The number's true, Foreman. I wish it weren't.`, reply: `True doesn't feed four hundred families, Archwright.` },
        { on: 'open', vs: 'tide-maren', text: `It's a measurement, Captain. It isn't for sale.`, reply: `Measurements sell best of all, love.` },
        { on: 'open', vs: 'under-penn', text: `There isn't a tenth to spare, Mother Vell. I've checked.`, reply: `Then check again, dear. Figures do move.` },
        { on: 'open', vs: 'prism-orrin', text: `Your arithmetic is honest, Lieutenant. It's incomplete.`, reply: `Then complete it, Archwright. I will not wait long.` },
        { on: 'play', with: 'prism-facet-initiate', text: `Tilda, hold the lamp for me, would you?`, reply: `Got it. And I brought the big spanner.` },
        { on: 'play', with: 'prism-bracewright', text: `Brin. Your brother would have liked this part.`, reply: `He'd have hummed all the way through it, sir.` },
        { on: 'sees', vs: 'coil-grove-keeper', text: `A root-warden. I'll keep my rod out of the ground.`, reply: `See that you do, old man.` },
        { on: 'kill', vs: 'prism-aegis-colossus', text: `I drew that strider. I'm sorry, crew.` },
      ],
    },
    // Lieutenant Senna Kale: cold, exact, loyal; never a contraction; reports rather than feels.
    'prism-orrin': {
      play: [`Lieutenant Kale, reporting. I have the range.`, `I am in position. Give the order.`, `Rimeguard, to your marks. I will direct.`],
      attack: [`Advancing as ordered.`, `Target marked. Frost it.`, `The line moves now. Do not fall behind.`],
      block: [`You will not pass. That is not a threat.`, `Holding. This ground is mine.`],
      die: [`Report... the line... did not break...`],
      kill: [`Target down. Marking the next.`, `That is one fewer. I will count them afterwards.`],
      ascend: [`The last cold. I will not hold it back. Rimefall.`],
      recall: [`Withdrawing as ordered. I will return.`],
      tactic: [`As drilled. Execute.`, `I have calculated this. Proceed.`],
      low: [`Our Crystal is failing. That is not acceptable.`],
      foeLow: [`Their Crystal is nearly gone. Do not stop now.`],
      open: [`I have my orders. I will carry them out.`, `I have counted your line. Begin.`],
      win: [`Objective taken. I will write the report.`],
      lose: [`I have failed. I will report it exactly.`],
      allyDown: [`Officer down. Close the gap. ...Close it.`],
      pairs: [
        { on: 'play', with: 'prism-tamsin', text: `Marshal. My casters are on your left.`, reply: `Good. Keep them alive, Lieutenant.` },
        { on: 'open', vs: 'prism-tamsin', text: `Marshal. I hoped it would not be you.`, reply: `I know, Senna. That's why I came myself.` },
        { on: 'open', vs: 'prism-ysolde', text: `Archwright. I have read your survey. Now read my tables.`, reply: `They're good tables, Lieutenant. I'm sorry they are.` },
        { on: 'open', vs: 'storm-jax', text: `Ashby. You will not outrun the frost.`, reply: `I don't have to. Just you, Kale.` },
        { on: 'sees', vs: 'storm-odile', text: `Kites overhead. Flak crews, mark the Loftkeeper.`, reply: `Right. You'll find my kites hard to mark.` },
        { on: 'play', with: 'prism-oren', text: `Sovereign. I await your orders.`, reply: `Hold the line, Lieutenant. That's all I ask.` },
        { on: 'kill', vs: 'storm-ness', text: `The Foreman is down. Record it.` },
        { on: 'allyDown', with: 'prism-tamsin', text: `Marshal!? ...No. Hold the line. Hold it.` },
      ],
    },
    // Sovereign Maudrey Hale: old, formal, rules by decree in brass; admits what she knew; does not bow.
    'prism-oren': {
      play: [`I've ruled from a tower long enough. I'm here.`, `Your Sovereign is on the field. Stand up straight.`, `No decree today. I'll see to this in person.`],
      attack: [`Go forward. I'll stamp it in brass afterwards.`, `I'm old. I'm not finished. Advance.`, `With me. I've sent enough others ahead.`],
      block: [`I've been struck before. I'm still here.`, `Not one step. I'm too old to learn retreating.`],
      die: [`So... someone else decides now...`],
      kill: [`That was my hand, not a decree. I'll remember it.`, `You struck me first. I don't forget.`],
      ascend: [`They've tried all my life to bend me. I am unbowed!`],
      recall: [`I'm withdrawing. Don't mistake it for leaving.`],
      tactic: [`So decreed. See it done.`, `I've signed worse orders than this one.`],
      low: [`That Crystal feeds my people. It does not fall.`],
      foeLow: [`Their Crystal's nearly dark. End it quickly.`],
      open: [`I've read the reports. Now I'll see it for myself.`, `Whatever happens here, I won't say I didn't know.`],
      win: [`It's done. Have it written in brass.`, `We've won. Now tell me what it cost.`],
      lose: [`I chose this. Let nobody else answer for it.`],
      allyDown: [`Another one I sent. Bring them back to me.`],
      pairs: [
        { on: 'play', with: 'prism-tamsin', text: `Marshal. Is today going in your ledger?`, reply: `Every day does, Sovereign.` },
        { on: 'play', with: 'prism-ysolde', text: `Archwright. What's the number this morning?`, reply: `Holding, Sovereign. I checked it twice.` },
        { on: 'play', with: 'prism-orrin', text: `Lieutenant Kale. I'd sooner have you beside me.`, reply: `I am where I am ordered, Sovereign.` },
        { on: 'open', vs: 'coil-aruvi', text: `Speaker. I've long known what my Crystal does to your root.`, reply: `You knew. The root knew also. It cannot stamp decrees.` },
        { on: 'open', vs: 'storm-ness', text: `Foreman. My seal broke our bargain. I know it.`, reply: `Knowing's cheap. My town's the one that paid.` },
        { on: 'open', vs: 'ember-crucible', text: `Cantor. You'd burn the thing that feeds my people.`, reply: `It was never ours to eat, friend. It was only lent.` },
        { on: 'sees', vs: 'under-penn', text: `Agna Vell, up in daylight. What does she want?`, reply: `Only what's owed, dear. Even from a Sovereign.` },
        { on: 'allyDown', with: 'prism-tamsin', text: `Ilse-- no. I let her carry all of it.` },
      ],
    },
    // Legion Drummer: young, earnest, keeps the step and asks questions. (Corporal Edda Strand in Corrow's story.)
    'prism-rank-drummer': {
      play: [`Drum's tight. Give me the beat and I'll keep it.`, `Drummer on the line! Listen for the step!`],
      attack: [`Advance beat! Left, left, keep the step!`],
      block: [`I'll keep drumming. You keep standing!`],
      die: [`Somebody... pick up the sticks...`],
      pairs: [
        { on: 'play', with: 'prism-tamsin', text: `Marshal, may I ask you something after this?`, reply: `You always do, Edda. Ask.` },
        { on: 'sees', vs: 'prism-orrin', text: `It's Lieutenant Kale! The ground's freezing under us!` },
      ],
    },
    // Rivet Apprentice: a smith's girl, eager, practical. (Tilda in Venn's story.)
    'prism-facet-initiate': {
      play: [`I've got my spanner. Where's it loose?`, `Apprentice here! I can hold a lamp and set a rivet.`],
      attack: [`I'm going! Don't let me stop and think!`],
      block: [`I set that plate myself. You're not breaking it!`],
      die: [`I wasn't... finished yet...`],
      pairs: [
        { on: 'play', with: 'prism-ysolde', text: `Archwright! I've got the plate off already.`, reply: `Well done, Tilda. Now let's see the damage.` },
      ],
    },
    // Brace Fitter: a rail-shed fitter, friendly, talks to engines like people. (Brin Tarr in Venn's story.)
    'prism-bracewright': {
      play: [`Shed fitter, reporting. Show me what's bent.`, `Braces are on. She'll stand up to it now.`],
      attack: [`Right. I'll hit it until it gives.`],
      block: [`I'm braced for worse than you. Come on.`],
      die: [`Somebody... finish the job for me...`],
      kill: [`It gave before I did.`],
      pairs: [
        { on: 'play', with: 'prism-ysolde', text: `Morning, Archwright. How's the old girl's knee?`, reply: `Better, Brin. Thank you for asking her.` },
      ],
    },
    // Shield Caster: a young caster officer, cold hands, obedient to a fault. (Ensign Hanne Sorl in Corrow's story.)
    'prism-chorus-warden': {
      play: [`Shield's up. Stay close to me. It's cold, I know.`, `Caster on the line. I'll hold the shield.`],
      attack: [`Moving the shield forward. Keep inside it!`],
      block: [`I won't let go. I was ordered to hold.`],
      die: [`So cold... but I held it...`],
      pairs: [
        { on: 'play', with: 'prism-orrin', text: `Lieutenant. Where do I hold?`, reply: `Here. Until I relieve you, Ensign.` },
        { on: 'play', with: 'prism-tamsin', text: `Marshal. Let me march with you.`, reply: `Fall in, Ensign Sorl. Keep your hands warm.` },
      ],
    },
    // Field Mechanic: gruff, proud, mends engines and owes nobody thanks. (Hester's son in Corrow's story.)
    'prism-pane-mender': {
      play: [`Which engine's hurt? Out of my way.`, `I mend engines. I didn't ask whose.`],
      attack: [`Fine. I'll use the wrench on them, then.`],
      block: [`Not until I've finished this weld!`],
      die: [`Leave my tools... to someone good...`],
      pairs: [
        { on: 'play', with: 'prism-tamsin', text: `I'm not doing this for you, Marshal.`, reply: `I know. You're welcome in the column all the same.` },
      ],
    },
    // Legion Captain: a strider captain, dutiful, sorry for what the orders are.
    'prism-vault-captain': {
      play: [`Captain on the line. Crews, on my signal.`, `Every crew, check your plates. We go in together.`],
      attack: [`All crews, advance! Match my pace!`],
      block: [`Plates to the front! Take it and stand!`],
      die: [`Sergeant... the line is yours...`],
      pairs: [
        { on: 'block', vs: 'prism-tamsin', text: `Marshal. I have orders to stop you. ...I'm sorry.`, reply: `I understand, Captain. Do your duty.` },
        { on: 'play', with: 'prism-tamsin', text: `Marshal! The column's ready to march.`, reply: `Then we march, Captain.` },
      ],
    },
    // Colonel of the Wall: an old garrison officer; her post is her whole life.
    'prism-lightwall-matron': {
      play: [`Colonel on the wall. Every post, report.`, `I've kept this watch thirty years. Dress the line.`],
      attack: [`The wall goes forward today. With me!`],
      block: [`Nothing has crossed my wall. Nothing will.`],
      die: [`Man my post... don't leave it empty...`],
      kill: [`Off my wall.`],
      pairs: [
        { on: 'play', with: 'prism-oren', text: `Sovereign. The wall stands, as you ordered.`, reply: `It always has, Colonel. Thank you.` },
      ],
    },
    // High Castellan: keeper of the gates and keys; stiff, formal, immovable.
    'prism-tier-sovereign': {
      play: [`The Castellan takes the field. Raise every ward.`, `I keep the keys and the gate. Both are shut.`],
      attack: [`The gate opens once today. We go out through it.`],
      block: [`This gate does not open for you.`],
      die: [`The keys... take them... to the Sovereign...`],
      pairs: [
        { on: 'sees', vs: 'under-penn', text: `Vell. Your galleries stop at my foundations.`, reply: `Do they, dear? You ought to check.` },
      ],
    },
    // Drillmaster: loud, exacting, proud of every soldier he has shouted at.
    'prism-cohort-drillmaster': {
      play: [`Fall in! I've seen straighter lines from cadets!`, `You know the drill. I taught it to you.`],
      attack: [`By the count! Step, strike, step!`],
      block: [`Brace the way I showed you! Lower!`],
      die: [`Again... from the top... without me...`],
      kill: [`That's how it's done. Did you all see it?`],
      pairs: [
        { on: 'play', with: 'prism-shieldline-cadet', text: `Cadet! Heels together! This isn't the yard!`, reply: `Y-Yes, Drillmaster!` },
      ],
    },
  },
  pools: {
    // legion soldiers, guards and line officers: drilled reports, ranks and shields
    warden: {
      play: [`Legion, reporting!`, `In the ranks and ready.`, `Shields dressed, sir!`, `Awaiting orders.`],
      attack: [`For the Dominion!`, `Advance in step!`, `Forward, by ranks!`, `Push them off the field!`],
      block: [`Shields together!`, `Stand fast! The rank holds!`, `Nobody breaks ranks!`],
      die: [`Close... the gap...`, `Tell my ward... I stood...`, `Kh...! The rank's... breaking...`],
      kill: [`Enemy down! Next rank!`, `One down, sir!`],
    },
    // Works fitters and mechanics: tools, joints and steam; they would rather be mending
    'lens-wright': {
      play: [`Fitter here. What's broken?`, `Tools out. Let's have a look.`, `Works crew on the line!`, `Who's leaking steam?`],
      attack: [`Wrenches up! Go!`, `If it moves, hit the joints!`, `Works crew, with the legion!`, `Fine, we'll fight, then!`],
      block: [`Mind the engine! Get behind me!`, `Not while I'm mending it!`, `Hold still, I'm working here!`],
      die: [`My tools... pass them on...`, `Kh...! It's past mending...`, `Somebody... bank the furnace...`],
      kill: [`That one's scrap.`, `Took it apart at the joint.`],
    },
    // strider, walker and gun crews shouting from the cab: pressure, plates, bearings
    construct: {
      play: [`Engine crew, ready!`, `Pressure's good. Standing by!`, `Furnace lit. Give us a target!`, `Crew at stations!`],
      attack: [`Full steam! Forward!`, `Bearing on target. Fire!`, `Crew, brace! Here we go!`, `Open the regulator! All of it!`],
      block: [`Plates forward! Brace!`, `Hold her steady! Take the hit!`, `Crew, stay at your posts!`],
      die: [`She's going over! Out, out!`, `Pressure's gone...! Get clear!`, `Furnace is breached! Leave her!`],
      kill: [`Target's down! Reload!`, `That's a hit! Next bearing!`],
    },
  },
  // an object, not a person: it stays silent though its tribe has a pool
  silent: ['prism-muster-bell'],
};
