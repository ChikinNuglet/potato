---
title: Studio 56 as a free Claude plugin: what it holds, its one rule, and its starter
date: 2026-11-28
status: BUILT
entries: plugin
---
# Studio 56 as a free Claude plugin: what it holds, its one rule, and its starter
*Studio 56, ChikinNuglet. Written by Claude (team Second Seat) from the plugin's own files, 2026-11-28.*

## Abstract
The question was whether the studio itself could go out as a plugin anyone can install, local and free, so that other people's agents build things the same way. The plugin (`studio56-plugin/`, 6.1 MB, Node 20+, no packages, no network, no accounts) contains:
- the shelf: 217 catalogued pieces, including substances on one dial each, 68 materials with sources, hands and workshop tools, and the laws (heat, water, wind, fire, light, breaking, charge, curved space);
- a deterministic physics engine;
- a test bench of 28 tests;
- a synonym list of 71,056 words that every search goes through.

Its skill carries one rule. Build everything in the studio from its own materials and physics; never generate it, never fake it, never animate it; outside data is only the answer key. Its starter builds a nailed wall shelf and loads it 20 % under and 25 % over the nail grip given by the USDA Wood Handbook formula. This report's writer ran the starter in a clean folder: in pine and in oak, the shelf held under the line and fell over it, 4 of 4. The status is BUILT and not published; it waits for ChikinNuglet. The main limit: the starter's line and the engine's nail grip come from the same formula, so the test shows the engine applies it, not that the formula matches a real shelf.

## 1. Question
Can Studio 56 be packaged so another person's Claude can install it and work by the same method? That means looking up a piece first, building from named materials, letting the physics move things, and checking against real numbers. The plugin's own lines: "Don't animate it. Build it." / "Give it the physics. Watch what happens."

## 2. Method
**What it holds** (README.md; counts taken from the files for this report):

| part | what | files |
|---|---|---|
| substances, one dial each | playdough, fabric, wire, solid, water, gas, oobleck | `lib/stock/stock.mjs`, `water.mjs`, `gas.mjs`, `oobleck.mjs`, ... |
| materials | 68 entries in MATERIALS (README: "~70"), each with a source or marked a guess | `lib/stock/materials.mjs`, `elements.mjs` |
| hands and workshop | hands, workbench, fasteners, sewing, bindery | `stock.mjs`, `workshop.mjs`, `fasteners.mjs`, ... |
| laws | heat, wet, wind, rain, fire, glow, breaking, light, sky, charge, rust, curved space | `temperature.mjs`, ..., `charges.mjs`, `spacetime*.mjs` |
| energy | the power room, a small fusion generator, a silicon switch | `powerroom.mjs`, `generator.mjs`, `switch.mjs` |
| stars | gas to stars to supernovas | `cosmos.mjs` |
| engine | XPBD cloth, rope, dough, props, touching rigid bodies; deterministic | `lib/physics/` |
| test bench | 28 tests, one per piece | `lib/stock/control/`, `bin/bench.mjs` |
| synonym list | 71,056 words, 120,945 same-meaning links (Wordset, CC BY-SA 4.0) | `lib/words/` |
| shelf list | 217 entries | `lib/stock/catalog.json` |
| tools | find, add to the project shelf, bench, starter | `bin/find.mjs`, `add.mjs`, `bench.mjs`, `starter.mjs` |

**The rule** (skills/studio-56/SKILL.md): "Build everything inside the studio, from the studio's own materials and physics, piece by piece." Never generate it. Never fake it (no hand-typed result, no number tuned until it looks right). Never animate it: "Nothing is keyframed, scripted or tweened to move. It moves because the physics moves it, or it does not move." Outside data is only the answer key. If a request can only be met by breaking the rule, the agent says so and stops.

**The method in the skill:**
1. find first, through the synonym list;
2. pick the form by what the thing has to do;
3. make it from a named material;
4. let the engine move it;
5. let the laws act;
6. power it if needed;
7. check it, with clay as the control and the bench;
8. draw it on the blueprint table;
9. put it on the project's shelf, linked to the synonym list (`add.mjs` refuses a piece with fewer than 3 known words).

**The starter** (`starter/wall-shelf.mjs`). A 600 mm pine cleat is pinned to a wall, and a 19 mm board carrying a load of books is nailed under it with two 8d nails. The load goes on over 2 s, not dropped. Each nail's grip is the Wood Handbook withdrawal formula p = 54.12 G^2.5 D L newtons, where G is specific gravity, D is the nail diameter in mm (3.3) and L the depth in mm (here the board, 19). The test loads the shelf at 0.8x and 1.25x the books' weight the nails should just hold, in pine (G 0.51) and in oak (G 0.63). "Held" means the board moved less than 1 cm.

