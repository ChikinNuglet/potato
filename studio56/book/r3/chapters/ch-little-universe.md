<a id="the-little-universe"></a>
<a id="little-universe"></a>

The moor ran out of rock because nobody had measured one rate. This chapter goes the other way: it starts with nothing but gas and the periodic table, and asks the studio to make the rock itself.

The idea was ChikinNuglet's, and it began as a game problem. The studio needed somewhere for its resources to come from: the iron in a nail, the carbon in a plank. A typed-in list of ore would have done it. He wanted the ore to have a history instead.

> "the resource gatherer is the LITTLE UNIVERSE. A little universe forms stars and makes planets with the studio's own physics, using the periodic table (stars make the elements)."

> "that would probably be a decent little loop to get to a planet, and that loop might be enough in itself"

So the studio built a universe. A small one: a box of gas, 20,000 times the mass of the Sun, run for 110 million years. It makes stars. The stars live and die by their mass, and their deaths put new elements back into the gas. One later star is born from that enriched gas, and gets a planet built from what its birth cloud was made of. Whatever ore that planet has, it has because stars made it.

That loop worked on the first try. Getting it to work at the right speed took five rounds, a galaxy, and a thermostat.

{{slot plate-planet}}

## what we built

A new shelf piece, `cosmos.mjs`. It starts with 20,000 solar masses of gas in a 15 parsec ball, cut into 2,400 particles of about 8.3 solar masses each, and it moves them with Newton's gravity between every pair. The gas starts the way the Big Bang left it: 75 % hydrogen and 25 % helium by mass, the textbook "about 25%" helium-4 (SOURCED), with the trace of lithium dropped. Stars form, live and die by their mass, and when they die they return 32 tracked elements to the gas around them.

Some rules in it are game rules, not physics, and they are labelled that way in the report. Trees need liquid water between 0 and 40 C, and more than 50 parts per million of carbon in the crust. A planet holds air only above 0.3 Earth masses. The size of a mining claim, and the bar for whether an ore deposit exists at all, are game rules too.

The run was kept small on purpose: two seeds per round, one process at a time, at low priority, with a guard that pauses everything when the Mac gets busy. One cloud took about 6 to 16 CPU-minutes.[^laptop]

## round 1: the loop works, far too fast

Both seeds made a planet. Seed 1 made an icy granite world of 1.56 Earth masses at -3 C, with copper, zinc, lead and nickel sulfide ores. Seed 2 made a warm, wet world of 0.83 Earths at 69 C; its hot early disk boiled off the sulfur, so its copper came out native and it had no zinc or lead at all. Both planets were iron-poor and oxygen-rich.

{{pic pics-r3/lu-seed1-r1.webp | Seed 1, round 1: the stills sheet.}}

The reason they were short of iron is real astronomy. The box had 133 to 151 core-collapse supernovas, but only 1 to 3 type Ia supernovas in 110 million years, and the type Ia kind makes most of a galaxy's iron and arrives late.

The reason the round was rejected is less flattering. About 60 % of the gas turned into stars in the first 10 million years or so. By 110 million years, 77.7 % (seed 1) and 79.4 % (seed 2) of the gas was stars. Real clouds turn a few percent into stars (RECALLED). The little universe was eating itself.

Two causes were found, and both are in the record. A speed cap on supernova blasts was throwing away about 97 % of the blast momentum: the explosions were being politely turned down. And a bug fired star formation at 10 % per free-fall time per particle, with each firing taking 30 % of 32 neighbours, which adds up to roughly 100 % of the gas per free-fall time. The lesson the crew wrote down: count what a cap throws away, so the loss is a number and not a hunch.

ChikinNuglet's note on round 1 was short:

> "Fix the supernova push. Make the blasts strong enough that only a few percent of the gas turns into stars, like real clouds"

## round 2: right for a while

Over a real cloud's lifetime the star share was in range: 8.6 % and 4.5 % at 30 million years. Over the full 110 million years it was not, at 28.1 % and 26.1 %. The box was sealed, so it kept every bit of its spent gas, and that gas fell back in and formed stars again after about 60 million years.

{{pic pics-r3/charts/little-universe-7.webp | Chart. Seed 1: share of the cloud turned into stars over time, in each round.}}

{{pic pics-r3/charts/little-universe-8.webp | Chart. Seed 2: the same, in each round.}}

{{pic pics-r3/lu-seed1-r2.webp | Seed 1, round 2, as one sheet: the gas cloud, its clumps, the first stars and supernovas, the planet, and the base and its piles (91 one-of-a-kind items).}}

Opening the walls brought the share down to 12.5 % (seed 1), but it blew the box empty by about 60 million years. With no metals left in it there was no rocky planet. The sealed planets, meanwhile, were tiny and metal-poor: 0.093 and 0.13 Earths.

