# sanggup

Learn real-life skills by doing them. Short lessons, then practice in real
life. A finished lesson shows you know the steps; practical milestones only
count when a real instructor or mentor signs off.

Live prototype: https://vanipy.com/sanggup/

Android APKs (prereleases): [releases page](https://github.com/irvan-putra/sanggup/releases),
also listed in the [kaji gallery](https://vanipy.com/kaji/apk/). The trusted
checksum is GitHub's per-asset digest; older releases carry a `.sha256`
sidecar, kept but no longer published for new releases.

The roadmap is [ROADMAP.md](ROADMAP.md): one line per item, each pointing at its issue.

## What this is

A prototype (0.2.1) with working paths and two roles, on a 5x5 grid of
25 paths and 463 stages. The paths are joined into a net: a stage that is the
same act in two paths is one step, so one tick counts in all of them, and the
map draws the 22 shared steps as the joints between the paths. The paths are Cooking (eight stages, with practical milestones),
Cleaning & tidying (including KonMari and other approaches), Decisions and
priorities, Focus and habits, Projects and business (Kanban and sprints,
plus OKR, KPI, SOP, RACI and continuity basics), Self care and calm,
Disaster preparedness (Indonesia focus, including continuity basics),
First aid awareness, Security (protecting yourself, and the craft of
testing systems you own), Network and community (including sponsorship,
delegation and common organizing tools), Money and FIRE (Indonesia focus),
Writing and journalism, Swimming, Driving, Languages, Music, Math, Chess,
Branding and creator, Client work (consulting and freelancing),
Public speaking and presentation, Surveying people, Teaching and
mentoring, Negotiation, Career moves and Craft (3D modelling, post-processing,
hand craft, drawing, printing and small builds). Each path lists its public sources and states its
limits.
The home ends with a **skill map**: one node per path, its ring filling as
stages are logged, and a line saying where you are. It is reachable from the
Map button in the top menu. Paths can also carry **sub-skills**: stages tagged
`talk` and `slides` form two runs inside one path, each unlocking in its own
order, which is how the merged speaking and presentation path works, and
Security carries `personal security`, `cyber security` and `agent security`
the same way.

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
  content for the planned tracks. Tracked as issues #29 to #32.

## Roadmap

The roadmap lives in [ROADMAP.md](ROADMAP.md): what is built, one line per item
with its issue, and what is open.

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

Clearance has not been done. What a clearance opinion can and cannot cover, the free searches, and the official fees for Indonesia, the US, the EU and Madrid are in [Legal clearance for a software mascot](https://vanipy.com/kaji/mascot-legal-clearance/). No search was run, nothing was filed and no lawyer was contacted.

Sign-off in this demo is not authenticated and is not proof of competency.
Use synthetic practice notes only. No real learner records are required.

## Setting up a clone

Run `ci/install-hooks.sh` once after cloning. It points this clone's hooks at
`ci/hooks`, so every push runs the same identity check `ci/push.sh` runs and
refuses a commit that carries an address nobody here owns, whatever command is
typed. `ci/push.sh` stays the explicit route, and patuh's identity gate is the
backstop behind both.

## Tests

Run `npm ci`, `npx playwright install chromium`, then `npm test`.
For a system Chrome install, set `CHROME_PATH` to its executable.
Regression checks cover the complete five-stage path, same-device review,
more-practice retries, safe rendering of notes, persistence and mobile widths.
GitHub Actions runs the same checks before deploying. Runtime has no dependencies.

### The map's artifacts

Two files in the repo are generated, not written by hand.

- `landscape.js`: where each skill sits. `node tools/landscape.mjs` rebuilds it
  from `data.js`. `npm test` regenerates it and fails when the committed copy
  no longer matches.
- `landscape-edges.js`: the wires and the dots. Regenerating it needs two things
  CI does not have, Graphviz and a browser, so it is done by hand:

      node tools/measure-labels.mjs      # reads the label boxes in Chromium
      node tools/landscape-edges.mjs     # routes the wires with neato

  `npm test` cannot rerun that, so it hashes the inputs instead: the positions,
  the shared steps, the label texts and the label boxes. Change any of them
  without regenerating and the test says so. It also samples every wire and
  fails if one crosses a tile icon or a label. Install graphviz (`neato`) to
  regenerate; the script says what is missing if it is not there.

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
