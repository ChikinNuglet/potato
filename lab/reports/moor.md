---
title: The photoreal moor: 27 rounds of granite, lichen and time, judged beside one photo
date: 2026-11-27
status: FAIL
entries: photoreal-moor, moor-r1-clay, moor-r2-sky-tors, moor-r3-r4-bear, moor-r5-tone-shapes-lichen, moor-r6-r7-sourced-rounding, moor-r8-r9-where-tors-stand, moor-r10-r11-camera-surface, moor-r12-r14-lichen, moor-r15-aspect, moor-r16-ground, moor-r17-r18-frost-fall, moor-r19-r20-fracture-books, moor-r21-statics, moor-time-dial, moor-dial-phillips, moor-rind-bracket, moor-aged-set
---
# The photoreal moor: 27 rounds of granite, lichen and time, judged beside one photo
*Studio 56, ChikinNuglet. Written by Claude (Fair Copy) from the runs' own files, 2026-11-28.*

## Abstract
The question was whether a coastal moor (granite tors, lichen, grass, a stone bothy, a bear) could be made from the studio's own processes and stand beside one photograph of coastal granite boulders. A second question followed: can the rocks get their shape from weather and time, instead of being sculpted? Two teams ran 27 rounds between 25 and 27 November 2026 with a plain-Node spectral path tracer and a chain of rock processes: joint grids, chemical rot, water in cracks, lichen growth, frost, rigid-body falls and mass books. The files back about 115 countable runs: 49 kept renders, 36 process records in the project's `fields/` folder and 30 records copied from a temporary session folder. The light was right from round 1: the warm/cool split between lit and shaded granite was -0.060 against the photo's -0.059. The bear passed a blind look in round 4 (3 of 3 fresh viewers said "bear"). The rocks never passed. Blind looks I (round 10) and II (round 14) both failed, with all six viewers picking the real photo at 88-92 % confidence. On the time dial (rounds 22-27), no sourced rate gave one stone that was both rounded and standing: as the rind rate rises, the stone rounds and sinks together. The main limit is that the deciding rate, the corestone rind rate in granite, is not published in anything the teams could read, and many other numbers are GUESS or FITTED.

## 1. Question
The job started as a photoreal test of the whole studio: one scene, every material made by a process, judged against one photo of coastal granite boulders. After round 21, ChikinNuglet changed the question for the rocks: "break a ball, and use the time dial and weather to get the shape". The rocks were then to come from a jointed block plus rot, stripping, frost and gravity, at published rates, with nothing moulded.

This matters for the studio because a shape that comes out of a process can be made again for a new place, a new climate or a new age. A shape typed in by hand cannot.

## 2. Method

### 2.1 Light and camera
- Renderer: `render/trace.mjs`, a CPU path tracer in plain Node. It carries 8 wavelengths on every path (36 behind a switch since 27 November, see the light-and-colour report). The sun is a 0.53 degree disc, so shadow edges are soft by geometry.
- Sky: `stock/sky.mjs` (made in round 1), single scattering on a round Earth plus a multiple-scattering estimate after Hillaire 2020. Sun spectrum from ASTM G-173, Rayleigh after Bucholtz 1995, maritime aerosol (optical depth 0.0944 at 550 nm, Angstrom exponent 0.6, single-scattering albedo 0.99, g 0.75), ozone cross-sections after Serdyuchenko, Kasten-Young airmass.
- Camera: eye 1.6 m, 26 mm-equivalent lens, sun at 10 degrees elevation. White balance on a white card in the scene's own sun and sky. From round 5, a tone curve on luminance only (hue kept), -0.5 EV.

