# ಭಜನ ಮಾಲಿಕಾ PWA

An installable web version of the Android Kannada bhajan reader. It includes search, adjustable reader text size, a mobile layout, a Home Screen icon, and offline caching of the app and all 34 `.txt` song files after the first successful online load.

## Build and preview with Node.js

No package install or third-party dependencies are needed. Node.js 22 or newer supports the included scripts.

```sh
node --run build
node --run start
```

Open `http://localhost:4173`. If that port is occupied, run `$env:PORT=4174` and then `node --run start`. To rebuild and start in one command, use `node --run dev`.

## Free hosting

The static production site is in `dist/` after the build. Deploy that directory to a free static host such as Cloudflare Pages, GitHub Pages, or Netlify. Configure the host to use `dist` as its output/publish directory. These hosts serve HTTPS, which service workers need.

On an iPhone, open the deployed HTTPS URL in Safari, tap **Share**, then **Add to Home Screen**. The PWA will cache the songs during the first successful visit; after that they can be read offline.

## Updating songs

Add or remove `.txt` files in `public/songs/`, then run `node --run build`. The build regenerates `songs.json` automatically. The Android source project was not changed.

