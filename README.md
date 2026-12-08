# CGS Labs

The website for CGS Labs: https://cgslabs.vercel.app

Plain HTML, CSS and JavaScript. No build step and no dependencies. Vercel serves the folder as it is.

## Files

- `index.html`: the home page
- `app.html`: one app's page, filled in from `apps.js` (live at `/<slug>`, e.g. `/echo`)
- `apps.js`: every app, the "Lately" log, and the contact email
- `ui.js`: small HTML builders shared by both pages
- `mark.js`: draws the logo
- `site.css`: shared styles
- `404.html`: shown for any address that isn't a page
- `vercel.json`: clean URLs and the `/<slug>` rewrite

## Adding an app

1. Add an entry to `APPS` in `apps.js`. Newest goes first.
2. Make `apps/<slug>/` with `icon.png`, `clip.mp4`, `clip.jpg` (the clip's first frame), and one `.jpg` still per feature, named after the feature's `shot`.
3. Add the slug to the rewrite in `vercel.json`, e.g. `/:slug(echo|newapp)`.
4. Add a line to `LOG` in `apps.js` when it ships.

## Running it locally

Open `index.html` in a browser. App pages open as `app.html?app=<slug>` when viewed as a file.
