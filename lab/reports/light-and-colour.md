---
title: Light as a spectrum: why the copper coil looks pale, and a steel spanner that rusts on the time dial
date: 2026-11-27
status: PARTIAL
entries: rust-and-colour, full-spectrum
---
# Light as a spectrum: why the copper coil looks pale, and a steel spanner that rusts on the time dial
*Studio 56, ChikinNuglet. Written by Claude (Fair Copy) from the runs' own files, 2026-11-28.*

## Abstract
Two teams worked on light as a spectrum on 27 November 2026. Team Oxbow built a shelf piece that carries light as 36 wavelengths (380-730 nm), so that colour appears only in a named camera stage, plus a 36-wavelength CPU path tracer and a rust model on the time dial. Team Thirty-Six Lanes then put the photoreal moor and the Lit Garage's copper coil on the same 36 wavelengths. The spectral piece passes 7 of 7 tests (CIE fit, D65 white point, grey through the camera, lumens, Fresnel limits). On the coil: bare copper really is pale salmon at one bounce (CIELAB L* 86.1, C* 17.5, two separate codes agree), the camera's white balance halves its chroma (47.1 to 23.5), and the answer-key coil is red-enamelled magnet wire, so the fix is an enamel film, not a redder copper. On the moor, going from 8 to 36 wavelengths changed almost nothing (rock within 0.5 of 255); the camera stage moved the picture more. The rust model was held against ISO 9223 in three climates without tuning: the dry room and the sea front pass, the damp field runs one corrosivity category high (48.56 against 16.8 um in the first year), and long-term growth follows t^0.52-0.54 against ISO 9224's 0.523. Salt is too weak, the first days are too fast, and heavy rust looks too orange and flat. Most surface curves on the moor and both enamel curves are recalled or theoretical, not measured.

## 1. Question
ChikinNuglet asked for "rust and color, made the studio way", then narrowed it mid-job: "just do light" / "we build the piece, and its done". The questions became:
1. If light is carried as 36 wavelengths, does colour fall out of each material by itself?
2. Why does the Lit Garage's copper coil look pale and pink beside its photo?
3. Does steel rust at real rates on the time dial?
4. (Thirty-Six Lanes) Did carrying only 8 colour samples make the moor look wrong, and can the coil page use the full-spectrum copper?

## 2. Method

### 2.1 Spectral light (`game/assets3d/stock/spectral.mjs`)
- 36 bins of 10 nm from 380 to 730 nm. The eye is the CIE 1931 observer (an analytic fit, after Wyman, Sloan & Shirley 2013); daylight is D65; lamps are the shelf's CIE LED and tungsten spectra scaled by their lumens.
- Metals reflect by the exact conductor Fresnel equations per wavelength from n + ik (Johnson & Christy). Layers by Kubelka-Munk. A clear or tinted film over metal (enamel, lacquer) by a single-layer model with no re-bounces inside the film (THEORY).
- Colour exists only in `camera()`: a meter, a phone-style white balance, then the ACES filmic curve.

### 2.2 The tracer (`game/assets3d/stock/spectrace.mjs`)
A CPU path tracer in plain Node. Each path carries all 36 wavelengths at once (no colour noise), or 3 bands for a fair before/after. GGX microfacets on metals, rect and spot lamps with multiple importance sampling, wires as capsules. About 15 s for a 200 px still at 48 samples.

### 2.3 Rust on the time dial (`game/assets3d/stock/rust.mjs`)
- Hour by hour, the surface is wet or dry from rain, dew, water held in the rust's pores (the Kelvin equation, for 5 nm pores) and sea salt pulling water from the air.
- While wet, the rate is set by oxygen diffusing through the water film and the porous rust in series. Because the rust layer grows, the loss follows roughly the square root of time.
- New rust is lepidocrocite (akaganeite in brine). It ages to goethite and is reduced to magnetite underneath. `rustSpectrum()` gives the colour from those phases' curves.
- Three climates on the dial: a dry room (20 C, RH 35 %), a damp field (10 C, RH 80 %, rain 8 % of hours, chloride 3, SO2 2) and a sea front (the same plus chloride 150 mg/m2/day). Three weather seeds. Nothing tuned.

