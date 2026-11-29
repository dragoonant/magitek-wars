// The Gale Exchange (faction id `tide`): merchant sky-guilds, the floating harbour of Kitebarrow, the Underwriters'
// Hall. Voices: docs/WRITING-STYLE.md.
import type { FactionBarks } from './types';

export const tide: FactionBarks = {
  cards: {
    // Captain Dasha Quill: quick, warm, mercenary; "love"; prices everything out loud; never jokes about her crew.
    'tide-maren': {
      play: [`Captain Quill, love. What's the going rate?`, `I'm here. Somebody's going to pay for it.`, `So. Who's buying, and who's selling?`],
      attack: [`Crew, to the rail! Guns out!`, `Nothing personal, love. Here we come!`, `Cut their grapples! Go!`],
      block: [`That'll cost you more than you've got.`, `Not past me, love. Not at any price.`],
      die: [`Kh...! Look after... my crew...`],
      kill: [`Paid in full, love.`, `I liked you, too. Pity.`],
      ascend: [`Every sky has a price. Today I'm the one naming it!`],
      recall: [`I'll come back when the price is better.`],
      tactic: [`I bought this one cheap. Watch.`, `Here's a trick I've been saving.`],
      low: [`Our Crystal's cracking! I can't afford to lose it. Hold!`],
      foeLow: [`Their Crystal's nearly gone. Time to collect!`],
      open: [`Hello, love. Let's see what this one costs us.`, `Everyone aboard and counted? Then let's earn it.`],
      win: [`Lovely. Is all my crew still standing?`, `That's settled. Count the crew before the coin.`],
      lose: [`No... I can't pay for this one.`],
      allyDown: [`No! Get them aboard, quickly!`],
      pairs: [
        { on: 'open', vs: 'storm-ness', text: `You still owe me, Otto. I've come to settle up.`, reply: `I've a town to pay first, lass. You'll wait.` },
        { on: 'open', vs: 'ember-crucible', text: `I don't burn what I can sell, Cantor.`, reply: `I know, friend. That's the debt I'm here about.` },
        { on: 'open', vs: 'prism-tamsin', text: `I'm not selling today, Marshal. I'm collecting.`, reply: `Then state the cost, Captain. I will write it down.` },
        { on: 'open', vs: 'prism-orrin', text: `Lieutenant. What would it cost to turn you round?`, reply: `Nothing you hold, Captain. I am not for sale.` },
        { on: 'play', with: 'tide-driftseer', text: `Ivo, what's the wind doing?`, reply: `Turning our way, Captain. Give it a minute.` },
        { on: 'play', with: 'tide-sefa', text: `Tamsin. Come to watch your security, have you?`, reply: `I've come to see it stays in one piece, Captain.` },
        { on: 'sees', vs: 'under-penn', text: `Agna Vell. Hands off my crew, love.`, reply: `Only what's in the small print, dear.` },
        { on: 'kill', vs: 'tide-brineboundsage', text: `Sorry, Merrit. My crossing's not for sale.` },
      ],
    },
    // Bram Tollhook: slow, plain, short sentences; cables, loads and hands; "Right.", "Steady."; the sum before he acts.
    'tide-corra': {
      play: [`Right. Bram Tollhook. Where's the load?`, `I'm here. Show me what needs holding.`, `Winchmaster on the line. Steady, all.`],
      attack: [`Right. All together. Haul!`, `Take up the slack. Now, pull!`, `I know which link breaks first. Go.`],
      block: [`This is my end of the cable. I'm not letting go.`, `Brake's on. You're stopping here.`],
      die: [`Nell... keep winch three...`, `Kh...! Don't let it... slip...`],
      kill: [`One less pulling against us.`, `I'm sorry. I couldn't let you by.`],
      ascend: [`Give me every cable you've got. I can hold all of it!`],
      recall: [`Paying out. I'll come back up on the next haul.`],
      tactic: [`Right. The way my dad taught me.`, `Slow and smooth. Like a load you can't drop.`],
      low: [`Our Crystal's going. Steady. Nobody lets go.`],
      foeLow: [`Their Crystal's cracked through. One more haul.`],
      open: [`Right. Count the hands, check the brakes. Then we start.`, `I haven't the time for this. Stand aside or be moved.`],
      win: [`Steady... There. It held.`, `That's done. Everyone still on their feet? Good.`],
      lose: [`It slipped. On my watch... it slipped.`],
      allyDown: [`No-- I should've had hold of you!`],
      pairs: [
        { on: 'open', vs: 'storm-ness', text: `Foreman. Your town or mine. I've done the sum.`, reply: `So have I, son. It comes out the same for me.` },
        { on: 'open', vs: 'ember-crucible', text: `There are people on the end of your fire, Cantor.`, reply: `There are people on the end of every debt, friend.` },
        { on: 'open', vs: 'prism-tamsin', text: `I'll not step away from the drum, Marshal.`, reply: `Then your name goes in my ledger, Winchmaster.` },
        { on: 'open', vs: 'prism-orrin', text: `Lieutenant. You're holding a load nobody can hold.`, reply: `I have held it twelve years. I will hold it today.` },
        { on: 'play', with: 'tide-hushwateradept', text: `Nell. Is three holding?`, reply: `Holding, Da. Mind your own end.` },
        { on: 'play', with: 'tide-ilvane', text: `Harbourmaster. I'll need more than a letter today.`, reply: `Then you have me as well, Winchmaster.` },
        { on: 'sees', vs: 'tide-maren', text: `Captain Quill. You'll want paying for this, too.`, reply: `Winter rate, love. For you, I'll talk first.` },
        { on: 'play', with: 'tide-sluicegatebehemoth', text: `Come on, Dulcie. Lean into it, girl.` },
      ],
    },
    // Harbourmaster Oren Vey: formal, dutiful, careful; leave, clearance, berths and the harbour book; addresses by office.
    'tide-ilvane': {
      play: [`Harbourmaster Vey. Nobody moves without my leave.`, `I'll take charge of the moorings from here.`, `Oren Vey, for the harbour. State your business.`],
      attack: [`Clearance is given. All hands, forward.`, `You were told to stand off. Now we move you.`, `By the harbour's authority, clear this deck!`],
      block: [`This berth is taken. You may not pass.`, `You've no clearance here. Stand off.`],
      die: [`The harbour book... someone must keep it...`],
      kill: [`Struck from the register.`, `I gave you fair warning. I am sorry.`],
      ascend: [`Every mooring answers to me. Nothing leaves this sky!`],
      recall: [`I am wanted at the harbour office. I shall return.`],
      tactic: [`It's in the regulations. Carry it out.`, `Make them fast. Every line.`],
      low: [`Our Crystal is failing. All hands to the moorings!`],
      foeLow: [`Their Crystal is all but gone. Hold them where they are.`],
      open: [`You have no leave to be here. I'd ask you to go.`, `Every hand at a post. I want order, not haste.`],
      win: [`Enter it in the book. The harbour stands.`],
      lose: [`The harbour is lost. I will answer for it.`],
      allyDown: [`A stretcher, at once! Clear the gangway!`],
      pairs: [
        { on: 'play', with: 'tide-corra', text: `Winchmaster. The Council asks if it will hold.`, reply: `It'll hold while I'm on it. Tell them that.` },
        { on: 'sees', vs: 'tide-maren', text: `Captain Quill. Your berth fees are a season late.`, reply: `Put it on my account, love. You always do.` },
        { on: 'open', vs: 'prism-tamsin', text: `Marshal. Kitebarrow is neutral. I must ask you to stand off.`, reply: `Nobody is neutral who burns crystal, Harbourmaster.` },
        { on: 'open', vs: 'under-penn', text: `Mother Vell. You've been buying my berth-rights cheap.`, reply: `From willing sellers, dear. I have every receipt.` },
        { on: 'play', with: 'tide-sefa', text: `Miss Rook. Does the Hall stand with the harbour today?`, reply: `The Hall stands with its security. Today that's you.` },
        { on: 'sees', vs: 'storm-ness', text: `Foreman Brandt. Your toll doesn't run in my harbour.`, reply: `No. But your ships run over my town.` },
        { on: 'block', vs: 'prism-orrin', text: `Lieutenant, you have no clearance. Stand off.`, reply: `I do not require yours, Harbourmaster.` },
      ],
    },
    // Tamsin Rook: brisk, exact, honest; terms, paper, receipts and columns; says what she doesn't like; "Captain", "Miss".
    'tide-sefa': {
      play: [`Tamsin Rook, for the Hall. I have terms.`, `I'm here to protect the Hall's security.`, `Open the book. I'll keep the count myself.`],
      attack: [`The paper's due. I'm calling it in.`, `Marines, forward. I want this settled today.`, `No more extensions. Go.`],
      block: [`No. That isn't in the terms.`, `You don't get past the ledger.`],
      die: [`Close the book... mark it... unpaid...`],
      kill: [`Settled. Here's your receipt.`, `That account is closed.`],
      ascend: [`Every debt in this book falls due. Today!`],
      recall: [`I'm wanted at the Hall. Keep the page open.`],
      tactic: [`Read the small print. It's all there.`, `That clause was always in the contract.`],
      low: [`Our Crystal's cracking. I don't like it. Hold the line.`],
      foeLow: [`Their Crystal's nearly spent. Collect the balance.`],
      open: [`I have terms. You won't like them. They're fair.`, `I'd sooner settle this on paper. You've chosen otherwise.`],
      win: [`Paid and entered. Good work, all of you.`],
      lose: [`A loss. I'll write it down as one.`],
      allyDown: [`Get them out. I'm not writing off one of ours.`],
      pairs: [
        { on: 'sees', vs: 'tide-maren', text: `Captain. You're flying my security into a fight.`, reply: `It's in excellent hands, Tamsin. Mine.` },
        { on: 'play', with: 'tide-maren', text: `Captain Quill. Try to bring the ship back whole.`, reply: `I'll bring her back, Tamsin. And the crew.` },
        { on: 'play', with: 'tide-marginclerk', text: `Marrick. Keep your columns straight today.`, reply: `Yes, Miss Rook. Every line.` },
        { on: 'open', vs: 'under-penn', text: `Mother Vell. The Hall wants its paper back.`, reply: `Then the Hall can buy it back, dear. At my price.` },
        { on: 'open', vs: 'prism-tamsin', text: `Marshal. The Dominion's account with the Hall is overdue.`, reply: `It will be paid, Miss Rook. I pay what I owe.` },
        { on: 'sees', vs: 'storm-ness', text: `Foreman. Your pay chest is light again. I've seen the figures.`, reply: `It's light every month, lass. We manage.` },
        { on: 'play', with: 'tide-ilvane', text: `Harbourmaster. I'll need your signature on this.`, reply: `You shall have it when the moorings are safe.` },
        { on: 'block', vs: 'under-sable', text: `Corva Lusk. Your runners don't collect from the Hall.`, reply: `They collect from whoever's holding, Miss.` },
      ],
    },

    // Cloud Reader: an old hand who reads weather for the ship; calm, sure of the sky. (Ivo Quarrie in Quill's story.)
    'tide-driftseer': {
      play: [`I've read the sky. It'll hold for us.`, `Old eyes, but they still read cloud.`],
      attack: [`Wind's with us. Now, while it lasts!`],
      block: [`Hold your course. I'm not shifting.`],
      die: [`The sky's... gone dark...`],
      pairs: [
        { on: 'play', with: 'tide-maren', text: `Your mother flew in worse than this, Captain.`, reply: `And she came home, Ivo. So will we.` },
      ],
    },
    // Junior Ledger-Hand: young, earnest, new to all of it; writes everything down. (Cass Marrick in Quill's story.)
    'tide-marginclerk': {
      play: [`Junior ledger-hand, reporting. I've brought my book.`, `I've never done this before. I'll write it all down.`],
      attack: [`It's in the book now! I'm going!`],
      block: [`I'm not moving. I've decided.`],
      die: [`I didn't... finish the page...`],
      pairs: [
        { on: 'play', with: 'tide-maren', text: `Captain, how do I enter a battle in the ledger?`, reply: `As a sound investment, Cass.` },
      ],
    },
    // Gaff-Hook Bosun: gruff, physical, few words, loyal to the deck. (Grell in Quill's story.)
    'tide-lockkeeper': {
      play: [`Bosun's on deck. Look lively.`, `Hooks ready. Who wants moving?`],
      attack: [`Over the rail! Hook them and haul!`, `Clear the stays! Go!`],
      block: [`Try it. I've a hook for you.`],
      die: [`Kh...! Hook's... yours now...`],
      kill: [`Over the side with you.`],
      pairs: [
        { on: 'play', with: 'tide-maren', text: `Captain. Say the word and I'll show them the chain.`, reply: `Show them, Grell. Gently, if they let you.` },
      ],
    },
    // Bounty Broker: a rival captain who buys cheap when others fall; greedy and frank about it. (Merrit Vane.)
    'tide-brineboundsage': {
      play: [`There's a bounty posted. I mean to collect it.`, `Somebody's about to sell cheap. I'm buying.`],
      attack: [`That one's worth good coin. Take them!`],
      block: [`You're not worth letting through.`],
      die: [`I should have... sold sooner...`],
      kill: [`Bounty's mine. Mark it paid.`],
      pairs: [
        { on: 'play', vs: 'tide-maren', text: `Dasha Quill. If you fall here, I buy your paper cheap.`, reply: `You've wanted it ten years, Merrit. Keep wanting.` },
      ],
    },
    // Tangle Netter: a young winch hand, capable, short answers; holding is her word. (Nell Tollhook in Bram's story.)
    'tide-hushwateradept': {
      play: [`Net's rigged. I'm ready.`, `I'll take this end. I'm good at holding.`],
      attack: [`Cast! Tangle them up!`],
      block: [`Holding. You're not getting through.`],
      die: [`I couldn't... hold it...`],
      kill: [`Got you. Stay down.`],
      pairs: [
        { on: 'attack', with: 'tide-corra', text: `Da! I've got this side. Go!`, reply: `Right. Steady, Nell.` },
      ],
    },
    // Winch Courier: a cable-man who has seen a line fail and will not see another. (Joss Merrow in Bram's story.)
    'tide-eddycourier': {
      play: [`Up on the winch line. What needs carrying?`, `I've run cable all my life. Put me to work.`],
      attack: [`Line's taut. Going across!`],
      block: [`I let one go once. Not this one.`],
      die: [`Cut me loose... save the line...`],
      pairs: [
        { on: 'play', with: 'tide-corra', text: `I couldn't hold mine, Winchmaster. I'll help hold yours.`, reply: `Then take the far crank, Joss. Steady.` },
      ],
    },
    // Toll Magistrate: the Exchange's court in person; formal, final, speaks in rulings.
    'tide-frostmeremagistrate': {
      play: [`This court is in session. Nobody leaves.`, `The toll is set. You will pay it.`],
      attack: [`Judgement is given. Carry it out!`],
      block: [`You are held, pending payment.`],
      die: [`The court... will rise...`],
      kill: [`Sentence carried out.`],
      pairs: [
        { on: 'play', with: 'tide-ilvane', text: `Harbourmaster. Whom shall I hold?`, reply: `Whoever stands nearest the moorings, Magistrate.` },
      ],
    },
    // Impound Bailiff: a working officer of the Hall with a writ and a chain; blunt, no malice.
    'tide-stillwaterbailiff': {
      play: [`Impound order. That one's coming with me.`, `Bailiff. I've a writ and a chain.`],
      attack: [`Seize the lot!`],
      block: [`Nothing leaves till it's paid for.`],
      die: [`The writ's... still good...`],
      pairs: [
        { on: 'play', with: 'tide-sefa', text: `Miss Rook. Whose goods today?`, reply: `Whoever's behind on the paper. Start at the front.` },
      ],
    },
  },
  pools: {
    // clerks, brokers, runners, deckhands: guild working talk, short reports and alarm
    mage: {
      play: [`Signed on and ready.`, `Exchange crew, reporting.`, `What's the rate today?`, `Deckhand aboard!`],
      attack: [`Grapples away!`, `Over the rail, go!`, `For the Exchange!`, `Earn your share! Forward!`],
      block: [`Stand off! This deck's ours!`, `Hold the gangway!`, `No passage without payment!`],
      die: [`Send my share... home...`, `Kh...! Hand down on deck...`, `Cut the line... I'm done...`],
      kill: [`That's one off the manifest.`, `Paid out. Next!`],
    },
  },
};
