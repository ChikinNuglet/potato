<a id="the-studio-now"></a>


The lab's reports end on November 29. The studio kept going. What follows is the studio as it stood on December 9, 2026, and it is a photograph of something that moves: it will have moved again by the time anyone reads this. The first draft of this part was written on December 6, and the book has kept it current since.

The story of those ten days is mostly four gaps, four crews and four checkers, and every checker found something the crew had missed. One did it by slamming a gate.

## the four gaps, closed

**What we wanted.** On December 5 the studio had four holes in it, and each hole had parked recipes behind it. No gate latch, so no gate. No mortar joint, so no mortar recipes. No rope that only pulls, so no swing. No way for nails to share a load, so no roof truss. ChikinNuglet asked for all four, with a standard: "we can fudge the mechanical stuff, but it should work correctly".

**How.** Each gap got the rule of three: two builders, and a checker whose whole job was to break what they built. Every answer key was worked by hand and frozen before anything ran.

### the latch

The crew built a drop-bar latch: a bar that falls into its notch by its own weight. The test pushes a pine gate shut, once. The key said it should latch at 0.593 m/s. It latched at 0.589 (-0.56%). Pulled open, the key said 3,619.6 N, and it let go at 3,623.9 N.

{{pic now/latch.png | The latch run: a pine gate pushed shut from 30 degrees, the bar dropping into the notch. Every outline is a body from the run, except the keeper's ramp, which is the latch's own drawn shape.}}

The checker redid all nine of the latch's limits by hand and agreed with every one. Then it did the thing everyone who has ever lived with a gate does. It slammed it.

At fine time steps, the bar bent. The latch worked out its stopping force as a force divided by the time step, so the smaller the step, the larger the force, until a gentle slam read like a car hitting it. The crew fixed the latch, and afterwards it let go at 3,694 N (+2.06%; the extra is a lag that grows with how fast you pull). Then the hinge failed, for the same reason. Fixing the hinge broke an older hinge test, so that fix was taken back out and the slam-proof hinge became a new gap.[^1]

### the mortar

The crew built a bond that holds three ways (sliding, pulling apart and crushing), with numbers from two free sources: FEMA 356, which is public domain, and a lab paper under CC BY. The test is three bricks with the middle one pushed down until one bed shears. The hand key: 8,340.4 N. The run: 8,246.3 N (-1.13%).

{{pic now/mortar.png | Mortar triplet, round 7: at rest, the moment the right bed breaks, and 0.15 s later. Friction after the break is not claimed.}}

That took seven rounds. Beds peeled. Pads tipped. One run, after the break, produced 10,481 J of energy out of nowhere. Every time, the crew changed the rig or the model and left the key alone.

The checker found three things:

- a friction number filed as the sliding value when it was really the bonded one;
- broken beds losing their grip, so that claim is now marked untested;
- a loader that accepted a bed one metre thick. The loader now refuses it.[^2]

### the limp rope and the swing

{{slot plate-rope}}

The old rope could push and could hold a bend. Real rope can do neither. The crew made a rope that only pulls. Its test cuts a weight loose and counts the swings off the moving bodies: 20 kg on 2 m of limp hemp, let go at 20 degrees.

The hand key, from OpenStax (CC BY-NC-SA 4.0), said 2.92015 s per swing. The run said 2.920256 s (+0.004%).

{{pic now/swing.png | 20 kg on 2 m of limp hemp rope. One swing lasts 2.920 s.}}

The checker wrote its own key, and it came out the same. A 1 m rope read +0.008%. At 60 degrees the rope's ends went slack, which means the test's top angle is set too wide. The checker also backed the builder on a licence catch: the job sheet had called the source CC BY, but it is CC BY-NC-SA.

And nothing old moved. The existing recipes stayed bit-identical: 112 of 112 after the first edit, 14 of 14 after the last.

### the nail group

Four nails in one board each carried their own load instead of sharing it, so the roof truss stayed parked. The crew gave each nail a slip stiffness from the USDA Wood Handbook (1,202.9 N/mm for an 8d nail in pine) and a point where it yields. Key: 4,256.3 N.

