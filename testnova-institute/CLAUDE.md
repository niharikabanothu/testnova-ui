# CLAUDE.md

TestNova · Institute dashboard: one role of the TestNova exam-prep UI prototype. Plain HTML, CSS and JavaScript; no dependencies, no backend. All data is demo data.

## Commands

```bash
python build.py     # rebuild institute-dashboard.html from src/ and app.css (run after every change)
```

Open `dev.html` (loads `src/` directly) while editing; `institute-dashboard.html` is the generated single file to share. Never edit `institute-dashboard.html` by hand.

## Structure

- **Load order:** `src/core.js` → `src/institute.js` → `src/config.js` → `src/boot.js`. `build.py` wraps them in one IIFE. `dev.html` loads them as classic scripts, which share top-level names.
- **`src/core.js`:**
  - Helpers: `$`, `esc` (escape anything user-typed), `ic` (icons in `P`), `ring`, `kpis`, `back`, `subnav`, `toast`, `inr`.
  - Demo data: `EXAMS`, `SUBJ`, `Q`.
  - State: `S` is saved to localStorage `testnova-v2` (add keys with `def({...})`). `U` is on-screen state.
  - Registries: `ROUTES`, `NAMES`, `ACT`, `INPUT` (by element id), `CHANGE`, `HOOK`.
- **`src/institute.js`:**
  - Page functions return template strings.
  - Register them with `Object.assign(ROUTES, {...})`.
  - Buttons use `data-act="name" data-v="value"` and run `ACT[name](value)`. Returning `false` skips the re-render.
- **`src/config.js`:** `CFG` sets `home`, `nav` (tabs: `[route, icon, label]`), `tab`/`other`, `back`, `solo` (pages without the nav), `themeNav` and `tour`.
- **`src/boot.js`:** the hash router (`#/route/arg`), `render()`, and the event listeners.
- **`app.css`:**
  - Design tokens on `:root`: `--pri #4F46E5`, `--grad`, `--r`, and more.
  - Dark mode uses `data-theme="dark"` or the system setting.
  - The layout is a sidebar on desktop that becomes a bottom bar at ≤760px.

## Conventions

- Keep screens light on text: icons, big numbers, short labels.
- Check desktop and phone (375px), light and dark, with no console errors and no sideways scroll.
- Use emoji that Windows 10 can draw.
- This repo is independent of `TestNova1/testnova` and the other role repos (split on 2026-12-09). The shared files (`core.js`, `boot.js`, `app.css`) are copies, so a shared fix has to be made in each repo.
