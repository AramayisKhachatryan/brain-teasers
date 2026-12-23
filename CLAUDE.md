# Brain Teasers

A web app for two friends, **Aramayis** and **Armen**: daily brain teasers (quant-interview style, or just
interesting ones) that they both try to solve, with a running score. Live at
https://aramayiskhachatryan.github.io/brain-teasers/ and installed on their iPhones and iPads from Safari
(Share → Add to Home Screen). Read-only: no login, no backend. Everything comes from `teasers/*.md`,
and Claude is the one who edits those files.

## How Aramayis works

- Aramayis does everything from an iPhone through Claude Code on the web / the Claude app. Never assume access to a computer.
  Claude does all coding, testing, committing and deploying in its cloud environment.
- Never ask Aramayis to run commands or edit files. When something needs hands-on steps (a GitHub setting, a step on the
  phone), give short tap-by-tap iPhone steps.
- The cloud environment is temporary: commit and push often.
- Aramayis only sees results on the live site. **Before merging a change to the app's look, send phone-size screenshots
  of the changed screens** (`npm run screenshots`, then send the `.screens/sheet-*-phone.png` files).
  New or updated teaser files don't need screenshots.

## Teaser workflow

The file format and validation rules are in [`teasers/README.md`](teasers/README.md). Summary:
`teasers/YYYY-MM-DD-short-name.md` (the date it was given), front matter `number` (#1, #2, … in date order, no
gaps; shown before the title as "#11 Parking lot"; a new teaser gets the next one), `date`, `title`, `difficulty`
(1–10: each solver gets that many points, and it sets the days to solve), optional `days` (days to solve set by
hand when Aramayis asks, e.g. 10 for a Jane Street puzzle), optional `jane_street: "YYYY-MM"` (a Jane Street
puzzle and the month it was published; the app shows a "Jane Street · February 2020" tag; the script adds it),
optional `points` (points each solver gets when Aramayis sets them by hand, e.g. 3 instead of 6 after hints), `status`
(`open`|`solved`), `solved_by` (`[]`, `[aramayis]`, `[armen]`, `[aramayis, armen]`), optional `solved_on`
(the day they finished; solving often takes more than a day), then `## Problem`, `## Hints`, `## Solution`,
`## Notes`. Teasers #1 to #7 (22–29 Oct 2026) were imported from the list and notes Aramayis sent.

### Morning teaser (automatic since 4 Nov 2026; by difficulty since 6 Nov 2026)

Since 6 Nov 2026 the source list is `puzzles/difficulty-ratings.md` (563 problems from BrainStellar, Winkler and
Jane Street, rated 1–10). Each teaser gets **days to solve by difficulty** (1 day for 1–3 up to 7 days for 9–10; table
in `puzzles/README.md`); when they're up, or the teaser is solved, a new one appears in the morning before 8:00
Armenian time. Difficulties are mixed, with at least one Jane Street puzzle a month. If they solve it fast, they ask
for a new one ("give us a new teaser"). **A queue comes first:** `puzzles/queue.json` lists puzzles to post next in
order (a 10-teaser random-walk series of increasing difficulty, ending with a Jane Street puzzle, started 24 Nov 2026;
paused on 25 Nov after part 1 while they learn the theory: parts 2–10 wait in `puzzles/paused.json`, which the script never picks at random;
to resume, move those ids back to the queue);
`puzzles/originals.json` holds puzzles Claude wrote for it. The bank holds all BrainStellar (97) and Jane Street (153) questions. The
313 Winkler puzzles (from his book *Mathematical Puzzles*) must never be committed to this public repo (that would
republish most of a book): they live in the private repo `brain-teasers-bank`, read by the morning job with the
`BANK_TOKEN` secret (details in `puzzles/README.md`). To pick one by hand, clone it and run the script with
`WINKLER_BANK=<path>/winkler.json`. A solved Winkler teaser's Notes end with
`Source: Winkler, *Mathematical Puzzles*, puzzle #N`; a Jane Street one's with
`Source: [Jane Street, <Month YYYY>](link)` (the solution page is linked from there, so only once solved). Teasers #1–#13 got difficulties from the
list where it has them, otherwise estimated on its scale. `.github/workflows/daily-teaser.yml` runs at 03:05 UTC (second try at 03:35, since GitHub sometimes drops scheduled runs): `node scripts/daily-teaser.ts` picks a random
`available` puzzle from `puzzles/brainstellar.json` (logic in `src/core/daily.ts`), writes it as today's open teaser
with the next number and its difficulty,
marks it `used`, runs tests and build, pushes to `main` as github-actions[bot] (no PR) and starts the Deploy
workflow. It adds nothing if a teaser dated today exists or the newest teaser is still inside its days to solve. **"Don't add the automatic teaser tomorrow,
I'll give it myself"**: add that date to `puzzles/days-off.json` (before 07:05 Yerevan time), commit, merge; the job
then adds nothing that day. It can be run by hand from the Actions tab
("Daily teaser" → Run workflow). The bank (see `puzzles/README.md`) holds questions only, never hints or
solutions; it had 64 available puzzles on 2 Nov 2026, so it runs out around early January 2027: tell Aramayis a
few weeks before, and refill it with more questions. Scheduled workflows stop after 60 days without commits.
(A break from 2 to 13 Dec 2026 disabled the workflow; it was enabled again on 14 Dec.) **Paused again since 23 Dec 2026** ("don't post new teasers until I tell you"): the Daily teaser workflow is disabled and the 07:50 safety check is cancelled; #29–#32 are still open and unrecorded. When Aramayis says to resume, enable it (`gh api -X PUT repos/AramayisKhachatryan/brain-teasers/actions/workflows/daily-teaser.yml/enable`) and drop this note. The evening LinkedIn update keeps running. **Quant-interview focus since
14 Dec 2026:** Aramayis wants teasers that help with quant interviews (Teza Technologies), so `puzzles/focus.json`
limits random picks to BrainStellar plus a list of Winkler probability/expected-value/game puzzles, and the monthly
Jane Street puzzle is left out while it exists (delete the file to go back to every source).
**Zhou's book (added 17 Dec 2026, on hold):** 100 questions from Xinfeng Zhou's *A Practical Guide to Quantitative
Finance Interviews* are in the private bank as `zhou.json` (ids `zhou-N`, same format as `winkler.json`; never
commit its texts here). Aramayis will say when to start posting from it; until then the morning job doesn't read
it. When that happens, wire it in like the Winkler file (a `zhou-used.json` here) and end a solved one's Notes with
`Source: Zhou, *A Practical Guide to Quantitative Finance Interviews*, p. N`. Many are classics: check the archive
and the BrainStellar bank for repeats before posting one.
**GitHub starts these scheduled runs late** (about 7.5 hours on 3–4 Nov 2026, so mid-afternoon in Yerevan). Until
Aramayis picks a fix (earlier tries from midnight, or a Claude scheduled task at 07:00 that starts the workflow by
hand), Claude checks at 07:50 Yerevan time and starts it by hand if needed, or adds the teaser just after midnight.

