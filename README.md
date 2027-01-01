# Life OS

A daily dashboard for habits, tasks, the week ahead, health, 53 books, 200 research papers, money, a journal, notes and focus sessions.

Plain HTML, CSS and JavaScript, with no build step and no outside services. Entries are saved in the visitor's own browser and are never uploaded. Use Settings to save or restore a backup. **Never commit a backup file: this repository is public.**

To run it locally: `python3 -m http.server`, then open http://localhost:8000.

- `data.js`: the book and paper lists
- `core.js`: storage, dates and shared figures
- `views.js`, `pages.js`: what each page shows
- `app.js`, `forms.js`: buttons, forms, the timer and startup
