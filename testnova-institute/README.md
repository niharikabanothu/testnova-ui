# TestNova · Institute dashboard

For coaching centres.

## Open it

- **`institute-dashboard.html`:** the finished page. Download it and double-click; it works offline in any modern browser.
- **`dev.html`:** loads the source files directly. Open it while editing and refresh to see changes without building.

## Edit it

| File | What it holds |
|---|---|
| `src/institute.js` | This role’s screens, data and button actions |
| `src/config.js` | Settings: home screen, bottom/side tabs, page title |
| `src/core.js` | Shared helpers: icons, cards, rings, demo exams, subjects and questions, saved state |
| `src/boot.js` | Page switching and click handling |
| `app.css` | All styles, light and dark |

After editing, rebuild the finished page:

```
python build.py
```

## Screens

- `institution`: batches, weak topics, assign a test
- `billing`: seats, invoices, plans

## Notes

- All data is demo data. Names, dates, prices and numbers are placeholders.
- This repo is independent: it started as a copy of [`TestNova1/testnova`](https://github.com/TestNova1/testnova) on 9 Dec 2026 and is edited on its own. Changes to the shared files (`core.js`, `boot.js`, `app.css`) are not copied to the other role repos automatically.
- Links to other roles open their files by name (for example `admin-console.html`). They work when the role files sit in the same folder.
- State is saved in the browser (localStorage key `testnova-v2`), shared with the other TestNova files opened from the same place.
