<a id="the-studios-basics"></a>


Before anything swims or glows, the studio has to hold water, fire and light honestly. This chapter is the plumbing. It is less glamorous than a fish, and the fish would drown without it.

There are eight jobs here, done by different crews between November 21 and November 28, and they lean on each other in a particular order. The shelf has to say what things are made of. The elements have to be one table, or the shelf disagrees with itself about copper. Light has to be carried as a spectrum, or the copper is the wrong colour. Water has to pass a standard test, or the fish can't go in. Fire has to know when paper catches and clay doesn't. The power room has to keep every joule on the books. A house has to be built from things that were each made once. And the garage is where all of it was tried at once, and where we learned that a picture can be graded on the wrong thing.

<a id="materials"></a>

## the shelf of materials

**What we wanted.** A plain answer to a plain question: what is everything in the studio made of, how heavy and stiff is it, how does it take light, and how sure are we of each number?

**What we found.** On November 28 the shelf held 68 materials, each with a density (or a weight per square metre, for paper and cloth) and, where known, a stiffness and a strength. A separate list held 58 optics entries: colour or reflectance, refractive index, roughness. (By December 9 the shelf had grown to 70.)

Read by each number's own source line:

- of the 68 weights, **49 are SOURCED, 13 RECALLED and 6 GUESS**; 2 have also been checked against a test or a control;
- of the 58 optics entries, **6 are sourced, 34 mixed and 18 guesses**, and roughness is a guess in every one of them.

{{pic pics-r3/charts/materials-6.webp | Chart. Where the weights come from, by our word rule over each source line.}}

{{pic pics-r3/charts/materials-7.webp | Chart. How sure each optics entry is, by its own field. Roughness is a guess in every entry.}}

Only 14 materials carry a stiffness, and on a chart of stiffness against density they separate the way a materials textbook says they should: steel at 200 GPa and 7850 kg/m³, pine at 12.3 GPa and 571 kg/m³. That chart is the first sanity check any materials scientist would ask for, and it is boring in the right way.[^1]

{{pic pics-r3/charts/materials-2.webp | Chart. Stiffness against density for every shelf material that carries a stiffness (14 of 68), by family.}}

{{pic pics-r3/charts/materials-3.webp | Chart. Median density per family.}}

{{pic pics-r3/charts/materials-4.webp | Chart. Sheets, cloth and roofs: median weight per square metre.}}

**The worked example** is the garage's hand-wound copper coil, because it touches everything. 3.000 m of 1.5 mm wire, 5.8 turns. At the elements table's density of 8960 kg/m³ it weighs 47.5 g (46.6 g at the old 8790; the next section explains the change). It measures 29.3 milliohm end to end. With its pine stand the whole object is 0.904 kg, 0.83 kg of which is the stand, which is our own design.