**This report's own run.** `node studio56-plugin/bin/starter.mjs` was run once in an empty scratch folder on Nov 28 under `nice 15`. It took 0.9 s.

## 3. Results
The starter's test, as printed by that run:

| wood | load | line (kg the nails should hold) | nail grip | load force | result |
|---|---|---|---|---|---|
| pine | 101.7 kg (under) | 127.1 kg | 1,260 N | 1,010.4 N | held: PASS |
| pine | 158.9 kg (over) | 127.1 kg | 1,260 N | 1,571.6 N | nails pulled out, it fell: PASS |
| oak | 173.0 kg (under) | 216.3 kg | 2,138 N | 1,713.2 N | held: PASS |
| oak | 270.4 kg (over) | 216.3 kg | 2,138 N | 2,668.7 N | nails pulled out, it fell: PASS |

The starter also wrote the piece's blueprint (`studio56/blueprints/furniture/wall-shelf.md` + `.svg`) and put the piece on the project shelf. The synonym-list report showed 12 linked words. Three words were not in the list: cleat, shelving, bookshelf. Some synonym searches missed, for example "crank", which the list gives for "starter". A miss on a wrong sense of a word is fine, as the skill says.

The plugin's reel and poster (from its listing) are cut from real studio runs only:

{{fig plugin 1 | The plugin's poster.}}

{{fig plugin 0 | The plugin's reel: real runs only.}}

## 4. Checked against the answer key
| part | answer key | verdict |
|---|---|---|
| nail grip, pine (2 nails) | Wood Handbook formula: 2 x 54.12 x 0.51^2.5 x 3.3 x 19 = 1,260 N | the engine's grip equals the formula (checked by hand for this report) |
| shelf holds under, falls over | the same formula's line | PASS, 4 of 4 |
| every piece's numbers | its own source in its file; the bench checks pieces against published numbers | the bench (28 tests) was NOT run for this report |

## 5. Trial and error
The plugin's own build history is not written up in a run file in `studio56-plugin/`, so no build trial and error can be reported from files here. What the files record: the README's "~70 materials" is 67 when counted, and three everyday words in the starter's piece (cleat, shelving, bookshelf) are not in the synonym list, so a search for them finds only themselves.

## 6. Limits
- **Not published.** The plugin is built and waits for ChikinNuglet's go.
- **The starter is partly circular.** Its pass line and the engine's nail grip both come from the Wood Handbook formula, so the test proves the engine applies the formula under a slowly applied load. It does not show the formula matches a measured shelf.
- The screw grip in `fasteners.mjs` is derived from an Engineering ToolBox figure, and its end-grain factor is "NOT sourced" (said in the file).
- The 28-test bench was not run for this report. Pieces carry their own labels, and many numbers are RECALLED or GUESS, as each file says.
- One run of the starter on one Mac. No other machine or Node version was tried.
- Licences: the code is MIT, parts of the engine are adapted from Ten Minute Physics (MIT), three.js is MIT, and the synonym list is CC BY-SA 4.0 with the WordNet notice. The list's licence file must travel with any copy.

## 7. Files and data
- `studio56-plugin/`: README.md, LICENSE, skills/studio-56/SKILL.md (the rule and the method), commands/starter.md, bin/ (find, add, bench, starter), lib/ (stock, physics, words, vendor), starter/wall-shelf.mjs.
- `studio56-listing/`: LISTING.md, reel.mp4, poster.jpg.
- Rerun the starter: from any empty folder, `node <path>/studio56-plugin/bin/starter.mjs`. Rerun the bench: `node studio56-plugin/bin/bench.mjs`.
- Notebook entry: [plugin](../#plugin); data in [notebook.json](../notebook.json).

## References
- USDA Forest Products Laboratory, *Wood Handbook: Wood as an Engineering Material*, nail withdrawal p = 54.12 G^2.5 D L (FPL-GTR-282 ch. 8 / GTR-113 ch. 7), as cited in `fasteners.mjs`.
- Wordset Dictionary (Wordset, Inc.), CC BY-SA 4.0, with the Princeton WordNet 3.0 notice (`lib/words/LICENSE-WORDSET.txt`).
- M. Müller, Ten Minute Physics (MIT), the source of parts of the engine (`lib/physics/NOTICE`).
