<a id="the-site"></a>
<a id="case-uses"></a>

The last chapter was the list of what failed. This one is the list of what the studio is for, once it works. Some of it is running, some of it is a plan, and each part says which. Then it shows the studio's first real customer, which was Potato's website, and what the studio made for it: a neon sign that breaks because its glass really breaks, a room lit only by its own lamps, Potato filled with oobleck and dropped, a bell, a crackle and a village.

## an offline studio

ChikinNuglet's aim for it, in one line:

> "i want the studio to be something that can be used offline by people"

The plan is that an AI builds recipes once, each one checked, and then people pick and remix them on their own machine with no AI running at all. The layers go materials, then joints, then parts, then machines, then things, then living things. Each layer is built from the one below it, and each one carries its test.

What is running now is the one box: a text box and a Build button, offline on the laptop. Type a word and it builds what answers, or says plainly that nothing does. It never draws a stand-in. The studio now chapter has what it answered on December 5 and December 9, including the word "glorp", which builds nothing, correctly.[^glorp]

## recipes

A recipe is a build written down so anyone can rerun it: what it is made of, how the pieces join, the test it has to pass, and that test's answer key. On December 9 there were 149 public recipes: 91 kept, 46 parked with what the studio is missing written down, 10 paused after running out of rounds, and 2 built by crews instead. The method chapter has how a failed one gets better: it is adjusted, never rewritten.

The recipes are the offline studio's stock. A recipe that passes once can be built by anyone, anywhere, forever, without asking an AI anything.

## the plugin

<a id="plugin"></a>

The studio also goes out as a free Claude plugin, so other people's agents can build things the same way. Its own lines say what it is for in ten words:

> "Don't animate it. Build it." / "Give it the physics. Watch what happens."

**What it holds.** The plugin, as written up on 28 November: the shelf, with 217 catalogued pieces (substances on one dial each, 68 materials with sources, hands and workshop tools, and the laws: heat, water, wind, fire, light, breaking, charge, curved space); a deterministic physics engine; a test bench of 28 tests; and the synonym list of 71,056 words that every search goes through. It runs on Node 20 or later with no packages, no network and no accounts.

**Its one rule.** Build everything in the studio from its own materials and physics. Never generate it. Never fake it: no hand-typed result, no number tuned until it looks right. Never animate it: "Nothing is keyframed, scripted or tweened to move. It moves because the physics moves it, or it does not move." Outside data is only the answer key. And if a request can only be met by breaking the rule, the agent says so and stops.

**Its starter.** A wall shelf. A 600 mm pine cleat is pinned to a wall, and a 19 mm board carrying a load of books is nailed under it with two 8d nails. The load goes on over 2 seconds, not dropped. Each nail's grip comes from the USDA Wood Handbook's withdrawal formula, p = 54.12 G^2.5 D L newtons, with G the wood's specific gravity, D the nail diameter (3.3 mm) and L the depth (19 mm). The test loads the shelf at 0.8 and 1.25 times the weight the nails should just hold, in pine (G 0.51) and in oak (G 0.63). "Held" means the board moved less than 1 cm.

The report's writer ran the starter once, in an empty folder, on November 28. It took 0.9 seconds.

| wood | load | the line | nail grip | load force | result |
|---|---|---|---|---|---|
| pine | 101.7 kg (under) | 127.1 kg | 1,260 N | 1,010.4 N | held: PASS |
| pine | 158.9 kg (over) | 127.1 kg | 1,260 N | 1,571.6 N | nails pulled out, it fell: PASS |
| oak | 173.0 kg (under) | 216.3 kg | 2,138 N | 1,713.2 N | held: PASS |
| oak | 270.4 kg (over) | 216.3 kg | 2,138 N | 2,668.7 N | nails pulled out, it fell: PASS |

Four of four. And then the report says the thing that keeps the four of four honest: the starter is partly circular. Its pass line and the engine's nail grip both come from the same Wood Handbook formula. So the test proves the engine applies the formula under a slow load. It does not show that the formula matches a real shelf. The 28-test bench was not run for that report.[^shelf]

The report also counted things the README had rounded. The README says "~70" materials; the list has 68 entries in it (and the report, counting a different way in its trial-and-error section, says 67). Three everyday words in the starter's own piece, cleat, shelving and bookshelf, are not in the synonym list, so a search for them finds only themselves. And some searches miss on purpose: the list offers "crank" for "starter", which is a wrong sense of the word, and a miss on a wrong sense is fine, as the skill says.

