# ClockIt

A small time tracker for your day. Type what you are doing, press the button, and a timer starts. Several timers can run at once, and at any moment you can see where the day went.

Try it at https://alsch92.github.io/clock-it/ (the interface is in Spanish).

It is one HTML file with no dependencies and no build step. There is no account or server: everything you record stays in your browser.

## What it does

- Starts, pauses, resumes and stops timers. Names you have used before are suggested as you type, and each name keeps its own color. Starting a name that is already in the list resumes that timer instead of adding a second one.
- Shows how much you have tracked today, and for any day its total, the time per name and each segment with its duration. The arrows next to the date step one day at a time. Overlapping time counts once, so two timers running for the same 10 minutes add 10 minutes to the total.
- Lets you fix mistakes: change the start or end of a recorded segment, delete it, or rename something across the whole history. Renaming to a name that already exists merges the two.
- Exports the full history to CSV.
- Saves and restores a JSON backup, with a reminder when the last one is 7 or more days old.

## Install it on Android

Open the link in Chrome and choose "Install app" or "Add to Home screen" from the menu. It then works without a connection. Long-press the icon to get the "Nuevo timer" shortcut, which opens the app with the cursor in the name field.

After a new version is published, you will see it the second time you open the app. The first time still shows the saved copy while the new one downloads.

## Your data

Timers are stored in `localStorage`, so each browser has its own data and nothing syncs between devices. Clearing the site's data deletes your history. To move it to another device, save a backup on one and restore it on the other; restoring replaces whatever was there.

Timers store the time they started, so they keep counting while the app is closed.

## Run it locally

Opening `index.html` in a browser is enough to use it. Installing the app and using it offline need HTTPS or localhost:

```sh
python3 -m http.server 8000
```

Then go to http://localhost:8000.

## Files

- `index.html` has the markup, styles and all the app code.
- `sw.js` is the service worker that makes it work offline.
- `manifest.json` holds the app name, icons and home screen shortcuts.
- `icon.svg` is the source icon. The two PNGs are exported from it, so export them again if you change it.

To add a shortcut that starts a specific timer, add an entry to `shortcuts` in `manifest.json` with the URL `./?start=Name`.

There is no test suite. On load, the page checks its time calculations, its handling of names like `constructor` and its CSV escaping against fixed examples, and logs an error to the console if any is wrong.

GitHub Pages publishes the `main` branch, so pushing to it deploys the app.

## License

[MIT](LICENSE)
