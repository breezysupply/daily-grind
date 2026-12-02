# Daily Grind / Hybrid 2027

A self-contained, mobile-first checklist with the full Dec 1, 2026–May 31, 2027 training schedule. No dependencies, backend, or account required.

## Files
- `index.html` – the whole app.
- `manifest.webmanifest`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` – home screen name and icon.
- `sw.js` – offline support. The app opens with no signal; when online it loads the latest version.

## GitHub Pages
Settings → Pages → Deploy from a branch → `main` → `/ (root)`. On iPhone in Safari, use Share → Add to Home Screen.

## Features
- **Done as planned:** one tap checks off the workout and logs the planned minutes/miles (if nothing is logged yet). Unchecking removes auto-filled numbers you didn't edit.
- **Rest pass:** mark a weekday as sick/rest so it doesn't break your streak or count against the weekly goal.
- **Run effort:** rate runs 1–5; the Progress tab charts the trend.
- **Weekly recap:** last week's summary on Mondays (Checklist) and always on Progress.
- **Milestones** with confetti on first unlock, **editable race dates**, charts, and backup reminders.

## Data
Progress is saved in localStorage on the current browser only. On iPhone, the home screen app and Safari keep **separate** progress, so track from one place. Use Progress → Back up now regularly (the app reminds you after 7 days) and Restore backup to move to another device. Backups include race settings. Do not commit personal backups to this public repository.