### 2.2 The rock processes, in order of appearance
- **Weathering front (rounds 1-7).** Each block rots in from every joint face. Soundness is the product of 1-D diffusion answers, erf(d / L), from each face, so corners (three faces) round first, then edges (two). Rock below a soundness threshold becomes grus (0.75, picked by eye in round 1 and labelled FITTED).
- **Joint spacings (rounds 6-8, 26).** Partings at 13 cm mean, sheets at 73 cm mean, verticals "usually > 300 cm" (Ehlen 1994, via the GCR volume 14 text).
- **Where tors stand (round 8).** `process/moor.mjs` weathers a 30 x 30 m patch: 81 joint blocks, 975 sheets, grus washed out of the top 8 m. Nothing is placed.
- **Water in partings (round 9).** Flow through a crack goes as aperture cubed (the cubic law, q = rho g a^3 J / 12 mu), so a parting rots only as far as the water it carries. Partings get aperture k times an open joint.
- **Lichen (rounds 12-15).** Spores land as a Poisson process over 1000 years, more where the stone stays wet. Crusts grow at Bradwell 2010's Rhizocarpon rates (0.29-0.67 mm/yr in diameter). From round 15 a crust grows only while wet and lit, and holds only where net growth beats a threshold ACT_MIN.
- **Ground contact (round 16).** Each stone's lowest sound rock is set on the bare ground, and the grus it sheltered stays under it.
- **Frost and falls (rounds 17-21).** Over-weathered plates shatter. The pieces and the kept plates are handed to the studio's rigid bodies (`touch.mjs`), dropped in layers on the real hill, with granite friction rows (Barton & Choubey 1977, RECALLED). Every kilogram goes on the books: freed = pile + grus + fenced + waiting.
- **The time dial (rounds 22-27).** `render/dial.mjs` starts from a solid block cut by the sourced joint grid. From round 24 it uses Phillips et al. 2006: faces wear at 4.1 mm/kyr, the tor emerges at 31 mm/kyr, so after exposure T the tor stands S = (31 - 4.1) x T out of the ground and frost takes F = 4.1 x T off the outer faces. A rot front and a corestone rind act along the joints. The freed rock falls with the rigid bodies.

### 2.3 Parameters

| parameter | value | label | where |
|---|---|---|---|
| parting spacing (mean) | 13 cm | SOURCED (Ehlen 1994 via GCR) | rounds 6 on |
| sheet spacing (mean) | 73 cm | SOURCED (Ehlen 1994 via GCR) | rounds 7-8 |
| vertical joint spacing | "usually > 300 cm"; read as 80 % over 3 m, mean 4.99 m | SOURCED words, GUESS reading | rounds 26-27 |
| spread of sheet spacings (CV) | 1.0 | GUESS (swept 0.5 / 1 / 2) | round 8 |
| grus threshold | 0.75 | FITTED by eye | round 1 on |
| parting aperture factor k | 0.1 (0.3 tried) | GUESS | round 9 |
| Rhizocarpon growth | 0.29-0.67 mm/yr | SOURCED (Bradwell 2010) | round 12 |
| crust areole share | 0.70 | GUESS | round 14 |
| lichen hold threshold ACT_MIN | 0.3 (0.15 tried) | GUESS | round 15 |
| frost threshold FROST_UF | 0.76 | FITTED to the photo | round 21 |
| face wear | 4.1 +/- 0.2 mm/kyr | SOURCED (Phillips 2006, abstract) | rounds 24-27 |
| tor emergence | 31 +/- 2 mm/kyr | SOURCED (Phillips 2006, abstract) | rounds 24-27 |
| exposure T | 40, 100 kyr (up to 200 allowed) | SOURCED range (Gunnell 2013) | rounds 24-27 |
| rot front depth | 0 or 6 m | SOURCED maximum, secondary (Two Bridges Quarry growan "up to 6 m": GCR vol. 14 site description, read through a search summary) | round 24 |
| rot rate R | 6, 58 m/Myr | SOURCED range, secondary (search-result summaries: 58 m/Myr Rio Icacos, as in Buss et al. 2008; 6-14 m/Myr Sri Lanka charnockite; warm sites only) | rounds 22-24 |
| corestone rind rate | 0.5 to 5 m/Myr bracket; 1, 2, 3 inside it | ends SOURCED, secondary (granodiorite moraine rinds, a GSA abstract; Rio Blanco quartz diorite rindlets, Fletcher et al. 2006 and Buss et al. 2008; felsic, not granite); inside NOT sourced | rounds 26-27 |
| bear melanin | x3 | FITTED | round 1 |
| tone toe | fitted to the lit/shade test | FITTED (test then retired) | round 5 |