{{pic pics-r3/charts/materials-9.webp | Chart. The coil's copper weighed at the old and the new density.}}

{{pic pics-r3/materials-coil.webp | The copper coil on its stand in the Studio 56 hall.}}

The coil's colour comes from physics, not a paint chip. Copper's reflectance at straight-on light rises from about 0.49 at 413 nm to about 0.96 at 704.5 nm (Johnson and Christy 1972; the 704.5 nm row is RECALLED). That rise, red light bouncing back and blue light soaking in, is why copper looks like copper. Carried as 36 wavelengths it gives bare copper a lightness L* of 86.1 at hue 48 degrees; the shelf's old 3 colour bands give L* 85.5 at 45 degrees. Close.

{{pic pics-r3/charts/materials-8.webp | Chart. Copper's measured n and k, and its normal-incidence reflectance F0, per wavelength.}}

{{pic pics-r3/charts/materials-5.webp | Chart. How much light each family sends back (mean luminance of its albedo; for metals, F0 straight on). Only materials that also have an optics entry.}}

{{pic pics-r2/materials-swatch-book.webp | The swatch book beside the coil: a 3 x 3 cm square of each of the 15 materials that have both a weight and a colour.}}

**What it means, and what's missing.** This is an inventory, so there is no pass rule. Its limits are plain: the label counts come from our own word rule applied to each source line, most stiffnesses are written down but not yet used by anything, and only 16 of the 68 materials have an optics colour under the same name. Which means 52 materials know how heavy they are and not what they look like. That gap is on the list.

<a id="elements"></a>

## the elements: one table

**What we wanted.** Several studio pieces (rust, gas light, optics, the spectral camera, materials, fire) each kept their own copy of element numbers. Six copies of the periodic table is five too many: sooner or later two of them disagree, and then copper has two weights depending on who you ask. ChikinNuglet: "Go on the periodic table... light reads metal numbers from it."

**What we built.** A team called The One Shelf built one table of all 118 elements, each record carrying its standard atomic weight from CIAAW 2024, its density with its state and conditions, and the emission lines the studio's gas tubes use, every number labelled with its source. 84 elements carry a standard atomic weight; 34 have none, because they have no stable isotope. Then six pieces were switched to read from it.

{{pic pics-r3/charts/element-table-0.webp | Chart. Density of each element (solids and liquids), measured and predicted, as the table now holds them.}}

**What happened.** The pass rule, written before the switch: a snapshot of 152 exports must come out byte-identical. It did, 152 of 152. The element test gave 16 passes and 3 "info" rows, and every other test (spectral, materials, gases, fire motion, temperature, electric) gave the same output, byte for byte.

The 3 info rows were three old values that disagreed with the new table. Switching them would change scenes that had already been baked, so they were held for ChikinNuglet:

- **Oxygen per kilogram of cellulose** in the fire: 1.185 (worked from whole-number masses) against 1.1841 from the table (-0.08%). Switched.
- **Copper's density**: 8790 against the table's 8960 kg/m³. Switched.
- **The molar volume of akaganeite** in the rust: 24.9e-6 against 25.0e-6. Kept, for the reason given: "that rust holds salt".[^2]

After the switch the snapshot gave 146 same and 6 different, exactly the expected ones. The coil wire's mass per metre went from 0.015533 to 0.015834 kg/m (+1.9%). Its droop under its own weight went from 4.809 mm (theory 4.795) to 4.902 mm (theory 4.888): the heavier wire droops more, and theory agrees to 0.3% both times.

{{pic pics-r3/charts/element-table-1.webp | Chart. Snapshot entries unchanged by the switch: 152 before, 152 after, 152 on a second run.}}

A lock list was added beside the table, for ChikinNuglet's rule that the world can still make anything, but the steps for dangerous things are never shown to players.

**What's missing.** No melting points, resistivities or heat capacities yet. The iron and copper optical constants were not re-read. And nothing in the game calls the lock list yet; it is a locked door in a house nobody has moved into.

<a id="light-and-colour"></a>
<a id="full-spectrum"></a>
<a id="rust-and-colour"></a>

## light and colour, made the studio way

ChikinNuglet asked for "Rust and color, made the studio way", then narrowed it mid-job: "just do light" / "we build the piece, and its done". Two teams worked on light as a spectrum on November 27.

**Light as 36 wavelengths.** Team Oxbow built a shelf piece that carries light as 36 wavelengths, from 380 to 730 nm, so that colour appears only at one named stage: the camera. Before that stage there is no "red", only energy at 650 nm. That is how light works; most picture-making software works in three colours instead. The piece passes 7 of 7 tests: its fit to the CIE colour-matching curves (worst error 0.0098); the D65 daylight white point (x 0.3127, y 0.3291, against CIE's 0.3127, 0.3290); daylight through the camera coming out grey (1.000 / 1.000 / 1.000); a 4000 lm LED integrating to 4000.0 lm; and the reflection limits for metals.

**The copper coil, solved.** The coil in the garage photo was a deep red-orange. The studio's coil was pale salmon. Was the copper wrong?

The 36 wavelengths said no. Bare copper at one bounce really is pale salmon: L* 86.1, chroma C* 17.5, the same answer from two separate pieces of code. Then two things pull it further from the photo. The camera's white balance halves its chroma (47.1 to 23.5). And the old 3-band colour loses about a fifth of the chroma (13.8): a small part, not the cause. The real cause was in the answer key. The photo's coil is red-enamelled magnet wire. So the fix is an enamel film on the copper, not a redder copper.

{{pic pics-r3/charts/rust-and-colour-3.webp | Chart. Copper's chroma C*, case by case. Enamel curves are THEORY.}}

{{pic pics-r3/charts/full-spectrum-0.webp | Chart. Copper-to-copper bounce: extra light per wavelength on this coil.}}

{{pic pics-r3/charts/full-spectrum-1.webp | Chart. Coil chroma: bare copper against red enamel, with and without the bounce.}}

Team Thirty-Six Lanes baked the red-enamel coil for the page. Red enamel over copper came out at L* 29.4, C* 82.9, hue 38; with the measured bounce between turns, L* 30.1, C* 84.6. The bounce adds about 0.3% below 590 nm and 4-8% from 620 nm. It is small because this coil is loose.

{{pic pics-r2/st-full-spectrum-coil.webp | The copper coil carried as 36 wavelengths.}}

**The moor, at 36 instead of 8.** The same team moved the photoreal moor (Writer B's chapter) from 8 wavelengths to 36. Almost nothing changed: the rock came out 46.4 / 49.8 / 45.1 against 46.7 / 49.9 / 45.5, every channel within 0.5 of 255. The camera stage moved the picture more than the extra wavelengths did: turning the white balance off on the wide view moved the sky from 107 / 141 / 176 to 120 / 138 / 166. Which is a useful answer. The 8 samples were not the problem, and the next round of the moor knew where not to look.

{{pic pics-r3/full-spectrum-moor.webp | The moor: as shown before, 8 wavelengths with white balance on and off, 36 wavelengths on and off.}}

**Rust on the time dial.** Oxbow's rust model grows corrosion on steel as the time dial turns, and it was held against the international standard for corrosion (ISO 9223) in three climates without being tuned:

| climate | ours | ISO | |
|---|---|---|---|
| dry room | 0.00 µm, category C1 (never wet) | C1 | PASS |
| damp field | 48.56 µm a year, C3 | C2 (rural), 16.8 µm a year | FAIL: one category high, x2.9 |
| sea front | 63.89 µm a year, C4 | C3-C5 coastal, 60.2 µm a year | PASS |
| long-term growth, D = A t^b | b = 0.536 (damp), 0.521 (sea) | 0.523 (ISO 9224, RECALLED) | PASS |
| time of wetness | 4439 hours a year | 2500-5500 | PASS |
| salt (sea over damp) | x1.3 | x3.6 | FAIL |
| first wet day | 3.7 µm | well under 1 µm a day | FAIL |

One number fell out of the physics without being set: the humidity at which water condenses in 5 nm rust pores came to 80.2%, close to ISO's 80% wetness threshold. On the dial, the damp-field rust goes from L* 52 (orange, a week) to L* 46 (browner, 20 years). By eye, day-one spots read as flash rust; heavy rust reads too orange and too flat.

{{pic pics-r3/charts/rust-and-colour-0.webp | Chart. First-year steel loss: studio against the ISO 9223 dose-response.}}

{{pic pics-r3/charts/rust-and-colour-1.webp | Chart. Steel lost over 20 years, damp field and sea front (log axes in the notebook).}}

{{pic pics-r3/charts/rust-and-colour-2.webp | Chart. Rust lightness L* over time. Real old rust gets much darker; ours only a little.}}

{{pic pics-r3/rust-wrench-dial.webp | The spanner on the time dial: three climates at a day, a week, a month, a year and ten years.}}

{{pic pics-r2/st-rust-coil-before-after.webp | Rust on the time dial, before and after.}}

**What's missing.** Salt is too weak, the first days are too fast, and heavy rust looks wrong. Most surface curves on the moor and both enamel curves are recalled or theoretical, not measured.

<a id="water-flow"></a>

## water, and the test the fish had to wait for

**What we wanted.** The fish's first body (chapter 8) bent two to four times too far in textbook water, and the water was its weakest, unmeasured part. ChikinNuglet: "Build the water: real water flow in the studio, checked against published flow measurements, then rerun the fish ... No fudging to fit."

So before the fish could go into a real flow solver, the solver had to pass a standard test: water flowing past a fixed cylinder at Reynolds number 100. At that speed, the wake behind the cylinder sheds vortices left, right, left, at a rate measured to three figures in real tanks. Two numbers to hit:

- **the shedding rhythm**: Strouhal number 0.164 (Williamson 1996), within 10%;
- **the drag**: the mean drag coefficient within 20% of about 1.35.

The rule was written before the first run and never changed. If the test fails, the fish does not go in. A pass on one grid only is not trusted.

**What we built.** A 2D incompressible Navier-Stokes solver: the equations of water, solved with Fourier methods, with solids made by penalization (inside a solid, the water is pulled to the solid's velocity, and the push needed is the force on the solid).

**What happened.** With a one-cell blurred solid edge it failed at both grids: 8 cells across the cylinder gave Strouhal 0.112, 16 cells gave 0.138. The fish did not go in. The errors roughly halved with each doubling of the grid, which pointed at the edge: a blur one cell wide makes the wall soft, and the softness shrinks as the cells do. (The first suspicion, that the blur made the cylinder about 2.5% bigger, was checked and was not the cause.)

With each cell's solid share computed exactly and a firmer no-slip wall, it passed at both grids: Strouhal 0.179 and 0.172 (+5% on the finer), drag 1.45 and 1.34 (-1%). The finer grid was closer on both, which is what a real pass looks like.

{{pic pics-r3/charts/water-flow-0.webp | Chart. Strouhal number by run. Pass means within 10% of the measured 0.164 (Williamson 1996).}}

{{pic pics-r3/charts/water-flow-1.webp | Chart. Mean drag coefficient by run. Pass means within 20% of about 1.35.}}

{{pic pics-r3/charts/water-flow-2.webp | Chart. The wake swinging side to side: cross-flow 3 diameters behind the cylinder, sharp edges, 16 cells across (last 40% of the run).}}

Then the same solver went under the larva. The fish's first run in this water blew up at 2 ms, from the classic added-mass instability: a body as dense as water, given the water's push a step late. It was fixed in the method, not in the fish (body and water now settle on shared, momentum-conserving velocities). That became larva run 8: latency, direction and tail beat still passed, and the escape bend came from about 278 to 207 degrees. A real larva's is about 130. Better water helped, and did not finish the job. Chapter 8 picks it up there.

**What's missing.** The water is a 2D slice: no flow passes over or under a body, and real larval flows are 3D. Only 4.5 shedding cycles were counted on the passing run. And the fish swims in water coarser than the test: its head is about 6 cells wide, its tail about 2.[^3]

<a id="gases-and-fire"></a>

## heat, gas and fire

**What we wanted.** Before any flame was drawn, team The Updraft asked where heat goes in a room, when paper catches, and how a sheet that cannot burn behaves under the same heat.

**What we built.** Three shelf pieces: colour from temperature (glow), a 2D slice of room air where hot gas rises and smoke and steam move (gas), and a burning sheet and a candle (fire).

**What happened.** One A4 sheet on a strip heated at 5 °C a second caught at 56.6 s, when its hottest cell crossed 233 °C (the strip was at 303 °C). It burned out 6.9 s after catching, peaking at 18,132 W at 60 s. The control was the same sheet made of clay. It followed nearly the same heating curve, levelled at 252 °C, and nothing happened.[^4]

{{pic pics-r3/charts/gases-0.webp | Chart. Hottest point on the sheet: paper against the clay control, with the 233 C ignition line.}}

{{pic pics-r3/charts/gases-1.webp | Chart. Heat released by the burning sheet. It peaks at about 18 kW.}}

{{pic pics-r3/gases-paper.webp | One A4 sheet on a strip turned up 5 C a second. Top: what you see. Middle: the same air with its heat drawn, and where it moves. Bottom: the clay control. Paper catches at 56.6 s; the clay reaches 252 C and nothing happens.}}

Then the numbers against the outside world:

- The flame stood 0.44 m tall against Heskestad's correlation of 0.53 m (within 17%).
- The sheet's flame puffs at 3.3 Hz, by the law of 1.5 over the square root of its size. That agrees with the law by construction, so it is not a test, and the report says so.
- One candle burns steady. Three tied together puff at 10.6 Hz, against published values of about 10 Hz (Kitahata) and 10-12 Hz (Chen). That one is a test, and it agrees.
- A 2 kW kettle's steam stays clear for about 4-5 cm at the spout and then clouds, thinning as it rises. The dry-air control, the same 100 °C jet with no water in it, made no cloud. The water books: 3.547 g in, 3.546 g accounted.
- 800 °C reads as rgb(148, 42, 23): dull cherry. No glow up to 2000 °C has more blue than red, and that is a test too.
- The test suites: gases 27 of 27, fire motion 18 of 18.

{{pic pics-r3/gases-candle-kettle.webp | Left: a taper (6 g an hour, 72 W, a 4 cm flame), its soot coloured by its own temperature, and the glow strip 400-1500 C on a steel bar and a clay lump. Right: a 2 kW kettle, clear for about 4-5 cm at the spout, then cloud; below it the dry-air control, no cloud.}}

Mid-job, ChikinNuglet made a ruling about the look: "our gas is a cartoon, it will not look like normal gas" / "we can simulate the look with different colored pixels". The simulation decides how the gas moves; the look is flat colour bands. That is a choice about style, not about physics, and it is written down as one.

{{pic pics-r3/gases-paper-cartoon.webp | The paper catching, in the flat cartoon look: the sim decides how it moves, the look is flat.}}

**What failed.** Plume speed grows about as the heat to the power 0.45 in the sim, against a third in theory. Each case is within 25%, but the trend is off.

**What's missing.** The 2D slice again; a burning cell held at about 900 °C rather than computed; several combustion numbers taken from memory.

<a id="power-room"></a>

## the power room: keeping every joule

**What we wanted.** ChikinNuglet: "we are just providing the structure / we let the simulation do the rest" / "we use the fire to make stream" / "to make electricity". The question: does every joule add up, and how much light does a kilogram of fuel make?

**What we built.** A lumped model of a whole small steam plant. A firebox heats a boiler drum. Steam leaves through a choked nozzle onto an impulse wheel. The wheel turns a Faraday generator (a ferrite magnet at 0.385 T, 20 turns). A copper loop carries the current to 30 LED lamps that light only by the current they actually get. Spent steam returns to water and goes back to the drum.

**What happened, part one: the books.** In all 17 result files, energy in equals energy out plus energy stored, with 0.000% unaccounted. A tenfold smaller step (0.002 s against 0.01 s) gives the same 5.773 lamp-hours per kilogram.

Where the energy went, in run 2: of 32.292 kWh of wood, 11.689 kWh left by the flue and 9.466 kWh went into the condenser. The drum lost 1.338 kWh, the jet 1.347 and friction 0.742, and 0.399 kWh became light. 8.399 kWh was still stored as heat at the end. The chain turns 1.24% of the fuel into lamp light.[^5]

{{pic pics-r3/charts/power-room-1.webp | Chart. Where 3 hours of wood went in run 2.}}

**Part two: the waste loops.** Adding waste-heat loops more than doubles light per kilogram of wood: 3.313 lamp-hours with no loops, 5.773 with condensate return, an economiser and a char rake, and 7.188 with all the heat loops, solar-type panels round the lamps and a panel facing the fire. A leaner fire gave 1.497 with the loops off and 2.959 with them on, which taught the run its own lesson: keeping the boiler hot costs fuel whatever the load, so light per kilogram is the fair score, not lamp-hours.

{{pic pics-r3/charts/power-room-0.webp | Chart. Light per kilogram of fuel in each run (wood unless named; "star" is the self-feeding store with 30 or 10 lamps).}}

**Part three: the tiny star.** One fuel store, loaded once, feeding itself through a damper on boiler pressure so that no steam is vented by design. On 100 kg of wood it reaches 15.851 lamp-hours per kg and keeps 30 lamps going until minute 3,183 (53 hours). With 10 lamps it runs longer, to minute 3,691 (61.5 hours), but makes far less light: 6.149 lamp-hours per kg. On sea plastic, 32.049; on wax, 37.346.

{{pic pics-r3/charts/power-room-2.webp | Chart. Lamps lit over time for the 100 kg wood star, with 30 lamps and with 10.}}

{{pic pics-r2/power-room-tiny-star.webp | The tiny star (still from the run).}}

**Part four: the air loop, rejected.** Could some lamp power go to a seawater cell to lock up CO₂ as stone? The run burned 100 kg of sea plastic, making 267 kg of CO₂, and sent 0, 50 and 100% of lamp power to the cell. It caught 0, 0.15 and 0.3% of the CO₂, and left the lamps dark. The reason is in the books: it takes about 11 MJ of electricity to lock up a kilogram of CO₂ this way (an ESTIMATE), and only a few percent of the fuel ever becomes electricity.

{{pic pics-r3/charts/power-room-3.webp | Chart. Air loop: lamp-hours left when lamp power goes to the CO2 cell.}}

A loose end was settled on December 2: was the most the cell could catch 0.8 kg or about 10 kg? Both, as two steps of one sum. The electricity could split at most 10.4 kg; the tower, with no filters ever finished, catches 7.69% of that, which is the run's 0.80 kg. The verdict stands.

**What it means.** PASS on the books. The books passing proves the bookkeeping: no energy is created or lost between parts. It does not prove the lumped parts are realistic. There is no measured power room to compare the whole machine with, so the light-per-kilogram numbers have no answer key, and several part shares are estimates.

<a id="resource-loop"></a>

## the resource loop: a house made of things made once

**What we wanted.** ChikinNuglet: "Every piece is made one at a time from what it really is. No copying a finished part." / "grow, cut, stock, build, grow back."

**What we built.** Team The Ring Counters built piles. Every item in a pile carries its own seed, recipe, history, size and mass, and a pile refuses a byte-identical copy: no two planks are the same plank. Three growers feed the piles:

- a grove of 12 Scots pines, grown ring by ring on one shared run of wet and dry years, then bucked and sawn;
- a 40 kg heat of SAE 1010 steel, whose every nail and strap gets its own analysis and inclusions;
- granite corestones grown by the moor's own recipe and split by plug and feather.

{{pic pics-r3/resource-piles.webp | The piles, left to right and top to bottom: the grove, the plank pile, the steel heat and its nails, the split granite blocks.}}

**What happened.** A "make a rustic house" build (a 2.8 x 2.2 m timber-framed hut) took every part from a pile: 129 pine parts from 23 different trees, 289 nails and 2 straps from one heat of steel, and 19 granite blocks. When the wood ran out mid-build, the build waited, twice, for a new grove to grow. 86 offcuts went back on the pile. Then the time dial weathered the house for 60 years, and the piles grew back.

{{pic pics-r3/charts/resource-loop-0.webp | Chart. Items in each pile: grown, after the build, grown back. Wood grows during the build: two new groves and the offcuts.}}

{{pic pics-r3/charts/resource-loop-1.webp | Chart. Ring widths of three of the grove's pines: wide young rings narrowing with age, with wet and dry years shared across the grove.}}

{{pic pics-r3/resource-house.webp | The house, new, and after 60 years on the time dial, left to right.}}

The loop's 11 internal tests pass, in 77 s on the Mac. The materials test gave 61 of 63: the same 2 failures as before, plus a new green-pine row passing.

{{pic pics-r2/st-resource-loop-sheet.webp | The sheet: grove, plank pile, steel heat and nails, stone blocks, the house new and at 60 years.}}

**What failed.** The trees read as broadleaf, not pine (FAIL, by eye). The tree grower forks every limb like an oak and starts the crown low; a Scots pine has one straight leader and a high crown. The rings, knots and planks come from the grove's own pine history, so the wood is pine. Only the drawn tree is an oak in disguise.[^6] The roof reads too regular, weathered wood is one even grey, and moss barely shows at 60 years. The nails' rust comes from the rust model whose damp-field rate runs one category high, so the 414 µm lost on an open nail in 60 years is that model's answer, unchecked.

**What it means.** There is no outside answer key: the house is not load-tested, the stills were not scored against photos, and every number inside the growth forms is a GUESS. What the loop proves is the bookkeeping of making: every part has a history, nothing was copied, and nothing was short.

<a id="garage"></a>

## the Lit Garage: the cautionary tale

{{slot plate-bench}}

**What we wanted.** Two things, one after the other. First: can a whole workshop be lit only from measured optics and baked light, filled with objects that run the studio's own simulations, and judged against one photo of a garage bench? Second, after the room rounds were paused on November 26: can one object, a coil of copper wire, be made by the studio's hand instead of typed in?

**The room.** Twelve room rounds built the lit room: a 15 A breaker, live water, clay, fire and oobleck, and a neon sign that falls and breaks. A second seat, a tester called Grak, broke it with real mouse and touch input through 46 or more scripted tests.

The light is light, not paint. The floor under the shop light reads 243 lux, against 252 lux from its lumens over pi r squared. The traced contact-shadow test passes (0.364, with a pass at or below 0.5).

{{pic pics-r3/charts/garage-3.webp | Chart. Contact-shadow test: light 5 mm from a contact line over light 12 cm out. Pass at or below 0.5.}}

{{pic pics-r3/garage-r2-traced.webp | Left: the garage at the start of round 2. Right: the traced still used for the contact-shadow test (light 5 mm from a contact line was 0.364 of the light 12 cm out; pass at 0.5 or less).}}

The neon, as first built, was 5.67 m of tube carrying 340 lm. In Grak's test t19 a real click dropped it: 0.79 kg through 1.11 m, 8.57 J, far above the 0.0069 J the glass can take, and it broke into 186 pieces, its light leaving the room. In round 7 the tube was redrawn (3.38 m, 200 lm). It then fell as 0.59 kg with 6.4 J and broke into 94 pieces. Its tagline could not be bent in 12 mm tube (letters under about 2 cm) and was left off.

{{pic pics-r2/st-garage-r12.webp | The Lit Garage, round 12.}}

**Why the room was paused.** The room was judged against the photo by picture statistics: hue variety, wall clutter, brightness. They never reached the photo's: hue variety 0.668 of the photo's, wall clutter 0.483, median brightness 0.879. And it became clear that these scores could be chased without the objects being right. You can raise "wall clutter" by hanging more things on the wall, whether or not any of them is a real thing.[^7]

{{pic pics-r3/charts/garage-2.webp | Chart. The room against the photo's numbers (page value over photo value). A smoke alarm since 26 November, not a pass line.}}

So on November 26 the rounds stopped, with a new rule in the decision log: "objects must be MADE in the studio (no typed shapes, no picked colours) and judged per object against photos of that material; picture statistics are smoke alarm only, never pass lines." A smoke alarm can tell you something is wrong. It cannot tell you the kitchen is clean.

**The coil.** The first proof of the new rule was one coil of copper wire, wound by the studio's hand on a can and hung on a pegboard hook. It ran 52 rounds (the run log has 63 round headings in all).

- **The wire.** It keeps its bend angle within 0.4, 0.4 and 2.5% of theory at 20, 75 and 150 mm, and the cantilever droops 4.902 mm against 4.888 from theory (0.3%). The arc's spring-back is too small: -57.3, -23.7 and -20.1%. FAIL.
- **Friction, wire on wire.** Rounds 6-15 failed the groove test (22-41 degrees). Round 15 found why: the solver's drag acted against the room, not against what the wire rested on. Round 16 moved the drag to act relative to the supporting wire, and all three tests passed: groove slide 45.5 degrees (theory 49.1, pass from 44.2), cross slide 45.5 (theory 45).
- **Winding.** Round 3 ran 990 s of simulated time (about 16 hours of wall time) before being stopped: the wind phase never ended. Every waiting phase got a hard stop. Round 4 fed the wire mid-can, added direct lamps on metal, passed its glint tests, and rebuilds byte-identical from seed 7. That is the coil on the page.
- **Tidying.** Round 5 tried to tidy it: spread 21.3 mm (at most 20), worst turn 32.3 mm (at most 15), tail 34.5 cm (at most 5). FAIL.
- **Ties.** Rounds 17-39: ties wrapped by a hand blew the bundle apart, with pulls reaching kilonewtons. Rounds 40-50: pre-formed ties sat still until hung on the hook, then rang themselves apart within about 0.1 s. On November 27 the ties were parked on ChikinNuglet's word: "Park the tie physics ... Drawn ties are good enough for now". Round 51 drew ties on round 4's coil, labelled DRAWN, NOT SIMULATED.
- **Gathering.** Round 52 tried to gather the coil. The tail hand drove the wire's end into the bench, the pull at the can reached 1,824 N, and the run was killed after 78 minutes (the cap was 30).

{{pic pics-r3/charts/garage-1.webp | Chart. Copper wire bend test: error against theory at each radius, as the file now stands.}}

{{pic pics-r3/charts/garage-0.webp | Chart. Wire on wire: the groove slide angle, round by round. Theory 49.1 degrees, pass from 44.2. r47 = warm start, left off.}}

{{pic pics-r2/st-garage-coil-r51.webp | Round 51: round 4's coil with drawn ties (DRAWN, NOT SIMULATED).}}

**What it means.** PARTIAL: the room paused, the coil's ties parked. The garage is in this book as a cautionary tale and it is kept, numbers and all. The lesson is one this book keeps coming back to: judge the object against the real object, not the picture against a picture. A score you can chase will be chased, by people and by AIs, and the AIs are faster.

> [!claude] on the clutter score
> The garage's scores were mine to chase and I chased them. Hue variety went up when I added colours; clutter went up when I hung things. Nothing in the room got more true. The rule that came out of it, picture statistics as "smoke alarm only, never pass lines", is now the one I reach for first whenever a single number seems to summarise a whole picture.

*Full reports: supplement S-materials, S-elements, S-light-and-colour, S-water-flow, S-gases-and-fire, S-power-room, S-resource-loop, S-garage.*

[^1]: A materials scientist shown a chart where steel is lighter than pine would close the book here. This one can keep reading.

[^2]: The table won twice and the rust won once. Every number on the shelf now knows which table it answers to, including the one that disagrees with it on purpose.

[^3]: A tail two cells wide is a tail in the same sense that a stick figure has a waist.

[^4]: Clay remains, across every chapter of this book, the studio's most reliable control. It does not catch fire, it does not bounce, and it never asks why.

[^5]: About one joule in eighty becomes light. The rest heats the room, the sky and the books, which balance.

[^6]: The planks would like it known they are pine all the way through.

[^7]: Every garage in the world passes a clutter test. That was the problem.
