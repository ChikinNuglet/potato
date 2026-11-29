---
title: Chikin's room, first build: boards of named materials lit by a light bake
date: 2026-11-28
status: BUILT
entries: chikins-room
---
# Chikin's room, first build: boards of named materials lit by a light bake
*Studio 56, ChikinNuglet. Written by Claude (team Second Seat) from the build's own files, 2026-11-28.*

## Abstract
The front door's wormhole leads into a room. The question was whether that room could be built only from boards of named shelf materials and lit only by its own lamps, with the light computed rather than painted. It has three light sources: one bare bulb, the shop light pouring out of Studio 56's open door, and a faint purple light leaking under Potato's shut door. The first build has 89 axis-aligned boxes in seven shelf materials, every floor board its own box. It was lit by the garage's light bake, generalised to read any room. The bake computes direct light plus 3 bounces in three colour bands, with 256 rays per texel per bounce. It covered 36,399 texels (re-counted from `room-v1.mjs`'s layout) in 24.5 s on the Mac (the v1 bake's own timing; its light files have since been replaced by the redo's). Lamp outputs come from the shelf: 800 lm at 2700 K and 4000 lm at 4000 K. The purple light under the door, 40 lm, is a design light and labelled as ours. The status is BUILT: a piece made, with no pass rule. The bake method was checked in the garage against inverse-square law. This room's look has never been compared with a photo. ChikinNuglet has since asked for the room to be redone in his own style (D-20261128-61), and that build is in progress with another crew.

## 1. Question
ChikinNuglet: "The wormhole opens into Chikin's room, where Potato's door and Studio 56 live. The mail is in the room and on Potato's door. The house is out." / "build it in the studio / do not generate". The layout of this first build was Claude's design call, logged as his to change (D-20261128-57).

The room tests whether the garage's light bake, built for one workshop, can light a different room without changing its method. It also tests whether a room can tell what it is without text labels: Potato's door is shown by its rating box and the purple under it, Studio 56's by the shop light pouring out.

## 2. Method
**Where.** One room, 3.6 x 4.2 m inside and 2.5 m to the ceiling. It is night with no window, at sea level (air 1.204 kg/m3, 20 C), still and dry.

**The pieces** (`room.mjs`, the garage's room format: BOXES, LAMPS, FACE_AXES, layout, BAKE). Counted from the file for this report:

| material (shelf) | boxes | what they are |
|---|---|---|
| pine | 51 | 26 floor boards (14 cm wide, 3 mm gaps, each its own box), skirting, door casings and jambs, Potato's door, Studio 56's door, the table (top and 4 legs) |
| white paint | 14 | walls, ceiling, ceiling rose, the passage behind Studio 56's door (the garage's three-coat paint) |
| paper | 10 | the rating box on Potato's door, 9 envelopes |
| steel | 6 | the mail slot, the tray (bottom and 4 sides) |
| powder coat | 5 | the dark box behind Potato's door (floor, back, sides, top) |
| concrete | 2 | the slab, the passage floor |
| steel painted | 1 | the shop light's housing in the passage |
| **total** | **89** | |

Albedos are the shelf's own (`optics.mjs`), in three bands at 610, 550 and 465 nm. For example: pine 0.594 / 0.407 / 0.264, white paint 0.933 / 0.929 / 0.851, paper 0.838 / 0.840 / 0.864. "Powder coat" used a temporary albedo of 0.04 in room.mjs, and light.json records 0.021.

**The lamps** (`light.json`):

| lamp | output | colour | source |
|---|---|---|---|
| bulb | 800 lm, 60 W | Planck 2700 K | shelf: optics lamp('tungsten2700'), the garage clamp lamp's bulb |
| shop56 | 4000 lm, 40 W | 4000 K LED (CIE LED-B3 type) | shelf: the garage's own fixture |
| void (under Potato's door) | 40 lm | his glitch purple #9a52ff, linearised and put into the three bands | OURS: a design light, not a lamp off the shelf |

**The bake** (`bake.mjs`). This is the garage's bake, changed only so that it takes the room module as an argument; the method is unchanged. For each lamp separately:
1. Direct light on every texel, with a real shadow ray to the lamp. Lamps are sampled by shape: a point, or a flat panel.
2. Three bounces. Each texel re-emits albedo x irradiance / pi, sent out as cosine-sampled rays: 256 rays per texel per bounce.
3. Light probes on a 0.45 m grid (8 x 6 x 12), each with light from six directions, for things that move.

The output is lux per band, stored as half floats and compressed (254,710 bytes). Because each lamp is stored separately, the page can dim or switch any lamp without re-baking: light adds up.

| parameter | value | label |
|---|---|---|
| room size | 3.6 x 4.2 x 2.5 m | OURS (design call) |
| rays per texel: direct / bounce / probe | 24 / 256 / 256 | OURS (bounce raised from 32, section 5) |
| bounces | 3 | OURS (the garage's) |
| atlas | 1024 x 120, 36,399 texels | from `room-v1.mjs` (its layout, re-counted Nov 28) |
| void light | 40 lm | OURS |

## 3. Results
The bake covered 36,399 texels in 24.49 s on the Mac (the timing is from the v1 bake's run; the light files now in `pushwork/potato-site/room/light/` are the redo's: 66,348 texels), with 3 bounces at 256 rays per texel per bounce.

{{fig chikins-room 2 | The room's three lamps, in lumens as baked.}}

{{fig chikins-room 0 | The room from where the wormhole puts you: Potato's door (shut, purple under it) and Studio 56's door (open, its shop light pouring out).}}

{{fig chikins-room 1 | The mail: a steel tray of envelopes on a pine table by the left wall.}}

## 4. Checked against the answer key
| part | answer key | verdict |
|---|---|---|
| the bake method | in the garage: the floor under the shop light read 243 lux direct against 252 lux from lumens / (pi r^2); a contact-shadow test passed | PASS there; the method is unchanged here |
| lamp outputs | the shelf's lamp numbers (electric.mjs, optics.mjs spectra) | used as given |
| the room's look | a photo of a comparable room | not done: no answer key |

No check was run in this room itself, such as lux under the bulb against inverse-square law. That would be the first test to add.

## 5. Trial and error
1. **Bake 1, FAIL.** At 32 rays per texel per bounce, the walls and ceiling came out blotchy: at that count the bounced light is noise. Raising it to 256 still took only 24.5 s. *Lesson: bake bounces at 256 rays.*
2. **Void light, REJECTED.** 15 lm of purple under the door was invisible next to an 800 lm bulb. It was raised to 40 lm (OURS) and stays labelled a design light, not a lamp. *Lesson: a light that is there to tell the story has to be seen.*
3. **Page shader, FAIL.** The board shader included three.js's tone-mapping helpers by hand and failed to compile, because ShaderMaterial already gets them in its prefix. *Lesson: include only the tone-mapping and colour-space fragment steps.*

## 6. Limits
- This is the first build. ChikinNuglet has asked for the room to be redone (D-20261128-61): not white walls, bare pine and one bulb, but his own lived-in workshop, made piece by piece in the studio. That build is in progress with another crew. When it lands, this report describes the room it replaced.
- The look has not been judged against any photo.
- The void light is a design light with a chosen output and colour.
- Everything is an axis-aligned box. There are no curved surfaces, and surfaces are matte for the bake (no gloss in the bounces).
- **Numbers that disagree.** The notebook entry said "97 pieces" (corrected to 89 in the source check, Nov 28). The room.mjs file read for this report (the first-build version, now kept as `room-v1.mjs`) exports 89 boxes, and the page's copy also has 89. The file is preferred here. The 97 could not be traced to any file.

## 7. Files and data
- `game/experiments/chikins-room/`: STUDIO-CHECK-v1.md (this build's check), room-v1.mjs (this build; `room.mjs` is now the redo), bake.mjs. Rerun: `nice -n 15 node game/experiments/chikins-room/bake.mjs game/experiments/chikins-room/room-v1.mjs` (about 25 s; note it writes into the page's light folder, over the redo's light). STUDIO-CHECK.md, room.mjs and neon-cn.py belong to the redo.
- `pushwork/potato-site/room/`: chikin.mjs (the page), lib/room.mjs, light/light.json and the per-lamp light files.
- The garage bake it comes from: `game/experiments/studio56-showcase/bake.mjs` (team The Lit Garage).
- Notebook entry: [chikins-room](../#chikins-room); data in [notebook.json](../notebook.json). See also the front-door report.

## References
- No outside answer key was used for this room. Lamp numbers come from the shelf's `optics.mjs` and `electric.mjs`, whose sources are listed in those files. The bake's check against inverse-square law is reported in the garage's notebook entry.