### 2.4 Pass rules, written before the runs
- **Blind look** (rounds 4, 10, 14): three fresh viewers with no context, one look each, our crop beside the photo's crop at the same pixel count. Pass line for the rocks: at least 2 of 3 do not say pillow / cushion / bread / foam, and at least 1 picks wrong or is unsure.
- **Number tests** in VERDICT.md, set before each round (for example: sky brightness at the horizon over 26 degrees at least 1.8, after the CIE clear sky; lit granite fine texture at least 0.15; bear glitter under 0.2 % of its pixels). A test that a number was fitted to is retired.
- **Round 17** carried a written prediction (flat share of large faces ~0.85, fresh break faces 40-60 %, 30-50 % of each stone removed).
- **Time dial**: the photo is a CHECK only. Its loose share (4.8 % of the volume lies loose, LOOKED) and its boulder size (5-8 m long, 3.5-5 m tall, LOOKED) are compared after a run, never fed in.

### 2.5 How it was run
One heavy render at a time at `nice -n 15` on an older MacBook Pro. Crops for the dial rounds were 360 x 480 at 12 samples per pixel, 6-12 minutes each. The round-22 rigid fall took 23.5 minutes for 3,877 bodies, inside the 30-minute cap. Rebuilds from the seed are byte-identical (md5 checks in DONE.md, for example round 27 case g: 586b9a4f73b758d39de3342e95c440ad).

## 3. Results

### 3.1 How many runs the files hold
{{fig photoreal-moor 0 | Runs the files hold, by kind. Total 115.}}

The chart's rows give 49 kept renders, 36 process records in `fields/` (time-dial recipes and falls, aged-set falls, round-21 falls, the moor patch and its settling, soil creep, the rain and lichen pass, turf tables) and 30 records copied from the session scratchpad into `lab-notebook/extract/moor-kept/` (22 of them are count-only runs in one sweep log). The session scratchpad also held 71 run logs and 92 test images. That folder is temporary, so those are not counted.

### 3.2 Rounds 1-5: the whole scene, layer by layer
{{fig moor-r1-clay 1 | Still 0: the whole scene in modelling clay, the control for the light.}}

Round 1 built everything in clay first, then switched on one material at a time. The light check passed: on a white clay sphere the sun/shade ratio was 6.1 and the ground ratio 2.2, both inside the ranges set beforehand (1:5-1:10 and 1:2-1:3). On granite, shade minus lit chromaticity x was -0.060 against the photo's -0.059. Grak's verdict on the full final: "a good render. It is not photoreal anywhere in the full frame." Lit granite was 3.7 times too smooth (fine texture 0.06 against 0.22).

Round 2 found a real bug: `sky.mjs` divided multiple scattering by 4 pi twice, making it 12.6 times too weak. After the fix the horizon/26 degree ratio was 1.72 (test 1.8: close, not passed).

{{fig moor-r3-r4-bear 0 | Bear outline heights on the final, in shoulder heights H.}}

Rounds 3-4 were the bear. In round 3 it read as a shaggy dog, then a cow: the team's review found the back end standing taller than the front. Round 4 raised the hump and dropped the rump: hump minus rump 0.101 H (test at least 0.10), hump minus head 0.159 H (at least 0.12), saddle 0.0 (at most 0.03). A blind look on a crop: 3 of 3 said bear.

Round 5 fixed the tone (lit granite warmth x 0.374, grey 190, texture 0.167: pass) and moved rock shape, lichen, the bothy and the bear's glitter one layer at a time. Bear glitter fell from 1.01 % to 0.15 % (pass). But lit granite texture went backwards, 0.166 to 0.125 (fail): a hash bug fixed in `tor.mjs` had been making the texture that passed before.

{{fig moor-r5-tone-shapes-lichen 0 | Round 5 soil creep: deepest soil fill under each loose block.}}

### 3.3 Rounds 6-9: shapes tied to sources
Round 6 set partings at the sourced 13 cm and removed a round-5 guess that slab bottoms rot deeper (the source says tors round at the top). Round 7 set sheets at the sourced 73 cm; with the weathering length unchanged, most sheets rotted through (tor A kept 6 of 25 sheets, tor B 2 of 48). The two sourced numbers could not both hold with this L. The fine-texture number did not move with shape (0.125 in both round 5 and round 6; photo 0.213).

