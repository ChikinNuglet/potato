<a id="ch-tadpole"></a>
<a id="tadpole"></a>

The fish took 313 steps, from November 25 to 30, to swim badly in an honest way. The tadpole was the question that came straight after it: if you write the fish down as math, does the math know how to make a different animal, or does it only know how to make that fish?

ChikinNuglet put it at about six in the morning on December 3: "we dont need to have a library of recipes, we need a library of math". Then: "lets do a seperate test on this", and "do we have the math alread for like the tadpole?" Partly, it turned out: some numbers, no wiring map, no swim model built. "Use the tadpole", he said, "and we can do a faster check this way". And the goal, which is the spine of this chapter:

> "you should be able to get a tadpole, by typing in tadpole, it does the math, and you get a tadpole"

This chapter is what happened when somebody typed tadpole. It took two days, December 3 and 4, mostly one crew (The Chalk Pond) working in rounds of three with a checker on every step, and it ended with a pin, a known gap, and a body made of clay swimming backwards for a reason nobody had expected.

The animal is a hatchling of the African clawed frog, *Xenopus laevis*, at stage 37/38: about two days old, 5 mm long, and one of the best-studied small swimmers there is. Labs have recorded its spinal cord cell by cell for decades. And a research group had built a published computer model of that cord, about 1,500 neurons. The job sheet was strict about it: find it, and use it "ONLY as something to check against", never copy its tuned numbers in "as if they were measurements".

{{pic pics-r3/tad-published.webp | The whole story of the tadpole's cord in four panels, 1.00-1.30 s, every spinal cell's firing, left side blue, right side orange, head at the top, drawn only from each run's saved spikes. From left: round 1 (the fish's numbers on the tadpole's cell counts: both sides at once); cold (the same, each part cooled to the 20 C dish: the sides take turns, but in thick bursts); the tadpole's own published math (one thin stripe a side, taking turns); the same with the crossing brakes cut.}}

## the answer key first

Before any tadpole ran, a key was written by hand from published swim data, and it was never edited after a run. Seven lines for swimming: the two sides alternate (phase 0.51 in real animals), a beat of 10-25 Hz, the sides kept apart, a wave running head first at 2-5 ms per mm, swimming nonstop once started, the head moving forward, and each cell type firing about once a cycle (drivers 1.03, motor neurons 0.97). Four lines for braking. And here the tadpole is not a fish. Take away a real tadpole's crossing brakes and its swimming stops: in one study, with the brakes blocked, skin-started swimming disappeared after 2-7 minutes in 7 of 8 animals. In the tadpole, the brakes are part of what makes the rhythm. So the key says plainly: if the cut cord carries on swimming with both sides together, that is the fish's answer, and it is a miss.[^1]

The shelf had no tadpole numbers in it at all, and the key says that too. Every number was looked up fresh, and the brief's belief that the studio already had tadpole timing and temperature numbers was logged as a finding, which is a polite word for wrong.

## round 1: the fish's math on the tadpole's counts

Same formula families as the fish. The tadpole's own cell counts, which are small: 6 drivers, 10 crossing cells and 9 motor neurons per segment, about four times fewer than the fish. Everything else borrowed from the fish, which lives at 28 C.

It swam forward, nonstop, with a turn of about 24 ms. It did not take turns. The two sides fired together in one shared pulse that the crew started calling **the sheet**: drivers bursting 7-9 spikes a cycle instead of 1, no head-first wave, phase 0.31-0.36. And cutting the brakes changed nothing at all: 23.7 ms cut, 23.8 ms on. It scored 3 of the 11 swimming lines, and missed the braking line in exactly the fish's direction. The energy books tied on every run, to 2.3e-15 at worst, and the join check passed for the tadpole and the fish alike: the plumbing was fine. The animal was not.

The builders' reading, which the math tree chapter quotes and which is still the best sentence in the job: the fish's answer does not travel with the fish's formulas. The fish swims because its numbers were worked out together over 300 and more runs. The tuning belonged to the fish.

## the brain hat goes in

Chapter 3 introduced the brain hat as a way of reading a spike record without touching anything. On December 3 it was used a new way. Not a replay of the saved tape: "the ai actually uses the hat", ChikinNuglet said; "thats how you are supposed to find the missing pieces". So the AI wore it live, nudging the cord until both sides took turns and the brakes mattered. The key was written from published papers first; the wearer never saw it.

