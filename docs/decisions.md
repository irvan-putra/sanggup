# Decisions

Rulings that change how the app behaves, with what they replaced and why. If a
future change assumes the opposite, the reason it is wrong is here rather than in
a commit message.

## 2026-12-31: One Craft drawing stage for a hand, and the counts corrected

**Asked by Irvan**, with a video: "Kaji and Sanggup Art (Craft) skill", 31
December 2026. The short is Mallow's Art Tricks, "Hands Are Just Three
Triangles", 1:06, and it builds a hand from three triangles.

### Why drawing, and not hand craft

The tag was the question. Hand craft is the tag that makes things with the
hands, and a drawing of a hand is not that; its subject is a picture. 3D
modelling is the nearest neighbour by subject and the wrong one by medium: its
stages are about a mesh that will be printed or machined, and this is a
construction to draw from. Drawing already exists as a tag with three colour
stages, and a construction stage belongs under the same tag as the other
drawing work, whatever its subject.

### What went in

One stage, dw4, and it is deliberately the only one. The short teaches a single
construction in 1:06: the three triangles, the edge the first two share, and the
order to build them in. A second stage on finger lengths or on the palm would
have been invented here rather than taken from the video, and the reading behind
the stage is the Kaji note at
<https://vanipy.com/kaji/hand-three-triangles/>, linked both ways. The practice
asks for three drawings, the third of them the palm, because the palm is the
view the video does not show and it is the one place the learner has to use the
shared edge rather than copy a frame.

### The track note changed with it

The note said the drawing stages do not teach line, form or perspective. It now
says three of them cover colour and one covers a single piece of construction,
a hand from three triangles, and that the construction is not an anatomy course.
Leaving the old sentence would have made the path's own note wrong about its own
stages.

### The counts

Craft goes from 40 stages to 41, and the app from 464 to 465. README.md and
ROADMAP.md both read 463 before this change, one behind data.js, so they are
corrected to 465 here rather than moved by one.

## 2026-12-31: Drawing becomes the sixth sub-skill in Craft

**Asked by Irvan**, with a video: "Kaji this and add Sanggup Drawing (part of
Craft) skill". Craft already carried five tags, 3D modelling, digital facades,
post-processing, hand craft and computer input, and the question was whether
colour work belongs inside one of them or in a tag of its own.

### Why a tag of its own, and not inside digital facades

Digital facades is the painting tag already in Craft, so it was the nearest
home. It is the wrong one: those three stages are about a specific trick,
painting only the face of a thing that one camera sees, and their subject is
where the geometry stops rather than how a colour is chosen. Colour choice is
the opposite kind of thing, a foundation that sits under any painting, so
putting it inside the facade run would have stretched that tag until it meant
"anything painted". The same argument rules out 3D modelling, where the subject
is the shape. Sub-skill tags run their own order, so a tag with one subject and
three stages is also honest about its size, which a mixed tag would not be.

### What went in

Three stages, from a 6:03 Visign video on LAB colour sliders against HSB in
Photoshop: a comparison test on a simple subject with a greyscale check, a
stress test in a palette the learner would not have planned, and the reverse of
the video's own warning, a five-colour palette chosen before the picker opens.
The reading is the Kaji note at
<https://vanipy.com/kaji/lab-color-sliders/>, linked both ways.

### What this replaces

Nothing. No stage, source or note was removed, which is why it went in without a
review round: additions are Irvan's standing rule.

### What it does not do

Drawing here means colour choice in a painting program. The three stages do not
teach line, form, perspective or anatomy, and the track note says so. Photoshop
is named because the video uses it, and Krita is named as the free program that
does the same job.

### The counts

Craft goes from 36 stages to 39, and the app from 460 to 463. The README and
ROADMAP had been reading 457 before this change, three behind data.js, and they
are corrected to 463 here rather than moved by three. The 22 shared steps and 49
tied pairs do not change: none of the three stages is the same act as an
existing one, so no joint was invented.

## 2026-12-29: every path ends at the real credential and the real competition

**Asked by Irvan**, in the app: Indonesia licenses professions, so each path should
send the learner to the credential and the competition that actually exist for its
field, not only Coding. Driving was named as the model case and must end at the SIM.

Each of the 25 paths gained one closing stage, at the end of its stages, naming the
credential (who issues it, what it takes, how to register), the competition (who runs
it, how to enter), and whether the credential is required by law or optional but
recognised. Every claim was read from a live page on 29 December 2026 and the source
sits in the stage's own links with that date. Where a field has neither, the stage
says so and names the nearest thing that does exist; no certificate is invented and
no foreign credential is used where only an Indonesian one applies.

### What this replaces

Nothing. These are additions: no stage, note or source was removed, which is why this
went in without a review round (his standing rule for additions).

### Why the shape is one stage and not two

A credential and a competition are different acts, and Coding already ends at three
competitions (HackerRank, TryHackMe, PAN). But a second stage per path would have
doubled the tail of every path for a half that many fields do not have. One stage
carrying both, with the practice asking for the registration and the entry, keeps the
path's end at one decision.

### The counts

16 paths name a credential, 18 name a competition, 5 name neither (Home, Decisions,
Focus, Self care, Career) and 4 name a competition only (Math, Chess, Speaking,
Negotiation). Home, Decisions, Focus and Self care have no credential for their
subject at all; Career has none because Indonesia certifies occupations, not careers.
Network and Surveying have a credential and no competition.

The map's numbers were regenerated with the new stage text: the position table did not
move, one pair dropped below the description threshold, and the wires are unchanged
apart from their input hash.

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
