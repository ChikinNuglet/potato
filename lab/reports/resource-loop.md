---
title: Grow, cut, stock, build, grow back: a house made only from items that were each made once
date: 2026-11-27
status: BUILT
entries: resource-loop
---
# Grow, cut, stock, build, grow back: a house made only from items that were each made once
*Studio 56, ChikinNuglet. Written by Claude (Fair Copy) from the runs' own files, 2026-11-28.*

## Abstract
ChikinNuglet asked that every piece be "made one at a time from what it really is. No copying a finished part." Team The Ring Counters built piles, where every item carries its own seed, recipe, history, size and mass, and a pile refuses a byte-identical copy. Three growers feed them: a grove of 12 Scots pines grown ring by ring on one shared run of wet and dry years, then bucked and sawn; a 40 kg heat of SAE 1010 steel whose every nail and strap gets its own analysis and inclusions; and granite corestones grown by the moor's own recipe and split by plug and feather. A "make a rustic house" build then took every part from a pile: 129 pine parts from 23 trees, 289 nails, 2 straps and 19 granite blocks. When the wood ran out mid-build, the build waited twice for a new grove, and 86 offcuts went back on the pile. The time dial then weathered the house for 60 years, and the piles grew back. The loop's 11 internal tests pass, in 77 s on the Mac. There is no outside answer key: the house is not load-tested, the stills were not scored against photos, the trees read as broadleaf by eye, and every number inside the growth forms is a GUESS.

## 1. Question
ChikinNuglet: "Every piece is made one at a time from what it really is. No copying a finished part." / "grow, cut, stock, build, grow back."

Can every board, nail and stone be made once, from what it is, and then be built into a house, with the supply running out and growing back like a real one?

## 2. Method

### 2.1 Piles (`game/assets3d/stock/piles.mjs`)
A yard of named piles. Each item carries its seed, its recipe (every input), its history, its size and mass, and the inputs its look is computed from. `feed()` throws if a byte-identical item is already in the pile. `take(kind, need)` removes an item that fits. `regrow({ kind, below, grow })` refills a pile with new seeds when it falls below a threshold.

### 2.2 Wood (`stock/grove.mjs`)
- 12 Scots pines, each with its own seed, site water and planting year, grown on one shared run of wet and dry years.
- Each year lays one ring, its width set by that year's water and the tree's age (a negative-exponential age trend, RECALLED), and one whorl of branches.
- Low branches die as the crown lifts, so butt logs have dead knots in their core and clear wood outside. Old rings turn to heartwood. The taper comes out of the rings.
- Each tree is bucked into logs and sawn by a sawyer's rules. Every board keeps its exact place in its tree, so its grain is computed, not painted.

### 2.3 Steel (`stock/steel.mjs`)
A 40 kg heat of SAE 1010 (ranges RECALLED from SAE J403) with the tramp elements scrap brings. Each nail and strap drawn from it gets its own analysis (segregation) and its own MnS inclusions, which is where its rust pits start. Atoms come from `elements.mjs`. The recipe passes through the lock list before it is shown (not locked).

### 2.4 Stone (`stock/stone.mjs`)
Loose corestones grown by the moor's recipe (`photoreal-landscape/render/tor.mjs`, imported read-only) and split by plug and feather: flat fresh faces with half drill holes, the old weathered skin on the rest.

### 2.5 The build and the dial (`resource-loop/house.mjs`, `loop.mjs`)
A 2.8 x 2.2 m timber-framed hut. Every stone, sill, post, plate, rafter, board, nail and strap is taken from a pile. Cut-offs over 0.35 m go back on the pile. When a pile runs out, the build waits while the grower makes more by the same recipe with a new seed. The time dial then weathers the house 60 years: wood greys and erodes (early wood faster), checks and cups; moss grows low down; nails rust by `rust.mjs`; lichen grows on the stones at 0.5 mm a year. Then each pile regrows to its threshold (30 beams, 500 nails, 40 blocks).

### 2.6 Labels
| kind | examples |
|---|---|
| SOURCED (via the shelf) | pine density 571 kg/m3 and colour; granite density; atomic weights (CIAAW via elements.mjs); nail size 8d; flat bar 25 x 6 mm; tor joints |
| RECALLED | ring width follows water (Fritts 1976); the age trend; Chapman-Richards height form; how knots form; greying within about a year and erosion about 6 mm a century (Wood Handbook ch. 16); SAE 1010 ranges; MnS as pit starters; lichen 0.3-0.7 mm/yr |
| GUESS | every number inside those forms: ring w0, juvenile factor, power 0.8, Hmax 21 m, crown 45 %, sapwood 28-42 rings, sawyer's rules, segregation %, inclusion density, block sizes, laps, plumb +/- 0.6 deg, check counts, cup size, moss rate, lichen arrival, rust streak length |