{{fig moor-r6-r7-sourced-rounding 0 | Lit granite fine texture: photo vs round 5 vs round 6, with the round-1 test line at 0.15.}}

Round 8 let weathering choose where tors stand. Of 81 blocks, 70 survived and 34 stood over 2 m. Inside the survivors the mean sheet spacing was 1.794 m, against 0.725 m for the whole patch: tors stand where joints are widest, as Linton's two-stage theory predicts. The count is sensitive to a guessed spread: tors over 2 m went 8 / 34 / 44 at CV 0.5 / 1 / 2.

{{fig moor-r8-r9-where-tors-stand 1 | Sheet spacing: the whole moor patch vs inside the surviving stones.}}
{{fig moor-r8-r9-where-tors-stand 0 | Heights of the surviving stones on the moor patch.}}

Round 9 made a parting rot only as far as the water it carries. At k = 0.1 the flat share of large faces on the 8 tallest stones rose from 0.49 to 0.62 and runnels fell from 5.2 to 2.6 per metre. At k = 0.3 the faces split into 122 thin plates.

{{fig moor-r8-r9-where-tors-stand 2 | Flat share of faces 0.5 m or larger, round 8 vs round 9.}}

### 3.4 Rounds 10-15: blind looks and lichen
{{fig moor-r10-r11-camera-surface 2 | The round-10 crop shown to the blind viewers (the photo it was paired with is not shown).}}
{{fig moor-r10-r11-camera-surface 0 | Blind look I (round 10): how sure each viewer was. All three picked the real photo.}}

Blind look I failed on both counts. All three viewers called our stone pillows, loaves or foam and picked the photo at 88-92 %. Their tells, in order: one speckle at one scale on every face ("no history"), a disc under the stone like "its own coaster", soft inflated shapes. Round 11 traced the tells: the lichen process had run (93 % cover on the crop stone) but showed as 3-5 cm colonies everywhere; the coaster was the wavy bottom sheet set at a fixed depth.

Rounds 12-14 gave the lichen a history. In round 12, on the crop stone, cover went 36 to 83 %, colony p90 6.8 to 11 cm, largest colony 20 to 45 cm; by eye almost nothing changed. Round 13 measured the noise: on the lit face about half the speckle was real texture. Round 14 drew the dark crust as Rhizocarpon areoles on a black prothallus, and it read as lichen.

{{fig moor-r12-r14-lichen 4 | Round 14 crop, areole share 0.70: the version shown in blind look II.}}
{{fig moor-r12-r14-lichen 0 | Blind look II (round 14): how sure each viewer was. All three picked the real photo.}}

Blind look II failed too, but the reason moved. Nobody said "no history" any more; they said the history was everywhere at once, undersides included. One viewer named the shape first.

Round 15 made lichen grow only while a face is wet and lit. Cover by face class, round 14 to round 15: up 76 to 69 %, sunward 83 to 53 %, shaded 87 to 47 %, lower bulge 86 to 24 %, true underside 90 to 24 %. No blind look was run after this round.

{{fig moor-r15-aspect 3 | Round 15: lichen where light and rain land.}}

### 3.5 Rounds 16-21: ground, frost, falls and books
Round 16 settled each stone on the bare ground (stones rose 2-42 cm) and kept the grus it sheltered under it. Settling alone left air under the stone (29 cm at the centre of moor 0,8); with the grus kept there was no air on any of five vertical cut lines. This is the only rock round marked PASS, on its own internal check.

{{fig moor-r16-ground 0 | How far each moor stone rose when it settled.}}

Round 17 added frost. The prediction was written first. The frost took far more than predicted: 40-100 % of each stone removed (predicted 30-50 %), fresh break faces 79-100 % (predicted 40-60 %). Plates kept above shattered rock hung in the air. Round 18 dropped everything with rigid bodies: nothing floated, but every piece was the same 26 cm cube, like a collapsed cut-stone wall.

{{fig moor-r17-r18-frost-fall 0 | Round 17: share of each stone the frost removed.}}