The lesson is one of the best in the book. A cloud does not make its own planets' metals. It borrows them from a galaxy. Fixing one number by opening the box broke the thing the box was for.[^box]

## round 3: add the galaxy

So, in ChikinNuglet's words:

> "Add the galaxy around the box so gas the blasts push out comes back slowly with more metals"

The first full galaxy run, round 3a, failed. It made no rocky planet in either seed. The box blew empty by 20 million years, and about 34,500 solar masses of returning gas fell straight through the box and left again. Returning gas needs somewhere to settle, and a rule for which gas can escape.

With both of those added, round 3 brought the iron home: 26.6 % and 26.2 % iron in the planets, with an oxygen to iron ratio like the Sun's (10.6 and 9.7, against the Sun's 9.5). Seed 1 landed in the star-share target at 8.5 %. Seed 2 did not, at 19.0 %, because its first cloud collapsed before any feedback acted. Two seeds is the minimum: one passing seed had been hiding a numerics problem that the other one showed.

{{pic pics-r3/charts/little-universe-9.webp | Chart. The planet's mass by round and seed.}}

{{pic pics-r3/charts/little-universe-10.webp | Chart. The planet's bulk iron by round and seed.}}

{{pic pics-r3/lu-r3.webp | Round 3, with the galaxy round the box: seed 1 (top) and seed 2 (bottom).}}

## round 4: one birth doing too much

Seed 2's 19.0 % had a strange cause. It had made 2,810 solar masses of stars in a single birth. About 1,100 particles had been crushed inside the smallest smoothing length, and a birth took 30 % of every cold particle within reach. That is a numerics bug, not physics. A birth now takes at most its 64 nearest cold neighbours.

After that, the star share at 110 million years was 7.2 % (seed 1) and 11.8 % (seed 2). The planets came out at 0.333 Earths (1.04 AU, -3.2 C, ice) and 0.512 Earths (0.99 AU, 69.2 C, liquid seas). Neither passed the tree rule.

**Round 4b** was a diagnosis only, and it found two things. Both planets failed the tree rule on temperature alone: the greenhouse came from water only, the same +42.7 K on both, and the air had no make-up at all. And separately, the renderer had been glowing any gas hotter than 5,000 K pink. It now scales the glow with how much of the gas is ionised, and the before and after frames are both kept. A render rule can look exactly like physics.[^pink]

{{pic pics-r3/lu-pink-fix.webp | The pink-glow render fix: before and after. Gas over 5,000 K had glowed pink; the glow now scales with the ionised share.}}

## round 5: real air

ChikinNuglet approved real air ("Yes, add it"). Round 5 gave each planet an atmosphere made from what it outgasses: nitrogen with the water, carbon dioxide from 20 % of its carbon, a greenhouse from that air (3 K per doubling of CO2), ice that reflects half the sunlight, and a weathering thermostat in the form Walker published in 1981. The nitrogen-to-water ratio and the CO2 share are guesses, and are labelled GUESS. Because the clouds were saved, round 5 re-ran only the planets, in seconds.

Seed 1 came to 3.8 C, up from -3.2. It has 0.63 bar of air (nitrogen 0.63 bar, CO2 141 Pa), its thermostat balanced, it has liquid water, and trees grew on it: 5 planks and 3 beams went into the studio's piles.

Seed 2 came down to 54.8 C, from 69.2. It has 0.93 bar of air, and its thermostat pulled CO2 all the way to its 1 Pa floor. It is still too hot. It gets 1.91 times the sunlight Earth does.[^parked]

{{pic pics-r3/charts/little-universe-11.webp | Chart. R5: surface temperature before and after the air and thermostat. The tree rule (a game rule) needs liquid water and 0-40 C.}}

{{pic pics-r3/lu-r5.webp | Round 5, real air: seed 1 (top) and seed 2 (bottom).}}

The first thermostat check had asked for a damping of 0.5, which was a guess. It was fixed to the law's own 0.61, and passed.

## what the answer keys say

| result | answer key | studio | verdict |
|---|---|---|---|
| mass books | every atom in equals every atom out, element by element | about 1e-15 of the mass, every run (about 3e-15 in the report's summary) | PASS |
| how many stars of each mass | Kroupa's slope, 2.3 (SOURCED) | 2.317 measured | PASS (bench test) |
| metals in all the stars together | the Sun: Z 0.0201, O/Fe 9.54 | 0.0206, 9.57 | PASS, but by construction |
| a planet from Sun-mix gas at 1 AU | Earth's iron / oxygen / silicon / magnesium: 32.1 / 30.1 / 15.1 / 13.9 % | 0.94 Earths; 28.4 / 33.1 / 16.9 / 15.1 % | PASS (within 5 points each; bench test) |
| star share | real clouds: a few percent (RECALLED) | 7.2 % and 11.8 % | seed 1 in range, seed 2 not |
| the thermostat | Walker's law, damping 0.61 | matches | PASS (after the check was fixed) |
| the planets themselves | none | | no answer key: each is one of a kind by design |

The third row needs saying plainly, and the report does. The supernova yields in the box are scaled so that a whole population of stars makes the Sun's pattern of metals. So when the whole population makes the Sun's pattern of metals, that proves the scaling works. It does not prove the universe is right. A match by construction is not a match.

What does hold, every run, element by element, is the plainest result in the chapter: the books close.

## what failed

The status is PARTIAL. Seed 1 meets the few-percent star target, seed 2 does not. Seed 2's planet is still too hot for trees. Many inputs are recalled or guessed, and each one says so. The metals match is by construction. The planet's iron reached 25 to 27 %, against Earth's 32.1 %.

And one miss belongs to the record itself. The Long Context's November 26 edition listed the little universe's write-up as missing. The report was written two days later, on November 28, and the record kept the miss.

## what it means

A planet with a history is now a thing the studio can make. Its iron came from stars that died in a box, its air from what its rock breathed out, its trees from whether that air kept it warm. Every seed makes a different one. That is what the loop was for, and it works.

What does not work yet is getting both seeds to behave like real clouds at the same time, and that is said in every summary of this work, including this one.

Part two of the little universe is held back on purpose. It goes up when its own paper is published.

<a id="little-universe-part-two"></a>

full report: supplement S-little-universe

<a id="cave"></a>
## the cave

In seed 1, the sunlike star born from the richest gas was a 0.91-solar-mass star, born at 50.8 million years. Its planet became the start of a different question, and that question became its own paper.

The question was where, on a planet like that, life's building blocks could pile up to the levels lab experiments need. The studio zoomed in from the planet to the places people usually suggest: a tide pool, a lake, hot springs, vents in the sea floor. The shore and the vents fell short. Then ChikinNuglet asked:

> "what about an underground cave?"

and, for precision:

> "like limestone or something?"

The best place turned out to be exactly that: a closed, dark cave pool fed by a warm spring.[^1] With no outlet and no sunlight, amino acids kept building up for a million years and reached about half a mole per litre, and chains grew to 14 units. The pool also turned into saturated brine, which stops membrane-like bubbles from forming, until a rare fresh-water flood diluted it for decades to centuries. In heated cracks in the rock, chains of 40 to 60 letters formed.

{{slot plate-cave}}

The paper says plainly what it is not: "Nothing in the simulation copies itself, and none of it is life." Most of its rates are recalled from the literature or guessed, and each is labelled.

It went up on Zenodo on 29 November 2026 as *A dark cave pool as a concentrator of prebiotic building blocks: a checkable simulation from a star-forming cloud down to one pool*, credited to ChikinNuglet (question and direction) and Claude (simulation and text), doi 10.5281/zenodo.24642570. Potato is not in it, on purpose. That paper is ChikinNuglet's.

### the garbage run

Later runs gave every chemical bond a lifetime based on measurements, and in the hot cracks the chains stalled near 13 letters. The broken pieces piled up and looked like waste. ChikinNuglet asked for them to be kept and reused instead of thrown out. Run R50, on 28 November, did it: a pairing shield, rejoining at the nicks, scraps stitched onto templates, and energy books for every broken end.

The answer was no, and it was said plainly. Nicks did rejoin, and the books closed. But scraps were never stitched on: zero in ten years. At 60 C only 71 of 842,306 broken ends rejoined, so the cap of about 13 letters stands (strands reached 12 to 14). At 25 C strands reached 30 to 36 letters, but they did that with or without reuse, so reuse added nothing.

The run's own verdict starts kindly and ends honestly:

> "broken pieces aren't garbage. Their cyclic ends carry energy and do rejoin on a template at the measured rate, and the books close. But too few are held long enough"

It ends the way the cave work's verdicts keep ending, with two words: "Not life."

His hunch was worth the run. The answer was no. Both are on the record, which is the whole idea.

full paper: ChikinNuglet and Claude, Zenodo, 29 November 2026

<a id="galaxy-film"></a>
## a galaxy, forming to a song

The last piece in this branch of the studio is the loudest. ChikinNuglet wanted to see the studio's cosmos move to one of his own songs, *Xmas 6*:

> "I pictured a render of a video representation of a universe or galaxy forming with the music driving the celestial events we get to see" / "more like we see it from a distance, and then zoom through and see things happen up close"

So the studio made a film: 126.8 seconds, one camera journey, the song laid on top. The first cut was finished on 6 December 2026; the second, with zooms into real events, on 8 December. This is about the second.

{{film now/xmas6-galaxy-v2-720p.mp4 | Xmas 6, the galaxy film (v2, December 8 2026).}}

### what is physics and what is the song

Most of it is physics. A gas-rich disk settles, cools and forms star clusters, and the clusters' stars live and die by their mass, using the same star numbers as the little universe. The galaxy's mass books close to about one part in 10^15.

But a galaxy does not care about a song. So the song's hand is written down as game rules, each one labelled, and the film says so in one small line at the start and the end.

- **The song clock.** About 10 million years of galaxy per second of song. 127 seconds of song is about 1.27 billion years.
- **Births on the beats.** Gas that is ready to make stars only turns into star clusters on a beat, and how much depends on how loud the song is. Off the beat, none.
- **The low D carves the arms.** A two-arm spiral push whose strength follows the song's lowest notes: a D at 36.7 Hz, and the D above it.
- **The hold.** From 97.71 to 101.12 seconds the song goes nearly silent, the camera stops beside one star, and the galaxy's clock stops with it.
- **The stretched flash.** A supernova's light lasts months, which at 10 million years a second would be invisible, so its flash is shown stretched. That is a display rule, not physics. Its push on the gas runs in real time.

The satellite galaxy that hits the disk at about 86 seconds follows its own orbit. Only its start was chosen, so that it arrives during the loud part.[^2]

### what the checker found

The film's checker tried to break both the galaxy and the camera, and asked one question above the rest: can you see the music driving the galaxy?

- **In the data, yes.** Every one of the 32,730 star clusters in the film's run was born within 0.024 s of its own beat. In the same galaxy run with the music off, only 22.7 % landed on a beat, and nothing locked.
- **On screen, during the fly-through, weakly.** In the long flight through the disk, the picture brightens only about 6 % on each beat (about 2 % with the music off): two or three new points a frame, among thousands of moving ones. The strongest beat you actually see is the stretched supernova flashes, a display rule, landing 0.33 s after each beat. The far opening, the collision and the pull-back carry the beat better.
- **The hold is frozen bit for bit.** 81 frames, identical to the last bit; the camera moved 0 kpc.
- **The arms are real in the sim and not shown on screen.** From 27 to 40 seconds of song, 62 % of the births landed on the arms (34 % with the music off). But cold gas is not drawn, the camera is inside the disk for the fly-through, and the far opening has almost no low D in it. On screen, unproven.

The checker's line on the first cut still stands for the second, whose camera is the same outside the zooms: "Nobody faked anything. The catches are the gap between 'true in the numbers' and 'you can see it'."

### the zooms

For the second cut ChikinNuglet asked for detail and for real events, close up:

> "we dont invent stuff, just whatever the sim says is happening, we zoom in and get some good footage."

The run's own records picked three.

- **A star nursery** (65.0 to 68.2 s), where 1.44e8 solar masses of stars were born over 9 loud beats.
- **A supernova.** A star of 22.9 solar masses, made by the nursery on the loudest beat (68.175 s), goes off 3.99 million years later (68.574 s), and the zoom follows its blast into the run's own gas in slow motion (a display rule).
- **The satellite hitting the disk** (85.25 to 86.5 s, at 444 km/s), and the births it sets off on the next beats.

The supernova is shown in visible light only. Its hot gas shines in X-rays, but painting X-rays in a false colour was ruled out: the colour comes only from the studio's own light curves. A narrowband H-alpha filter, the kind real telescopes use on nebulae, was tested on the remnant. The star cluster around it outshines the shell, so that window was left as rendered.[^3]

The second cut's own checker, on whether it reads: PARTIAL. There is more detail in the fly-through and the zooms (3 to 8 times more resolved stars), but the supernova shows no event, and the labels are too small for a phone.

Potato rides along. He dissolves into his binary at the start, follows the camera through the film and the zooms, says what is happening in his own lines, and re-forms at the end. The numbers on screen are plain science labels in the scene, each one pointing at where the number lives. Potato has no arms to point with.

the film: a separate file in this record (*Xmas 6*, second cut, 8 December 2026)

[^laptop]: The universe ran on a laptop, at low priority, with a guard that paused it whenever the Mac got busy. Somewhere in there a star waited for an email to finish sending.

[^box]: The lesson cost one empty universe. As tuition goes, that is cheap.

[^pink]: For a while, every hot gas cloud in the little universe was pink because the renderer liked pink. This was caught, labelled and fixed, and the pink frames are kept, because the record keeps its embarrassments.

[^parked]: A fair excuse. Nobody blames a planet for where it parked.

[^1]: The tide pool had the sea, the sun and a head start. The cave had "or something". The cave won.

[^2]: The galaxy did not choose the song. The song did not choose the galaxy. A game rule introduced them.

[^3]: The honest picture of a supernova at this distance turned out to be mostly a bright cluster with a faint secret in it. That is a finding, and it stayed in.
