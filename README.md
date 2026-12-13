# sanggup

Learn real-life skills by doing them. Short lessons, then practice in real
life. A finished lesson shows you know the steps; practical milestones only
count when a real instructor or mentor signs off.

Live prototype: https://vanipy.com/sanggup/

Android APKs (prereleases): [releases page](https://github.com/irvan-putra/sanggup/releases),
also listed in the [kaji gallery](https://vanipy.com/kaji/apk/). The trusted
checksum is GitHub's per-asset digest; older releases carry a `.sha256`
sidecar, kept but no longer published for new releases.

The roadmap is the [Roadmap ideas](#roadmap-ideas): one line per item, each pointing at its issue.

## What this is

A prototype (0.2.1) with working paths and two roles, on a 5x5 grid of
25 paths. The paths are Cooking (five stages, with practical milestones),
Cleaning & tidying (including KonMari and other approaches), Decisions and
priorities, Focus and habits, Projects and business (Kanban and sprints,
plus OKR, KPI, SOP, RACI and continuity basics), Self care and calm,
Disaster preparedness (Indonesia focus, including continuity basics),
First aid awareness, Network and community (including sponsorship,
delegation and common organizing tools), Money and FIRE (Indonesia focus),
Writing and journalism, Swimming, Driving, Languages, Music, Math, Chess,
Branding and creator, Client work (consulting and freelancing),
Public speaking and presentation, Surveying people, Teaching and
mentoring, Negotiation, Career moves and 3D modelling (including 3D
printing). Each path lists its public sources and states its
limits.
The home ends with a **skill map**: one node per path, its ring filling as
stages are logged, and a line saying where you are. It is reachable from the
Map button in the top menu. Paths can also carry **sub-skills**: stages tagged
`talk` and `slides` form two runs inside one path, each unlocking in its own
order, which is how the merged speaking and presentation path works.

The roles:

- **Learner**: works through stages in order. Practice stages are self-logged.
  Practical milestones generate a sign-off code and stay open until an
  instructor approves them.
- **Instructor**: looks up a sign-off code (or sees pending requests on the
  same device), checks the learner actually did the thing, then signs off or
  asks for more practice.

The new paths are short, independently written practice exercises, not copies
of any book or course, and are not endorsed by any author or organization.
Finance, health and safety paths are general education only. The first aid
path is awareness plus how to ask for hands-on training; it does not qualify
anyone. No path gives personal advice or makes decisions for you.

Swimming, driving, languages, music, math and chess now have starter paths
too, so all 25 skills are open. Swimming and driving cover water safety, the
Indonesian licence path and how to find proper instruction only. For skills
like swimming and driving the model is: preparation and reflection in the app, practical milestones with real
instruction. No quiz will ever claim someone is safe to swim or drive.

Scope: Sanggup holds tutorials only - guided, hands-on exercises. How-to
guides, reference and explanations live in [Kaji](https://vanipy.com/kaji/),
and exercises link to the Kaji reading rather than duplicating it.

## Prototype scope

- Static site, no build step, no dependencies, no server.
- All data is demo data in your browser's localStorage. Nothing is sent
  anywhere. Both roles share one device in this prototype; syncing sign-off
  requests between devices is future work.
- Not built yet: accounts, instructor dashboards across students, streaks,
  content for the planned tracks.

## Roadmap ideas

- **Year in review (idea).** A Duolingo-style personal recap for Sanggup:
  shareable vertical cards with a persona (a Sang-style name for how you
  showed up this year) and a stats card (stages logged, paths explored,
  sign-offs earned, longest streak). Self-referenced only, never ranked
  against other learners, generated on device, and always warm about a
  quiet year. From the [year in review](https://vanipy.com/kaji/year-in-review/)
  note. Nothing built. Tracked as issue #2.
- **Continue-learning pill (idea).** Sanggup is mostly reading: each stage is a short written lesson you read and then log. While a lesson is open on Android, show it as an Android 16 Live Update (promoted ongoing notification) in the style of a "continue reading" pill: the skill and stage title as the status-bar chip, Sang as the icon, and one action to jump back into that stage. It would exist only while a lesson is actually open or paused mid-read, and clear when the stage is logged or closed. Below Android 16 it degrades to a normal ongoing notification. It must be tied to that real reading session, not used as a reminder or streak nudge. Open question: what counts as "reading in progress" is not settled, because the app has no per-stage reading position yet (only self-logged practice and a streak). From the [Continue Reading pill](https://vanipy.com/kaji/continue-reading-pill/) note. Nothing built. Tracked as issue #3.

## License

AGPL-3.0. See [LICENSE](LICENSE).

## Mascot

**Sang** is a gecko. Deliberately nothing like a certain green owl:

- **Family**: reptile, not a bird.
- **Colors**: violet with a warm amber belly and toe pads, not green.
- **Shape**: low, wide and soft, with a curled tail and sticky toes.
- **Personality**: a patient wall-climber. Sang shows up steadily and cheers
  real-world doing, one small step up the wall at a time. No nagging, no
  guilt trips about broken streaks.

Original SVG artwork: [mascot.svg](mascot.svg), app icon: [icon.svg](icon.svg).

Sign-off in this demo is not authenticated and is not proof of competency.
Use synthetic practice notes only. No real learner records are required.

## Tests

Run `npm ci`, `npx playwright install chromium`, then `npm test`.
For a system Chrome install, set `CHROME_PATH` to its executable.
Regression checks cover the complete five-stage path, same-device review,
more-practice retries, safe rendering of notes, persistence and mobile widths.
GitHub Actions runs the same checks before deploying. Runtime has no dependencies.

## Android (prototype)

`android/` holds a native Android app, package `com.vanipy.sanggup`. It
bundles this web app offline in a WebView, shows an animated Sang (original
frame animation from the mascot) and keeps a local learning streak that the
web app reports when a practice stage is logged. A home-screen widget shows
Sang and the streak. The app has no internet permission. Signed prerelease APKs are on the
releases page (prototype status). The widget uses a
`ViewFlipper` for its animation, and launcher support for that is being tested.

## Design notes

- [Sang mascot similarity review](docs/mascot-similarity.md): limited visual comparisons, source links, provenance and open questions. Not legal clearance.

---

Built with AI assistance (Instinct and others). Not everything has been reviewed by Irvan.