### Notifications

When a deploy publishes a new open teaser (the morning one, or one Claude adds), each phone that turned
notifications on gets "New teaser: <title>". How it works:

- Every build publishes `teasers.json` (slug, date, title, status). `.github/workflows/deploy.yml` fetches the live one
  first, `scripts/new-teasers.ts` finds new open teasers, and after the deploy the notify job runs `scripts/notify.ts`
  (web-push) for every phone in `notifications/subscriptions.json`. Nothing is announced if the live site had no
  `teasers.json` yet, or when a teaser is only edited or solved.
- The phone side: a card on Home ("Turn on notifications", `src/ui/NotifyCard.tsx`, `src/push.ts`) asks for permission,
  subscribes with the app's public key (`src/core/pushKey.ts`), and shows a code starting with `teasers-push:`. The code is
  the subscription sealed with that public key (`src/core/seal.ts`), so it can be committed; only the private key opens it.
  "Not now" hides the card for 3 days. `public/push-sw.js` (imported into the service worker) shows the notification.
- **Setup (pending since 2 Nov 2026; Aramayis will do it later):** the private half of the key in `src/core/pushKey.ts`
  was never kept, so at setup time: generate a new pair (`npx web-push generate-vapid-keys`), put the public key in
  `src/core/pushKey.ts`, set `NOTIFICATIONS_READY = true` there (until then the Home card is hidden), and get the
  private key into the GitHub secret `VAPID_PRIVATE_KEY` (Settings → Secrets and variables → Actions). Showing a private key in chat needs Aramayis's explicit OK first. No phone has a code yet, so
  nothing is lost by the new key. Until the secret exists, the notify job only logs a warning.
