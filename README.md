# zhixia393.github.io

- `/` sign in, then a list of all apps
- `/logger/` Setlog workout logger
- `/chess/` Gambit chess
- `/meals/` Fuel meal and macro log

## Adding a new page
1. Make a folder with an `index.html`, e.g. `notes/index.html`.
2. Add one entry to `apps.js` (name, path, description, icon, colour, tag).
It then shows up on the home page automatically.

## Home-screen icons
Icons live in `icons/` (180, 192 and 512 px PNGs per app), wired up by each folder's `manifest.webmanifest`.
To use your own logo, replace those PNG files with square images of the same names and sizes.
