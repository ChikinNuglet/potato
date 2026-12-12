# the studio now (December 9)

The pages on what Studio 56 does (the chapter called *Studio 56*) were first written on November 28 and brought up to date on December 9; the lab's reports and notebook later in the book are as written by November 29 (the power room's report carries a December 2 correction). This part says what changed by December 9: the numbers the runs gave, and what failed on the way. It was first written on December 6 and has been carried forward since; where a paragraph says "when this page was written", that was December 6.

## the four gaps, closed

On December 5 four things were parked because the studio could not build them. ChikinNuglet asked for all four: "we can fudge the mechanical stuff, but it should work correctly". Each got two builders and a checker whose only job was to break it. Every answer key was worked out by hand and frozen before the first run.

**The latch.** There was no latch, so the gate was parked. The latch crew built a drop-bar latch that falls into its notch under its own weight, and a test that swings a gate shut with one push. It latched at 0.589 m/s against a hand key of 0.593 (-0.56%). Pulled open, it let go at 3,623.9 N against 3,619.6 N (after the slam fix below, 3,694 N, +2.06%, the excess being lag that grows with pull speed).

{{pic now/latch.png | The latch run: a pine gate pushed shut from 30 degrees, the bar dropping into the notch. Every outline is a body from the run, except the keeper's ramp, which is the latch's own drawn shape.}}

The checker reworked all nine of the latch's limits by hand and matched every one. Then it slammed the gate. At fine time steps the bar bent: the latch read the stop as a force divided by the step. The crew fixed the latch, and then the hinge let go for the same reason. Fixing the hinge broke an older hinge test, so that fix came back out and became a new gap.

**The mortar.** There was no mortar joint. The mortar crew built a bond that holds in shear, tension and crushing, its numbers from two free sources (FEMA 356, public domain, and a CC BY lab paper). The test: three bricks, the middle one pushed down until a bed shears. Key by hand 8,340.4 N; read 8,246.3 N (-1.13%).

{{pic now/mortar.png | Mortar triplet, round 7: at rest, the moment the right bed breaks, and 0.15 s later. Friction after the break is not claimed.}}

It took seven rounds. The beds peeled, the pads tipped, and one run blew up after the break with 10,481 J of energy from nowhere. Each time the rig or the model was changed, never the key. The checker caught a friction number filed as sliding when it was the bonded value, showed that broken beds lost their grip (that claim is now marked untested), and fooled the loader with a bed one metre thick (now refused).

**The limp rope and the swing.** The studio's rope could push and hold a bend. The swing crew made a rope that only pulls, and a test that cuts a weight loose and counts its swings off the bodies. 20 kg on 2 m of limp hemp, let go at 20 degrees: key 2.92015 s by hand (OpenStax, CC BY-NC-SA 4.0), read 2.920256 s (+0.004%).

{{pic now/swing.png | 20 kg on 2 m of limp hemp rope. One swing lasts 2.920 s.}}

The checker wrote its own key and got the same number. A 1 m rope read +0.008%. At 60 degrees the rope's ends went slack, so the test's top angle is too wide. It also confirmed the builder's catch on the licence: the job sheet had said CC BY. The old rope stayed bit-identical: 112 of 112 recipes after the first edit, 14 of 14 after the last.

**The nail group.** Four nails in one board did not share a load, so the roof truss was parked. The nails crew gave each nail a slip stiffness from the USDA Wood Handbook (1,202.9 N/mm for an 8d nail in pine) and a yield line. Key 4,256.3 N. The first proof failed (3,937-4,040 N). After fixes it read 4,195-4,246 N, each nail carrying 25%.