Round 19 cut pieces along the stone's own joints. Round 20 dropped them in 24 layers on the real hill (a single plane had been up to 0.37 m off within 4 m) and kept the books: on moor 0,8, 43.03 t freed = pile 39.51 + grus 2.69 + fenced 0.83, unaccounted 1 kg; on moor 1,8, 39.66 t, unaccounted -2 kg. The cause of pieces flying kilometres was found in a scratch test: a light piece squeezed under a heavy plate is shot out by the solver (1.6 kg under 700 kg leaves at 52 m/s). Those bodies were fenced and counted.

Round 21 measured the photo's loose share (4.8 %, LOOKED), swept the frost threshold over 11 values and picked 0.76 to match it. That is FITTED, so the photo could no longer judge that number. With statics added the stone stood (56.18 of 56.24 t on moor 0,8), but as a flat-sided cut block.

{{fig moor-r21-statics 0 | Frost threshold sweep: share of rock lying loose. 0.76 was picked to match the photo (FITTED).}}
{{fig moor-r19-r20-fracture-books 0 | Rock freed by frost: round 20 vs round 21.}}

### 3.6 Rounds 22-27: the time dial
Round 22 started from a 4.90 x 3.55 m jointed block. Frost at a derived 0.59 m off every exposed face brought three quarters of the exposed rock down and buried the core in its own heap. Lying share was 0.763 (rot R 6 m/Myr) and 0.788 (R 58), against the photo's 0.048. The two rot rates looked the same, because the rind (0.7-6.7 cm) was small next to the frost.

{{fig moor-time-dial 0 | Round 22: where the rock went, R 6 vs R 58.}}

Round 23 was a source search only. It replaced the derived frost rate with Phillips 2006's measured face wear (4.1 mm/kyr) and emergence (31 mm/kyr). Round 24 ran three cases at R 6:

| case | set-up | rotted to grus (t) | slabs standing (t) | by eye |
|---|---|---|---|---|
| (a) | T 40 kyr, front at ground | 4.81 | 80.86 | a low flat rock floor with slabs on it |
| (b) | T 100 kyr, front at ground | 24.34 | 91.08 | a square jointed block ~2.7 m, flat faces |
| (c) | T 100 kyr, front 6 m down | 138.66 | 18.40 | rounded corestones, 20 of 44 fallen; nothing stands |

{{fig moor-dial-phillips 0 | Round 24: rock rotted to grus per case.}}
{{fig moor-dial-phillips 4 | Round 24 case (c): the first rounding that came out of the dial by itself, but nothing stands.}}

Round 25 was another source search: no granite corestone rind rate exists in what could be read. The bracket runs from cold surface rinds on granodiorite (about 0.45 m/Myr) to tropical rindlets in quartz diorite. The joint law was re-fit to Ehlen's "usually > 300 cm" (the 80 % reading was set from the words before the block was compared with the photo), and seed 22 drew a 6.99 x 5.06 m block.

Rounds 26-27 ran that block at T 100 kyr across the bracket. No rate inside the bracket was chosen; all were shown.

| case | rind rate (m/Myr) | rotted (t) | freed by frost (t) | standing / kept slabs (t) | by eye |
|---|---|---|---|---|---|
| (d) | 0.5 | 105.28 | 42.48 | 191.46 / 195.55 | a big jointed mass with an apron; flat faces. The closest yet |
| (g) | 1 | 164.66 | 17.89 | 134.55 / 160.77 | low rounded lobes ~1-1.5 m out of the grass |
| (h) | 2 | 230.15 | 5.48 | 102.85 / 107.68 | one rounded block lying low |
| (i) | 3 | 239.62 | 3.67 | 100.03 / 100.03 | a rounded pavement at ground level |
| (e) | 5 | 244.22 | 2.38 | 96.72 / 96.72 | a low rounded pavement |
| (f) | 50 | 255.66 | 0.04 | 87.83 / 87.83 | a flat rock floor |

At the fast rates most of the standing mass is below ground.

{{fig moor-rind-bracket 0 | Rock rotted to grus, and rock freed by frost, against the rind rate (log axis).}}
{{fig moor-rind-bracket 1 | Slabs left standing against the rind rate.}}
{{fig moor-rind-bracket 3 | Case (d), rind 0.5 m/Myr: stands, with an apron, but flat-faced.}}
{{fig moor-rind-bracket 4 | Case (g), rind 1 m/Myr: rounded, but only about 1-1.5 m high.}}