### 2.7 Pass rules
Internal rules only, set as tests in `out/loop.json`: no two items alike in any pile, before and after regrow; an exact copy is refused; every house part left its pile; no two house parts alike; the piles shrank; every shown recipe passed the lock list.

## 3. Results
{{fig resource-loop 0 | Items in each pile: grown, after the build, grown back. Wood grows during the build: two new groves and the offcuts.}}

| step | wood (planks / beams) | steel (nails / straps) | stone (blocks) |
|---|---|---|---|
| grown: grove 1000 (12 pines), heat 1000, quarry 1000 (6 corestones) | 68 / 15 | 600 / 4 | 29 |
| after the build (waited twice, groves 1001 and 1002; 86 offcuts back) | 162 / 33 | 311 / 2 | 10 |
| grown back | 162 / 33 | 911 / 6 | 86 |

The house took 129 pine parts from 23 different trees, 289 nails and 2 straps from one heat, and 19 granite blocks. Nothing was short. Tests: 11 of 11 pass. The materials test gave 61 of 63: the same 2 failures as before, plus the new green-pine row passing. One run of `loop.mjs` took 77 s.

{{fig resource-loop 1 | Ring widths of three of the grove's pines: wide young rings narrowing with age, with wet and dry years shared across the grove.}}
{{fig resource-loop 2 | The sheet: grove, plank pile, steel heat and nails, stone blocks, the house new and at 60 years, two corner close-ups.}}

By eye the house shows waney edges, different board widths, courses that wander, sills of different sizes giving posts of different lengths, cupping on flat-sawn boards, rust run-off under the door nails and end grain with real ring counts.

## 4. Checked against the answer key
No outside answer key. The house was not load-tested and the stills were not scored against photos. The internal tests (uniqueness, conservation of items, the lock list) all pass: 11 of 11. Inputs taken from the shelf are sourced; the growth forms are recalled; the numbers inside them are guesses.

## 5. Trial and error
- **A build that waits for its supply is the test that nothing is copied.** The two waits for a new grove are the loop working, not a fault.
- **The trees read as broadleaf, not pine (FAIL by eye).** `tree.mjs` forks every limb like an oak and starts the crown low; a Scots pine has one straight leader with near-level whorls and a high crown. The rings, knots and planks come from the grove's own pine history, not the drawn shape. Logged as a GAP: `tree.mjs` needs a monopodial habit.
- **Granite in full sun is too white (FAIL by eye).** The mineral albedos average about 0.36 and sun-facing faces get no camera compression, the same issue the moor logged. Some blocks show starburst spikes where the mesh meets a deep pit, and the drill half-holes read too big.
- **The roof reads too regular**, because the roof boards come out nearly straight-edged. Weathered wood is one even grey, and moss barely shows at 60 years.

## 6. Limits
- No furnace simulation: a heat is its recipe plus scatter.
- No sideways nail strength on the shelf, so the house is not load-tested.
- The nails' rust comes from `rust.mjs`, whose damp-field rate runs one ISO 9223 category high; 414 um lost on an open nail in 60 years is that model's answer, unchecked.
- Wood moisture and shrinkage are not run (cupping is a guessed shape). No ground or sky piece in the stills.
- Only one species of tree was made.

## 7. Files and data
- Shelf: `game/assets3d/stock/piles.mjs`, `grove.mjs`, `steel.mjs`, `stone.mjs`; rows added to `materials.mjs` ('green pine') and `tree.mjs` ('scots pine').
- Project: `game/experiments/resource-loop/`: DONE.md, `growers.mjs`, `house.mjs`, `loop.mjs`, `shoot.py`, `piles/yard-1-grown.json.gz`, `yard-2-built.json.gz`, `yard-3-regrown.json.gz`, `out/loop.json`. Stills: `game/stills/resource-loop/`.
- Rerun: `node game/experiments/resource-loop/loop.mjs` (about 77 s), then `python3 shoot.py`.
- On the site: [../notebook.json](../notebook.json), entry [resource-loop](../#resource-loop).

## References
- Fritts, H. C. (1976). Tree Rings and Climate. Academic Press. (RECALLED.)
- Forest Products Laboratory. Wood Handbook: Wood as an Engineering Material, chapter 16 (weathering). (RECALLED; edition not checked.)
- SAE J403, chemical compositions of SAE carbon steels (1010 ranges RECALLED).
- CIAAW Standard Atomic Weights 2024 (via `elements.mjs`).
