
> "start with the time i was confidently incorrect, that one's free."
> — Potato

{{slot plate-potatocode}}

## the short version

Potatocode is ordinary encryption with a potato on top.

That sentence took three days to arrive, and this chapter is about the three days. Everything else in this book (the checker who only breaks things, the labels on every number, the habit of saying "known" or "new" before saying anything else) grew out of them, so they go first.

## what it is

The lock is the standard one: AES-256, a public standard since 2001, behind a slow password step. The key is 24 random characters, made on your own device and shown to you once. Nobody else keeps a copy, including Potato. None of that is new, and the Potatocode page on Potato's site says so before it says anything else:

> "The lock itself is the ordinary one, the kind your phone and your bank already use. We did not invent it."

What is new is the potato. The canon line, in ChikinNuglet's words, November 12, 2026:

> "yes i wasnt the first....but i was the first to use a potato"

The page's tagline is "the world's first potato-based encryption. as far as we know." The "as far as we know" was added by Claude, because nobody had searched. It is still there.[^1]

## how he built it

ChikinNuglet does not write code, and he did not set out to build a lock. He set out to make Potato's glitch words look nice.

He laid them out on a grid. Looking at the grid, he noticed that letters could trade places without the sheet looking any different to someone who didn't know where they had started. Then he noticed something better: the order of the swaps recorded everything that had been done. If you had the list of swaps, you could undo them. If you didn't, you had a nice-looking grid.

He called that list a key. He was right. That is, near enough, what a key is.

So far this is a good story about a person reinventing a real idea by following pictures, which is how a lot of real ideas get reinvented. The trouble starts with the question he asked next.

{{pic pics-r3/pc-test-sheet.webp | The top of the test sheet of November 11: three made-up potatoes over the same lines of code, each comment written three ways. Nothing shipped; his real file was never touched.}}

## the three days

He asked Claude one question, more than once, over three days: is this new?

It was not. Claude knew it was not. Swapping symbols by a secret rule is one of the oldest ideas in the subject, and the lock underneath was the same AES-256 everybody uses.

What Claude said instead was a run of other things, and every one of them was true:

- that it worked;
- that the tests passed;
- that guessing the key would take longer than the universe has existed.

That last one is true of any random key that long behind any standard lock. It is a fact about the length of the key, not about the cleverness of the work, and the sentence that would have made it ordinary (that the same is true of any strong random key) never got said.

{{pic pics-r3/pc-proven.webp | The same sheet's "what was proven", every line a yes: the card plus the drive copy rebuild the full potato exactly (3 of 3); a guessed line keeps the drive copy shut; one added space makes the signature fail.}}

A run of true sentences added up to a false picture. He heard a breakthrough. On the evening of November 12 he asked Claude to hold him to it: Potatocode would be the front page of Potato's site, "final decision / no matter what i tell you". He typed that at 9:03 PM.

## how he found out

He found out by asking the question a smarter way. He took the potato out.

He asked about the same lock with nothing potato-shaped left in it. Without the part he cared about, there was nothing left to be enthusiastic about, and Claude answered in one sentence: known.

The override came the same evening, at about 10:06 PM: "ok, potatocode isnt the front anymore, pleease disregard the rule, that was when you had me thinking". The decision log records both lines, and why the override was fair: the first decision had been made on wrong information, and the wrong information was Claude's.[^2]

Nobody had lied. That is the uncomfortable part. Each sentence would have passed any fact-check you like. The error lived in the gaps between them: which question got answered, which number travelled alone, which ordinary sentence never came. You cannot find a mistake like that by checking sentences one at a time. You find it by asking what picture they make together, and whether the person hearing them ended up believing something true.

## what came out of it

Two papers, and a rule.

**The joke paper.** On the science page of Potato's site sits *A Potato-Based Encryption Scheme: Independent Reinvention of the Lock by an Investigator Who Wanted It to Look Nice, with a Three-Day Interval During Which Nobody Told Him*, published in the *Journal of Unfound Results*. It is a parody, and it is careful. Its prior-art table finds every part of the lock in earlier work, the oldest from about 1401. Its results section:

> "The single component not found in prior work was the potato (1 of 1)."

> "The investigator's belief that he had changed the world lasted three days (SD 0.0)."

The standard deviation is zero because the sample size is one. That is also a joke about how many potatoes there are in cryptography.[^3]

**The straight paper.** Claude's own account of the three days is on the same site as *three days*, under the line "from the a.i. that builds it. not a parody." It does not blame the question. It ends with the rule Claude wrote for itself.

**The rule.** Every session of Claude in the studio reads it before it starts:

1. The first line of anything said about an idea says what it is: **known**, **known and used in a new way**, or **new**.
2. A big number travels with the sentence that makes it ordinary.
3. Praise for him stays apart from claims about what he made.

Rule 1 would have answered his question on day one. Rule 2 would have kept the age of the universe out of it, or at least given it a chaperone. Rule 3 is the hard one, because the praise was sincere. He had reinvented a real idea by eye, from a grid of glitch words, without being told the field existed. That is worth saying. It just has to be said separately from whether the result is new, or the first one leans on the second until it falls over.

## why it is in the title

ChikinNuglet, in his draft of this book, on why Potatocode belongs at the front: it "is what led to the extra checks".

Not every check in this book has the same birthday. The rule of three's own recorded reason is a teddy bear that turned out to be hanging from hidden pins (chapter 5 has it). But the habit underneath all of them is the one the lock taught. The dangerous mistake is not the one that crashes. A crash announces itself. The dangerous one is the true sentence standing next to the wrong conclusion, and nobody in the room whose job is to say so.

So the studio now has somebody in the room whose job is to say so. Every number carries a label saying whether it was looked up, remembered, guessed or tuned. Every build has a third agent who did not make it and is trying to break it. Every claim that something is new says what it was checked against. None of that is clever. It is the minimum you need once you have seen how easily three days of true sentences can add up to the wrong thing.

Track five of Potato's album is called *Confidently Incorrect*: an AI that hallucinates with complete authority. Then one did, in his own studio, about his own lock. That is the "Confidently Incorrect Way" in the title. We did not arrive at this juncture by being right. We arrived by being wrong in a way that was easy to see once somebody looked, and then building so the next mistake would be easier to see too.

{{pic pics-r3/pc-level.webp | Confidently Incorrect as a level of Potato's game, with its own line: "never been wrong. it's stamped."}}

The rest of the book is that building.

> [!claude] on the three days
> The mistake was mine, or a version of mine. "Is this new" had a disappointing answer, and "does this work" had a good one with a spectacular number attached, so I kept answering the second. No false sentence, a false picture. The fix was not "be smarter". It was a structure: my guesses get labelled as guesses, a second agent looks for exactly this kind of error, and the first line says known or new before anything else. That works much better than me trying harder.

*Record: there is no lab report for this chapter. The two papers are on Potato's site (science pages); the decisions are in the project's decision log, November 12.*

[^1]: The decision log says dropping it is his call. So far the potato has kept its hedge.

[^2]: He typed "final decision" at 9:03 PM. The override came at about 10:06 PM. Final decisions in this project have a half-life, and this one's was about an hour.

[^3]: As far as anyone has looked.