{{pic now/nail-group-4.png | Four nails pulled sideways share the load, 25% each. Drawn before the checker's fix, so it shows the share, not the yield; its "948 N" label was typed in, not read from the run.}}

The checker found that at yield the damping threw the block forward, energy from nowhere the proof had missed. It fixed that in one line: -0.04% to -0.77% after.

## the new gaps they found

- **A hinge on a slammed gate.** The hinge judges its screws over one time step, so a hard stop reads as a huge force at fine steps.
- **A blind frame after a weld breaks.** Contacts are found once a frame. A piece freed mid-frame cannot touch anything until the next one. The mortar's middle brick fell 13 mm unseen into its pads and was fired out sideways.
- **A light part under a heavy one loses its sliding grip.** A 2.72 kg brick under a 251 kg slab slid at 64%, 50% and 82% of the friction it should have, depending on the step.
- **Rotated parts.** A sloped truss needs parts that can start turned. Not built.

ChikinNuglet said to apply the two engine fixes. When this page was written (December 6, morning) both were being built in copies of the engine, not the live one. The blind-frame fix looks again after a break; on the mortar tests its energy ledger came back clean on every row, where the worst had been 1,396,684.7 J from nowhere. After the catch one brick still hops 17 mm; the ledger calls that energy paid, and the checker is to look at it. By late morning the grip fix had a final version in its copy: the light brick now slides at 94-95% of the friction it should have at fine steps (it was 50% and 82%), but still 67% at the coarsest. Its builder also found why a light part can be fired forward after a slip: it is pulled back to where the frame began. That needs its own design; it is written down, not fixed. Neither fix had been checked or applied by then. What happened next is in *the engine fixes, applied*, below.

## the engine fixes, applied

The first checker on the two fixes went silent when the session dropped. A second picked up from its files and ran most of the checks, but its last run was stopped when ChikinNuglet put local runs on hold, so it gave no verdict. A third read every log and failed them: once a weld had broken, the two freed pieces still counted as joined, and that pair gripped at 1.45 times the friction it should have. ChikinNuglet said hold, so nothing went live.

On December 8 the engine was fixed in three steps. Each step had two builders and a checker, and went live only after a PASS.

- **Fix 3: a broken weld stops holding its pair.** With the two December 6 fixes, the live engine got one more line: once a weld breaks, that pair is no longer counted as joined. The checker's test pair read 1.47 times the friction before and 1.00 after. On a two-brick welded test at the finest step, the energy from nowhere fell from 195.9 J on the old engine to 7.5 J. Applied December 8, 05:35.
- **Fix 4: a nail that has pulled out stops holding.** After a nail came out, the two boards still gripped at 1.56 times the friction. After the fix they read 0.96, against 0.94 for two boards that were never nailed. A pair held by two joints stays joined until the last one lets go. It costs about 5% more time on the crate recipe. Applied December 8, 08:22.
- **Fix 5: a broken rope, tie, bearing or spring stops holding.** A broken coil spring's plates gripped at 1.60 times the friction; after the fix, 1.006, against 1.000 for a pair that was never joined. Applied December 8, 12:56.

Together, the two December 6 fixes flipped no pass or fail among the 143 recipes that run the same path, and moved none by more than 0.9%. Fixes 3, 4 and 5 each left all 143 unchanged, and the twelve runs of the December 5 gaps came out identical. Each time, the live engine was proven the same as the checked copy by hash, with a backup kept.

What it did not fix: at the coarsest step the light brick still slides at 67% of the friction it should have. The forward kick after a slip is still there. Those stay in the list at the end.

## grip after release

The checker on fix 5 also tried a guard for the library: a nail scene that should fail on the old engine and pass on the fixed one. It failed on both. It read the peak press, and a heavy slab still moving carries its own momentum into that peak. So nothing went in.

On December 9 (ChikinNuglet: "Add it") the library got a new reading. Once a joint lets go, it adds up how hard the two freed parts grip each other, frame by frame, and compares that with the most static friction allows: the friction number times the push between them. The law is one line, f ≤ μs N (OpenStax *University Physics* Volume 1, section 6.2, equation 6.1). The friction number for pine on pine, 0.40, comes from the shelf. The reading only reads. It is switched on only when a recipe asks for it, and the world comes out bit-identical with it on or off. All 15 library recipes came out the same with it.

The guard built on it, *nail let go, then the bare boards grip*: a 99 kg steel slab rests on a 6 mm pine plate nailed to a board, and a spring pulls the plate sideways until the nail lets go. The nail's hand key, 648 N, is from Eurocode 5's nail formula. The guard passes at 1.10 or under.

- **The fixed engine** passes every row of the sweep: its grip after the let-go reads 0.577 to 0.990.
- **The old engine**, with fixes 4 and 5 undone, fails on three rows: 1.336, 1.143 and 1.456. It fails only on this reading; every other number matched the fixed engine.
- **What it cannot see.** At 30 frames a second both engines read under the limit (the old one 0.958), and a longer window after the let-go does not help. The old engine also slips past two other rows (1.023 and 0.877). The guard works only as a whole sweep: one run at the lowest setting cannot see the fault. It guards fix 4 only; nothing in the scene can reach fixes 3 or 5. The catch depends on the scene: a small change to the pulling spring's stiffness moved which rows catch it.

The checker passed the reading and failed the guard, on three labels that still quoted an earlier round's numbers. They were rewritten; its re-check then found one more of its own, which was replaced with its exact sentence. The reading went live, and the guard went in as the library's 16th recipe.

## the bolt

A bolt joint was built from both sides, wood and steel. Two oak boards bolted in double shear held 8,697-8,790 N against a hand key of 8,690.7 N. An M8 bolt reached its ISO 898-1 proof load at 21,200-21,202 N against 21,200, at fine steps only; coarser steps never reach it. The single-shear control failed on its rig (no clamp for a wooden bench part; the upright bolt fell for a whole frame and blew apart) and was left as a fail. 22 older recipes stayed bit-identical. The bolt's own checker never ran; on December 9 there is still no bolt check. Its two recipes sit in the joint library, and every engine and library regression since has run them and found them unchanged.

## the recipe library

149 public recipes, from materials to chairs: 91 kept, 46 parked, 10 paused, 2 built by crews instead. A recipe is parked when a checker confirms it stopped on something the studio lacks. It keeps a note of what is missing and goes back once a crew builds it. After the four gaps, the gate (on latching only), the swing, two mortar recipes and one roof truss are ready to go back once rewritten. The brick wall is not. None has been rewritten yet. Three clay recipes were replayed on the fixed engine on December 9 and still pass: a pressed slab reads 113.89 kPa against 115.47 (-1.37%, as on December 4), a dropped lump does not bounce, and a ball weighs 98.175 g against 98.175. They stay parked until ChikinNuglet says.

The rule since December 4: when a piece is missing, look up a reliable free source first and keep a receipt (source, edition, table, numbers, licence). A gap is logged only when no source exists, saying where the crew looked. ChikinNuglet: "you dont even need to store the recipe, you just need a reliable source for each piece".

## the one box

One text box and a Build button, offline on the laptop. Type a word. The box looks through the recipes, the shelf and the bookshelf of old plans, builds what answers, or says plainly that nothing does. It never draws a stand-in.

- "rustic chair": the chair recipe, 9 parts, built by the studio's own loader. You can drag it round.
- "house": three house plans from a 1900 book on the bookshelf, public domain.
- "dwelling": on December 5, "nothing builds 'dwelling' directly", with a "build house?" button. Since December 9 it builds one plan from a 1923 book on the bookshelf, *The Construction of the Small House*, public domain, and no longer offers the house plans.
- "bridge": on December 5, nothing, with "house?" and "span?" offered as nearby words, not built. Since December 9 it builds a bridge plan from the studio's own blueprint book, tagged "Mac only".
- "glorp": nothing.

{{pic now/box-chair.png | The box's preview of the chair recipe, turned by a drag. Colours are a key to the materials, not the look.}}

The box's checker failed it in four of its six rounds, twice on honesty: a false check mark, and loose relatives building the wrong things.

## the word trunk

Every tool reads the same synonym list (71,056 words, 120,945 same-meaning links) and a kind-of list. On December 5 it learned a second step: "blaze" is a kind of campfire like "flame", and "flame" means "fire", so "blaze" now reaches the fire on the shelf. A related word builds only when both lists back it; otherwise it is a suggestion. The first try failed its checker ("run" built a physics test through "move"); the second passed. Across 2,000 random words a lookup gave 1.79 results on average, never more than 20.

{{pic now/box-blaze.png | "blaze" typed into the box: it lands on the shelf's fire, through a path both lists back.}}

## the math library

ChikinNuglet: "you can just write out the math for something, and it should just be able to happen in the sim". So the studio has an engine that knows no animal; an animal is a file of formulas and sourced numbers. The aquarium fish was written out this way, 142 tagged numbers. It swam, sides taking turns, 18.7-24.3 mm forward, and passed all 15 keys set from its earlier runs. The checker gave the engine a made-up animal with answers worked by hand: matched to 1e-4. It also found a rule that moves link strengths during a run. It is the fish's own rule, copied faithfully, but "nothing tuned" was too strong. On a seed nobody had tried, the beat missed its key (33.7 ms), and the energy books turned out to balance by bookkeeping, not by testing the physics.

{{pic now/fish-math.png | The fish from math only: spine firing, left in blue and right in orange, with the body from the run's own frames.}}

## costumes

Every agent who works here picks a costume. Since December 5 the studio makes them itself, from a pattern book that grows with every outfit. ChikinNuglet: "eventually i think we can plop an agent in, and it gets a costume offline, nobody needs to do anything". On December 6 the studio-built folder held 1,448 finished renders. The misses are logged: no dyes on the shelf, so a plum smock comes out cotton-coloured; no knit; a patchwork coat came out one colour. Since December 7 the dresser runs on its own every 30 minutes: when a new agent is named, the studio dresses it. It skips a turn when the laptop is busy. On the evening of December 9 it held more than 1,500, and the count grows as new agents are dressed.

{{pic now/costume-1.png | Daylight asked for a hazard-striped hard hat, a brass feeler gauge and a small torch. The hard hat came through; the stripes, gauge and torch did not show.}}

{{pic now/costume-2.png | Bowline asked for a hemp rope bandolier with a brass weight like a medal. The studio gave a coat and a brass medal on a cord: close, not exact.}}

## the fish, since November 28

The fish report in this book stops at step 313. One more step ran on November 30. ChikinNuglet: "Replace the driver clock with two halves, left and right, joined by crossing brakes: when one side fires it holds the other side back, then they swap. No outside rhythm."

Nothing new was built: every piece was already in the cord. The clock, the left-then-right timing and the self-tiring hindbrain cells were all switched off. The hindbrain push stayed, steady and the same on both sides. It took turns on its own: about 30 ms a turn (30.5 and 31.3 ms on two seeds), phase 0.50-0.51, the wave head first on 4 of 4 sides. The prediction had been 50-90 ms; it was faster. With the brakes cut, both halves fired together. So the brakes are what make it take turns. The log's reading, not yet tested: the beat itself comes from the drivers' own firing and tiring. It swims nonstop, with no glides, and a real larva's turn is still 11-19 ms.

{{pic now/fish-brakes.png | The cord with no clock, 2.00-2.25 s. Left: brakes on, the two sides take turns. Right: brakes cut, both sides fire at once. Blue = left, orange = right, head at top.}}

## the slim plugin

The full workshop edition of the plugin is about 7,870 KiB of text. The plugin directory was thought to refuse anything over 500 KiB, a limit the decision log later found is not in the official checklist. The synonym list alone is 2,510 KiB. So on December 9 a slim edition was built: 443.8 KiB of text in 57 files. It carries the physics engine (all but the big rigid solver), a core shelf of materials and parts, the starter, the handbook, the tools that find and add things, 109 catalog entries, and a cut word list that keeps only words that reach something in the box. It leaves out three.js, the bookshelf, the rest of the shelf, the full word list, and anything about the fish's brain, the creatures or Potato. Those stay in the full workshop copy.

It checks itself with 9 tests: the 45 files it records match their hashes; the engine's fingerprint; the clay control (a 25.8 mm dent, 62.9 mm kept); "hammer" finds the hammer; "gum" reaches the glue through the synonym list; "sofa" says it is only in the full edition; the starter runs in a folder with a space in its name; the add tool finds its own shelf; a blueprint writes its files.

- **Windows x64 and Linux x64:** 9 of 9, with the same hashes as the Mac (engine 21ea64b2, world fe56c899 / ba2894d2 / c2f0e81b, clay 948c2b4f).
- **The miss before that** was the test's own: its fingerprint was driven by the computer's sine function, which rounds differently on the Mac's chip than on the others. The engine was the same on all three. The test now uses the engine's own sine.
- **The Mac, tonight (December 9, 17:47):** 9 of 9 again, in 19.0 s.

The slim box cannot carry the recipe library. The recipe tool needs the rigid solver and the parts that break, touch and sew: 737 KiB even trimmed. The box would be about 920 KiB. Where it goes instead (the full edition, or a recipes add-on) is ChikinNuglet's call. So the slim plugin does not have the grip-after-release reading.

## ready for other computers

Before the slim box, an audit listed everything that tied the studio to this one laptop: paths written for this Mac, Mac-only commands, a check for "am I being run" that is never true on Windows (so a script loads and silently does nothing), and word files read without saying UTF-8. The fixes were checked on the Mac and in stand-ins for Windows (a path with a space, no home folder, a strict text setting). Its checker tried to gut the full plugin's self-test over four rounds, until the test caught every way the checker found: a test that does nothing, a faked tally, a deleted test, an emptied word list. Then the real Windows and Linux runs above.

Word lookups in the studio (the finder, the bookshelf, the pieces sheet, the box) now read only the public word lists: the Wordset list and the WordNet kind-of list. That was Claude's call on December 9 and waits for ChikinNuglet's word.

## the practical effects book

On December 8 ChikinNuglet asked for "directions on how to do everything" for effects made by hand on a set. The studio now has a method book: 29 methods, from reverse footage and stop motion to Pepper's ghost, slit-scan and vortex rings. Each says how to do it with the studio's own materials, physics and camera, names a free published method as its template (source, version, licence; marked RECALLED where it is from memory), and states its own test. An effect may use only methods in the book.

None of the 29 is marked tested in the book's contents. Two entries say on their own pages that they passed in the first test on December 8: reverse footage, and the stop trick part of the stop-motion entry. Crumble does not.

The first test stacks three methods: a stop trick swaps a shape for a double built of blocks, lightly glued with the shelf's lime mortar, a steel ball on a wire knocks it down under real gravity, and the film runs backwards so it builds itself again. From round 11 the double and the shape it is judged against are a blank clay stand-in, not a character. In round 13 (December 9) it matched its outline at 0.9585 (the mark is 0.90), settled on every run, rested under its height mark, and swapped with 0 pixels changed outside the masks. It still fails one mark, row by row: square blocks cannot follow the round top, or a foot that narrows inside one row of blocks. ChikinNuglet called both of those known limits. The test's own receipt still reads FAIL: it judges the outline and the row-by-row mark on one line, and keeps counting the two known-limit rows as fails, so the 0.9585 outline pass sits inside a failing line.

{{pic now/crumble.png | The crumble test, round 13: the clay stand-in's block double, mid-fall after the steel ball on its wire hits it.}}

## everything the studio can do (counted)

Counted from the studio's live catalog on December 9, the list every finder reads. 2,706 entries, grouped:

| group | entries | what is in it |
|---|---:|---|
| materials and their numbers | 85 | the 70 shelf materials, a layered quilt, towelling, reflectance curves; friction pairs, what things break at, optics, sky and paint numbers, the 118-element table, wetness, the nail and screw side-load numbers, toppling |
| substances | 18 | clay, solid, fabric, wire, bending copper wire, oobleck, water, air, smoke, steam, paper roll, ground (sand to snow), charged particles; rain, a drop on glass, a drip, a splash |
| tools, laws and engine parts | 73 | heat, freezing, boiling, fire, glow, flicker, crystals, sound, bell modes, wind, gravity tricks, a frame calculator, the weld, the press, curved space, a memory chip, a transistor, the power room, the time dial, rust, a portal door, a little universe in a box, and the fish's microscope, eye and pigment cells |
| clay shaping | 27 | 18 shaping words (squash, roll, pinch, score...) and 9 hand tools |
| workshop, fasteners, stock and test rigs | 70 | nails, screws, hinges, bolts, brackets, pegs, seams; bench tools and parts; books, steel sections, fine print; speakers, party lights, street electrics; four machines; the testing box (20 rigs); the test kinds; a rain test wall and a paper-burn test room |
| recipes | 105 | the 91 kept library recipes and 9 of the 16 joint recipes, each with a test that replays through the physics (from a weighed cube to a chair, a cart and a hammock), plus 5 general ones: a tree, a grove of pines, a heat of steel, granite blocks, a speaker cabinet |
| made things and saved looks | 35 | rooms, buildings and things built from the shelf, and nine saved looks (a night window, a neon sign, a workbench top, a clay bear) |
| practical-effect methods | 29 | the method book above |
| costume pattern book | 2,260 | 2,202 outfit pages and 58 base pieces |
| books and the game | 4 | the bookshelf, the design book, an outfit and a wrapper for the game's own character |

## what's not finished

The engine and the joints:
- At the coarsest step a light part under a heavy one still slides at 67% of the friction it should have.
- After a slip, a light part can still be pulled back to where its frame began and fired forward. Written down, not fixed.
- Right after a let-go, a pair that was never joined can churn between its limits (1.27 on one meter, 0.997 on the other). Old, not new.
- The grip sweep was measured making some runs up to 35% slower (December 6); fix 4 adds about 5% on the crate.
- The guard covers fix 4 only. Fixes 3 and 5 have no library guard. At 30 frames a second the guard is blind, and each catch lives in the let-go frame or just after it.
- A hinge that survives a slam. Rotated parts for sloped trusses.
- The bolt's own checker never ran. A clamp for wooden bench parts, so the single-shear control can stand.
- Friction after a mortar bed breaks, so a brick wall can be tested.
- The swing test's upper angle; a "plateau holds" check for the nails.
- Bent copper wire springs back 4-14% short of theory at the angle it was bent to (bend test rerun December 2: still open).

The recipes:
- 46 recipes parked, 10 paused. The gate, swing, two mortar recipes and one roof truss are ready to go back once rewritten; none is rewritten yet.
- Three clay recipes pass on the fixed engine and stay parked until ChikinNuglet says.
- 7 of the 16 joint recipes (the three latch recipes, the mortar triplet, the nail group and both bolt recipes) are not in the catalog yet, so the finder cannot reach them.

The plugin and other computers:
- The slim box cannot carry the recipe library. The full edition's copy of the recipe tool is from before the grip reading.
- Not yet tried: installing it as a plugin, and Node versions other than 22. The plugin builder still tests paths with forward slashes, so it would misbehave if run on Windows.
- Word lookups on public lists only, and blueprint-book answers tagged as Mac-only: both Claude's calls, waiting for ChikinNuglet.

The method book:
- 29 methods; none marked tested in the contents. The crumble test's receipt still reads FAIL. The double's glue is the shelf's lime mortar standing in for a breakaway glue: no sourced weak glue on the shelf.

The costumes: no dyes, no knit, patchwork in one colour.

The fish:
- It is still too slow inside a swim: 47.8 ms a turn on the kept build, about 30 ms with no clock but then no glides, 30.8 ms in the math version, against a real larva's 11-19 ms. The math version's energy books balance by bookkeeping, not by testing the physics.