The stone rounds and sinks together. Its height is capped by emergence: S = (31 - 4.1) x 100 kyr = 2.69 m, against the photo boulder's 3.5-5 m (LOOKED). The source allows exposure up to 200 kyr, which would give S up to 5.4 m. That run was named in DONE.md and not made.

### 3.7 The aged set
After the dial, five of the eleven dial rocks (b, c, d, g, h) were grown again by their recipes at their own spots on one hill and dropped there. The placement is a design call, not sourced. The books close for each: freed 51.15, 2.92, 42.18, 17.05 and 5.21 t, unaccounted between -1 and 3 kg.

{{fig moor-aged-set 0 | Rock freed by frost, per placed rock in the aged set.}}
{{fig moor-aged-set 1 | The aged set on the moor, one wide still stitched from four bands.}}

## 4. Checked against the answer key

| result | checked against | ours | key | verdict |
|---|---|---|---|---|
| warm/cool split, lit vs shaded granite (round 1) | the photo, same boxes (compare.py) | -0.060 | -0.059 | PASS |
| sphere sun/shade, ground (round 1) | ranges set before (1:5-1:10, 1:2-1:3) | 6.1, 2.2 | inside | PASS |
| sky horizon / 26 degrees (rounds 2-6) | CIE clear sky, test 1.8 | 1.72-1.73 | 1.8 | FAIL (close) |
| lit granite fine texture (round 6) | the photo, test line 0.15 | 0.125 | 0.213 | FAIL |
| bear outline (round 4) | Grak's tests (later retired: fitted) | 0.101 / 0.159 / 0.0 H | 0.10 / 0.12 / 0.03 | PASS, then retired |
| bear, blind look (round 4) | 3 fresh viewers | 3 of 3 said bear | 2 of 3 | PASS |
| bear glitter (round 5) | test under 0.2 % | 0.15 % | 0.2 % | PASS |
| survivors made of the widest sheets (round 8) | Linton 1955 (RECALLED), as a prediction | 1.794 vs 0.725 m | survivors wider | agrees |
| frost, round 17 | prediction written before | 40-100 % removed | 30-50 % | FAIL |
| rocks, blind look I (round 10) | 3 fresh viewers, pass line above | 3 of 3 picked the photo | at least 1 wrong or unsure | FAIL |
| rocks, blind look II (round 14) | same | 3 of 3 picked the photo | same | FAIL |
| ground contact (round 16) | air on 5 vertical cuts | 0 | 0 | PASS (internal) |
| books (rounds 20-27) | freed = pile + grus + fenced + waiting | -7 to +3 kg on tonnes | 0 | PASS (internal) |
| lying share, time dial (rounds 22-27) | the photo's 0.048 (LOOKED, CHECK only) | 0.001-0.788 (dial books) | 0.048 | no case near; see 6 |
| stone height (round 27) | the photo boulder 3.5-5 m (LOOKED) | ~1-1.5 m at 1 m/Myr | 3.5-5 m | FAIL |
| one rounded standing stone (rounds 22-27) | blind look III | not run: no candidate | | not run |

## 5. Trial and error
- **Clay first.** The clay control showed that the light was right before any material was switched on. Every later fail was about surface or shape, not light.
- **Know why a number passes.** Lit granite texture reached 0.147 in round 2 and 0.166 in round 5, partly because of a hash bug. When the bug was fixed the texture fell to 0.125. A passing number with an unknown cause is not a pass.
- **A fitted test is spent.** The tone toe (round 5), the bear's body lumps and the frost threshold (round 21) were fitted to tests or to the photo. Each of those tests was retired as a judge.
- **Fix the outline before the coat.** The bear became a bear when its silhouette changed, not its fur.
- **One change a round.** From round 6 on, Slow Weather made one change per round. Every result could then be read on its own: rounding, water, camera, lichen, ground, frost, falls, books.
- **Read the blind viewers' tells as a work list.** Round 10's tells, in order, became rounds 11-16. Round 14 showed the work had moved the tell, from "no history" to "history everywhere".
- **A process that removes rock has to ask what rested on it.** Round 17 left plates floating over shattered rock. Rounds 18-21 added rigid falls, layers, the real hill and statics.
- **Use the rigid bodies, not a cheap stand-in.** A talus height-map in round 22 stacked flat pieces into porous towers that looked like they floated.
- **Check a derived rate against a direct source.** Round 22's frost rate was derived from exposure ages and took most of a 2 m stone. Round 23 replaced it with a measured face wear rate.
- **A bracket is a result.** Rounds 24, 26 and 27 showed both ends and the middle, and did not tune between them.