- **When Aramayis pastes a code** ("here is Armen's code: teasers-push:…"), add it to `notifications/subscriptions.json` as
  `{ "person": "armen", "added": "<date>", "sealed": "<code>" }` (replace that person's old entry), commit, merge.
- iPhones only allow this for the Home Screen app (iOS 16.4+). A phone that turned notifications off shows up as a
  warning in the notify job; it needs a new code.

What Aramayis says, and what to do:

- **"Add a new teaser: …"** / **"give us a new teaser"**: create the file with the next `number`, the date Aramayis
  gives (or today's), `status: open`, `solved_by: []` and only `## Problem`. Then commit, merge and deploy. If asked to pick,
  run `node scripts/daily-teaser.ts --extra` (a puzzle for today by the mixing rules, marked `used`; `--exclude <id>`
  to skip one), or choose a
  quant-interview style or simply interesting puzzle that isn't a famous classic, and check the archive for repeats. **If the puzzle is in the bank,
  mark it `used`** (with `teaser`) so the daily job never posts it again; if it's too close to a bank puzzle, mark
  that one `skip` with a `note`. A teaser dated today means the daily job adds nothing that day.
  **The repo is public: never put hints or the solution in the file while it's open**, not even in a commit message.
- **"Give us a hint"**: give a hint that doesn't spoil the answer, and remember it (and who asked) so it can be
  recorded later. Hints live only in the chat until the teaser is solved. If the teaser is finished in a new chat
  that doesn't know the hints, ask Aramayis for them.
- **"We're done: I solved it, Armen didn't"** (or similar): set `solved_by`, `status: solved` and `solved_on`
  (that day, in Armenian time), and add `## Hints` (the hints given, in order, with who asked; leave the section
  out if there were none), `## Solution` (full reasoning, written by Claude) and `## Notes` (approaches, wrong
  turns, "no hints"). For a teaser from the bank, end the Notes with
  `Source: [BrainStellar #N](link)` (find it by `teaser` in `puzzles/brainstellar.json`); never link it while open,
  because the page shows the solution. Then commit, merge, deploy, and report the new score.
  With a new teaser every day, several can be open at once: Home shows the newest, and older open ones are in
  the Archive and Calendar as "Still open".
- Math: use `$…$` and `$$…$$` (KaTeX) and keep formulas short enough to read on a phone.

## LinkedIn games (merged in on 14 Dec 2026)

The app opens on a launcher, **Puzzles** (`#/`, `src/ui/LauncherScreen.tsx`, since 14 Dec 2026): one big card per app,
**Brain Teasers** (the teasers, `#/today`) and **LinkedIn Games**, Aramayis's trainer for the daily LinkedIn puzzles (Queens, Tango, Zip,
Patches), which used to be the separate repo `linkedin-puzzles` (kept as an archive; its old site redirects here).
To add an app later, add a card in `LauncherScreen.tsx`. The teaser screens and the games home have
a "‹ Apps" link back to the launcher; the teasers' tab bar is hidden there. Everything for the games lives in `linkedin/`; its own instructions are in [`linkedin/CLAUDE.md`](linkedin/CLAUDE.md).

- `linkedin/app/`: the games (TypeScript + Vite, no framework), built by `npm run build:games` into `dist/games`, so
  they're served at `…/brain-teasers/games/`. The Deploy and Check workflows run its tests and build. Its home page
  links back to the launcher ("‹ Apps").
- It has its own small service worker (`linkedin/app/public/sw.js`, scope `games/`); the teasers' worker skips
  `/games/` navigations (`navigateFallbackDenylist`). The two share the origin's cache storage, so each may only
  delete its own caches (games: `games-…`; teasers: Workbox's). Game stats are per device (`localStorage`, `lp.*`).
- **Daily puzzle update:** a scheduled task runs the procedure in `linkedin/CLAUDE.md` every evening and pushes
  the new puzzles straight to `main` (Aramayis authorised direct pushes for this task, like the daily-teaser job).

## Stack and layout

Vite + React + TypeScript, vite-plugin-pwa, lucide-react, `marked` + KaTeX (at build time only), Vitest.
Node **22.22.0** (`.nvmrc`; the workflows read it). Dependencies are pinned to exact versions; keep it that way.

- `src/core/`: plain TypeScript, no React. `parse.ts` (parse + validate a teaser file, render markdown/math),
  `score.ts` (points by difficulty, and teasers solved: both on the Home scoreboard), `select.ts` (current teaser = newest open; archive = everything else), `router.ts` (hash router:
  `#/` (launcher), `#/today` (teasers Home), `#/calendar`, `#/archive`, `#/stats`, `#/t/<file-name>`; each in-app navigation stores the screen it came from in
  `history.state`, which drives the teaser page's Back label and the active tab), `dates.ts`, `archive.ts`
  (Archive search by title or number ("11", "#11"), order newest/oldest (grouped by month) or hardest/easiest
  (grouped by difficulty) from a native picker, each row showing its difficulty, solver filter chips Aramayis/Armen/Both/Nobody where a
  name includes joint solves and Nobody means finished but unsolved; no chip selected shows everything, tapping
  the selected chip again clears it, and "Show all" clears search and filter), `calendar.ts` (month grid, Monday first; a teaser marks the day it was given, and its
  days until `solved_on`, or until today while open, form a "still solving" stretch), `stats.ts` (the Stats
  tab: points over time by the day each teaser was finished, head to head (solved, rate, streaks, solo, average and
  hardest difficulty), together (both, nobody, days per teaser, hints) and by difficulty band; finished teasers only).
- `build/teasersPlugin.ts`: turns each `teasers/*.md` into a module at build time. **A malformed teaser fails the
  build**, so a typo can't break the live app; so does a numbering mistake (a gap, a repeat, numbers out of date order). `tests/teasers.test.ts` checks every real file too.
- `src/ui/`: screens (Home, Calendar, Archive, Stats, Teaser page), the tab bar (Current, Calendar, Archive, Stats), folds.
  `PointsChart.tsx` draws the points chart in SVG (tap a day for its numbers); chart marks use `--aramayis-mark` /
  `--armen-mark`, checked for colour-blind separation on both papers.
  The Archive's search/filter/sort and the Calendar's month live in `App.tsx`, so they survive opening a teaser
  and coming back. In the Calendar, tapping a day with one teaser opens it; a day with several lists them. `src/styles.css`: all styling and design tokens.
- `src/updates.ts`: service worker registration and update handling (see below).
- `public/icon.svg`: the one source icon. `npm run icons` regenerates the PNGs (`pwa-assets.config.ts`).
- `tests/fixtures/`: sample teasers for screenshots only. `TEASERS_DIR=<dir>` makes a build use them.

Design: a shared scratch notebook. Engineering-pad paper (light) / chalkboard (dark) with a faint grid; the only
accents are a red-blue editor's pencil: **blue = Aramayis, red = Armen**. Problems in Literata, chrome in the
system font. iPhone rules: `viewport-fit=cover` + `env(safe-area-inset-*)` padding, tap targets ≥ 44px, no
hover-only interactions, tappable chrome gets `.tappable` (no selection/callout, `touch-action: manipulation`),
problem text stays selectable, light/dark follows the system, `prefers-reduced-motion` respected, transitions ~260ms.
The two `theme-color` metas equal the page background (`--paper`). Use the frontend-design skill for UI work and
the webapp-testing skill for checks (`.claude/skills/`).

## App updates (important, learned the hard way)

Every new teaser is a deploy. After a deploy both phones must pick up the new version by themselves, without
reloading twice, and never while someone is reading a teaser.

- vite-plugin-pwa: `registerType: 'autoUpdate'`, `injectRegister: false`, and `workbox.skipWaiting: true` +
  `workbox.clientsClaim: true` set explicitly (with `injectRegister: false` the plugin stops setting them).
- `src/updates.ts` registers `./sw.js` itself: when a new worker takes control it reloads only on Home, otherwise
  on the next return to Home; it checks for updates whenever the app comes back to the foreground (iOS resumes
  Home Screen apps without reloading). It also reloads on `vite:preloadError`.
- **Never use `prompt` mode or anything that makes a new service worker wait.** An older page has no code to
  release a waiting worker, and iOS doesn't reliably activate it when the app is closed.
- `npm run test:updates` builds version A and B, serves A with `python3 -m http.server`, swaps B in and checks
  with Playwright: no reload on first visit, immediate reload into B on Home, no reload on a teaser page, switch
  to B on going back Home. Run it after any change to updates, the router or the PWA config.

## Commands

- `npm test`: unit tests + validation of every teaser file.
- `npm run build`: typecheck + production build into `dist/` (fails on a malformed teaser).
- `npm run screenshots`: real app + fixtures at 390×844, 820×1180 and 1180×820, light and dark, into `.screens/`
  (`sheet-*.png` put light and dark side by side). "Today" is fixed at 30 Oct 2026 so the Calendar shots are
  reproducible. Fails on console errors or horizontal overflow.
- `npm run test:updates`: the update-flow test above.
- `npm run test:push`: checks that a push makes the service worker show the "New teaser" notification.
- `npm run icons`: regenerate icons from `public/icon.svg`.

Playwright comes pre-installed in the cloud environment (`require('playwright')`); it isn't a dependency.
In screenshots, Inter stands in for the iPhone's system font.

## Git and deploy

- Claude may commit, push, pull, open pull requests and merge them into `main` without asking.
  Flow: work on a branch → PR → merge (only the daily-teaser workflow and the daily LinkedIn puzzle update push to `main` directly).
  `.github/workflows/check.yml` tests and builds every PR;
  `.github/workflows/deploy.yml` tests, builds and deploys to GitHub Pages on every push to `main`.
- **Deleting is fine when needed** (files, code, features, merged branches), as long as it stays recoverable
  from git: delete through normal commits.
- **Never do what git can't undo**: no force-push or history rewriting, no deleting branches with unmerged work,
  no deleting the repo. Ask before creating a new remote repo.
- After merging, watch the "Deploy" Actions run until it's green, then say it's live (the live site may not
  be reachable from the cloud session, so use the Actions status).
- After each deploy, say what to do on the phone. Normally nothing: open the app and it updates on the
  main screen.
- GitHub Pages: Settings → Pages → Source must be "GitHub Actions". The repo must stay public (free plan).
