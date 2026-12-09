# CLAUDE.md

TestNova: a UI prototype for a competitive-exam prep app (UPSC CSE, CAPF, Telangana Group I/II, SI). Front end only, with no backend, no build tools and no dependencies. All data is demo data; exam dates, cut-offs and prices are placeholders.

## Commands

```bash
python build.py                 # after ANY change in src/ or app/app.css: rebuilds app/app.js and TestNova-Showcase.html
python -m http.server 8000      # http://localhost:8000/ (all-in-one app), /screens.html (classic screens)
```

Serve over HTTP rather than opening `index.html` from disk. Python's server on Windows sends `.js` as `text/plain`, so `app/app.js` is a classic `defer` script wrapped in an IIFE, not an ES module. Keep it that way.

## GitHub

- **Organization:** the user's private organization `TestNova1`, with 8 private repos.
- **This folder** is the main repo `testnova` (remote `org`). `origin` (`tufbug0-png/Nova`) is the earlier personal copy, so push `main` to both.
- **Main repo contents:** the all-in-one app (every role together), the classic screens and the shared history.
- **The 7 role repos are independent** (the user chose this on 2026-12-09): `testnova-visitor`, `-student`, `-mentor`, `-interview`, `-institute`, `-educator` and `-admin`.
  - Each has its own copy of the source (`src/core.js`, `src/boot.js`, `src/<role>.js`, `src/config.js`), `app.css`, `build.py`, `dev.html`, its built `<file>.html`, a README and a CLAUDE.md.
  - Each is edited on its own. Local clones are in `D:enkora\TestNova1\<repo>`.
- **Nothing syncs automatically.** A change made here doesn't reach the role repos, and a change made there doesn't reach the all-in-one app. Copy fixes across by hand when the user wants them in both.
- **Pushing uses the `tufbug0-png` sign-in.**
- **No GitHub Pages:** the repos are private on the Free plan, so the files are downloaded and opened locally.

## How the all-in-one app is built

- **Roles in `src/`:**
  - `visitor.js`: welcome, join, splash, ready.
  - `student.js`: the full student app.
  - `mentor.js`: mentor, evaluate, verify.
  - `interview.js`: interview, board.
  - `institute.js`: institution, billing.
  - `educator.js`: creator, earnings.
  - `admin.js`: 15 screens plus the `amenu` index. Actions are written to `S.audit` with `alog()`.
- **Build order:** `src/core.js` + every module + `const CFG` (`ALL` in `build.py`) + `src/boot.js`, in one IIFE. Never edit `app/app.js`; it is generated.
- **Shared code:**
  - `src/core.js` has the helpers, `S`/`U`, the icons, `EXAMS`, `SUBJ` and `Q`.
  - It also has the registries each module fills: `ROUTES`, `NAMES`, `ACT`, `INPUT` (by element id), `CHANGE`, and `HOOK.after`/`hash`/`key`/`hideNav`.
  - Modules add saved keys with `def({...})` and transient state with `Object.assign(U, {...})`.
- **`CFG` keys:**
  - `home`, `nav`, `tab`/`other`, `back`.
  - `solo`: pages drawn without the nav (`box`, `site` or `splash`).
  - `guard`: sends visitors to `welcome` until `S.onboarded` is true.
  - `themeNav`, `tour`.
- **Navigation helpers:**
  - `back()` hides its arrow on a nav tab.
  - `subnav()` draws a role's own tabs.
  - `link(r)` returns `#/r` when the build has the route, or else a sibling file name from `FILES`.
- **Route names** must be unique across all modules.

## Layout

There are two UIs in this folder.

**1. The new app (main UI; the user asked for less text and a cleaner look, 2026-12-09)**

