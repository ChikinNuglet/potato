---
title: Ooze Potato: his outline filled with oobleck, dropped and punched
date: 2026-11-21
status: PARTIAL
entries: ooze-potato
---
# Ooze Potato: his outline filled with oobleck, dropped and punched
*Studio 56, ChikinNuglet. Written by Claude (Fair Copy) from the runs' own files, 2026-11-28.*

## Abstract
This bench test filled Potato's real outline, at 1.55 m, with the shelf's oobleck inside a stretchy skin, then dropped him 0.5 m and hit him with a 5 kg ball at 15 m/s. Three versions were made on 21 November 2026. In version 1 (a rubber skin around a coarse cage) he squashed to 81 % of his height, about a quarter of the ooze jammed solid on impact, and he rebounded taller before settling lumpy. Version 2 (moulded by hand from playdough in a fabric bag) was rejected. Version 3 hollowed his canon shape with the shelf's hollow tool and swapped the shell and filling materials; the chosen skin is 4 cm of silicone, which squashes to about 90 % and springs back. A side-by-side then put oobleck, polyester stuffing and air in the same skin. Filled with oobleck he would weigh about 2.2 tonnes, against his canon 9.1 kg; his canon weight is unchanged. There is no answer key against the real world, the punch numbers of version 1 are not trustworthy because the ball tunnels through the cage, and how bouncy rubber really is has not been measured on the shelf.

## 1. Question
Fill his real outline with the shelf's oobleck inside a stretchy skin. Drop him, punch him: what does he do?

## 2. Method
- **Version 1** (`sim.mjs`): his outline from `profile.json` at 1.55 m; skin = the shelf's springiest rubber, a 3 cm wall; fill = the shelf's classic oobleck. Drop from 0.5 m; punch with a 5 kg medicine ball at 15 m/s (the testing box's 6 cm ball passed straight through, so a bigger ball stood in); slow press with the same ball at 0.3 m/s.
- **Version 2** (`mould2.mjs`): after ChikinNuglet's "you keep breaking the rules", the body was moulded by hand from playdough with a fabric bag as the skin.
- **Version 3** (`hollow3.mjs`): ChikinNuglet: "just shape a hollow potato and swap the material". His canon shape (the profile the 3D Potato is built on, 48 x 64 fine) hollowed by the shelf's hollow tool (2 cm wall); the shell swapped to rubber, the inside to oobleck. Skins then tried: jelly rubber, shelf rubber, 2 cm silicone, 4 cm silicone (ChikinNuglet: "a little stiffer or thicker").
- **Three fills** (`threefills.mjs`): the same skin filled with oobleck, polyester fibrefill or air, dropped 0.5 m.
- **Measure:** his height in each saved frame, worked out as the top minus the bottom of the saved outline points (by the lab notebook's extract script, which matches the run's own minimum height for version 1: 1.25 m).

The materials are the shelf's (oobleck jams under impact; rubber and silicone from `materials.mjs`). There is no pass rule: this is a look at behaviour, with no measured answer to compare.

## 3. Results
{{fig ooze-potato 0 | His height after a 0.5 m drop: version 1 (rubber, 3 cm) and the final version 3 (silicone, 4 cm).}}

| run | lowest height | share of 1.55 m | notes (from the files) |
|---|---|---|---|
| v1 rubber 3 cm | 1.25 m | 81 % (file: squash 0.807) | widest half-width 1.051 m (rest 0.81); up to 23.9 % of the ooze jammed; ends at 1.555 m |
| v3 silicone 4 cm | 1.40 m (read from the chart's data) | about 90 % | springs back to his shape; a punch barely dents him |

{{fig ooze-potato 4 | Version 1, the drop: the blocky first try.}}
{{fig ooze-potato 2 | Version 3 final (silicone 4 cm), the drop.}}
{{fig ooze-potato 3 | Version 3 final (silicone 4 cm), the punch.}}

{{fig ooze-potato 1 | The same skin with three fillings, dropped 0.5 m.}}

| fill | fill mass | skin mass | lowest height (from the chart's data) |
|---|---|---|---|
| oobleck | 2108.86 kg | 160.64 kg | 1.36 m (88 %) |
| polyester fibrefill | 26.96 kg | 160.64 kg | 1.44 m (93 %) |
| air | 0 | 160.64 kg | 1.44 m (93 %) |

Weight: in version 1 the file gives fill 1,993.5 kg plus skin 210.4 kg, about 2.2 tonnes. His canon weight (9.1 kg) is unchanged; this is a bench test, not a change to him.

## 4. Checked against the answer key
None against the real world: no measured squash of a filled skin was found to compare with. The only check is internal: the height read from the saved frames matches the run's own recorded minimum (version 1: 1.25 m).

## 5. Trial and error
- **v1: check the hit object is bigger than the cage spacing.** His cage points are about 30 cm apart, so the punch ball partly tunnels through and ends under the floor in the last frame. The press numbers are not trustworthy.
- **v2 was rejected.** The dough sprang back to a ball and the fabric crumpled. The recipe was kept for later in STUDIO-CHECK.md.
- **v3: shape first, then swap the material.** Jelly rubber wrinkled, shelf rubber left faint dimples, 2 cm silicone almost worked, 4 cm silicone was chosen.

## 6. Limits
- How bouncy rubber really is has not been measured on the shelf (`materials.mjs` says so).
- Version 1's punch and press numbers are not trustworthy (tunnelling).
- DONE.md and the files disagree, and the files are used here: DONE.md says version 1 squashed to 83 % and weighed about 2.1 tonnes (fill 1,918 kg + skin 200 kg) and spread to a 1.24 m half-width; the file gives 81 %, 1,993.5 + 210.4 kg and 1.051 m. DONE.md says the final squashes to about 89 %; the chart's data gives about 90 %.
- The three-fills run is not written up in DONE.md; it is read from `fills.json` and `threefills.mjs`.
- The sim moves his outline only (lab view: his colour and ink, no face). Nothing was tried in the game.

## 7. Files and data
- Project: `game/experiments/ooze-potato/`: DONE.md, STUDIO-CHECK.md, `sim.mjs` and `frames.json` (v1), `mould2.mjs` and `frames2.json` (v2), `hollow3.mjs` and `frames3.json` (v3), `threefills.mjs` and `fills.json`, the drop and punch stills.
- Rerun: `node game/experiments/ooze-potato/hollow3.mjs` and `threefills.mjs`; stills with `shot.py`.
- On the site: [../notebook.json](../notebook.json), entry [ooze-potato](../#ooze-potato).

## References
No outside sources: the materials are the studio shelf's (`game/assets3d/stock/materials.mjs`), and no measured answer key exists for this test.
