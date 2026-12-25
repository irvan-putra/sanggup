# Decisions

Rulings that change how the app behaves, with what they replaced and why. If a
future change assumes the opposite, the reason it is wrong is here rather than in
a commit message.

## 2026-12-25: nothing is locked; the order recommends instead of gating

**Decided by Irvan**, in the app, after the option was put to him: "i do like the
middle version you said above".

A stage can be reached from the map whether or not the ones before it are done. The
app still shows the usual order, and marks a stage as ahead of where the learner is,
so the order reads as a recommendation rather than a refusal.

### What this replaces

1. **The original rule: prerequisites gate.** A practice stage opened the next stage
   in its path, and a milestone in the middle of a path had to be signed off before
   the stages after it opened. The sub-skill runs inherited this: within a tag, order
   was enforced.
2. **The alternative he did not take: remove the order entirely.** Every stage open
   and no marking of where a learner is, which loses the guidance the paths exist to
   give.

### Why

His words before the decision: "i am beginning to think we shouldn't block people in
directly learning a stage ahead". Someone who arrives already able to do the fifth
step should not have to tick four boxes first, and the app cannot tell who those
people are. The middle version keeps what the gating was for, which is telling a
beginner where to start, without refusing anyone.

### What it does to the net

The cascade was the point of the joints: a shared step, ticked once, opened the next
stage in every path it belongs to. With nothing locked, the cascade stops opening
things and starts suggesting them: a shared step still counts in every path, and the
joints still earn their place, because they are what makes one skill recommend
another. The net keeps 22 shared steps and 49 tied pairs.

### What it does to progress and to the map

Existing progress is untouched: ticking is stored per stage, and nothing is
re-derived from it. The map does not change, because a stage's state was never part
of its position.

### How it was implemented (2026-12-25)

`stageState` returns "ahead" instead of "locked" for a stage whose earlier steps in
its own run are not done. An ahead stage renders its own button, so it can be done
immediately, plus one line saying the earlier steps come first but nothing stops you.
The card gets a dashed left border instead of the old faded look.

The browser tests that asserted the old behaviour were changed to assert the new one:
the two counts of locked cards became counts of ahead cards (same numbers), the
sub-skill test now expects pr2 and as2 to carry their own buttons and the "ahead"
line, and the shared-step test now asserts that p4 is reachable before the cascade as
well as after it. The per-track loop walks each stage by its own id instead of
clicking whichever button is first, because every stage now has one. The full suite
passes.

### What it costs

The "ahead" marker needs to know what "ahead" means without a lock: the order within
a stage's own sub-skill run, which is data the app already has. Tests that assert the
old locking have to change from "the next stage is locked" to "the next stage is
reachable and marked ahead", and the joint tests keep their meaning because the
shared-step counting is unchanged.
