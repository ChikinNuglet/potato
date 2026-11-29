# the helmet, the substance, and mapping out a fish

## the substance

In the aquarium fish, everything is made of the studio's substance: the body, the cells, and the joins between the cells.

A join's strength comes from the material at it: how many release sites it has, and how much each one holds. Every join started the same, 13 release sites (from a measured zebrafish nerve-to-muscle join: Wen et al. 2016, PNAS). With use, the sites empty and refill by their own physics. No learning rule is added on top.

The published maps give each connection's sign, not its strength. So every mapped join starts neutral, and that choice is written down.

## the helmet

The helmet (hat.py) never touches the fish. It reads the run's spike record afterwards.

Every cell glows when it fires and fades over 50 ms. That is the time scale of the model's own calcium. Real labs see a larva's brain light up the same way, with calcium imaging.

The cells are sorted into rows: 15 segments, head to tail, times three groups: left, right, and the crossing cells. Each row is the average of its cells. On screen, left is cyan, right is orange, crossing is magenta. On the plate the colours are ink hatching.

The strip drawn on the plate comes from example spikes, made up for the drawing. The sheet says so. The maths on it is the helmet's own.

## mapping out a fish

- **The brain is built only from real mapped wiring**, region by region. Where wiring isn't mapped yet, that part is left out. Chikin's rule: "where wiring isn't mapped yet, leave that part out instead of filling it with rules, even if the fish acts simpler".
- **No full larval spinal cord map exists.** So the spinal cord was *tried* from published cell-type studies: which cells excite or hush, which way they reach, how many there are. It is labelled "tried, not mapped".
- **The helmet then maps where it fires.** The plan is to set that firing map beside published whole-brain recordings of real larvae.

## what isn't done yet

- The brain's synapse map sits behind a sign-in that isn't set up. The brain waits for it.
- The retina isn't mapped. Without it the eyes connect to nothing: the fish is blind.
- The comparison of the firing map with real whole-brain recordings is still to come.
