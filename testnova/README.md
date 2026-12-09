# TestNova UI — source export (8 Dec 2026)

Interactive UI prototype for TestNova, exported from the Claude Design canvas.
Each screen is one self-contained `.dc.html` file (markup + a small logic class).

## Files

| Group | Files |
|---|---|
| Design tokens | `tokens.css` (light + dark theme, shared component classes) |
| Shared components | `Shell.dc.html` (sidebar nav), `Topbar.dc.html` (search, notifications, theme), `Feedback.dc.html` (global bottom-right feedback) |
| Documentation | `Inventory.dc.html` (audit, screen inventory, traceability matrix), `System.dc.html` (design system) |
| Public & auth | `Landing.dc.html`, `Onboarding.dc.html` (sign up, login, recovery, OTP, 8-step onboarding) |
| Student | `Main` (overview), `Planner`, `Calendar`, `Assistant`, `Syllabus`, `Tracker`, `Topic`, `Practice` (custom test engine, player, results), `PYQBank`, `CurrentAffairs`, `Mains`, `Ethics`, `Resources`, `Revision`, `WrongBook`, `CrossExam`, `Opportunities`, `ExamHub`, `Analytics`, `Mentors`, `Community`, `Settings` |
| Other portals | `Admin`, `Institution`, `Creator` |
| Mobile | `Mobile.dc.html` (phone app), `Phone*.dc.html` and `Laptop*.dc.html` (responsive frames that mount the screens above) |
| Canvas layout | `canvas.json` (frame positions and titles) |

## Running it

The `.dc.html` files need the Design Component runtime (`support.js`), which the
Claude Design canvas normally serves. A copy of `support.js` from your earlier
prototype ZIP is included; it may work if you serve this folder over HTTP:

```
cd TestNova-UI
python3 -m http.server 8000
# open http://localhost:8000/  (new app, all roles; source in src/, rebuild with: python build.py)
# each role is also its own repo in the TestNova1 organization (testnova-visitor, -student, -mentor, -interview, -institute, -educator, -admin)
# classic screens: http://localhost:8000/screens.html
```

If it doesn't render, re-upload the folder to a Claude Design canvas, or treat
the files as a reference implementation to port into React/Next.js:
the markup maps to JSX, `renderVals()` maps to component state and handlers,
and `tokens.css` maps directly to CSS variables / Tailwind theme tokens.

## Notes

- All data is labelled demonstration data; exam dates, cut-offs and prices are placeholders.
- Each screen keeps its own state; a shared store and real backend are not included.
- Fonts load from Google Fonts (Inter, Manrope, JetBrains Mono).
