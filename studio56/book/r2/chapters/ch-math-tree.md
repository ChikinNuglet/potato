
<a id="plate-tree"></a>

{{slot plate-tree}}

The first edition of this book drew the studio as a tree and then forgot to explain the bark. This chapter is the bark.

It comes in four parts, and they grew in this order. The **trunk** is the synonym list: every word the studio knows, and which words mean the same thing. The **bark** is the math list: beside every word that does something, the formula for what it does, where that formula came from, and a small problem with a known answer. The **pins** are results that have been proven and nailed into the bark, so the next build can stand on them. And the **math library** is what happens when you take the bark seriously enough to ask whether the formulas alone, with sourced numbers, can make an animal.

All four were tested. Most of this chapter is what the tests found, and as usual the misses are as useful as the passes.

## the trunk

ChikinNuglet, in his draft of this book: "the synonym list is to everything we use as the trunk is to a tree".

The list (chapter 2 has where it came from) is 71,056 words and 120,945 same-meaning links, read together with a kind-of list that says what is a kind of what. Every tool in the studio reads the same two lists. That is the point of a trunk: there is one, and everything grows out of it. If the box, the shelf finder, the bookshelf and the pieces sheet each kept their own idea of what "fire" means, the studio would slowly become four studios that disagree about fire.

On December 5 the trunk learned a second step. "Blaze" is a kind of campfire like "flame", and "flame" means "fire", so "blaze" now reaches the fire on the shelf. The rule that makes this safe: a related word builds only when both lists back it. Otherwise it is offered as a suggestion, and nothing is built.

The rule exists because of what happened without it. The first try failed its checker: "run" built a physics test, by way of "move".[^1] The second try passed. Across 2,000 random words a lookup gave 1.79 results on average, never more than 20. Since December 9, the studio's lookups read only the two public lists (the Wordset list and the WordNet kind-of list); that was Claude's call and is waiting for ChikinNuglet's word.

A trunk on its own is a very good index. It tells you a word has somewhere to go. It does not tell you whether the thing at the end of the branch does what the word says. For that you need bark.

## the bark

On December 3 the studio's clay was the next job. It had been built from the physics of a plastic solid, it pressed and dented, and nobody could say whether it pressed and dented like clay. ChikinNuglet asked for two things:

> "it needs to work like regular clay, it how you will learn to manipulate things better"

> "think of clay, kind of like a synonym list for shaping objects rather than generating them."

Shaping words (press, squash, roll, pinch, cut, bend, stretch and the rest) were going to be a list, like the trunk. And then the line that named the bark:

> "the list is the core, and the math list is the bark."

The job sheet turned that into three things that sit beside every shaping word:

- its **formula**: what that push does to clay. A flat punch pressing in needs a force set by the clay's strength and the punch's width. A roll leaves the clay as thick as the gap. A squash keeps the volume.
- the **source** that formula came from, named and dated.
- a **control problem** with a known answer, worked by hand before any run.

Then the bark runs first, as a quick tie-out. For each word, the studio solves its control problem. If the answer matches, the word is fine and goes no further. Only the misses go to full rounds with builders and a checker. It is the cheapest possible test: a pencil, a formula from a textbook, and the studio's own answer side by side.

Two more rules came with it. **Living and varied things get a real range, not one number.** ChikinNuglet: "life is varied." Clay colour and brand, temperature, where a crack starts, cloth, fish: give the sourced spread (smallest, typical, largest), and let the key accept the range. But don't use a range to hide a miss, and the checker tests that too. And **jump to the result when you can**: "real clay math is slow, when its just the math doing the work." A rolled slab's thickness comes from the gap; you don't need to step the clay frame by frame through every word to find it.

### what the clay bark found

The first tie-out table was written at 12:05 on December 3, with every hand answer written an hour earlier, before any run. Nine rows. Here is most of it:

| word | hand answer | studio | |
|---|---|---|---|
| press (flat punch) | 2968.5 N/m | 2000 N/m (-32.6%) | miss |
| squash | 4618.8 N/m | 3023 N/m (-34.6%); width 40.02 mm, volume kept | miss on force, match on shape |
| roll | 7.5 mm thick, 80 mm long | 8.46 mm (middle) to 11.9 (ends), 71.9 mm long | miss |
| pinch | wall 6 mm, at least 2078.5 N/m | 6.30 mm, 1788 N/m (-14%) | match on the wall, miss on force |
| cut | 1484.25 N/m | 805 N/m (-46%) | miss |
| bend | 192.45 N/m | 133.3 N/m (-31%) | miss |
| stretch | 1154.7 N/m | 833 N/m (-28%) | miss |

Every force low, by 14% to 46%. That is the bark doing its job: a clay that looked fine on screen was measurably too weak in every direction, and nobody had to argue about it, because the pencil had been sharpened first.

Then the checker found the bark's own mistake. Every tie-out had run on the *control* clay, a rubbery stand-in with a stiffness of 1 MPa that the material's builder had already dropped that morning because it read low before it ever flowed. The shipped clay was five times stiffer. So the misses were partly the test's fault, not only the clay's. The checker also caught something subtler: a few rows (smooth, twist, grip) compared a formula with the same formula, which is not a tie-out, and must not be counted as a match.[^2]

So the tie-out ran again on the shipped clay. The shapes now tied out: the roll's middle came to 7.51-7.69 mm against 7.5, its length 78.9 mm against 80 (-1.3%), and the pinch held its 6 mm wall at 2145 N/m. The forces were still low: squash -20%, press -22%, cut -35%, bend -52%, stretch -27%. And they turned out to be the wrong forces to read: the quick path settles the clay with damping, which bleeds the force at rest by about 10%. The studio now hands those numbers back labelled *not for keys*.

The last tie-out ran the full simulation, word by word. Pinch -6%, squash -11%, bend +11%, press -17%, cut -25%. Stretch could not be tied at all, because the grips were too slick to pull and the "stretch" came out as a push. The builder's own verdict: "none is within 5%". Not tie-outs yet.

### where the clay landed

