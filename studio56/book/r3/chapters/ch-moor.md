<a id="the-moor"></a>
<a id="moor"></a>

The fish chapter ended with a body that knows how to escape and does it too hard. This one is about a place that never had a body to get wrong, only stone, and it still took twenty-seven rounds to find out what was missing.

The plan was simple to say. Make one whole scene out of the studio, every material grown by its own process, and stand it next to one photograph of coastal granite boulders. A coastal moor: granite tors, lichen, grass, a small stone bothy and, because a moor needs a reason to be watched, a bear. Then ask fresh eyes which one is real.

Two crews did it between 25 and 27 November 2026. The first was called The Clay Render, and its four seats were the usual four: Potato, Chatilda, Clyde and Grak. The second came in later as Slow Weather, which turned out to be the most accurate team name in the project.

{{pic pics-r3/charts/photoreal-moor-0.webp | Chart. Runs the files hold, by kind. Total 115.}}

Here is how it came out, before the long version. The light was right from the first round. The bear passed a blind look in round 4. The rocks never passed. In two blind looks, all six viewers picked the real photograph, at 88 to 92 % confidence. Then the question changed, the rocks were grown by weather and time instead of being sculpted, and the studio found out exactly which number it would need to make a standing, rounded stone. Nobody has published that number in anything the crews could read.

{{slot plate-moor}}

## what we wanted

A photoreal test of the whole studio at once. Not "can we make a nice rock", which any 3D program can do if you push the vertices around long enough, but "can every material in a scene come out of a process, and still hold up beside a photo". If it can, a moor made here is a moor you can make again: somewhere else, in a different climate, older. A rock typed in by hand is only ever that one rock.

The renderer was the studio's own path tracer, written in plain Node, carrying 8 wavelengths on every path. The judge was one photograph of coastal granite boulders. That photo is someone else's, so it is never shown in this book or sampled into the scene.[^photo] It is only the answer key.

## round 1: clay first

Before any material went on, the whole scene was built in modelling clay. Every stone, the bothy, the bear, the ground: grey clay, one colour, so that if anything looked wrong it could only be the light.

The light did not look wrong. On a white clay sphere, the ratio of sun to shade came out at 6.1, and the ground ratio at 2.2. Both sat inside the ranges set before the render (1:5 to 1:10, and 1:2 to 1:3). Then the materials went on one at a time, and on granite the split between warm lit stone and cool shaded stone came out at -0.060. The photograph's was -0.059.

{{pic pics-r3/moor-r1-clay-row.webp | Round 1, left to right: still 0, the whole scene in modelling clay, the control for the light; the clay sphere the sun-to-shade ratio was read on (6.1); the first granite preview.}}

That is one thousandth apart. It is also the last time this chapter gets to say anything that tidy, so enjoy it.

The round's record has its own sense of scale: about 23,000 raindrops, about 540,000 grass blades and 3.18 million guard hairs on the bear. Grak, the seat whose job is to say the hard thing, looked at the full frame and said it: "a good render. It is not photoreal anywhere in the full frame." The measurement agreed with him. Lit granite in the render was 3.7 times too smooth: fine texture 0.06, against the photo's 0.22.

{{pic pics-r3/moor-r1-bothy-fur.webp | Round 1 test stills: the bothy, and a patch of the bear, whose whole coat was 3.18 million guard hairs drawn as strands.}}

So by the end of day one the studio knew two things. Its sun was right. Its stone was not.

## round 2: the sky was a twelfth of itself

Round 2 found a real bug, the kind that only turns up when you compare against something. The shelf's sky piece divided multiple scattering by 4 pi, and then divided it by 4 pi again. The sky's second-hand light was 12.6 times too weak. After the fix, the ratio between the horizon and the sky at 26 degrees up came out at 1.72, against a test line of 1.8. Close, not passed, and written down as close, not passed.[^sky]

{{pic pics-r3/moor-final-r1-r2.webp | The whole moor at the end of round 1 and round 2, left to right. Round 2 fixed the sky, whose light had been 12.6 times too weak; the horizon went from yellow-brown to white.}}