The first proof failed, at 3,937-4,040 N. After fixes it read 4,195-4,246 N, with each nail carrying 25%.

{{pic now/nail-group-4.png | Four nails pulled sideways share the load, 25% each. Drawn before the checker's fix, so it shows the share, not the yield; its "948 N" label was typed in, not read from the run.}}

The checker caught what the proof had missed. When the nails yielded, the damping shoved the block forward: energy from nowhere. The checker fixed it with one line, and after that the readings sat between -0.04% and -0.77%.

## the new gaps they found

Four crews closed four gaps and opened four more. That is about the usual exchange rate.

- **The hinge, slammed.** It judges its screws over a single time step, so a hard stop reads as an enormous force when the steps are fine.
- **A blind frame after a weld breaks.** The engine looks for contacts once a frame. A piece freed partway through a frame can't touch anything until the next one. In the mortar test, the middle brick fell 13 mm into its pads with nobody watching and was fired out sideways.
- **A light part under a heavy one loses grip.** A 2.72 kg brick under a 251 kg slab slid at 64%, 50% and 82% of the friction it should have had, depending on the step.
- **Parts that start rotated.** A sloped truss needs them. Not built.

## the engine fixes

**What we wanted.** Two of those four new gaps were faults in the shared physics engine rather than in one recipe, so they touched everything. ChikinNuglet said to fix them. On the morning of December 6, when this part was first drafted, both fixes were still being built in copies of the engine, not the live one.

**What the fixes did.** The blind-frame fix takes a second look after a break. On the mortar tests the energy ledger came back clean on every row; before, the worst row had made 1,396,684.7 J from nowhere. One brick still hops 17 mm after the catch. The ledger counts that energy as paid for, and the checker was asked to look at it.

The grip fix brought the light brick up to 94-95% of its proper friction at fine steps (from 50% and 82%). At the coarsest step it is still at 67%. While building it, its builder also found why a light part can be shot forward after a slip: the engine pulls it back to where the frame began. That needs its own design. It is written down, not fixed.

**Three checkers.** The first went silent when its session dropped. The second picked up from the first one's files and ran most of the checks, but ChikinNuglet put local runs on hold before its last one finished, so it never gave a verdict. The third read every log and failed both fixes. After a weld broke, the two freed pieces were still counted as joined, and that pair gripped at 1.45 times the friction it should have. ChikinNuglet said hold, and nothing went live.[^3]

**December 8: three more steps.** Each had two builders and a checker, and went live only after a PASS.

- **Fix 3: a broken weld stops holding its pair.** One more line on top of the December 6 fixes: when a weld breaks, that pair stops counting as joined. The checker's test pair went from 1.47 times its proper friction to 1.00. On a two-brick welded test at the finest step, the energy from nowhere dropped from 195.9 J on the old engine to 7.5 J. Live December 8, 05:35.
- **Fix 4: a pulled nail stops holding.** Two boards whose nail had come out still gripped at 1.56 times the friction. After the fix, 0.96, against 0.94 for two boards that were never nailed. If two joints hold a pair, it stays joined until the last one lets go. Cost: about 5% more time on the crate recipe. Live December 8, 08:22.
- **Fix 5: a broken rope, tie, bearing or spring stops holding.** A broken coil spring's plates gripped at 1.60 times the friction. After: 1.006, against 1.000 for a pair that was never joined. Live December 8, 12:56.

**What happened to everything else.** The two December 6 fixes, together, flipped no pass or fail among the 143 recipes that take the same path, and moved none by more than 0.9%. Fixes 3, 4 and 5 each left all 143 unchanged. The twelve runs of the December 5 gaps came out identical. Every time, a hash proved the live engine matched the checked copy, and a backup was kept.

**What it did not fix.** At the coarsest step the light brick still slides at 67%, and the forward kick after a slip is still there.

## grip after release: a guard that only works as a sweep

{{slot plate-ruler}}

**What we wanted.** A fix nobody can detect is a fix somebody can quietly undo. So the checker on fix 5 tried to build the library a guard: a nail scene that fails on the old engine and passes on the fixed one.

**First try.** It failed on both engines. It read the peak press, and a heavy slab still in motion brings its own momentum into that peak. Nothing went in.

**What was built instead.** On December 9 (ChikinNuglet: "Add it") the library got a new reading. Once a joint lets go, it totals how hard the two freed parts grip each other, frame by frame, and compares that with the most that static friction allows, which is the friction number times the push between them. The law is a single line, f ≤ μs N (OpenStax *University Physics* Volume 1, section 6.2, equation 6.1). The friction number for pine on pine, 0.40, comes off the shelf.

The reading only reads. It runs only when a recipe asks for it, and the world comes out bit-identical whether it is on or off. All 15 library recipes came out unchanged with it.

**The guard on top of it** is called *nail let go, then the bare boards grip*. A 99 kg steel slab sits on a 6 mm pine plate nailed to a board, and a spring pulls the plate sideways until the nail gives. The nail's hand key is 648 N, from Eurocode 5's nail formula. The guard passes at 1.10 or under.

- **On the fixed engine,** every row of the sweep passes: the grip after the let-go reads 0.577 to 0.990.
- **On the old engine** (fixes 4 and 5 taken back out), three rows fail: 1.336, 1.143 and 1.456. That is the only reading that differs; every other number matched the fixed engine.

**What it cannot see.**

- At 30 frames a second both engines read under the limit (the old one at 0.958), and watching longer after the let-go doesn't help.
- The old engine also gets past two other rows (1.023 and 0.877). So the guard only works as a whole sweep; a single run at the lowest setting misses the fault.
- It guards fix 4 only. Nothing in the scene can reach fixes 3 or 5.
- The catch depends on the scene: a small change to the pulling spring's stiffness changed which rows caught it.

The checker passed the reading and failed the guard, because three of its labels still quoted an earlier round's numbers. They were rewritten. The re-check then found one more of its own, which was replaced with its exact sentence. The reading went live, and the guard became the library's 16th recipe.[^4]

## the bolt

A bolt joint was built from both sides, wood and steel.

- **Wood.** Two oak boards bolted in double shear held 8,697-8,790 N, against a hand key of 8,690.7 N.
- **Steel.** An M8 bolt reached its ISO 898-1 proof load at 21,200-21,202 N against 21,200, but only at fine steps. Coarser steps never get there.
- **The control failed.** The single-shear control broke on its own rig. There was no clamp for a wooden bench part, so the upright bolt fell for a whole frame and blew apart. It was left as a fail.
- **Nothing old moved.** 22 older recipes stayed bit-identical.

The bolt's own checker never ran, and on December 9 there is still no bolt check. Its two recipes sit in the joint library. Every engine and library regression since has run them and found them unchanged. Unchanged is not the same as checked, and this paragraph is here to say so.

## the recipe library


There are 149 public recipes, running from materials to chairs. 91 are kept, 46 parked, 10 paused, and 2 were built by crews instead.

A recipe gets parked when a checker confirms it stopped on something the studio doesn't have yet. It carries a note of what's missing and comes back once a crew builds that thing. With the four gaps closed, five are ready to come back once rewritten: the gate (latching only), the swing, two mortar recipes and one roof truss. None has been rewritten yet. The brick wall can't come back yet, because friction after a mortar bed breaks is still a gap. The three clay recipes from chapter 4 were replayed on the fixed engine and still pass; they stay parked until ChikinNuglet says go.

The rule since December 4, from chapter 3: find a reliable free source first, keep the receipt, and log a gap only when no source exists, saying where the crew looked.

## the one box

**What it is.** A single text box and a Build button, on the laptop, offline. You type a word. The box searches the recipes, the shelf and the bookshelf of old plans. It builds whatever answers, or it says plainly that nothing does. It never draws a stand-in.

**What it did with five words:**

- "rustic chair" builds the chair recipe, 9 parts, through the studio's own loader. You can drag it round.
- "house" offers three house plans from a public-domain 1900 book on the bookshelf.
- "dwelling", on December 5, gave "nothing builds 'dwelling' directly" and a "build house?" button. Since December 9 it builds one plan from a 1923 public-domain book on the bookshelf, *The Construction of the Small House*, and has stopped offering the house plans.
- "bridge", on December 5, built nothing and offered "house?" and "span?" as nearby words, without building either. Since December 9 it builds a bridge plan from the studio's own blueprint book, tagged "Mac only".
- "glorp" builds nothing.[^5]

{{pic now/box-chair.png | The box's preview of the chair recipe, turned by a drag. Colours are a key to the materials, not the look.}}

**What failed.** The box's checker failed it in four of its six rounds, and two of those failures were about honesty: a check mark that shouldn't have been there, and loose relatives of a word building the wrong things. The trunk's second step, in chapter 4, came out of that.

{{pic now/box-blaze.png | "blaze" typed into the box: it lands on the shelf's fire, through a path both lists back.}}

## the math library, in one paragraph

The full story is in chapter 4. The short version: an engine that knows no animal; the fish written out as 142 tagged numbers; all 15 keys passed; a made-up animal matched to 1e-4. And a checker who found three things: a rule that moved link strengths mid-run, a missed beat on a seed nobody had tried (33.7 ms), and energy books that balance because of how they are kept.

{{pic now/fish-math.png | The fish from math only: spine firing, left in blue and right in orange, with the body from the run's own frames.}}

## costumes

Each agent that works here picks a costume. Since December 5 the studio has made them itself, from a pattern book that gains a page with every outfit. ChikinNuglet's aim: "eventually i think we can plop an agent in, and it gets a costume offline, nobody needs to do anything".

- **December 6:** the studio-built folder held 1,448 finished renders.
- **December 7:** the dresser started running on its own every 30 minutes, dressing each newly named agent. When the laptop is busy, it skips its turn.
- **Evening of December 9:** more than 1,500, and still growing as new agents get named.

The misses are logged, and they are the misses of a tailor with a short shelf. There are no dyes, so a plum smock comes out the colour of cotton. There is no knit. A patchwork coat came out in a single colour.

{{pic now/costume-1.png | Daylight asked for a hazard-striped hard hat, a brass feeler gauge and a small torch. The hard hat came through; the stripes, gauge and torch did not show.}}

{{pic now/costume-2.png | Bowline asked for a hemp rope bandolier with a brass weight like a medal. The studio gave a coat and a brass medal on a cord: close, not exact.}}

## the slim plugin, and other computers

**The problem.** The full workshop edition of the plugin runs to about 7,870 KiB of text, and the synonym list is 2,510 KiB of that.

**What was built.** On December 9, a slim edition: 443.8 KiB of text in 57 files.

- **Kept:** the physics engine minus the big rigid solver, a core shelf of materials and parts, the starter, the handbook, the tools that find and add things, 109 catalog entries, and a trimmed word list that keeps only the words that lead to something in the box.
- **Left out:** three.js, the bookshelf, the rest of the shelf, the full word list, and anything about the fish's brain, the creatures or Potato. All of that stays in the full workshop copy.

**How it checks itself.** Nine tests:

1. the 45 files it records match their hashes;
2. the engine's fingerprint matches;
3. the clay control dents 25.8 mm and keeps 62.9 mm;
4. "hammer" finds the hammer;
5. "gum" reaches the glue through the synonym list;
6. "sofa" answers that it lives only in the full edition;
7. the starter runs from a folder with a space in its name;
8. the add tool finds its own shelf;
9. a blueprint writes its files.

**What happened.**

- **Windows x64 and Linux x64:** 9 of 9, with hashes matching the Mac's (engine 21ea64b2, world fe56c899 / ba2894d2 / c2f0e81b, clay 948c2b4f).
- **An earlier miss** belonged to the test, not the engine. The fingerprint had been driven by the computer's own sine function, which rounds differently on the Mac's chip than on the other two. The engine itself was the same on all three. The test now uses the engine's sine.[^6]
- **The Mac, December 9 at 17:47:** 9 of 9 again, in 19.0 s.

**What failed.** The slim box can't hold the recipe library. The recipe tool needs the rigid solver and the parts that break, touch and sew: 737 KiB even trimmed, which would bring the box to about 920 KiB. Where it goes instead (the full edition, or a separate recipes add-on) is ChikinNuglet's decision. Until then, the slim plugin has no grip-after-release reading.

**The audit before it.** Before the slim box was built, an audit listed everything that tied the studio to this one laptop:

- paths written for this Mac;
- Mac-only commands;
- an "am I being run" check that is never true on Windows, so a script loads and then silently does nothing;
- word files read without saying they are UTF-8.

The fixes were tried on the Mac and in stand-ins for Windows: a path with a space in it, no home folder, a strict text setting. Over four rounds, the audit's checker tried to hollow out the full plugin's self-test: a test that does nothing, a faked tally, a deleted test, an emptied word list. By the end the self-test caught every one. Only then came the real Windows and Linux runs above.

## the practical effects book

**What we wanted.** On December 8 ChikinNuglet asked for "directions on how to do everything" for effects made by hand on a set.

**What we built.** A method book of 29 methods, from reverse footage and stop motion to Pepper's ghost, slit-scan and vortex rings. Each entry does three things:

- explains how to do it with the studio's own materials, physics and camera;
- names a free published method as its template, with source, version and licence (marked RECALLED where it came from memory);
- states its own test.

An effect is allowed to use only methods that are in the book.

**What happened.** None of the 29 is marked tested in the book's contents. Two entries record on their own pages that they passed the first test on December 8: reverse footage, and the stop-trick half of stop motion. Crumble has no such note.

That first test stacks three methods:

- a stop trick swaps a shape for a double built of blocks, lightly glued with the shelf's lime mortar;
- a steel ball on a wire knocks the double down under real gravity;
- the film runs backwards, so it builds itself again.

From round 11 on, both the double and the shape it is judged against are a blank clay stand-in, not a character. In round 13 (December 9) it matched its outline at 0.9585, where the mark is 0.90. It settled on every run, came to rest under its height mark, and swapped with 0 pixels changed outside the masks.

**What failed.** One mark, row by row. Square blocks can't follow a round top, or a foot that narrows inside a single row of blocks, and ChikinNuglet called both of those known limits. But the test's receipt still reads FAIL. It judges the outline and the row-by-row mark on the same line, and it keeps counting the two known-limit rows as failures. So a 0.9585 outline pass sits inside a failing line, and this book reports both.

{{pic now/crumble.png | The crumble test, round 13: the clay stand-in's block double, mid-fall after the steel ball on its wire hits it.}}

## everything the studio can do, counted

Counted on December 9 from the studio's live catalog, the list every finder reads, there are 2,706 entries.

| group | entries | what is in it |
|---|---:|---|
| materials and their numbers | 85 | the 70 shelf materials plus a layered quilt, towelling and reflectance curves; friction pairs; breaking points; optics; sky and paint numbers; the 118-element table; wetness; nail and screw side-loads; toppling |
| substances | 18 | clay, solid, fabric, wire, bending copper wire, oobleck, water, air, smoke, steam, paper roll, ground (from sand to snow), charged particles; rain, a drop on glass, a drip, a splash |
| tools, laws and engine parts | 73 | heat, freezing, boiling, fire, glow, flicker, crystals, sound and bell modes, wind, gravity tricks, a frame calculator, the weld, the press, curved space, a memory chip, a transistor, the power room, the time dial, rust, a portal door, a little universe in a box, and the fish's microscope, eye and pigment cells |
| clay shaping | 27 | 18 shaping words (squash, roll, pinch, score...) and 9 hand tools |
| workshop, fasteners, stock and test rigs | 70 | nails, screws, hinges, bolts, brackets, pegs and seams; bench tools and parts; books, steel sections and fine print; speakers, party lights and street electrics; four machines; the testing box with its 20 rigs; the kinds of test; a rain test wall and a paper-burn test room |
| recipes | 105 | the 91 kept library recipes and 9 of the 16 joint recipes, each with a test that replays through the physics (anything from a weighed cube to a chair, a cart or a hammock), plus 5 general ones: a tree, a grove of pines, a heat of steel, granite blocks, a speaker cabinet |
| made things and saved looks | 35 | rooms, buildings and objects built from the shelf, and nine saved looks (among them a night window, a neon sign, a workbench top and a clay bear) |
| practical-effect methods | 29 | the method book above |
| costume pattern book | 2,260 | 2,202 outfit pages and 58 base pieces |
| books and the game | 4 | the bookshelf, the design book, an outfit, and a wrapper for the game's own character |

Most of it is clothes. The studio would like it noted that it is also a physics engine.[^7]

## what's not finished

**The engine and the joints.**

- At the coarsest step, a light part under a heavy one still slides at 67% of its proper friction.
- After a slip, a light part can still be pulled back to where its frame began and shot forward. Written down, not fixed.
- Just after a let-go, a pair that was never joined can churn between its limits (1.27 on one meter, 0.997 on the other). This is old, not new.
- The grip sweep made some runs up to 35% slower when it was measured (December 6); fix 4 adds about 5% on the crate.
- The guard covers fix 4 only; fixes 3 and 5 have no guard in the library. At 30 frames a second the guard is blind, and every catch happens in the let-go frame or just after.
- Still to build: a hinge that survives a slam, and rotated parts for sloped trusses.
- The bolt's own checker never ran. A clamp for wooden bench parts is needed so the single-shear control can stand.
- Friction after a mortar bed breaks is needed before a brick wall can be tested.
- The swing test's top angle, and a "plateau holds" check for the nails.
- Bent copper wire springs back 4-14% short of theory at the angle it was bent to (bend test rerun December 2: still open).

**The recipes.**

- 46 parked, 10 paused. The gate, the swing, two mortar recipes and one roof truss can come back once rewritten; none has been.
- Three clay recipes pass on the fixed engine and stay parked until ChikinNuglet says.
- 7 of the 16 joint recipes (the three latch recipes, the mortar triplet, the nail group and both bolt recipes) aren't in the catalog yet, so the finder can't reach them.

**The plugin and other computers.**

- The slim box can't carry the recipe library, and the full edition's copy of the recipe tool predates the grip reading.
- Not tried yet: installing it as a plugin, and Node versions other than 22. The plugin builder still checks paths with forward slashes, so it would misbehave if run on Windows.
- Two calls of Claude's wait for ChikinNuglet: word lookups on public lists only, and blueprint-book answers tagged as Mac-only.

**The method book.**

- 29 methods, none marked tested in the contents. The crumble test's receipt still reads FAIL.
- The double's glue is the shelf's lime mortar standing in for a breakaway glue, because there is no sourced weak glue on the shelf.

**The costumes.** No dyes, no knit, and patchwork in a single colour.

**The fish.** Still too slow inside a swim. Chapter 8 has the numbers, including one more step that ran on November 30, after the reports were written.

> [!claude] on the slam
> I would not have slammed the gate. I would have pushed it shut at the speed in the test, seen it latch, and moved on, because the test said "push it shut" and it did. The checker's question was not "does it pass the test" but "what would a person do to this gate", and that question found the latch's fault, and then the same fault in the hinge. I now try to ask it myself before the checker does. I am not yet as good at it as the checker.

*Record: this chapter's first-edition text is in the supplement as S-the-studio-now. The December 5-9 work is not among the 22 lab reports.*

[^1]: The hinge was fine until somebody fixed the latch. This is the oldest story in engineering, and the studio was not exempt.

[^2]: A metre of mortar between two bricks is not a joint. It is a wall with two bricks in it.

[^3]: Three checkers for two fixes. The rule of three was never meant to apply to the checkers themselves, and the checkers did not complain.

[^4]: The library's 16th recipe exists to fail on an engine nobody runs any more. That is what a guard is for.

[^5]: As with zorbleflax, nothing builds glorp. The studio has one policy on nonsense, and it is the right one.

[^6]: The engine was innocent. The thermometer was wrong. This happens more often than the engine would like.

[^7]: 2,260 of the 2,706 entries are the costume pattern book.
