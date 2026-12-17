# Ava’s Imagination Station

Responsive static website for Ava’s Imagination Station, featuring Meet Ava, Dreamberry Street Girls, Amazon purchase links, and an interactive coloring activity.

## Run locally

Open `index.html` in a browser, or serve the project folder:

```sh
python -m http.server 8000
```

Then open http://localhost:8000. No npm installation, build step, API keys, or backend is required. Fonts load from Google Fonts when internet access is available; fallback fonts are included in the styles.

## Files

- `index.html`: page content and sections
- `style.css`: styling and responsive layouts
- `app.js`: coloring activity, SVG download, and informational dialog
- `assets/`: book cover and both Ava avatars

## Upload to a repository

1. Extract this ZIP.
2. Upload the contents of this folder to your repository, keeping `assets/` intact.
3. Keep `index.html` at the repository root.

For a static host, publish the repository root. No build command is needed. For GitHub Pages, configure deployment from the desired branch and its root folder.

## Editing

Change text in `index.html`, styling in `style.css`, and interactions in `app.js`. Amazon buttons and the book cover link to https://www.amazon.com/dp/B0HVWRFDZ2.

The coloring activity works in the browser and saves artwork as an SVG file. Coloring progress and the selected color are saved locally in the same browser when browser storage is available; undo history lasts only for the current visit. Start fresh also saves the cleared canvas. If storage is blocked, coloring and SVG downloads still work. It has no server storage or checkout; purchases take place on Amazon.

## Domain

The new custom domain is not configured in this export. Connect your purchased domain through your selected hosting provider after deployment.

## Export

Exported December 17, 2026 from source commit `5c88e1b8b26c5807b6590fcc86dfdede6e7d0a96`. Includes the Imagination Station rename, Meet Ava directly after the landing section, the actual book cover, and Amazon calls to action. Hosting-specific identifiers, credentials, and Git history are excluded.

## Optional development checks

The site itself needs no installed dependencies. For formatting and browser tests, install Node.js, Python 3, and Google Chrome, then run:

```sh
npm install
npm run format:check
npm test
```

Tests start a local server automatically and cover saved coloring progress, undo/reset, malformed or blocked storage, SVG downloads, dialog keyboard access, and mobile overflow. Use `npm run format` after editing source files.