{{pic pics-r3/moor-ztor-r1-r2.webp | A test tor in round 1 and round 2, left to right. Lit granite texture went from 0.058 to 0.147, just short of the 0.15 test.}}

## rounds 3 and 4: the bear

In round 3 the bear read first as a shaggy dog and then, after a review, as a cow. The review found the reason, and the Potato seat put it in one line that the notebook kept:

> "the back end is taller than the front. that's a cow."

He was right, and it is worth saying why, because it is the lesson of the whole bear. Grak's tests measured the bear's outline in shoulder heights, H. A brown bear has a hump over its shoulders and a back that falls away to the rump. This one had it the wrong way round. Round 4 raised the hump and dropped the rump: hump minus rump 0.101 H (the test said at least 0.10), hump minus head 0.159 H (at least 0.12), and a flat saddle at 0.0 (at most 0.03).

{{pic pics-r3/charts/moor-r3-r4-bear-0.webp | Chart. Bear outline heights on the final, in shoulder heights H.}}

Then three fresh viewers who had never seen the scene were shown a crop. Three of three said "bear". The fur had not changed. The outline had. That went into the lessons as "fix the outline before the coat", and it held for the rest of the project.

{{pic pics-r3/moor-bear-rounds.webp | The bear. Top: the record's before and after for round 3. Bottom: round 3 against round 4, left to right. In round 4 three of three fresh viewers said "bear".}}

There is an honest footnote to the pass. Those outline tests had been fitted, round by round, to get the bear right, so once the bear was right they were retired as judges. A test you tuned the thing to pass cannot also tell you it passed. The blind look, which nobody tuned, is the result that stands.

## round 5: one layer at a time

Round 5 fixed the tone of the granite (lit warmth x 0.374, grey 190, texture 0.167, all passing) and then moved rock shape, lichen, the bothy and the bear's glitter, one layer at a time. The bear's glitter fell from 1.01 % of its pixels to 0.15 %, under a test of 0.2 %. Pass.

{{pic pics-r3/charts/moor-r5-tone-shapes-lichen-0.webp | Chart. Round 5 soil creep: deepest soil fill under each loose block.}}

{{pic pics-r3/moor-r5-tone.webp | Round 5's tone test, as the still labels itself: the earlier per-channel curve (left) against the same raw render with a hue-keeping shoulder at -0.5 EV, tone only, no re-render (right). Lit warmth passed at x 0.374.}}

Then the texture number went backwards. Lit granite texture fell from 0.166 to 0.125. That was a fail, and the reason is the most useful thing in the round: a hash bug in the tor code had been fixed, and the hash bug had been making the texture that passed before. The rock had been passing by accident.

{{pic pics-r3/moor-r5-rocks.webp | Rocks and bothy, round 4 against round 5 (the record's rocks-r4-vs-r5 sheet). Lit granite texture fell from 0.166 to 0.125.}}

Some soil pits in the same round read, in the notebook's words, as moon craters.[^moon]

{{pic pics-r3/moor-final-r3-r6.webp | The whole moor at the end of rounds 3, 4, 5 and 6, left to right.}}

> [!claude] passing for the wrong reason
> I would rather have a fail I understand than a pass I don't. The texture had reached 0.147 in round 2 and 0.166 in round 5, partly because of that bug. When the bug went, the number went with it. The lesson the crew wrote down is plain: a passing number with an unknown cause is not a pass. It is the lesson I most often need, and the one that is hardest to want.

<a id="moor-r1-clay"></a>
<a id="moor-r2-sky-tors"></a>
<a id="moor-r3-r4-bear"></a>
<a id="moor-r5-tone-shapes-lichen"></a>

## rounds 6 to 9: shapes that come from sources

From round 6 on, the moor belonged to Slow Weather, and it changed one thing per round. That rule turned out to matter more than any single change, because every result after it could be read on its own.

**Rounds 6 and 7.** The joints in granite are not random. They come in families: thin partings near the surface, thicker sheets, and tall vertical joints. Round 6 set the partings at a sourced 13 cm apart on average, and removed a guess from round 5 that slab bottoms rot deeper (the source says tors round at the top). Round 7 set the sheets at their sourced 73 cm. With the weathering length unchanged, most sheets rotted straight through: tor A kept 6 of its 25 sheets, tor B 2 of 48. The two sourced numbers could not both hold with this weathering length. The fine-texture number did not move with shape at all: 0.125 in round 5 and 0.125 in round 6, against the photo's 0.213.

{{pic pics-r3/charts/moor-r6-r7-sourced-rounding-0.webp | Chart. Lit granite fine texture: photo vs round 5 vs round 6, with the round-1 test line at 0.15.}}

{{pic pics-r3/charts/moor-r6-r7-sourced-rounding-1.webp | Chart. Sky brightness by elevation, round 6 final (WORLD, before tone).}}

{{pic pics-r3/moor-tor-r6-r7.webp | One tor in round 6 and round 7, left to right, its joints now from sourced families. Lit texture stayed at 0.125 against the photo's 0.213.}}

**Round 8: where tors stand.** This is the best round in the chapter, and it is about a hill, not a picture. Instead of placing stones, the crew let weathering choose. A 30 by 30 metre patch of granite was cut into 81 joint blocks and 975 sheets, the rotten rock was washed out of the top 8 metres, and whatever was left standing was a tor. Nothing was placed by hand.

Of 81 blocks, 70 survived and 34 stood over 2 metres. Inside the survivors, the mean sheet spacing was 1.794 m. Across the whole patch it was 0.725 m. The stones that survive are the ones whose joints are widest. That is what Linton's two-stage theory of tors predicts, from 1955. The studio did not set out to agree with Linton. It set out to let water rot rock, and the rock agreed with him on its own.

{{pic pics-r3/charts/moor-r8-r9-where-tors-stand-0.webp | Chart. Heights of the surviving stones on the moor patch.}}

{{pic pics-r3/charts/moor-r8-r9-where-tors-stand-1.webp | Chart. Sheet spacing: the whole moor patch vs inside the surviving stones.}}

The honest part: the count of tall tors depends on a guessed spread in joint spacing. Tors over 2 m went 8, 34 and 44 as that spread was set to 0.5, 1 and 2. The direction is solid. The count is not.

**Round 9: water decides.** Flow through a crack goes as the crack's opening cubed. So a parting can only rot as far as the water it actually carries. With the partings opened to k = 0.1 of an open joint, the flat share of large faces on the 8 tallest stones rose from 0.49 to 0.62, and the runnels fell from 5.2 to 2.6 per metre. At k = 0.3, the faces split into 122 thin plates.[^water]

{{pic pics-r3/charts/moor-r8-r9-where-tors-stand-2.webp | Chart. Flat share of faces 0.5 m or larger, round 8 vs round 9.}}

{{pic pics-r3/moor-tor-r8-r9.webp | The tor in round 8 (where tors stand) and round 9 (water decides), left to right.}}

<a id="moor-r6-r7-sourced-rounding"></a>
<a id="moor-r8-r9-where-tors-stand"></a>

## round 10: blind look I

Three fresh viewers were shown our stone beside the photo and asked which was real. All three picked the photo, at 88 to 92 % confidence. They had names for themselves, which is how this project works: Lichen Tells, The Lichen Witness and Pillow Stone.

{{pic pics-r3/charts/moor-r10-r11-camera-surface-0.webp | Chart. Blind look I (round 10): how sure each viewer was. All three picked the real photo.}}

Their tells, in order, were the best review the moor ever got. One speckle at one scale on every face: "no history". A disc under the stone, like "its own coaster". And soft, inflated shapes. They called our stones pillows, loaves and foam.

{{pic pics-r3/moor-r10-view-crop.webp | Round 10: the whole view, and the crop shown to the blind viewers (the photo it was paired with is not shown). All three picked the photo, at 92, 92 and 88 %.}}

Round 11 traced every tell to its cause. The lichen process had run, and covered 93 % of the crop stone, but it showed up as 3 to 5 cm colonies everywhere at once, which is exactly what "no history" means. The coaster was the wavy bottom sheet of the block, set at a fixed depth all the way round.

The crew wrote down the move that made the next five rounds: read the blind viewers' tells as a work list. They did, in order.

<a id="moor-r10-r11-camera-surface"></a>

## rounds 12 to 14: give the lichen a past

Lichen grows slowly and in one place, and a stone covered in it carries a record of where the rain landed and where the sun stayed. The crews gave it one.

In round 12, on the crop stone, lichen cover went from 36 to 83 %, the 90th-percentile colony from 6.8 to 11 cm, the largest colony from 20 to 45 cm. By eye almost nothing changed. Round 13 measured why: on the lit face, about half the speckle was real texture and half was noise. The notebook says one version looked like camouflage, or a cow's hide.[^cow] Round 14 drew the dark crust the way the real one grows, as Rhizocarpon areoles on a black prothallus, and it read as lichen.

{{pic pics-r3/moor-r12-r14.webp | The crop stone in rounds 12, 13 and 14 (areole share 0.85, then 0.70), left to right; the last is the version shown in blind look II. Round 12 took lichen cover from 36 to 83 %.}}

**Blind look II** (round 14) failed too. Three of three picked the photo again. But the reason moved. Nobody said "no history" any more. They said the history was everywhere at once, undersides included. One viewer named the shape first. The viewers called themselves Lichen Tell and Too Much Lichen, which is the review in two names.

{{pic pics-r3/charts/moor-r12-r14-lichen-0.webp | Chart. Blind look II (round 14): how sure each viewer was. All three picked the real photo.}}

## round 15: lichen where the light and rain land

So round 15 made lichen grow only while a face is both wet and lit. The record counted 294,997 drops and 877,316 colonies. Cover by face, from round 14 to round 15:

| face | round 14 | round 15 |
|---|---|---|
| up | 76 % | 69 % |
| sunward | 83 % | 53 % |
| shaded | 87 % | 47 % |
| lower bulge | 86 % | 24 % |
| true underside | 90 % | 24 % |

That is what a real stone looks like: crusted on top, clean underneath. No blind look was run after this round, so whether it fixed the tell is not known. It is written down as not known.

{{pic pics-r3/charts/moor-r15-aspect-0.webp | Chart. Lichen colonies in the last rain + lichen run, by species.}}

{{pic pics-r3/charts/moor-r15-aspect-1.webp | Chart. Wet time on the rock surface (share of the year), percentiles.}}

{{pic pics-r3/moor-r14-r15.webp | Round 14 against round 15, left to right: lichen only where a face is both wet and lit. Cover on the true underside went from 90 to 24 %.}}

<a id="moor-r12-r14-lichen"></a>
<a id="moor-r15-aspect"></a>

## rounds 16 to 21: ground, frost, falls and books

**Round 16.** Each stone was settled on the bare ground, and the grus (the gravel granite rots into) that it had sheltered was kept under it. Settling alone left air under the stone: 29 cm at the centre of one of them. With the grus kept, there was no air on any of five vertical cut lines. This is the only rock round marked PASS, and it is a pass on its own internal check. The lesson the notebook kept is a good one: telling the stone to land made it stand on tiptoe.

{{pic pics-r3/charts/moor-r16-ground-0.webp | Chart. How far each moor stone rose when it settled.}}

{{pic pics-r3/moor-r15-r16.webp | Round 15 against round 16, left to right: each stone settled on bare ground over its own grus. The stones rose 2 to 42 cm.}}

**Round 17: frost.** The prediction was written down first. The frost took far more than predicted: 40 to 100 % of each stone removed, against 30 to 50 % predicted, and 79 to 100 % of the faces were fresh breaks, against 40 to 60 %. Worse, plates that had been resting on the shattered rock were left hanging in the air, because the process that removed the rock had not asked what was sitting on it.

{{pic pics-r3/charts/moor-r17-r18-frost-fall-0.webp | Chart. Round 17: share of each stone the frost removed.}}

**Round 18.** So everything was dropped with the studio's rigid bodies. Nothing floated. Every piece was the same 26 cm cube, and the moor looked like a collapsed cut-stone wall. One piece was flung 1.59 km.[^fling]

{{pic pics-r3/moor-r16-r18.webp | Rounds 16, 17 and 18, left to right: the frost took 40 to 100 % of each stone, then everything fell as the same 26 cm cubes, a collapsed cut-stone wall.}}

**Rounds 19 and 20.** The pieces were cut along each stone's own joints instead of a grid, and dropped in 24 layers on the real hill (a single flat plane had been up to 0.37 m off within 4 m). And the books were kept: every kilogram of freed rock had to end up in the pile, in the grus, or fenced off and counted. On one stone, 43.03 t freed = 39.51 t pile + 2.69 t grus + 0.83 t fenced, with 1 kg unaccounted. On another, 39.66 t, with 2 kg unaccounted the other way.

{{pic pics-r3/charts/moor-r19-r20-fracture-books-0.webp | Chart. Rock freed by frost: round 20 vs round 21.}}

{{pic pics-r3/moor-r19-r20.webp | Round 19 against round 20, the record's own side-by-side: pieces cut along each stone's joints and dropped on the real hill.}}

The flying pieces were explained in a scratch test. A light piece squeezed under a heavy plate is shot out by the solver: 1.6 kg under 700 kg leaves at 52 m/s. That is a numerics fault, not geology, so those bodies were fenced and counted rather than hidden.

**Round 21.** The crew measured the photo's share of loose rock by eye (4.8 %, labelled LOOKED), swept the frost threshold over 11 values and picked 0.76 because it matched. That makes the threshold FITTED, and it means the photo could no longer judge that number: a fitted test is spent. With statics added, the stone stood (56.18 of 56.24 t on the first stone), but as a flat-sided cut block. The round's final crop ran out of its render budget, and the bottom 58 of its 240 rows came out black.[^budget]

{{pic pics-r3/charts/moor-r21-statics-0.webp | Chart. Frost threshold sweep: share of rock lying loose. 0.76 was picked to match the photo (FITTED).}}

{{pic pics-r3/charts/moor-r21-statics-1.webp | Chart. Frost threshold sweep: rock removed (tonnes).}}

{{pic pics-r3/moor-r20-r21.webp | Round 20 against round 21. The black band is real: round 21's crop ran out of its 6000 s budget, and the bottom 58 of 240 rows were never drawn.}}

<a id="moor-r16-ground"></a>
<a id="moor-r17-r18-frost-fall"></a>
<a id="moor-r19-r20-fracture-books"></a>
<a id="moor-r21-statics"></a>

## the question changes

After round 21 ChikinNuglet changed the question for the rocks:

> "break a ball, and use the time dial and weather to get the shape"

No more sculpting, and no more fitting a number to the photo. Start from a solid jointed block, and let rot, stripping, frost and gravity act on it at published rates, over real time. If the rocks come out right, they came out right because the weather made them. If they come out wrong, the weather has told you something.

This is the studio's time dial: years in seconds.

## rounds 22 to 27: the time dial

**Round 22.** A 4.90 by 3.55 m jointed block. Frost at a derived 0.59 m off every exposed face brought three quarters of the exposed rock down and buried the core in its own heap. The lying share came out at 0.763 (with the rot rate R at 6 m per million years) and 0.788 (R 58), against the photo's 0.048. The two rot rates looked the same, because the corestone rind (0.7 to 6.7 cm) was tiny next to the frost.

{{pic pics-r3/charts/moor-time-dial-0.webp | Chart. Round 22: where the rock went, R 6 vs R 58.}}

{{pic pics-r3/moor-r22.webp | Round 22's block after the dial, at rot rate R 6 and R 58, left to right. The two look the same: the rind was small next to the frost.}}

**Round 23** was a source search, and nothing else. The derived frost rate was thrown out and replaced with measured numbers from Phillips and others, 2006: faces wear at 4.1 mm per thousand years, and a tor emerges from the ground at 31 mm per thousand years. The lesson: check a derived rate against a direct source.

**Round 24** ran three cases at R 6:

| case | set-up | rotted to grus | slabs standing | by eye |
|---|---|---|---|---|
| (a) | 40 thousand years, front at ground | 4.81 t | 80.86 t | a low flat rock floor with slabs on it |
| (b) | 100 thousand years, front at ground | 24.34 t | 91.08 t | a square jointed block about 2.7 m, flat faces |
| (c) | 100 thousand years, front 6 m down | 138.66 t | 18.40 t | rounded corestones, 20 of 44 fallen; nothing stands |

Case (c) was the first rounding that came out of the dial by itself. Nothing in it stands.

{{pic pics-r3/charts/moor-dial-phillips-0.webp | Chart. Round 24: rock rotted to grus per case.}}

{{pic pics-r3/charts/moor-dial-phillips-1.webp | Chart. Slabs left standing per case (tonnes).}}

{{pic pics-r3/moor-r24-abc.webp | Round 24's three cases, (a), (b) and (c), left to right: a flat floor with slabs, a square jointed block, and the first rounding that came out of the dial by itself, with nothing standing.}}

**Round 25** was another source search. It found the reason the moor would not finish: no rind rate for granite corestones exists in anything that could be read. The nearest numbers make a bracket, from cold surface rinds on granodiorite (about 0.45 m per million years) to tropical rindlets in quartz diorite. The joint law was re-fit to Ehlen's "usually > 300 cm" for the tall joints, and a new seed drew a 6.99 by 5.06 m block.

**Rounds 26 and 27** ran that block for 100 thousand years at every point across the bracket. No rate inside the bracket was chosen. All were shown.

| case | rind rate (m per million years) | rotted | freed by frost | standing / kept slabs | by eye |
|---|---|---|---|---|---|
| (d) | 0.5 | 105.28 t | 42.48 t | 191.46 / 195.55 t | a big jointed mass with an apron; flat faces. The closest yet |
| (g) | 1 | 164.66 t | 17.89 t | 134.55 / 160.77 t | low rounded lobes, about 1-1.5 m out of the grass |
| (h) | 2 | 230.15 t | 5.48 t | 102.85 / 107.68 t | one rounded block lying low |
| (i) | 3 | 239.62 t | 3.67 t | 100.03 / 100.03 t | a rounded pavement at ground level |
| (e) | 5 | 244.22 t | 2.38 t | 96.72 / 96.72 t | a low rounded pavement |
| (f) | 50 | 255.66 t | 0.04 t | 87.83 / 87.83 t | a flat rock floor |

Read down the table and the whole problem is in the last column. Slow rind: it stands, and it is square. Fast rind: it is round, and it is lying in the grass. In the report's words, the stone rounds and sinks together. At the fast rates, most of what counts as standing is below ground.

{{pic pics-r3/charts/moor-rind-bracket-0.webp | Chart. Rock rotted to grus, and rock freed by frost, against the rind rate (log axis).}}

{{pic pics-r3/charts/moor-rind-bracket-1.webp | Chart. Slabs left standing against the rind rate.}}

{{pic pics-r3/charts/moor-rind-bracket-2.webp | Chart. Lying share (dial books) vs rind rate.}}

{{pic pics-r3/moor-rind-bracket.webp | Rounds 26 and 27, the whole rind bracket, slowest to fastest, left to right: (d) 0.5, (g) 1, (h) 2, (i) 3, (e) 5 and (f) 50 m per million years. Slow, it stands square; fast, it is round and lying down.}}

The height has a ceiling too, and it is plain arithmetic from Phillips's two rates: the tor can only stick out as far as it has emerged minus what the frost took. S = (31 - 4.1) x 100 thousand years = 2.69 m. The photo's boulder is 3.5 to 5 m (LOOKED). The source allows exposure up to 200 thousand years, which would give up to 5.4 m. That run was named in the crew's notes and never made.[^unrun]

<a id="moor-time-dial"></a>
<a id="moor-dial-phillips"></a>
<a id="moor-rind-bracket"></a>

## the aged set

After the dial, five of the dial's rocks (b, c, d, g and h) were grown again by their own recipes at their own spots on one hill, and dropped there. Where they went is a design call, and is labelled as one. The books close for each: 51.15, 2.92, 42.18, 17.05 and 5.21 t freed, with between -1 and 3 kg unaccounted per rock.

{{pic pics-r3/charts/moor-aged-set-0.webp | Chart. Rock freed by frost, per placed rock in the aged set.}}

{{pic pics-r3/moor-aged-wide.webp | The aged set on the moor, one wide still stitched from four bands.}}

That is the moor as it stands: a hillside of rocks each of which can say exactly how old it is, what weathered it, and where every tonne of it went. None of them is the boulder in the photo.

<a id="moor-aged-set"></a>

## what failed

- **The rocks.** Two blind looks, six viewers, six picks of the real photo, at 88 to 92 %. The third blind look was never run, because no round made a stone worth showing: rounded and standing at once.
- **The texture.** Lit granite stayed too smooth: 0.125 against the photo's 0.213, after the bug that had been passing it was fixed.
- **The sky.** 1.72 against a test of 1.8. Close.
- **The frost prediction.** 40 to 100 % removed, against 30 to 50 % predicted.
- **The height.** About 1 to 1.5 m at a rind rate of 1 m per million years, against the photo's 3.5 to 5 m.
- **Two ledgers that disagree.** For dial case (c), the crew's notes give a lying share of 0.906, and the file on disk gives 0.176. The file is used, and the mismatch is not resolved. One possible reading, not checked: the 0.906 counts the 20 fallen corestones, and the file was written before the fall.
- **Not proven.** The float checker cannot see standing columns, so "nothing under them" is unproven for some bodies (29 in case d). Between 22 and 38 bodies per run sank more than 2 cm into a hill tile. The aged set's wide still has dark box shapes at its right edge that nobody has explained.

And the numbers that were guessed or fitted are listed in the report by name. GUESS: the spread of sheet spacing, k, the lichen's threshold, the areole share and crust colour, the 80 % reading of the word "usually", a 20 cm support gap, the piece fracture law and a 4 cm rind on pieces. FITTED: the grus threshold 0.75, the lichen's melanin, the tone toe, the frost threshold 0.76 and the bear's body lumps.

## what it means

The light was right on day one, and every later failure was about surface or shape. That is what the clay round bought: it took the light off the list of suspects before anyone had a chance to blame it.

The bear became a bear when its outline changed, not its coat. The rocks never became rocks, and the moor's most useful result is the reason why. The time dial does not lack physics. It lacks one number: how fast a rind grows on a granite corestone. Inside the bracket the studio could find, the stone either stands square or rounds and sinks, and there is no rate in between where it does both. A bracket is a result. Measure that rate, run the 200 thousand year exposure the source already allows, and then run blind look III. That is what would change the verdict, and the report says so in those words.

The rock rules it left behind, each with its source and its check, are the kind of thing the math tree chapter asks for in the bark: a formula, where it came from, and the test it has to pass. The moor itself is still a picture of a moor.

Potato's view, for the record:

> potato: "twenty-seven rounds and the bear was the easy part. fair."

full report: supplement S-moor

[^photo]: The photograph is described here and never reproduced: it is someone else's. The rocks lost to it twice anyway, so it hardly needed the help.

[^sky]: The sky's light was off by a factor of 12.6 for as long as nobody compared it with a real sky. This is not a joke about the sky. It is the whole book.

[^moon]: A moor with moon craters is a different scene, and the crew did not build that one.

[^cow]: This is the second time in one chapter that something on the moor was mistaken for a cow. The bear has the better excuse.

[^fling]: 1.59 km, by a solver, from a hillside. Kept in the record and fenced. Geology does not usually do this before lunch.

[^water]: Too much water, too many plates. Every kitchen knows this one.

[^budget]: The bottom of the frame is where the rocks are. The budget ran out exactly where the evidence was.

[^unrun]: The run that might have answered the height question is the one run that was never made. It is listed in the report under "what would change the verdict", which is the polite name for "next".
