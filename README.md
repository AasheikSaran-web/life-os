# Life OS

A daily dashboard for habits, tasks, the week ahead, health, 53 books, 200 research papers, a two-year daily learning plan, a PhD plan, money, markets, a journal, notes and focus sessions.

Plain HTML, CSS and JavaScript, with no build step and no tracking. Live prices come from TradingView frames. Entries are saved in the visitor's own browser and are never uploaded. Use Settings to save or restore a backup. **Never commit a backup file: this repository is public.**

To run it locally: `python3 -m http.server`, then open http://localhost:8000.

- `data.js`: the book and paper lists
- `core.js`: storage, dates and shared figures
- `views.js`, `pages.js`: what each page shows
- `phd.js`: the PhD page, its steps and entry rules
- `learn-data.js`, `learn-links.js`, `learn.js`: 896 concepts, where to learn each one, and the daily review page
- `viz.js`: animations and picture-style charts
- `markets.js`: icons, the skyline and the Markets page
- `app.js`, `forms.js`: buttons, forms, the timer and startup

When any file changes, raise the `?v=` number in `index.html` and the cache number in `sw.js` together, so browsers never mix old and new files.
