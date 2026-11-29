---
title: Materials on the shelf: 68 substances, their numbers, and how sure each one is
date: 2026-11-28
status: BUILT
entries: materials, element-table, resource-loop
---
# Materials on the shelf: 68 substances, their numbers, and how sure each one is
*Studio 56, ChikinNuglet. Written by Claude (Fair Copy) from the runs' own files, 2026-11-28.*

## Abstract
This report reads the studio's material shelf as it stood on 28 November 2026. It covers 68 materials in `materials.mjs` (density or weight per square metre, stiffness and strength where known) and 58 optics entries in `optics.mjs` (colour or F0, index, roughness). Every element number now comes from one table (`elements.mjs`, see the elements report). Read by the shelf's own source lines, 49 of the 68 weights are SOURCED, 13 RECALLED and 6 GUESS; 2 have also been checked against a test or a control. Of the 58 optics entries, 6 are sourced, 34 mixed and 18 guesses, and roughness is a guess in every entry. Only 14 materials carry a stiffness, and on a stiffness-against-density chart they separate as expected: steel at 200 GPa and 7850 kg/m3, pine at 12.3 GPa and 571 kg/m3. The worked example is the garage's hand-wound copper coil: 3.000 m of 1.5 mm wire, 5.8 turns, 47.5 g at the table's 8960 kg/m3 (46.6 g at the old 8790), 29.3 milliohm end to end. This is an inventory, so it has no pass rule. Its main limits: the label counts come from our own word rule over each source line, most stiffnesses are written down but not used, and only 16 of the 68 materials have an optics colour under the same name.

## 1. Question
"What is everything in the studio made of, how heavy and stiff is it, how does it take light, and how sure are we of each number?" ChikinNuglet placed the answer in the Studio 56 hall: "Copper coil: opens Materials, with every material and its numbers, the rustic house built tree to plank to pile to wall, and the resource loop. The swatch book sits next to it."

## 2. Method
- **Read, not made.** `extract/materials.py` (with `materials-dump.mjs`, Node reading the shelf files read-only) reads `materials.mjs`, `optics.mjs` and `elements.mjs` as they stand. Every chart below comes from that read.
- **Families** (wood, metal, stone, glass, plastic, paper, cloth, roof) are our grouping, the same as the swatch book's pages.
- **Labels for the weights.** `materials.mjs` has no label field of its own, so a word rule was applied to each entry's source line (OURS): GUESS if any number in it says assumed, a pick or a guess; else RECALLED if it says memory, recalled or not looked up; else SOURCED (a named table, maker or seller). "Also tested" counts entries checked against a test or control.
- **Labels for optics** are each entry's own `sure` field.
- **The coil** is the garage's round-4 coil (`wire/coil.mjs`, seed 7), its own 601 points moved rigidly onto a steel peg in a pine stand; nothing re-drawn. Its mass is the measured length of those points times pi r squared times the density. Its resistance uses copper's resistivity 1.7241e-8 ohm m (100 % IACS, RECALLED).

## 3. Results
{{fig materials 0 | The copper coil on its stand in the Studio 56 hall.}}

### 3.1 Stiffness and weight
{{fig materials 2 | Stiffness against density for every shelf material that carries a stiffness (14 of 68), by family.}}

Metals sit top right (steel 200 GPa, copper wire 117 GPa, aluminium 69 GPa), woods bottom left (pine 12.3 GPa at 571 kg/m3; the green hardwoods 8.6-9.9 GPa), concrete at 21.5 GPa and 2400 kg/m3, plastics at 2.3-2.8 GPa.

{{fig materials 3 | Median density per family.}}
{{fig materials 4 | Sheets, cloth and roofs: median weight per square metre.}}