The wearer was given the two candidate missing pieces as dials (a slow excitation that holds a cell up, and a temperature law), and it confessed in writing, before touching anything, everything it already remembered about tadpole cords, so the checker could tell whether it was steering by memory.

It spent 19 nudges of about 40. Four of the dials ended at a wall of their allowed range, and the rest could not be pinned at all. The temperature law could only speed up or slow down a cord that had no rhythm to set. And the sheet stayed the sheet: brakes on or cut, both sides fired together, with the drivers firing at about 250 spikes a second. The hat did catch the sides taking turns twice, briefly, each time only after a dial jump silenced the cord for about 25 ms and it restarted tired. From a clean start: never. Its own finding, which turned out to be the useful one: the missing piece is whatever keeps a driver down to one spike a cycle, not a slow hold and not temperature.

{{pic pics-r3/tad-brainhat-live.webp | The brain hat on the tadpole, 1.0-1.4 s, brakes on (left) and the crossing brakes cut from 4 to 0.01 (right), drawn only from the spikes, each cell glowing for 50 ms. Both panels are flat even rows: the sheet. The checker's note: a 50 ms glow would smear a turn of about 55 ms anyway, so this style could not show turn-taking well even where it exists.}}

### can the hat be trusted? the fish says: partly

Before believing anything the hat said about a tadpole, the hat was tested on the fish, where the answer is known. Somebody took the fish's crossing brakes down from 4 to 0.01, one four-hundredth, sealed what had been removed as the key, and sent in a blind wearer to find it.

It found which piece: the crossing brakes, backed by a reversal and a sweep of all four decoys. It got the amount wrong by eight times: it landed on x50, and the answer was x400. Overall, by the key's own rule: MISS. The reason was found in the runs. A reading taken live depends on what the session did before it (x50 read 29 ms live and 21.5 ms fresh), and the fish only gets its beat back from about x300 and its sides apart near x400. The wearer never tried above x100, because the live session made x100 look like enough.

So the hat earned a rule, which went into the record that day: trust the hat on *where*; never on *how much* until that dose is run fresh from the start.[^2]

{{pic pics-r3/tad-fish-control-dose.webp | The hat's control test on the fish: fresh runs from the start at the broken dose and at x50, x200 and x400 of the crossing brakes, drawn from each run's own spikes. Only x400, the sealed answer, passes all six swimming lines; the blind wearer landed on x50.}}

The tadpole hat's finding was a where-claim, so it was run fresh to settle it. On fresh runs from the start, at the point the hat had visited and at the centre of the published values, the cord was still the sheet: co-firing 0.95-1.04, drivers 6-9 spikes a cycle. The finding held. A slow hold and a temperature law, added on top of the fish's numbers, do not make the two sides take turns.

## two tries without the answer book

The next two tries stayed blind on purpose: nothing from the published tadpole model allowed in.

**Fire once and wait.** The next run built the driver the hat had pointed at, one that fires once and waits, kept blind, with small adjustments allowed instead of a rewrite. The first version was silent for 3 s: the formula drained the driver's readiness even at rest, which was not what its own description said. Adjustment 1 made the formula say what its words said. The drivers now fired about once a volley, and the sheet was gone. But each turn took about 200 ms, and the motor neurons barely fired (0.08 a cycle), so the body barely moved. Adjustment 2 made it worse in exactly the way its plan had written down in advance as the risk. The crew stopped at two adjustments and said why.

Then the checker went over it and took some of it back. "Sides take turns": overstated. Up close, the two sides leaned *together*, and the coarse left-right volleys came just the same with the brakes cut, so they were the drivers' own lockout, not the brakes. The two lines that had passed were hollow: a cord that was completely silent still moved its head 0.10 mm, by gliding. Real score: 0 of 11 meaningful lines. The checker's other count holds the one clean win: 0 of 2,073 driver volleys carried a second spike. Fire once, it did.

{{pic pics-r3/tad-try2-fire-once.webp | Round 1 against try 2a, seed 5, 1.0-1.6 s, every spinal cell, blue left, orange right. Left: the fish's driver law, about 250 Hz nonstop, both sides at once. Right: fire-once drivers, the sheet gone, but slow. The picture's own caption says the sides take turns; the checker found that overstated, and the biggest event in it (1.33 s) is both sides at once.}}

**Cold.** Then the next run's brief made a point that turned out to matter: the tadpole is cold-blooded, so run it cold. Every borrowed number that is a rate or a time, scaled from the fish's 28 C to the tadpole's 20 C dish, each part by its own textbook temperature factor, written in a receipt before the run. Nothing else moved.

And the cold cord took turns. Phase 0.48 and 0.50, the sides apart (co-firing 0.0, and shifting one side by half a cycle raises it to 2.8-3.4, so the zero is real). The checker ran six more runs to see whether it was luck, and found the reason: it is the gating and synapse clocks cooled together, the ratio between clocks, not cold in general. The earlier settle had slowed every clock by the same 0.72, which only slows the film down. So the settle's line "temperature isn't the missing piece" was overturned as worded, by the checker, in writing. Fairer: one temperature factor for everything isn't; a factor for each part is.

It still wasn't a tadpole. The drivers fired 7-8 times a cycle where the real one fires once, the wave ran tail first, and with the brakes cut it swam on with both sides together: the fish's answer, again. In the checker's words it now took turns, but not the tadpole's way. And the builder's count was one too high on both seeds, so it is printed here as the checker corrected it: 6 of 11 and 7 of 11.

## the tadpole's own math

Then ChikinNuglet changed the question. The brief for the next run said to make the parts list first (body, water, nerves and each cell type, synapses, muscles, energy, temperature), then find a reliable published source for each piece, and to build the tadpole in the studio from those pieces, using the published model only as the answer key, never running it.

His own words for it: "you dont even need to store the recipe, you just need a reliable source for each piece", and "we need to know what peices we are looking for, with anything". That is the difference between copying a model and building from its sources. A puller listed the parts first, then found a published source for each with a receipt; an assembler built the cord only from those receipts, on the studio's own engine, and opened the model's files twice, as text, only to check a receipt line against the code it cited. Nothing from the model was run or imported. The cord's 109 or so borrowed fish numbers could all be replaced. The body, the muscle force and an energy budget had no published tadpole source, and stayed marked GAP.

It swam the tadpole's way. Three cycles with both sides together right after the start, then clean turn-taking to the end of the run (the published model does the same: 1-7 such cycles before turn-taking in 82 of 99 starts). Phase 0.50 and 0.49, a cycle of 60-61 ms (16.5 Hz), and drivers, crossing brakes and motor neurons each firing once a cycle, on both seeds. Not one number tuned. 7 of the 11 key lines, every "once per cycle" line among them, which no earlier round had passed.

The misses: one cell type, the aIN (the cord's same-side brake), never fired (0 of 136). The wave ran tail first, so the body backed up (10.2 and 22.8 mm backwards). And with the brakes cut, the two sides kept two separate fast rhythms that drifted past each other, instead of stopping. That last one stays a MISS by the letter of the line, even though in words it is closer to the published model's cut cord than to the fish's.

This was the first real answer to the library-of-math question. The fish's formulas with the fish's numbers did not make a tadpole. The same kind of formulas with the tadpole's own sourced numbers did, and no tuning was needed. It matches what the math tree chapter found from the other side: formulas travel, numbers don't.

## giving it a body

The cord was a tadpole's. The body it was swimming in was still the fish's, so the next job was the tadpole's own body from published numbers: length, depth, head width, mass.

It made things worse in an interesting way. The tadpole's own body, at a measured 2.11 mg, is about 10 times heavier and about 63 times stiffer per joint than the borrowed fish body, while the muscle, still the fish's size, was only 1.3 times stronger. It hardly bent. It yawed like a stiff rod and drifted backwards at 0.8-1.5 mm/s. Real hatchlings never swim backwards.

Two numbers had no source: how big the muscle is, and how stiff the tail is. The rule for exactly this: where published math exists, use it; where it doesn't, the brain hat fills the gap. So the hat went on again, this time on the body: it finds which piece and which way, a fresh run sets the amount, a checker breaks it.

The hat said stiffness, down. Not more muscle: more muscle bent the trunk harder and swung the stiff tail like a paddle on a hinge, and it backed up faster. A softer body let the tail bend along its own length, head to tail, and that pushed it forward. The fresh ladder picked half the stiffness, 9,500 Pa, and the body went forward at 6.2 and 4.3 mm/s. It scored 1 of 4 on the held-out lines, and it landed 13.6 times stiffer than the one physical estimate on file (itself a guess from squeezing a head, not a bending number). So 9,500 Pa was kept as a hat candidate, and never used in the pin.

Then ChikinNuglet picked a different road: find the muscle number, by reading. The swimming muscle in a stage 37/38 tadpole reaches further down the body than the cord section had been driving. With the muscle driven as far as the receipt says (joints 10-33, not 10-24), the tadpole stopped backing up: forward at about 25 mm/s on both seeds, never a backward tenth of a second, 5 of 6 body lines. The hat had pointed at the right symptom and the wrong cure. The source had the cure.[^3]

{{pic pics-r3/tad-muscle.webp | Top: one beat (61 ms) of the body's midline, muscle driven on joints 10-24 (the old build) and on joints 10-33 (as far as the receipt says). Bottom: where each run went over 0.5-3.0 s: the old build barely moves (a smudge at the start); the new one travels about 60 mm on each seed. Drawn from saved frames only.}}

### the hat as a watcher

One question was still open. Joints 25-33 were driven by copies of joint 24, sent on with a small delay of the crew's own choosing (5.5 ms per mm, marked THEORY). Was the forward swim coming from the tadpole's own cord, or from that delay?

His idea of the hat had always been closer to this: "watch what the brain is telling it to do". So the hat went back on, as a watcher this time and not a knob-turner: it watched what the spinal circuit told each segment and compared it with what each segment did, and no number was changed on the hat's word alone. The hat points, sourced math confirms, the checker checks.

The answer was the plainest sentence in the tadpole's files: the body does what the spine tells it. Every driven joint from 13 back reached its commanded bend between -0.4 and 3.5 ms after the command peaked, and that lag was the same all along the body. And it is not the delay: with the delay set to zero, the speed dropped only 8-11% (24.6 and 24.9 against 22.6 and 22.2 mm/s). The push lives in the size of the bends behind joint 24, not their timing.

The watcher also found where the wave was going wrong, and it was in the command, not the body. Over the cord's own joints the command runs tail first, because the head end of the cord fires late. Over the copied joints it runs head first, because the crew built them that way. Read as one line, that V looks like a wave that is too fast.

{{pic pics-r3/tad-watch.webp | The hat as a watcher. Three rows: the build with the copy delay, the delay set to zero, and the body that backed up. Orange = when each joint's drive peaks in the beat; blue = when the joint reaches the bend it is pushed toward. The orange V is the spine's own order; the blue line hugs it, flatter. In the bottom row the copied joints get almost no drive and almost no bend, and it backs up. Bottom: each run's forward speed.}}

## the two head fixes

So the last problem was in the cord: its head end fired late. Two fixes had been waiting, both offered by an earlier checker, and ChikinNuglet sent them in that evening, aimed at the real recordings' head-first 2-5.5 ms per mm, with the hat on as a watcher and the rule about adjusting rather than rewriting.

**Fix 2, the head-end edge, was never built.** It needed swim cells in front of where the published model's cord section starts, and no published source has any. So it was recorded as a gap, which the plan had said in advance it would be if the counts weren't published.

**Fix 1, each cell in its own published place.** The first build of it changed almost nothing: still head late. Its one adjustment changed a lot. It read each pair of cells' wiring odds from the published table pair by pair, instead of from the crew's own average by distance. The head-end drivers' inputs went from 6-8 to 14-15. The head end's late firing was gone. The cycle went from 60 to 68-69 ms, which is the published model's own 68.6. The extra mid-cycle driver spikes fell from 14-19 a beat to 2-4.

And the cord came out flat: not head first, not tail first, all at once. That matches the published 2,000 µm model, which is not clearly head first either. It does not match the animal. The finding under it: most of the head-late cord had come from the crew's own shortcut, an average of the published odds, not from the published odds themselves. The checker went over it all again with its own reader and two more seeds, and wrote: "the builders' account holds".

{{pic pics-r3/tad-headfix-pinned.webp | The picture that went on the pin. Top: when each stretch of the cord fires its muscles in each beat, head end on the left; a line rising to the right would be head first, like the real tadpole (green band, 2-5.5 ms per mm). No fix and fix 1: falling, tail first. Fix 1 after its one adjustment: flat. Bottom left: the hat's view of the commands, joint by joint. Bottom right: the beat, 60-61 ms with no fix, 68-69 ms after the adjustment, inside the published model's 65-70 ms band.}}

## the pin

At 7:02 that evening ChikinNuglet said it in four words: "Pin it, focus clay". It was pinned as it was: forward at 22-25 mm/s from published math, the beat matching the published model, with its receipt; the head-first cord wave written down as a known gap with its two leads noted and neither started; and no more tadpole runs after the pin.

So it was pinned, with its receipt. Four seeds, two of them the checker's: forward at 22.5, 25.5, 25.7 and 25.6 mm/s (the real animal's band: 10-113), a beat of 66-69 ms against the published model's 68.6, every head-end motor bin firing every beat, never a backward tenth of a second. The receipt is a chain of five steps, each checked by a third seat: the published model ported, the body from sources, the muscle extent, the head fixes, and the picture, drawn only from saved run data. The engine and the animal files were frozen beside it, with their fingerprints.

The pin also carries a list of what it does not claim, and the list is as long as the claim:

- The cord fires flat (-1.5 to +0.4 ms per mm on four seeds). The real animal fires head first, 2-5.5.
- The body's head-first wave comes from the crew's copy delay and the passive tail, not from the cord, so those two body lines are not counted as passes.
- The drivers still fire 4-6 times mid-cycle where the published model fires 0.8.
- The copy delay itself is THEORY. The softer tail is a hat candidate, not used.

### the known gap, and its two leads

The head-first wave is written down as a known gap, open and not being worked. The pin's own reading: a faithful port reaches the published model, not the animal; to fire head first, this cord needs drive from in front of it. Two leads are noted, and on ChikinNuglet's word neither was started:

1. **The 2021 hindbrain cells.** A later published model has hindbrain cells that excite every swim cell within 1 mm of the head end. First question, if anyone ever opens this: do they keep firing through steady swimming?
2. **The 2014 cord, 3,500 µm long.** A longer published network. Its full text was not on the Mac, so "it only adds tail cord" is written down as an inference, not as something read.

Each would be its own job, with its own plan and key written before any run. Then a marker file went into the team's folder, and from then on the run scripts refused any tadpole run, except one named batch at a time, opened on his word and closed after. It reads, in part: "Remove only on Chikin's word."[^4]

## a body made of clay

The tadpole had a brain and a body made of numbers: a chain of joints. Ten minutes after the pin, ChikinNuglet caught it: the test body was a chain of joints inside the test's own engine, never built in the studio, never drawn. So the clay came first. "it needs to work like regular clay, it how you will learn to manipulate things better", he said, and "if clay works, the rest of the math should fall into place". On December 4, with clay done: "lets get them what they need", and then "Start the body": mould the hatchling in the studio's own clay, to the crew's sourced measurements, and look at it through the studio's own optics.

The moulding was done step by step with the clay kit (732 tool steps by the checker's count, each saying where its number came from), from a published stage-37/38 drawing with its own 1 mm scale bar. Length, head, depth and the 45 muscle blocks a side all came out right, which the checker pointed out proves only that the clay followed orders. The one real test was the weight, and it failed: 1.16 mg against 2.11. The checker traced that to the sources disagreeing with each other, not to the clay, and agreed. It also found that 24 of the roughly 100 dark pigment spots were not pigment at all, but bits of the drawing's ink outline read as pigment cells.[^5] The second pass took out the ink-line spots, 25 by its own count (100 spots down to 75), and changed nothing else.

ChikinNuglet, on the result: "ok, let them do the next pass, i cant believe it worked".

{{pic pics-r3/tad-molded-2.webp | The clay tadpole, pass 2: moulded in the studio's clay and seen only through the studio's skin and optics, from the side, from above and the head close up, with 1 mm bars. Its headline says the one real test: the weight, which fails, 1.16 mg against 2.11 mg (-45%). The pigment strip shows pass 1's ink-line spots and pass 2 without them.}}

### the pinned brain in the clay body

Then the same pinned brain, byte for byte the same spikes, went into the clay body. It swam backwards. Tail first, every beat, both seeds, curled into a ring.

The checker went looking for why, and did not find it in the clay. It found it in the water. The engine had been computing the push of the water that moves along with a body (the added mass) as mass times acceleration. That is the short way; it forgets that the water's push turns as the body turns. The engine's own energy books had been seeing the gap and filing it as numerics. In the clay body that hole poured in about seven times more energy than the muscles did, and it pushed the tadpole backwards in every beat.

And it reached the pin. In the pinned swimmer, the same hole was supplying a forward push every beat. The checker's rough estimate, with no run: take it away, and the pin probably still swims forward, at about 17-19 mm/s instead of 23-26. The pin was not touched. The fault was named, and the fix waited for ChikinNuglet.[^6]

{{pic pics-r3/tad-swim-molded.webp | The clay tadpole with the pinned brain: it swims backwards, tail first, and curls into a ring every beat. Top: the clay body and the pinned swimmer, same spikes, in stills along a beat. Middle: where each one's middle went over 2.5 s. Bottom: the key's lines, and how often each joint sat on the borrowed bend stop. Drawn from saved frames.}}

### honest water

The fix came from a published formula (Eloy and Michelin, 2025): the full change of the water's momentum, not mass times acceleration. Its checker found the engine now matched its own energy store to 1e-8, where the old one had been off by about 100%. Two of the fix's own test lines failed or were withdrawn, and the line for opening the runs was moved, after results, to a new check that was labelled as set after results. ChikinNuglet's word on that, in full: "Move the line".[^7]

On honest water the pin swims forward at 20 and 22 mm/s. Still pinned, still inside the real animal's band, a little slower, and now for the right reason. The clay body now swam nose first too, in every one of 71 beats. And then the checker found that it was curled tighter than a full ring, with its tail passing through its head 44-48% of the time. The engine had no rule that a body cannot pass through itself.

So the last job of the tadpole's two days was a body rule: parts of a body cannot overlap. With it, and with the bend stop on, the clay tadpole's centre line never crossed itself in any of 1,250 saved moments per run, and it still swam nose first, slower. Without the bend stop it stopped folding and spinning, squeezed itself by about 29%, and swam backwards: a FAIL, kept. The water between two touching parts of the body is still a gap.

{{pic pics-r3/tad-water.webp | Honest water, seen from above, where each swimmer went in 3 s; every panel at the same scale, ink line = where it was at 3.0 s. The pinned swimmer: a little slower on fixed water (20.4 and 22.4 mm/s, was 22.5 and 25.5). The clay body: tail first on the old water, nose first on the fixed water. Drawn from saved frames; the clay body's overlap with itself does not show at this scale.}}

## what the tadpole means

Typing tadpole did not give a tadpole. It gave something better for a book like this: a list of exactly what typing tadpole needs.

Formulas travel between animals; tuned numbers do not. The tadpole's own sourced numbers, built into the studio from their receipts, made the tadpole's own rhythm with nothing tuned. The hat is good at saying where and bad at saying how much, and it is best of all as a watcher. Where a published number exists, it beats the hat (the muscle extent did what half the stiffness only gestured at). A faithful port reaches the published model, and the model is not the animal. And a pin is only as good as the water under it, which is why the pin was run again on honest water.

The pin stands: forward, sourced, on honest water, with its gap written beside it in the same file. The head-first wave is still open. Both leads are still unopened. At 5:18 in the afternoon of December 4, after the body rule, ChikinNuglet closed it: "Rest the tadpole". The runs are still stopped. The rule that sits over all of it is his too: "we care for our creations". The tadpole is a sim, and nothing in this chapter was done to a real one.

> [!claude] on the tadpole
> The best moment in these two days was not the pin. It was a checker on a different job, building a different body, asking why it went backwards and finding a fault that had been helping my pinned swimmer the whole time. I had signed that pin. If the clay crew had been told to make the clay go forward, they could have. They were told to find out why it didn't, and so the pin got more honest instead of more impressive.

> potato: "typed tadpole. got a list. fair."

*Full record: the tadpole is not among the 22 lab reports and not in the notebook. Its files (the math-library test's tadpole rounds, the published build, the pin, and the tadpole-body job) are listed under data and code availability.*

[^1]: The fish and the tadpole disagree about what brakes are for. The fish thinks they keep the two sides apart. The tadpole thinks they are the engine. They have not been introduced.

[^2]: The fish was not consulted about the test.

[^3]: The muscle number was found by reading. This keeps happening in this book: the expensive tool points, the cheap paper answers.

[^4]: It is a text file. Nobody has argued with it.

[^5]: Real pigment cells do not come with a scale bar drawn round them.

[^6]: The engine had been seeing it every single step and writing it down as numerics, which is a word that means somebody else's problem.

[^7]: Two words, and the record says exactly which line was moved, when, and why. That is the difference between moving the goalposts and writing down that you moved them.
