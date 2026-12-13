# zhixia393.github.io

- `/` sign in, then a list of all apps
- `/logger/` Setlog workout logger
- `/chess/` Gambit chess
- `/meals/` Fuel meal and macro log

## Adding a new page
1. Make a folder with an `index.html`, e.g. `notes/index.html`.
2. Add one entry to `apps.js` (name, path, description, icon, colour, tag).
3. Put `<script src="/guard.js"></script>` first in its `<head>`.
It then shows up on the home page automatically.

## Sign-in guard
`guard.js` sends signed-out visitors from an app page to `/` to sign in, then back again.
It only checks for a saved Supabase session in the browser. GitHub Pages serves every file publicly,
so anyone can still fetch a page's source directly. Account data is protected by Supabase row-level security, not by the guard.

## Home-screen icons
Icons live in `icons/` (180, 192 and 512 px PNGs per app), wired up by each folder's `manifest.webmanifest`.
To use your own logo, replace those PNG files with square images of the same names and sizes.
