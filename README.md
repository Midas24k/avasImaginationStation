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
- `assets/`: book cover (the page uses the 400px and 800px versions; the full-size file is the original to regenerate them from), both Ava avatars, the favicon and home-screen icon, and `social-preview.jpg` (the 1200×630 image shown when the site link is shared)

## Deploy

This repository deploys to GitHub Pages automatically. In the repository’s **Settings → Pages**, set the build and deployment source to **GitHub Actions**. The workflow publishes the repository root whenever changes are pushed to `main`; you can also run it from the **Actions** tab. No build command or secrets are needed. Keep `index.html` at the root and `assets/` intact.

## Editing

Change text in `index.html`, styling in `style.css`, and interactions in `app.js`. Amazon buttons and the book cover link to https://www.amazon.com/dp/B0HVWRFDZ2.

The coloring activity works in the browser and saves artwork as an SVG file. Coloring progress and the selected color are saved locally in the same browser when browser storage is available; undo history lasts only for the current visit. Start fresh also saves the cleared canvas. If storage is blocked, coloring and SVG downloads still work. It has no server storage or checkout; purchases take place on Amazon.

## Domain

The custom domain is not configured yet. Connect it through your hosting provider after deployment. Then, in `index.html`, change the `og:image` path to a full URL on that domain (for example `https://example.com/assets/social-preview.jpg`) and add a matching `og:url` tag; most sites that build link previews ignore relative image paths.

If you replace the book cover, regenerate the smaller versions too, for example with `cwebp -q 80 -resize 800 0 cover.webp -o cover-800.webp`.

## Optional development checks

The site itself needs no installed dependencies. For formatting and browser tests, install Node.js, Python 3, and Google Chrome, then run:

```sh
npm install
npm run format:check
npm test
```

Tests start a local server automatically and cover saved coloring progress, undo/reset, malformed or blocked storage, SVG downloads, dialog keyboard access, and mobile overflow. Use `npm run format` after editing source files.