**Where it is.** ChikinNuglet submitted it to Anthropic's plugin directory on November 28:

> "its done, its submitted, its out there"

On December 9 it was rebuilt in two editions: a directory edition, text only (375 files, 6.1 MiB archived, under the directory's 50 MiB limit), and a picture edition for GitHub. Sending the new version is his step. A first slim edition, built earlier that day for a 500 KiB limit that turned out not to exist, passed the same 9 self-tests on a Mac, on Windows and on Linux.[^limit]

Its reel is cut from real studio runs only, the fish first: the larva's swim bout at 12.5 times slow motion, the two studios joined by the wormhole, the little universe, and the game's Fact Factory level.

{{pic pics-r3/plugin-poster.webp | The plugin's poster: the larva mid-swim at 1.334 s, shown 12.5 times slower than life, 1 mm bar.}}

Its licences travel with it: the code is MIT, parts of the engine are adapted from Ten Minute Physics (MIT), three.js is MIT, and the synonym list is CC BY-SA 4.0 with the WordNet notice, whose licence file must go with any copy.

full report: supplement S-plugin

## the game

The studio started as a tool for Potato's world, and the game is going back to it. At the centre of the game is a machine the player has to keep alive, in ChikinNuglet's design:

> "Cyberpunk meets steampunk, with anime in mind."

A core pole that holds everything, arms that swap pieces in and out, four turrets, and a moat of the substance. The redesign is on hold until the new studio is ready, so that it can be built the same honest way as everything else in this book.

{{slot plate-game-machine}}

## creatures

A creature with bones, joints, muscles, tendons, eyes, and a brain and spinal cord, that moves around and does things: the fish method, scaled up. It is planned with discomfort rather than pain, and an off switch. ChikinNuglet, on keeping it in this book:

> "this is for science, the creatures stay"

The kit for building brains is not in this version:

> "not yet, we can always add to our paper cant we"

{{slot plate-creatures}}

## the first customer: Potato's site

The reports from here on are the studio's first real jobs. Potato's site needed a front door, a room behind it, and some things to find. ChikinNuglet's rule for all of them was the studio's rule, said twice in a row:

> "build it in the studio / do not generate"

### the front door

<a id="front-door"></a>

> "Start with the door: my logo as a neon light ... You click it, it falls and breaks, and a wormhole opens. Show real results, not AI-written pages."

The first version hung the sign on a door-sized riveted steel panel. On November 28 he changed it:

> "just a neon sign in a void. No door, no steel panel. It crackles, falls and breaks ..."

So it is a sign in the dark. ChikinNuglet's logo, traced as 13 runs of 12 mm soda-lime glass tube with a 1 mm wall and 3 mm bends: 1.0 m wide, 0.286 m tall, 5.594 m of tube. Letters smaller than about 5 cm are left off, because real 12 mm tube cannot bend that tight (RECALLED). His tagline goes on a small printed steel plate with four rivets, hung under the sign on wire loops. The sign hangs from two 2 mm steel wires that go up into the dark. A black floor waits far below.

{{pic pics-r3/door-hanging.webp | The sign hanging in the void.}}

The colour is neon's own spectral lines, summed through the standard colour-matching functions. The light is 59 lumens a metre, 330 lumens in all, which is OURS, scaled from the garage's neon tube.

**The fall.** Press it, and it comes off its standoffs and falls under gravity. On landing, the impact energy is compared with the energy a 10 cm span of tube can store as a beam before it snaps, from the shelf's glass numbers (strength 45 MPa, stiffness 72 GPa): the same rule the garage neon used. Recomputed for the report from the page's own numbers: the sign weighs 0.783 kg with its electrodes, it drops 1.277 m, so it lands with 9.81 J. A 10 cm span of tube breaks at 0.00686 J. The fall brings about 1,400 times what the glass can take. It breaks.[^door]

{{pic pics-r3/door-falling.webp | Falling: 0.78 kg dropped 1.28 m brings 9.81 J, and a 10 cm span of tube breaks at 0.0069 J.}}

**The throat.** Where the sign hung, a wormhole opens. Its size over time is not drawn: it is the recorded "more ghost 1 %" run from the wormhole chapter's poke, the one that blows open, used unchanged. The throat grows from 0.22 m to 1.10 m across in 3.3 s. The start size and the time scale are OURS.

{{pic pics-r3/charts/site-door-4.webp | Chart. The throat's size over time: the recorded "more ghost 1 %" run, kept to its largest point.}}

{{pic pics-r3/door-opening.webp | The throat opening where the sign hung: 0.22 m to 1.10 m in 3.3 s.}}

**The view through it.** 5,376 rays (28 camera distances times 192 angles), each traced backwards through a Morris-Thorne (Ellis) throat by the shelf's curved-space solver. The closer the camera, the more rays go through: 82 of 192 at 1.6 throat sizes, falling smoothly to 11 of 192 at 14. Rays that come back bend most near the edge of the throat, up to about -238 degrees at 32 degrees off-axis. Far away and wide, a ray should go nearly straight, and it does: 75 degrees in, 74.84 degrees out. The table took 356 s to trace on the Mac. What you see through the throat is ChikinNuglet's room, captured from its own page.

{{pic pics-r3/charts/site-door-6.webp | Chart. Rays that go through (of 192) against camera distance.}}

{{pic pics-r3/charts/site-door-5.webp | Chart. How much each returning ray bends, at three camera distances.}}

{{pic pics-r3/door-open.webp | Open: the far side is Chikin's room, seen through traced rays.}}

The honest name, from the wormhole chapter, carries over: on the page the bent space shapes the look of the mouth, and the ball you might imagine going through does not travel it.

**What went wrong on the way.** A metal with nothing to mirror rendered black: a metal's look is only what it reflects, and the renderer gives it nothing by default, so the steel got a render of the scene to reflect. The camera's exposure starts at 1 and settles over about a second, so the first frame was blown out to orange-white; now it meters once before the first frame. In the void, any average meter turned the exposure right up because almost every pixel is black, and the black floor's faint gloss blew to orange; in a void you expose for the light source itself. The tagline letters, re-traced using the garage's letter limit (set as a share of the logo, not in metres), came out about 3 cm and got bent into tube; rejected. The rays, read without blending, gave stepped rings. And when blending was added, the whole throat went black, and two different ways of filtering were tried before anyone looked at the data. The cause was a code comment that had swallowed the line uploading the ray table, so the shader read zeros. A debug view of the raw table found it in one look. The lesson: look at the data before changing the method.[^comment]

**What it has not been judged against.** A photo of neon in the dark. Nobody has checked the lit glass and steel against a photo, so the look has no answer key yet.

full report: supplement S-front-door

### the crackle

<a id="door-sound"></a>

"It crackles", he said, and the studio does not use recordings. So the crackle comes from the sign's own circuit and glass.

The sign's transformer is an iron-core neon transformer at 6 kV and 20 mA, inside the looked-up range of 2 to 15 kV and 18 to 30 mA. (A 4 kV first try could only give 35 W, and the sign needs 40 W.) The tube's capacitance to the panel is 125.6 pF. The knock that drops the sign bounces the cable's clip off its electrode, on a 50 Hz spring that is guessed. At 1.2 m of fall the cable comes taut and the clip pulls off.

While the gap is open, air breaks down by Paschen's law, with constants looked up (minimum 327 V): sparks, and then a glow when the sparks come too fast to recover. Each spark's heat swells the air in a pressure pulse; the glow's heat hums. The glass breaks with the door's own 9.81 J, and because the tube is at 1.3 kPa inside, the room's air rushes in through every crack: an implosion pop per piece. The pieces ring and bounce on concrete.

In the half second of the fall: 2,407 sparks (0.0196 J) and 1.396 J of glow, with all the timing from the circuit. At a visitor standing 2.2 m away, the crackle peaks at 87.4 dB, the break at 117.3 dB, and the transformer's hum at 45.3 dB (at 120, 240 and 360 Hz). The crackle comes in bursts at the clip's 50 Hz bounce, not on a placed rhythm. Most glass pieces, under 5 cm, ring above hearing; what you hear is their bounces and the implosions.

{{pic pics-r3/door-sound.webp | The door's sound, as the run plots it: the tube's current, every spark (2,407), the pressure at the visitor 2.2 m away, and the spectrogram. Crackle peaks 87.4 dB, the break 117.3 dB.}}

{{pic pics-r3/door-crackle.webp | The crackle close up, 60 ms after the knock, and its spectrum: a comb every 50 Hz, the clip's own bounce, not a placed rhythm.}}

What is guessed is listed: the clip's mass and spring, the cable slack, the time lag, the recovery, and the glow column are guesses or ours. The hum's level is anchored to a recalled standard and then played 30 dB hot so a laptop can play it at all, which the code says. The speed the cracks open at is a guess, and it sets how sharp the pop is. On November 28 it was built and rendered, and not yet wired into the door page.

notebook entry: door-sound

### ChikinNuglet's room

<a id="chikins-room"></a>

> "The wormhole opens into Chikin's room, where Potato's door and Studio 56 live. The mail is in the room and on Potato's door. The house is out."

The first build of the room was a test of whether the garage's light bake, built for one workshop, could light a different room without changing its method. It was one room, 3.6 by 4.2 m and 2.5 m high, at night, with no window. 89 boxes in seven shelf materials, every floor board its own box. Three lights: one bare 800 lumen bulb at 2700 K, the 4,000 lumen shop light pouring out of Studio 56's open door, and a faint 40 lumen purple light leaking under Potato's shut door. The purple is his glitch colour, and it is a design light, chosen, not a lamp off the shelf.

The bake is direct light plus three bounces in three colour bands, with 256 rays per texel per bounce. It covered 36,399 texels in 24.5 s. The first bake used 32 rays and the walls came out blotchy; raising it to 256 still took only 24.5 s. The first purple, at 15 lumens, was invisible next to the bulb; it went to 40. A light that is there to tell the story has to be seen.

{{pic pics-r3/charts/chikins-room-4.webp | Chart. The room's lamps (lumens, as baked).}}

The room tells you what it is without a label. Potato's door is shown by the purple under it. Studio 56's door is shown by the shop light pouring out.

{{pic pics-r3/room-arrive.webp | The room from where the wormhole puts you: Potato's door (shut, purple under it) and Studio 56's door (open, its shop light pouring out), with his CN in neon between them.}}

Then ChikinNuglet looked at it:

> "Redo my room so it isn't part of the backrooms. No more white walls, bare pine and one bulb. It should be me, Chikin. All made in the studio, piece by piece, nothing generated."

The first room read as an empty liminal room, not as anyone's. The lesson the second crew wrote down is the best one about rooms in the project: a room is who lives in it.

So the second room has 2,056 bricks, each its own box over lime mortar; an oiled plank floor and a red cotton rug; his CN mark in neon, 4.04 m of 12 mm tube, between the two doors; a riff wall of 22 of his own project lines, written by the studio's pen on cards pinned over a kraft sheet, with arrows between them and the scrapped ones crossed out; a cluttered bench with a half-built fish tank, the simulated copper coil, an empty lava lamp, a soldering iron, offcuts and mugs; and a little red stove with a pot on the boil.[^pot]

{{pic pics-r3/room-riff-bench-kitchen.webp | The second room, left to right: the riff wall (his decision lines on cards, written by the studio's pen, arrows between them), the cluttered bench, and the little red stove with a pot on the boil.}}

The pot is physics too. 1,500 W at 74 % into 2 litres of water by the heat law; held at 100 C, the rest goes to steam. 0.48 g of steam a second; about 120,000 bubbles a second at 2.3 mm (160 drawn a second, each the merged vapour of about 750); a steam plume rising at 0.3 to 0.6 m/s, against 0.44 from line-plume theory. The bubbling sound comes from each bubble's own Minnaert frequency.

Two things went wrong that are worth knowing. The garage's bake had been dividing point and spot lamps by its sample count, 12, so they came out 12 times too dim: a 450 lumen bulb gave the riff wall 1.7 lux from 1.9 m, where about 9.6 was expected. It was fixed in this room's copy; the garage's file was reported, not touched. And the riff wall's first handwriting was 7 mm on 76 mm notes, sized for a desk, and unreadable from across the room. The lesson: check one texel by hand against inverse-square before trusting a bake. And write as big as the card takes.

The look has not been judged against a photo, and the brick colour is RECALLED: there are no brick optics on the shelf. On November 28 the second room was built and waiting for ChikinNuglet's review.

One number is retired. An earlier notebook line said the first room had "97 pieces". The file has 89 boxes, the page's copy has 89, and the 97 could not be traced to any file. The file wins.

full report: supplement S-chikins-room

### Ooze Potato

<a id="ooze-potato"></a>

The question, in the notebook's words: fill his real outline with the shelf's oobleck inside a stretchy skin. Drop him, punch him. What does he do?

Oobleck is cornflour and water. It runs like a liquid when you pour it and jams like a solid when you hit it. Potato is 1.55 m tall at this scale.[^ooze]

**Version 1** (November 21) used his outline at 1.55 m, a skin of the shelf's springiest rubber with a 3 cm wall, and the shelf's classic oobleck. He was dropped 0.5 m, and punched with a 5 kg medicine ball at 15 m/s. The testing box's own 6 cm ball had passed straight through him, so a bigger ball stood in.

He squashed to 81 % of his height (1.25 m), spread to a half-width of 1.051 m (from 0.81 at rest), and up to 23.9 % of the ooze jammed solid on impact. He rebounded taller, to 1.555 m, and settled lumpy. Filled like that, he weighs about 2.2 tonnes: 1,993.5 kg of fill and 210.4 kg of skin. His canon weight, 9.1 kg, is unchanged. This is a bench test, not a change to him.

{{pic pics-r3/charts/ooze-potato-0.webp | Chart. His height after a 0.5 m drop: version 1 (rubber, 3 cm) and the final version 3 (silicone, 4 cm).}}

{{pic pics-r3/ooze-drops.webp | Version 1, the drop: the blocky first try.}}

The punch numbers are not trustworthy. His cage points are about 30 cm apart, so the punch ball partly tunnels through him and ends up under the floor in the last frame. The lesson: check that the thing doing the hitting is bigger than the cage spacing.

**Version 2** came after ChikinNuglet's note:

> "you keep breakign the rules"

So the body was moulded by hand from playdough, with a fabric bag as the skin. The dough sprang back to a ball and the fabric crumpled. Rejected, with the recipe kept for later.

**Version 3** took his advice literally:

> "just shape a hollow potato and swap the material"

His canon shape, the one the 3D Potato is built on, was hollowed by the shelf's hollow tool with a 2 cm wall, the shell swapped to rubber and the inside to oobleck. Then the skins: jelly rubber wrinkled, shelf rubber left faint dimples, 2 cm silicone almost worked, and after ChikinNuglet asked for "a little stiffer or thicker", 4 cm silicone was chosen. On the drop it squashes to about 90 % (1.40 m) and springs back to his shape. A punch barely dents him. Shape first, then swap the material: the studio way.

{{pic pics-r3/ooze-final.webp | Version 3 final (silicone, 4 cm wall): the drop (top) and the punch (bottom). It squashes to about 89 % and springs back; a punch barely dents him.}}

**Three fills.** The same skin (160.64 kg) filled three ways and dropped 0.5 m:

| fill | fill mass | lowest height |
|---|---|---|
| oobleck | 2,108.86 kg | 1.36 m (88 %) |
| polyester stuffing | 26.96 kg | 1.44 m (93 %) |
| air | 0 | 1.44 m (93 %) |

There is no answer key in the real world: no measured squash of a filled skin was found to compare with. The only check is inside: the height read from the saved frames matches the run's own recorded minimum (1.25 m). How bouncy rubber really is has not been measured on the shelf, and the shelf says so. The crew's notes and the files disagree in places (83 % against 81 %, 2.1 tonnes against 2.2, 89 % against 90 %), and the files are used. The three-fills run is read from its own data file, because nobody wrote it up.

{{pic pics-r3/charts/ooze-potato-1.webp | Chart. The same skin with three fillings, dropped 0.5 m.}}

full report: supplement S-ooze-potato

### a bell

<a id="bell"></a>

Could the studio make a bell's sound from nothing but its shape and its metal, with no recording and no preset, and does it ring like a real tuned bell?

The studio wrote a finite-element solver for anything round: a cross-section turned about an axis, with n waves round the rim. It was checked first on an exact answer, a thin ring's bending frequencies by Rayleigh's formula: worst error 0.30 %. On the bell it matches a standard dense solver to every printed digit.

The bell itself is a church-bell section drawn from textbook proportions (from memory), at 160 mm, in brass C26000. As drawn, it was 369 cents out of tune: the hum, the lowest partial, sat at 0.36 of the prime instead of 0.50.

So it was tuned the way a bell founder does it on the lathe: by its shape. A search over six section knobs (thicknesses, flare, shoulder) moved toward a real bell's partial ratios. The frequencies are never set directly. The tuned bell's hum, prime, tierce, quint and nominal sit within 4.4 cents of a real bell's (3.4 cents rms). The coarse mesh used for the search was checked against the fine one: under 0.1 % change.

Then it was struck with a steel clapper (Hertz contact, 70 microseconds at 1.2 m/s), and each partial was left to radiate and decay. It weighs 2.10 kg. Its prime is 2,071 Hz. The hum rings longest, 6.4 s, because at this size it radiates poorly and keeps its energy. Every partial's peak in the rendered sound file sits within 0.03 cents of the solver's frequency.

{{pic pics-r3/bell-sound.webp | The bell's strike, as the run plots it: the sound over time, its spectrum with the solver's partials marked, and the section that was turned. Tuned, five partials sit within 4.4 cents of a real bell.}}

The part that is most worth reading is what was not fitted. Five ratios were fitted with six knobs. The rest are predictions: the deciem comes out 50 cents sharp, the twelfth 76 flat, the upper partials 127 to 158 flat, and the (2,2) mode 270 sharp. That is where this model and a real bell part company, and it is written down.

What is weak: the brass loss factor, 3e-4, is from memory, bounded by a recalled big-bell decay (the first recalled value, 1e-3, made the prime die in half a second, and no brass bell does that). The radiation treats the bell as a sphere of its mean radius, outer face only. The starting proportions are recalled, not one measured bell. And it is heard dry, with no room echo. Answer key one: the thin ring's exact formula. Answer key two: real bells' partial ratios, as given in Wikipedia's article on the strike tone, after Rossing. PASS against both.

notebook entry: bell

### the village

<a id="village-potato-forest"></a>

Potato's home address is the 404, and the last thing the studio built for his site was his home: a potato forest. Five crews in a row (Grows Back, Still Loading, Drawn Round, Third Charm and Times One), every piece from the shelf or made the shelf's way.

The grass is the turf tool's lawn with each blade cut as a 1 or a 0, bent by the shelf's wind at Beaufort 3, and later glitching on the gusts. The potato plants are moulded and hung under gravity with the tree tool's own method; there is no potato species on the shelf, and that is logged as a gap. The rock is the moor's own tors and boulders, re-meshed, rounded, then chiselled into flat facets and inked. A clone chops a stalk, and the stalk falls as a rigid rod on its hinge.

{{pic pics-r3/village-wide.webp | The potato forest, wide, with Potato in it.}}

What the crews found is in the notebook. Green ash is too stiff for a giant herb: a 4 m stalk rang at 13 Hz and never moved in the wind, so polyethylene's stiffness (0.23 GPa) stands in. The turf's real 0.3 mm blade lies flat at knee height in a Beaufort 3 breeze, so the digit blades are cut 3 mm thick. Potato's sun-side skin in the village light measures within 4 of Vega's canon on every colour channel; his feet had been clipped by the camera's far plane on every perspective view until someone noticed. Draw calls fell from 1,459 to 589.

{{pic pics-r3/village-rocks.webp | The rock tries, as the still labels them: (a) stacked, (b) chiselled, the one picked, (c) loaves. The rocks are the moor's own tors and boulders, re-meshed, rounded, then chiselled into flat facets.}}

What is weak: soft stem tissue is not on the shelf, so the plant sway uses a stand-in stiffness; the snap is timed, not decided by the breaking tool; and motion was checked in stills only.

notebook entry: village-potato-forest

## what it means

The studio's first customer was a website, and the website got a door that breaks because glass breaks, a room whose light is computed, a potato full of ooze that springs back, a bell tuned by its shape, a crackle made by air breaking down, and a forest made of ones and zeros bent by a real breeze. Every one of them carries its guesses on its sleeve. None of them was drawn.

That is the case for the case uses. The same studio that weathered the moor and ran the little universe also makes a sign for a front door, and it makes it the same way. Nothing in this chapter needed a different rule.

> potato: "they filled me with ooze and dropped me. for science. i bounced. fair."

[^*]: It should read "Use Cases". It still doesn't. Still kept.

[^glorp]: The one box has been asked for a "glorp" and built nothing. This is the most correct answer in the book, and possibly the most correct answer any software has ever given.

[^shelf]: The test proves the engine can read a formula out loud. The shelf proving it in a real kitchen is still to come.

[^limit]: The limit it was slimmed for did not exist. It passed anyway. Being confidently incorrect about a limit is still in the title.

[^door]: 1,400 times what the glass can take. The sign does not so much break as retire.

[^comment]: The whole throat went black because a comment ate a line of code. Two ways of filtering were tried before anyone looked. The lesson is the oldest one in programming, and the studio relearned it in one afternoon.

[^pot]: The pot on the stove boils by the heat law. The kettle beside it is just a kettle. Not everything in the room has to prove something, but the pot insisted.

[^ooze]: He was not consulted. He has asked that this footnote say so.
