# Studio 56

## what it does

Studio 56 makes things from real pieces with real numbers. Nothing in it is painted to look right or drawn by an image model. A thing is built from the studio's own parts, and then the physics decides what it does.

The parts:

- **The shelf of materials.** 70 materials, each with its real weight and, where known, how stiff and strong it is: pine, brick, steel, glass, cotton, paper, copper and the rest. Say what a thing is made of and it gets that material's numbers. (The materials report later in this book counted 68 on November 28.)
- **Light.** 58 entries for how a surface looks under light: its colour, how shiny, how it bends light. And the elements: 118 of them, one table for every number.
- **The laws.** What heat, water, wind, fire, light, breaking, electricity and curved space do to a thing.
- **The physics engine.** It moves things. The same moment always gives the same picture, so any second can be checked again.
- **Sound.** Made from the same physics: a struck bar rings in its own modes, a spark pushes the air. No recordings.
- **The bake.** Light worked out bounce by bounce from each lamp, so a room is lit by its own lamps.
- **The pen.** A dip pen on the studio's own paper. The plates in this book are drawn with it, stroke by stroke.
- **The synonym list.** The trunk every tool branches off: 71,056 words and 120,945 same-meaning links, read together with a kind-of list. A word you use finds the tool that can make the thing. A related word only builds when both lists agree. Since December 9 the studio's lookups read only these two public lists.
- **The recipes.** Written instructions for things, from a material to a chair, each with a test and an answer key. Of 149 public recipes, 91 are kept, 46 are parked with what the studio is missing written down, 10 are paused after running out of rounds, and 2 were built by crews instead. The hardest joints are proven in a smaller joint library: 16 recipes, each judged on a whole sweep of time steps.

## how it's used

You ask for a thing in words, in one box on the studio's laptop. Type a word and press Build. The word climbs the synonym list until it reaches something that can make it: a piece on the shelf, a recipe, or a plan on the bookshelf of old books. If nothing can, the box says so ("zorbleflax": no builder) and offers the nearest words it has, if any, never a stand-in. The miss is written down as a gap.

A job starts with a **studio check**: where are we, what is every piece made of, what is on the shelf, and what is missing. Then the thing is built from the shelf. Then it is tested against the real world: a published number, a measured run, a known answer.

Good things come in threes (ChikinNuglet). Every build or test runs as **three**, never one agent alone. Two build it and run it. The third is the **checker**, and its only job is to break the other two: check every number against a real source, look for hidden pins or held points faking the result, rerun at different time steps to see if the answer changes, and say plainly pass or fail. A build with no checker is not finished. Why: a seated teddy was built by one agent alone. No seams broke, but a check found that the top point of every part never moved from where it started, so it hung from hidden pins; that the results changed with the step size; that the velvet sank 1 cm through the floor; and that the stitch counts did not match real ones.

In practice: on December 5 and 6 four missing pieces (a gate latch, a mortar bond, a limp rope, nails that share a load) each got two builders and a checker. All four passed, and every checker found something first. The latch checker slammed the gate and the bar bent only at fine time steps. The nails checker found a block thrown forward with energy from nowhere. The mortar checker fooled the loader with a bed a metre thick. The swing checker found that at the test's widest angle the rope goes slack. The crews also found faults in the shared physics engine. Fixes for them were checked and applied on December 8, and a new reading went into the recipe library on December 9 to guard one of them. The next part, *the studio now*, has the numbers.

When a piece is missing, the first move is to look it up: a reliable free source (a handbook, a standard, an open paper) and a receipt kept with it: the source, its edition, the table, the numbers used and the licence. A gap is logged only when no source exists, and the log says where the crew looked. ChikinNuglet: "you just need a reliable source for each piece".

Every number carries a label:

- **SOURCED**: from a published source, named.
- **OBSERVED**: something ChikinNuglet saw himself, from a short register (one entry so far: modelling clay does not bounce).
- **RECALLED**: from memory, not yet checked.
- **GUESS**: a reasoned guess.
- **FITTED**: tuned to match a measurement.
- **OURS**: a design choice.

Gaps get logged, not hidden. The reports in this book say what failed as plainly as what worked.

Anyone can use the studio's starter through the free Claude plugin. Its report is in this book: *Studio 56 as a free Claude plugin*. A slim edition passed the same 9 self-tests on a Mac, on Windows and on Linux (*the studio now*).

## not an animation studio, not a normal simulation

**An animation studio** draws or keys what you see. An artist decides the motion. Here nothing is keyed. You set up the pieces and the physics, and whatever happens is the picture.

- The neon sign on the front door breaks because the fall brings 9.81 J and the glass can take 0.0069 J (its strength, 45 MPa, is on the shelf).
- The fish swims because its spinal cord fires, cell by cell. Nobody animates the swim.
- The pot on the stove boils from its burner: 1500 W into 2 litres, by the heat law.
- The plates are drawn stroke by stroke by the pen, from the runs' saved files.

The plugin says it in two lines: "Don't animate it. Build it." / "Give it the physics. Watch what happens."

**A normal simulation** usually models one thing for one question, often with tuned numbers and no look. Here everything shares one shelf. The same numbers feed the weight, the sound, the physics and the look. The brass bell is one row of the shelf: its density gives its 2.10 kg, its stiffness gives its ring, and the brass optics give its colour.

- Every number says where it came from: sourced, observed, recalled, guess, fitted or ours.
- Each job starts with a studio check, and the result is compared with the real world.
- The misses are kept: the fish's beat is about three times too slow, and the memory chip's second test failed.
- The same moment always gives the same picture, so a run can be replayed exactly.

The limit, said plainly: in most single areas it is simpler than a research simulation. What is different is that it is all one connected studio, checked against the real world, and honest about what it doesn't know.

**The centre of it: you can go inside.** The studio doesn't only make the body of a fish. You can go inside it, light it up, see what is working and what isn't, rewire it, and go in again.

{{loop}}

One trip round the loop, from the fish report. The lead build, SR, takes turns side to side on all 8 seeds, but each turn lasts 47.83 ms; a real larva's lasts 11-19 ms. So pieces were changed or taken out, one at a time, and the beat measured again each time:

- **HS**, the hindbrain's push doubled: 42.21 ms, but the long glides survived on only 1 seed of 8.
- **X1**, the self-tiring hindbrain recipe taken out: 31.1 ms, and no glides at all.
- **X0**, every bouts piece taken out: 27.32 ms, swimming nonstop.

Still too slow. The loop showed where the time goes, and that the beat and the bouts share one knob. It goes round again.

A few research projects model a whole small animal's body and nerves together; the best known is OpenWorm, for a worm. What is unusual here is doing it with the same general studio that also makes the light, the sound and the materials, on one laptop, fast enough to go round the loop many times in a day.

This was built by one person and AI crews on an old laptop. In the hands of people who do this for a living, with real measurements and real machines, the same approach could go much further.

## the two plates

The first plate draws the studio as a tree: the synonym list as the trunk, the tools as branches, words coming in at the roots. The second shows how to wear the brain hat, a way of reading a creature's recorded spikes as rows of lamps. Its strip is drawn from example spikes, made up for the drawing, and the sheet says so.