## 6. Limits
- **The rocks never passed.** Two blind looks failed; the third was never run because no round produced a standing, rounded stone.
- **The deciding rate is not sourced.** No granite corestone rind rate was found. The bracket ends are felsic rocks (cold granodiorite surface rinds; tropical quartz-diorite rindlets), not granite, and every rate between them is "within the bracket, value NOT sourced".
- **Sources were read through abstracts and summaries.** Phillips 2006, Gunnell 2013 and the rind sources were read as abstracts. the 1962 Dartmoor tor study, Proc. Yorks. Geol. Soc. 33:315 was read only through secondary summaries. The ground-lowering numbers came from a blog summary.
- **Guesses and fits.** GUESS: CV of sheet spacing, k, ACT_MIN, areole share and crust spectrum, the 80 % reading of "usually", statics' 20 cm support gap, piece fracture law, 4 cm rind on pieces. FITTED: grus threshold 0.75, melanin, tone toe, FROST_UF 0.76, bear body lumps.
- **Round 24, case (c): the two records disagree.** DONE.md gives the lying-share CHECK as 0.906. The file on disk, `fields/dial-c.json`, gives 0.176. The file wins here, and the mismatch is not resolved. A possible reading, not checked: the 0.906 counts the 20 fallen corestones of the rigid fall as lying, while `dial-c.json` holds the dial's own books, written before the fall. The two ledgers also differ slightly for cases (a) and (b) (0.217 vs 0.219, 0.488 vs 0.49). The rigid-fall books (`frostfall-dial-*.json.gz`) match DONE.md to the kilogram (for example round 22 R 6: 61.86 t, -5 kg; `dial-R6.json` says -7 kg).
- **The run count.** About 115 runs are backed by files. The scratchpad's 71 logs and 92 test images are not counted, because that folder is temporary. Grouping the copied records differently moves runs between the "process" and "copied" rows, but not the total.
- **Not proven.** The float checker cannot see standing columns, so "nothing under them" is unproven for some bodies (29 in case d). Bodies sunk more than 2 cm through a hill tile: 22-38 per run. The round-21 crop ran out of budget (bottom 58 of 240 rows black). The aged set's wide still shows dark box shapes at its right edge, not explained.
- **What would change the verdict:** the 200 kyr exposure run (sourced, not made), a measured granite corestone rind rate, and then blind look III.
- **No reference photos are shown.** The yardstick photo of coastal granite boulders and the photos glanced at for LOOKS.md are other people's. They were never sampled into the scene and are not reproduced here.