- `index.html` is a minimal shell: fonts, `app/app.css`, `#app`, `#toast`, `app/app.js` (generated from `src/`).
- The student part (`src/student.js`) in detail:
  - **Routing:** hash routes. The five tabs are `#/home`, `#/practice`, `#/revise[/mistakes|cards]`, `#/progress` and `#/more`. A quiz runs at `#/quiz/<subject|mixed>`. More groups the rest (`MORE`):
    - Study: `planner`, `syllabus`, `pyq`, `mains`, `ethics`, `resources`.
    - Exams: `calendar`, `cross` (Cross-exam), `jobs` (Opportunities), `news`.
    - Help: `assistant`, `mentors`, `community`, `feedback`.
    - Exams also links `interview`; Portals: `mentor`, `institution`, `creator`, `admin` (routes in the all-in-one build, sibling files in `student-app.html`).
    - App: `settings`, `welcome`.
    - `#/topic/<encodeURIComponent(subject:topic)>` is the topic workspace, opened from Syllabus topic names.
  - **Sign-up:** `#/welcome` and `#/join` are `SOLO` pages, shown without the nav. Until `S.onboarded` is true, every other route redirects to `#/welcome`. `#/join` steps (`U.j`): phone, code (any 4 digits), main exam, daily hours and language, starting level, summary. Log in skips to Home after the code. Settings → Sign out returns to Welcome.
  - **Every original screen now has a page here** (added 2026-12-09 at the user's request): Landing → welcome, Onboarding → join, Planner, Assistant (canned keyword replies in `REPLY`, including the Tele-MANAS 14416 helpline for stress), Topic, PYQBank → pyq, Ethics, CrossExam → cross, Opportunities → jobs, Feedback, Admin, Institution, Creator.
  - **Rendering:** every page is a function returning a template string (`ROUTES`). `render()` rebuilds `#app` on each `hashchange` or action. The fade-in plays only when `U.anim` is set (a page change or a sign-up step), so a click doesn't flash the page. Text typed in a field that a click re-renders must be kept in `U` or `S` (like `U.ctitle`, `U.fb.txt`), or it is lost.
  - **Clicks:** one delegated click handler on `[data-act]` calls `ACT[name](value)`. If the action returns `false`, the page doesn't re-render.
  - **Data:** demo data lives in constants: `EXAMS`, `SUBJ`, `Q` (MCQs: `s` subject, `k` topic, `q`, `o` options, `a` answer index, `x` explanation), `CARDS`, `MIST`, `TASKS`, `WEEK`, `TOPICS`, `NEWS`, `MENTORS`, `POSTS`, `RES`, plus `planBlocks(day)`, `MICRO`, `PYQ`/`HEAT`, `CASE`, `CROSS`, `OPP`, `FLAGS`, `BATCH`/`WEAK` and `SETS`.
  - **State:**
    - Persistent state `S` is saved to localStorage `testnova-v2` (always inside try/catch). The default name is `Nikki`, and the default main exam is Group I (`exam: 2`).
    - Transient UI state is in `U`.
    - Wrong quiz answers are added to `S.extra`, so they appear in Mistakes.
  - **Deeper features (2026-12-09, the user asked for everything in the original screens):**
    - Practice: ⚡ Quick / 🛠️ Custom. Custom picks subjects, topics, a level and "only my weak areas" through `customPool()`. `LEV[index % 3]` gives each question in `Q` a level.
    - Sign-up adds other exams (`S.others`), a 3-question quick check (`BASE`) and a profile with strong and weak subjects.
    - Planner: "My rules" (`S.avail` rest days, `S.slot` Morning/Evening, `S.rules` revise every 3rd day and mock every Saturday) changes `planBlocks()`.
    - Topic tabs (`U.tseg`): Overview, History (revision schedule and history, mistakes) and Material (study material, sources, related topics).
    - PYQ: "Likely to come again" (`LIKELY`) and "Similar" jumps.
    - Cross-exam: a bridge timetable.
    - Opportunities: gaps per exam (`OPP[].g`).
    - Assistant: ℹ️ Sources card and 🌙 Reflect tab (`S.reflect` by date, last 14 kept).
    - Institution: licences and billing (demo prices).
  - **Quiz:** Timed mode gives 45 s per question. Keys A–D answer and Enter moves on. The nav bar is hidden during a quiz.
- `app/app.css` holds the design tokens on `:root`: `--bg`, `--card`, `--ink*`, `--pri #4F46E5`, `--pri2 #7C3AED`, `--grad`, and `--r` for the radius. Dark mode uses `data-theme="dark"` on `<html>`, or `prefers-color-scheme` when no theme is chosen. The layout is a sidebar on desktop that becomes a bottom tab bar at ≤760px.
- `TestNova-Showcase.html` is generated by `build.py`. It inlines the CSS and JS into one file that can be double-clicked. Don't edit it by hand.

**2. Classic screens: the original Claude Design export**

- There are 42 `*.dc.html` files. Each has an `<x-dc>` template plus `class Component extends DCLogic`, run by `support.js` (React 18 from unpkg).
- Shared styles are in `tokens.css`. Its end has a "Visual refresh (v2)" block.
- `screens.html` lists the classic screens. `home-link.js` adds a floating "All screens" button on them (skipped inside iframes).
- `canvas.json` is the canvas layout. `README.md` describes the export.
- Treat these as reference. New UI work goes in the new app unless the user says otherwise.

## Conventions

- Keep the new app light on text: icons/emoji, big numbers and short labels. That was the user's main feedback.
- Escape anything user-typed with `esc()` before putting it in a template.
- Use emoji that Windows 10 can draw (🛟 showed as a box, so the Opportunities "Plan B" card uses 💡).
- Check every change on desktop (1280px) and phone (375px), in light and dark, with no console errors and no horizontal scroll on phones.
- After changing `src/` or `app/app.css`, run `python build.py` so `app/app.js` and the showcase stay in sync.