### 2.4 The moor and the coil at 36 wavelengths (team Thirty-Six Lanes)
- The moor renderer (`photoreal-landscape/render/`) carries 36 wavelengths end to end behind one switch, `SPECTRUM=36`. With it off the renderer is byte-identical to before (checked).
- A named camera stage, `stock/camera.mjs` ("phone-1"): XYZ, then white balance (Bradford to the scene's own light, or off), then sRGB, then ACES.
- New 36-bin curves (`stock/reflectance.mjs`): peat, grass leaf, dry grass, red enamel. The rest of the moor's surfaces are the shelf's 8-point curves resampled to 36 (no new information in them).
- The coil: red-enamel copper from a baked 36-wavelength table per lamp (`full-spectrum/coil-bake.mjs`), with the copper-to-copper bounce measured on this coil (773 wire pixels, 32 samples each).

### 2.5 Parameters and labels (the main ones)

| number | value | label |
|---|---|---|
| copper n, k | Johnson & Christy 1972 | SOURCED (the 704.5 nm row RECALLED) |
| CIE 1931 observer | analytic fit | RECALLED (checked against the CIE points kept on the shelf) |
| ISO 9223 categories, dose-response equation, environment table | Table 2, eq. (1), Tables 3, B.1, B.4, C.1 | SOURCED (read 27 Nov; the sign above 10 C RECALLED) |
| ISO 9224 exponent b for carbon steel | 0.523 | RECALLED |
| phase colour keys | Munsell medians, 32-82 samples per phase | SOURCED (Scheinost & Schwertmann 1999) |
| rust porosity | 0.15 (0.10 and 0.20 run) | GUESS (see 5) |
| rain film / dew film | 50 um / 10 um | GUESS |
| salt washed per rain hour | 50 % | GUESS |
| lepidocrocite to goethite time | 5 years | GUESS |
| enamel absorption (amber, red) | 32 um film, n 1.65 | THEORY / GUESS shape |
| peat colour | Munsell 10YR 2/1 moist (USDA Carlisle series) | SOURCED colour on a RECALLED curve shape |
| grass leaf curve | the shelf's 8 points kept; trough at 670-680 nm between them | RECALLED |
| room reflectance around the coil | 0.3 | GUESS |

### 2.6 Pass rules, written before the runs
The spectral tests are exact checks (white points, integrals, Fresnel limits). The rust rates were held against ISO 9223's category for each environment and its dose-response value, the growth exponent against ISO 9224, and the phase colours against Munsell value within 0.5. The full-spectrum switch had to be byte-identical when off.

## 3. Results

### 3.1 The spectral piece
All 7 tests pass. Worst error of the CIE fit against the stored CIE points: 0.0098. D65 white point x 0.3127, y 0.3291 (CIE: 0.3127, 0.3290). D65 through the camera comes out grey (1.000 / 1.000 / 1.000). A 4000 lm LED integrates to 4000.0 lm. Conductor Fresnel equals the F0 formula at normal incidence, equals the dielectric case when k = 0, and goes to 1 at grazing.

### 3.2 Why the coil looks pale
{{fig rust-and-colour 3 | Copper's chroma C*, case by case. Enamel curves are THEORY.}}

| case | C* | what it shows |
|---|---|---|
| the page's 3 bands | 13.8 | bands lose about a fifth of the chroma: a small part, not the cause |
| full spectrum, one bounce | 17.5 | bare copper is pale salmon (h 48) |
| copper seen after 2 / 3 copper bounces | 32.3 / 44.6 | a big part, but only for tight windings |
| room light, no white balance | 47.1 | the light makes copper orange (h 60) |
| the page's white balance | 23.5 | the camera halves it |
| red enamel over copper | 52.8 | the hand-held coil's red (h 24) |
| amber enamel over copper | 68.6 | the spool's deep copper-orange (h 68) |

ACES then washes bright glints toward white (C* 16 at a mid pixel, 5 at a hot one). A wire is mostly glints, so it reads pale. One look at the answer-key photo showed the hand-held coil is red-enamel magnet wire and the spool is lacquered copper wound tight. The verdict in the file: do not redden copper.

{{fig rust-and-colour 5 | The coil: the page today, 3 bands, full spectrum, and the three enamels (answer-key photo removed).}}

Thirty-Six Lanes baked the red-enamel coil for the page. Bare copper came out at L* 86.1, C* 17.5, h 48, the same as Oxbow's number from separate code. Red enamel over copper: L* 29.4, C* 82.9, h 38; with the measured bounce, L* 30.1, C* 84.6. The bounce gain is about 0.3 % below 590 nm and 4-8 % from 620 nm. It is small because this coil is loose.

{{fig full-spectrum 0 | Copper-to-copper bounce: extra light per wavelength on this coil.}}
{{fig full-spectrum 1 | Coil chroma: bare copper against red enamel, with and without the bounce.}}
{{fig full-spectrum 3 | The coil at 36 wavelengths, white balance on and off (answer-key photo removed).}}

On the page the red enamel reads darker and more maroon than the photo, and with white balance on the room goes cyan-cool, because the room around the coil is still lit in 3 bands whose white is not the CIE white the camera balances to.

### 3.3 The moor at 36 wavelengths
{{fig full-spectrum 2 | The moor: as shown before, 8 wavelengths with white balance on and off, 36 wavelengths on and off.}}

Through the same camera at the same exposure (0.068), mean sRGB values of the crop:

| region | 8 wavelengths | 36 wavelengths |
|---|---|---|
| rock | 46.4 / 49.8 / 45.1 | 46.7 / 49.9 / 45.5 |
| grass | 10.8 / 11.5 / 5.0 | 9.6 / 10.7 / 4.8 |
| sky | 149 / 176 / 194 | 151 / 176 / 195 |

The grass is about one level darker (the peat under it and the leaf's 670-680 nm trough that 8 samples skipped). Turning white balance off on the wide view moved the sky from 107 / 141 / 176 to 120 / 138 / 166: more than 8 to 36 did. For this scene the 8 samples were not the problem.

### 3.4 Rust rates
{{fig rust-and-colour 0 | First-year steel loss: studio against the ISO 9223 dose-response.}}
{{fig rust-and-colour 1 | Steel lost over 20 years, damp field and sea front (log axes in the notebook).}}

| environment | ours, first year | ISO 9223 | verdict |
|---|---|---|---|
| dry room | 0.00 um, C1 (never wet) | C1; dose-response 0.0 | PASS |
| damp field | 48.56 um/a, C3 | C2 (rural); dose-response 16.8 um/a | FAIL: one category high, x2.9 |
| sea front | 63.89 um/a, C4 | C3-C5 coastal; dose-response 60.2 um/a, C4 | PASS |
| long term, D = A t^b | b = 0.536 (damp), 0.521 (sea) | ISO 9224 b = 0.523 (RECALLED) | PASS |
| time of wetness | 4439 h/a | ISO level tau4, 2500-5500 h | PASS |
| salt effect (sea over damp) | x1.3 | x3.6 | FAIL |
| first wet day | 3.7 um | well under 1 um a day (RECALLED order) | FAIL |

The Kelvin humidity of 5 nm rust pores came out at 80.2 %, close to ISO's 80 % wetness threshold. It falls out of the physics; it was not set.

### 3.5 Rust colour
{{fig rust-and-colour 2 | Rust lightness L* over time. Real old rust gets much darker; ours only a little.}}
{{fig rust-and-colour 4 | The spanner on the time dial: three climates at a day, a week, a month, a year and ten years.}}

| phase | ours (Munsell value, hue) | Scheinost & Schwertmann 1999 | verdict |
|---|---|---|---|
| lepidocrocite | 5.38, 66 deg | 6.8YR 5.5/8.2 | PASS on value |
| goethite | 5.32, 75 deg | 0.4Y 6.0/6.9 | FAIL (0.68 too dark) |
| akaganeite | 3.65, 57 deg | 5.2YR 3.8/5.8 | PASS on value |
| magnetite | 2.57, grey-black | black (not in the table) | consistent |

On the dial the damp-field rust goes from L* 52 (orange, a week) to L* 46 (browner, 20 years). By eye, day-one spots read as flash rust; heavy rust reads too orange and too flat.

## 4. Checked against the answer key
- **Spectral piece:** CIE, D65 and lumen checks are exact references: PASS, 7 of 7.
- **Copper, bare:** two separate codes agree (L* 86.1, C* 17.5). No measured photo colour of bare copper was scored.
- **Coil against its photo:** one outside photo, used by eye only (not shown). The enamel explanation fits what the photo shows; the enamel curves are THEORY, so the match is not measured.
- **Moor 8 against 36:** the switch-off check is byte-identical (PASS). No measured spectrum was checked against any moor curve.
- **Rust rates:** 3 keys pass (dry room, sea front, growth exponent; plus time of wetness), 3 fail (damp field, salt effect, first days).
- **Rust colour:** 2 phases pass on value, goethite fails; the heavy-rust look fails by eye.
- **Camera self-check:** D65 to D65 is the identity; illuminant A balances to grey: PASS.

## 5. Trial and error
- **Measure the suspected cause before fixing it.** The 3-band average was the first suspect for the pale coil. It accounts for about a fifth of the chroma, not the cause.
- **The camera stage is a lever as big as the material.** On both the coil and the moor, white balance moved the picture more than the change being tested. It is now one named, labelled stage.
- **Hold a model against several keys at once.** The damp-field fail and the too-fast first days point to one missing piece: pure dew barely conducts, so clean rural steel should be slowed by its own electrical resistance (an ohmic limit). Salt brine conducts about 1000 times better, so the sea front stays oxygen-limited. This is THEORY and was not built.
- **Say when you saw the answer before choosing a number.** Before porosity 0.15 was chosen, a back-of-envelope showed it lands mid-C3. That makes the damp-field number weaker evidence. It still fails.
- **Check where a page lives before editing it.** The coil page edits were made in the site folder, against the standing rule that the site stays offline. The site files were restored byte-identical and the edits kept in `full-spectrum/page-after/`. The brief had not said where the page lives.
- **Find what the shelf already has.** Oxbow found the moor's 8-wavelength tracer only after writing its own. The two have not been joined.

## 6. Limits
- Most moor curves are not measured: only peat's colour is sourced. Granite, lichens, grass, slate and the films are the shelf's recalled or guessed 8-point curves, resampled.
- No measured iron-oxide spectra (USGS) and no measured magnet-wire enamel absorption were read. Downloads need ChikinNuglet's OK.
- The rust model has no ohmic limit, no SO2 chemistry, no other chloride effects and no rust relief or flaking. The salt effect is too weak.
- The goethite curve is too dark (recalled).
- The coil page's room is still 3-band, so its white balance over-corrects.
- Neither piece was walked in a browser by hand. No spanner photo was looked at (three were found and logged, not downloaded).
- Nails in the resource loop rust with this model, so they inherit the damp-field fail.

## 7. Files and data
- Rust and colour: `game/experiments/rust-and-colour/`: DONE.md, `rates.mjs` and `rates-v1.txt`, `copper-why.mjs` and `copper-why.txt`, `coil-scene.mjs`, `wrench-scene.mjs`. Shelf: `game/assets3d/stock/spectral.mjs`, `spectrace.mjs`, `rust.mjs`; test `stock/control/spectral-test.mjs`. Stills: `game/stills/rust-and-colour/`.
- Full spectrum: `game/experiments/full-spectrum/`: DONE.md, `coil-bake.mjs`, `coil-bake.json`, `page-before/`, `page-after/`. Shelf: `stock/camera.mjs`, `stock/reflectance.mjs`, `stock/sky.mjs` (`atmosphere({ wls })`). Moor: `SPECTRUM=36 node trace.mjs ...`, before-copies in `photoreal-landscape/render/before-36/`.
- Rerun: `node game/experiments/rust-and-colour/rates.mjs` and `copper-why.mjs` (fixed seeds); `node game/assets3d/stock/control/spectral-test.mjs`.
- On the site: [../notebook.json](../notebook.json), entries [rust-and-colour](../#rust-and-colour) and [full-spectrum](../#full-spectrum).

## References
- ISO 9223:2012. Corrosion of metals and alloys: corrosivity of atmospheres: classification, determination and estimation.
- ISO 9224:2012. Corrosion of metals and alloys: corrosivity of atmospheres: guiding values for the corrosivity categories. (b = 0.523 RECALLED.)
- Scheinost, A. C. & Schwertmann, U. (1999). Color identification of iron oxides and hydroxysulfates: use and limitations. Soil Science Society of America Journal 63: 1463-1471. doi:10.2136/sssaj1999.6351463x. Table 3, Munsell medians of iron oxides.
- Sklute, E. C. et al. (2018). Spectral and morphological characteristics of synthetic nanophase iron (oxyhydr)oxides. Physics and Chemistry of Minerals 45: 1-26. doi:10.1007/s00269-017-0897-y, PMC6101973 (visible band positions of iron oxides).
- Johnson, P. B. & Christy, R. W. (1972). Optical constants of the noble metals. Physical Review B 6: 4370. doi:10.1103/PhysRevB.6.4370.
- Wyman, C., Sloan, P.-P. & Shirley, P. (2013). Simple analytic approximations to the CIE XYZ color matching functions. Journal of Computer Graphics Techniques 2(2): 1-11. https://jcgt.org/published/0002/02/01/
- CIE 1931 standard observer; CIE D65; CIE LED-B3/B5 lamp spectra (shelf tables).
- USDA NRCS Official Soil Series Description, Carlisle series (Rev. 04/2025), Oa1 horizon colour.
- Titles and DOIs were checked on Nov 28 (the lab notebook's source check). ISO 9224's b = 0.523 is still RECALLED: the standard itself was not read.