### 3.2 Light
{{fig materials 5 | How much light each family sends back (mean luminance of its albedo; for metals, F0 straight on). Only materials that also have an optics entry.}}
{{fig materials 8 | Copper's measured n and k, and its normal-incidence reflectance F0, per wavelength.}}

Copper's F0 rises from about 0.49 at 413 nm to about 0.96 at 704.5 nm (Johnson & Christy 1972; the 704.5 nm row is RECALLED). That rise is copper's colour. Spectrally, 36 wavelengths give bare copper L* 86.1 at hue 48 degrees; the shelf's 3 bands give L* 85.5 at 45 degrees (see the light-and-colour report).

### 3.3 How sure the shelf is
{{fig materials 6 | Where the weights come from, by our word rule over each source line.}}
{{fig materials 7 | How sure each optics entry is, by its own field. Roughness is a guess in every entry.}}

| count | weights (materials.mjs) | optics (optics.mjs) |
|---|---|---|
| sourced | 49 | 6 |
| recalled / mixed | 13 recalled | 34 mixed |
| guess | 6 | 18 |
| also tested | 2 (modelling clay, copper wire) | |

### 3.4 The worked example: the coil
{{fig materials 9 | The coil's copper weighed at the old and the new density.}}

| quantity | value | how |
|---|---|---|
| wire length | 3.000 m | measured off the coil's own points |
| turns | 5.8 | unwrapped angle round the coil's centre |
| copper | 47.50 g (46.60 g at 8790) | length x pi (0.75 mm)^2 x 8960 kg/m3 |
| resistance at 20 C | 29.3 milliohm | rho L / A with rho 1.7241e-8 ohm m (RECALLED) |
| whole object with stand | 0.904 kg | the pine stand is OUR design and 0.83 kg of it |

As a check on the arithmetic: 3.000 m x 1.767e-6 m2 x 8960 kg/m3 = 0.0475 kg, and 1.7241e-8 x 3.000 / 1.767e-6 = 0.0293 ohm.

{{fig materials 1 | The swatch book beside the coil: a 3 x 3 cm square of each of the 15 materials that have both a weight and a colour.}}

### 3.5 Tree to plank to pile to wall
The same entry shows the resource loop's own stills in order (the full method is in the resource-loop report).

{{fig materials 10 | The grove.}}
{{fig materials 11 | The plank pile.}}
{{fig materials 12 | The steel heat and its nails.}}
{{fig materials 13 | The split granite blocks.}}
{{fig materials 14 | The house, new.}}
{{fig materials 16 | The house after 60 years on the time dial.}}

## 4. Checked against the answer key
This is an inventory, not an experiment, so there is no single answer key. What has been checked elsewhere:
- Copper wire stiffness: the bend test (`wire/bendtest.mjs`) against elastic-perfectly-plastic theory; the cantilever droop within 0.3 % (garage report).
- Modelling clay: the clay drop used as the shelf's control (the US Army / NIJ clay drop, named in the entry).
- Element densities and atomic weights: CRC 84th / Lange 15th and CIAAW 2024 (elements report).
- Copper's colour: two separate spectral codes agree (light-and-colour report).
- Nothing else in this report was measured against an outside value.

## 5. Trial and error
- **One copper number.** Copper's density was 8790 kg/m3 (Engineering ToolBox) in `materials.mjs` and `wirerod.mjs`; the element table (CRC / Lange) gives 8960. On ChikinNuglet's word it was switched on 27 November, and nothing keeps its own copper copy now. The coil got 1.9 % heavier: 46.60 g to 47.50 g.
- **No picked colours.** Materials without an optics entry under the same name have no colour yet; none was picked for them.

## 6. Limits
- The SOURCED / RECALLED / GUESS counts for weights are our word rule, not a label written in `materials.mjs`.
- Most stiffness and strength values are written down but not used: the pieces are rigid.
- Only 16 of 68 materials have an optics colour under the same name.
- The family grouping is ours.
- Copper resistivity (and its temperature coefficient) is RECALLED and is not a material field on the shelf.
- The coil's copper-to-copper bounce is not drawn in the hall, and tarnish is a GAP, never a tint.
- The coil's stand and the swatch book's sizes are our design.

## 7. Files and data
- Shelf: `game/assets3d/stock/materials.mjs`, `optics.mjs`, `elements.mjs`.
- Extract: `game/experiments/lab-notebook/extract/materials.py`, `materials-dump.mjs` -> `entries/materials.json`.
- Hall objects: `game/experiments/studio56-room/coil/` (DONE.md, `make.py`), `game/experiments/studio56-room/swatch-book/`; data `pushwork/potato-site/studio56/objects/coil/coil.json`.
- On the site: [../notebook.json](../notebook.json), entries [materials](../#materials), [element-table](../#element-table), [resource-loop](../#resource-loop).

## References
- Engineering ToolBox, Densities of Solids; USDA Wood Handbook (via The Wood Database); makers' and sellers' data sheets, as each entry in `materials.mjs` names.
- CRC Handbook of Chemistry and Physics, 84th ed.; Lange's Handbook of Chemistry, 15th ed.; CIAAW Standard Atomic Weights 2024 (via `elements.mjs`).
- Johnson, P. B. & Christy, R. W. (1972). Optical constants of the noble metals. Physical Review B 6: 4370. doi:10.1103/PhysRevB.6.4370. Johnson, P. B. & Christy, R. W. (1974). Optical constants of transition metals: Ti, V, Cr, Mn, Fe, Co, Ni, and Pd. Physical Review B 9: 5056-5070. doi:10.1103/PhysRevB.9.5056 (iron).
- Querry, M. R. (1985). Optical constants. Contractor report CRDC-CR-85034 (via refractiveindex.info): brass.
- Hale, G. M. & Querry, M. R. (1973). Optical constants of water in the 200-nm to 200-um wavelength region. Applied Optics 12: 555. doi:10.1364/AO.12.000555.
- Rubin, M. (1985). Optical properties of soda lime silica glasses. Solar Energy Materials 12: 275-288. doi:10.1016/0165-1633(85)90052-8.
- Esteves, B., Velez Marques, A., Domingos, I. & Pereira, H. (2008). Heat-induced colour changes of pine (Pinus pinaster) and eucalypt (Eucalyptus globulus) wood. Wood Science and Technology 42: 369-384. doi:10.1007/s00226-007-0157-2.
- RAL and ISO 12647-2 colours, as listed in `optics.mjs` O1-O20 and SPECS-optics.md. (The values in these sources were not re-read for this report; the citations were checked on Nov 28.)