## 7. Files and data
- Project: `game/experiments/photoreal-landscape/`: DONE.md (rounds 1-27), BOARD.md, VERDICT.md, SOURCES.md, LOOKS.md, `blind-r10/RESULT.md`, `blind-r14/RESULT.md`.
- Code: `render/trace.mjs`, `render/tor.mjs`, `render/dial.mjs`, `process/moor.mjs`, `process/rock.mjs`, `process/moor-rest.mjs`, `process/frostfall.mjs`, `compare.py`, `lichen-tests.mjs`, `rock-shape-tests.mjs`; shelf `game/assets3d/stock/sky.mjs`.
- Records: `fields/` (dial-*.json, frostfall-dial-*.json.gz, aged-fall-*.json, frostfall.json, moor.json, moor-rest.json, creep*.json, rock-tests.json, turf*.json); copied records in `game/experiments/lab-notebook/extract/moor-kept/` (see its README for how each was matched to DONE.md).
- Rerun (from the repo root, Node 22 on PATH): `nice -n 15 node game/experiments/photoreal-landscape/render/trace.mjs ...` with the flags in DONE.md for each round; the dial cases are rebuilt from seed 22.
- On the site: [../notebook.json](../notebook.json); entries [photoreal-moor](../#photoreal-moor), [moor-rind-bracket](../#moor-rind-bracket), [moor-dial-phillips](../#moor-dial-phillips), [moor-time-dial](../#moor-time-dial) and the round entries.

## References
- Barton, N. & Choubey, V. (1977). The shear strength of rock joints in theory and practice. Rock Mechanics 10: 1-54. doi:10.1007/BF01261801. (The friction values taken from it are RECALLED.)
- Bradwell, T. (2010). Studies on the growth of Rhizocarpon geographicum in NW Scotland, and some implications for lichenometry. Geografiska Annaler: Series A 92: 41-52. doi:10.1111/j.1468-0459.2010.00376.x. (Abstract read: 0.67 and 0.29 mm/yr.)
- Bucholtz, A. (1995). Rayleigh-scattering calculations for the terrestrial atmosphere. Applied Optics 34: 2765-2773.
- Ehlen, J. (1994), joint spacings on Dartmoor summit tors, as quoted in the Geological Conservation Review vol. 14, "Granite landforms" text (https://geoguide.scottishgeologytrust.org/p/gcr14/gcr14_granitelandforms). Ehlen's own paper was not located.
- Fletcher, R. C., Buss, H. L. & Brantley, S. L. (2006). A spheroidal weathering model coupling porewater chemistry to soil thicknesses during steady-state denudation. Earth and Planetary Science Letters 244: 444-457. doi:10.1016/j.epsl.2006.01.055.
- Buss, H. L., Sak, P. B., Webb, S. M. & Brantley, S. L. (2008). Weathering of the Rio Blanco quartz diorite, Luquillo Mountains, Puerto Rico: coupling oxidation, dissolution, and fracturing. Geochimica et Cosmochimica Acta 72: 4488-4507. doi:10.1016/j.gca.2008.06.020.
- Gunnell, Y., Jarman, D., Braucher, R. et al. (2013). The granite tors of Dartmoor, Southwest England: rapid and recent emergence revealed by Late Pleistocene cosmogenic apparent exposure ages. Quaternary Science Reviews 61: 62-76. doi:10.1016/j.quascirev.2012.11.005. (Abstract read.)
- Hillaire, S. (2020). A scalable and production ready sky and atmosphere rendering technique. Computer Graphics Forum 39(4).
- Linton, D. L. (1955). The problem of tors. Geographical Journal 121: 470-487.
- (1962). The origin of granite tors on Dartmoor, Devonshire. Proceedings of the Yorkshire Geological Society 33: 315-340. (Read through secondary summaries only.)
- Phillips, W. M. et al. (2006). Cosmogenic 10Be and 26Al exposure ages of tors and erratics, Cairngorm Mountains, Scotland: timescales for the development of a classic landscape of selective linear glacial erosion. Geomorphology 73: 222-245. doi:10.1016/j.geomorph.2005.06.009. (Abstract read, USGS publications page.)
- Snow, D. T. (1969). Anisotropic permeability of fractured media. Water Resources Research 5: 1273-1289. doi:10.1029/WR005i006p01273.
- Witherspoon, P. A. et al. (1980). Validity of cubic law for fluid flow in a deformable rock fracture. Water Resources Research 16: 1016-1024. doi:10.1029/WR016i006p01016. (Textbook cubic law.)
- ASTM G-173 reference solar spectrum; CIE clear-sky model (as used in SPECS-light.md).
- Kasten, F. & Young, A. T. (1989). Revised optical air mass tables and approximation formula. Applied Optics 28: 4735-4738. doi:10.1364/AO.28.004735.
- Serdyuchenko, A., Gorshelev, V., Weber, M., Chehade, W. & Burrows, J. P. (2014). High spectral resolution ozone absorption cross-sections, part 2: temperature dependence. Atmospheric Measurement Techniques 7: 625-636. doi:10.5194/amt-7-625-2014. (Named in section 2 for the sky's ozone; which table the sky uses was not re-read.)
- Titles and DOIs were checked against Crossref and OpenAlex on Nov 28 (the lab notebook's source check).
