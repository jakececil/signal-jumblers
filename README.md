# Signal Jumbler V2.2 — static no-build PWA

A mobile-first local-only prompt mutation engine for highly varied AI-music style blocks.

This version is intentionally plain static web tech. No npm, no Vite build step, no Bash required.

## Files

- `index.html` — app shell
- `styles.css` — mobile-first UI
- `app.js` — UI, localStorage, bank editor, copy buttons
- `src/generator.js` — seedable generator logic
- `src/data/banks.js` — default editable word banks
- `manifest.webmanifest` — installable PWA metadata
- `sw.js` — offline cache/service worker
- `icons/` — PWA icons

## GitHub Pages setup

Upload the contents of this folder to your repo root so `index.html` sits at the top level.

Then in GitHub:

1. Settings → Pages
2. Source: Deploy from a branch
3. Branch: `main`
4. Folder: `/root`
5. Open the Pages URL on your phone
6. Use Add to Home Screen / Install App

## V2.2 notes

- Style block is capped at 1000 characters.
- Lyric grammar/social-function cues no longer enter the style block.
- Lyric behavior is only used inside the separate Lyric Request.
- Bank Editor lets you add comma-separated terms on mobile.
- Custom bank terms, hidden defaults, and boosted terms save to `localStorage`.
- Tap a bank tag to cycle: normal → boosted ×3 → muted → normal.
- Tap `×` to remove custom tags or hide default tags.
- Use Backup / import custom bank state to copy your local bank JSON before changing phones/browsers.

## Updating the installed PWA

If your phone clings to an old cached version after you push updates, change this line in `sw.js`:

```js
const CACHE_NAME = 'signal-jumbler-static-v2';
```

to:

```js
const CACHE_NAME = 'signal-jumbler-static-v3';
```

Then commit/push and reload the installed app.


## V2.2 crash-hardening notes

This version bundles the runtime into one root `app.js` instead of relying on module imports from `src/` at page load. That makes GitHub Pages uploads and mobile caching less fragile.

After pushing this version, open your GitHub Pages URL once with `?v=2.2` at the end. Example: `https://yourname.github.io/signal-jumbler/?v=2.2`. This bypasses the old service worker's cache on first reload.

If an old build still appears, clear site data for the page or use the in-app soft-crash button if it appears.

The live editable banks are in the app UI and save to localStorage. The default seed banks are bundled near the top of `app.js`; `src/data/banks.reference.js` is included only as a readable reference copy.