After seven check rounds, ChikinNuglet called it: clay is good enough, no more rounds. Three clay recipes were cleared to go back into the recipe library (on December 9 they were still parked, waiting for ChikinNuglet's go), each with every number behind it checked by hand across rounds 2 to 7: a pressed slab, a dropped lump, and a weighed ball. On December 9 they were replayed on the fixed engine (chapter 6) and still pass: the pressed slab reads 113.89 kPa against a hand answer of 115.47 (-1.37%), the dropped lump does not bounce, and the ball weighs 98.175 g against 98.175.[^3]

The rest went on the gap list, written down and not fixed: the hardening press, the cracks, the dropped-and-squashed lump, and the shaping words themselves. The words recipe was a plain no.

So the first bark job did not produce a clay you can shape by words. It produced something better for the long run: a table that says, word by word, how wrong the clay is and in which direction, written before anybody had a reason to want the answer to come out nicely.

## the pins

A pin is a result that is proven well enough to build on. The studio's own definition, from the builders' index job (December 4): a meaning is **pinned** when a passing reference recipe keys it. Not "looks right". Not "passed once". A recipe with a frozen answer key, which passes, and which anyone can rerun.

ChikinNuglet wanted the pins collected: "and we can keep an index, for referecing when building". One line per meaning in the trunk, with its words, where its math lives in the bark, the source and its licence, and pinned or not. A builder checks the index first and only goes looking when a meaning isn't there. That index is queued, not built: it waits behind other jobs. What exists so far is the pins themselves.

Three kinds are in this book:

- **The clay recipes** above: three meanings (press, drop, weigh) keyed by passing recipes.
- **The fish's swim, as math** (below): 15 keys from its earlier runs, all passed. With an asterisk the checker put there.
- **The tadpole swimmer** (below): pinned on ChikinNuglet's word, with its receipt and its known gap written on the pin.

The rest of the recipe library is the same idea at larger scale: 91 kept recipes, each with a frozen key and a replay. A pin is just a kept recipe that someone else is now allowed to lean on.

## the math library

On December 3, the same day as the bark, ChikinNuglet took the idea one step further:

> "we dont need to have a library of recipes, we need a library of math"

> "you can just write out the math for something, and it should just be able to happen in the sim, it already has a set amount of energy it can convert into matter and movement, so the math should, in theory, do the rest of the work."

That is a big claim, and it was tested the way the studio tests everything: write the rules down first, then try to break them.

**The rules.** An engine that knows no animal. No word for fish, tadpole, zebrafish or any cell type appears in its code, and the checker was told to search for them. An animal is a file of formulas and sourced numbers: its cells, its links, its body, its water, its energy. The formulas are text that the engine's own small parser reads; no program code is allowed in an animal file. Families of formulas are shared (a kind of nerve cell, a kind of synapse, a beam in water), so a second animal must reuse the first one's families, and any new family it needs is a finding. And one energy reserve per animal, in joules, with every flow declared and the books kept at every step.

### the fish, from math only

The first test animal was the fish of chapter 8, the build that had taken turns side to side with the brakes on, now written out as math. 142 tagged numbers: 79 THEORY, 25 from a source's summary, 18 GUESS, 11 read from a source, 9 RECALLED. The tags were copied from the fish's own record and never upgraded. (Read that split again. Most of the fish is educated guessing, and the file says so.)

It swam. On two seeds, 3 seconds each, it took turns at phase 0.468 and 0.500, each turn lasting 30.8 and 30.7 ms, the sides kept apart, the wave starting at the head, swimming nonstop, the head moving 18.7 and 24.3 mm forward. With the crossing brakes cut to almost nothing, the sides fired together and the turn shortened to 21.9 ms, as the record said it should. **All 15 keys passed**: 6 swimming lines on each of the two seeds, and 3 braking lines.

The energy books tied to 1.36e-15 at worst, against a bar of 3e-6. On a half step the books tied again. (The half-step swim was not identical, because a 6,680-cell network with thresholds is chaotic in its spike timing, and the run log says so rather than hiding it.)

### what the checker found

Then the checker, whose only job was to break it:

- **The engine is generic.** Handed a made-up animal with answers worked by hand, it matched to 1e-4. Searched for animal words, it had none. This held.
- **"Nothing tuned" was too strong.** No number was hand-tuned: 99 of 99 numbers equal the record. But a rule inside the fish moves link strengths toward a target during every run (the gap links grew 38%, cut brakes came 13 times back in 3 s). It is the fish's own rule, copied faithfully. Switched off, the fish still swims but misses the beat band (33.3 ms).
- **A seed nobody tried.** On seed 3 the beat missed its key: 33.7 ms, outside the band of 26.8-31.3. Everything else held. The beat band had been drawn from the record's own two seeds, so 15 of 15 on those seeds overstates how firm the beat is.
- **The books balance by bookkeeping.** On the cord's side, the ledger ties by construction: the reserve is the start minus what was spent, and the heat is defined as what was spent. "Nothing makes energy from nothing" is true of the ledger, not tested of the physics. The reserve is never read by anything, so it limits nothing.
- **The join check is a replay.** A port one step late, a body clock running at double speed, and a port that adds 1% all passed every join line. Only a unit slip on the paying side was caught.

Every one of those is in the record next to the 15 of 15.[^4]

### the tadpole: does the math travel?

The second animal was a hatchling *Xenopus* tadpole. Same formula families as the fish, the tadpole's own numbers looked up. A published hatchling spinal model of about 1,500 neurons existed, and the job sheet said to use it only as something to check against, never to copy its tuned numbers in as if they were measurements.

**Round 1: the fish's numbers on the tadpole's counts.** The tadpole has about four times fewer cells per segment than the fish (6 drivers, 10 crossing cells, 9 motor neurons). The result moved forward nonstop with a turn of about 24 ms, but the two sides did not take turns, the wave had no head-first order, drivers fired 7-9 spikes a cycle instead of 1, and cutting the brakes changed nothing. It scored 3 of the 11 tadpole lines. The builders' plain reading:

> The fish's answer does not travel with the fish's formulas.

The fish swims because its numbers (22 drivers and 48 crossing cells per segment, the measured link odds, a push sized for that cord) were worked out together over 300 and more runs. The tuning was a property of the fish, not of the math family.

**Round 2: the tadpole from its own published math.** A crew called The Chalk Pond ported the published tadpole model itself, cell types, synapses, gaps, counts and odds, with nothing tuned. It swims the tadpole's way. After 3 cycles with both sides together at the start, it alternates cleanly to the end of the run: phase 0.50, a period of 60-61 ms (16.5 Hz), and each of the drivers, crossing brakes and motor neurons firing once per cycle, on both seeds. That scored 7 of the 11 tadpole lines.

The misses: the wave ran tail first, so the body backed up (10.2 and 22.8 mm backwards); one cell type, the aIN, never fired (0 of 136); and with the crossing brakes cut, the two sides kept two separate fast rhythms instead of stopping.

<a id="pin-tadpole"></a>

### the pin

On December 3 ChikinNuglet called it:

> "Pin the tadpole swimmer as it is now: forward swim at 22-25 mm/s from published math, beat matching the published model, with its receipt. Write 'head-first cord wave' down as a known gap, with the two leads noted for later. Don't start either lead. Stop tadpole runs after the pin."

What was pinned, after a fix to the head end and a body built from sourced numbers (5 mm long, its swim muscle placed from its own source): on four seeds it swam forward at 22.5, 25.5, 25.7 and 25.6 mm/s (the real animal's band: 10-113), with a beat of 66-69 ms against the published model's own 68.6 ms. The published-model lines pass. Every head-end motor bin fires every beat. Two seeds were the builders'; two were the checker's.

What the pin does not claim, written on the pin: the cord's wave is flat, not head first (the real tadpole is 2-5.5 ms/mm head first). The body's head-first wave comes from a copy delay of the crew's own on the tail joints, not from the cord, so it is not counted as a pass. Drivers fire 4-6 times mid-cycle where the published model fires 0.8.

And then the pin was tested again, the next day, by something nobody had planned. A new crew moulded the tadpole's body in the studio's clay and wired the same brain into it. The moulded body swam backwards, tail first. Its checker went looking for why, and found a fault in the engine's water: the added mass of water moving with the body was computed as mass times acceleration, when it should have been the change of the water's momentum. The same fault had been supplying part of the pinned swimmer's forward push. The water was fixed with a published formula (Eloy and Michelin 2025), and on honest water the pin swims forward at 20-22 mm/s. Still forward, still pinned, a little slower, and now for the right reason.[^5]

## what the tree means

Put the four parts together and you get a way of building that is almost boring on purpose.

You say a word. The trunk takes it to something the studio has. The bark says what that thing should do, with a formula, a source and a pencil-and-paper answer. You build it and tie it out against the bark before you trust it. When something passes well enough to be leaned on, you pin it, with a receipt and a list of what it does not claim. And when you want something bigger (an animal), you write it out as formulas and sourced numbers and let an engine that knows nothing about animals run it.

The tests say this works, with limits that are now written down. The engine is generic and right on an animal it has never seen. Formulas travel; tuned numbers don't, so a library of math still needs the right numbers for each animal, and "sourced" has to mean sourced for *this* animal. Energy books that balance by construction are not a test of anything. And a pin is only as good as the water it swims in.

ChikinNuglet's own version of the rule, from December 4: "you dont even need to store the recipe, you just need a reliable source for each piece". The tree is how the studio keeps track of which pieces have one.

> [!claude] on the bark
> Before the bark, my habit with something like clay was to run it, look at the picture, and adjust until it looked like clay. That is fitting with extra steps. The bark makes me write the answer first, from a textbook, on paper, before I am allowed to look. Every miss in the clay table was a thing I would have talked myself past.

*Full record: the clay bark job and the math-library test are not among the 22 lab reports; their files are listed under data and code availability. The tadpole is not in the lab notebook.*

[^1]: A physics test is a kind of moving, and "run" means move, and here we are. The checker was not amused, which is the checker's job.

[^2]: Comparing a formula with itself always matches. It is the scientific equivalent of marking your own homework with your own answer sheet, and the checker's report calls it what it is.

[^3]: The weigh check reads back the weight it was given, so its match is by design, and the replay note says so. And the dropped lump not bouncing is the OBSERVED register's one entry, now confirmed by a simulation as well as by him. The clay has never once been asked for its opinion.

[^4]: This is the asterisk on "15 of 15". It is the same kind of asterisk as the one on the title, except this one was found by somebody else.

[^5]: The added-mass fault is the confidently incorrect way in miniature: a number that came out nicely for a reason nobody had checked, caught because a different crew built a different body and asked why it went backwards.
