# Signal Jumbler

Signal Jumbler is a mobile-first, local-only PWA for generating highly varied AI-music style prompt blocks.

It uses a seedable generation engine that chooses a central musical spine, adds compatible musical features, injects controlled contradictions, and avoids repeating too many cues from the previous generation. The output is one comma-separated style block plus a lyric request designed for ChatGPT.

## Features

- Single-page Vite + React app
- Big one-handed **Randomize** button
- **Copy Style Block** and **Copy Lyric Request** buttons
- Lock toggles for rhythm, genre substrate, vocals, texture, arrangement, lyric behavior, and emotion
- Chaos slider: adds stranger foley, contradictions, anti-patterns, and mutation pressure
- Coherence slider: controls focused mutation vs wild hybridization
- Last 25 generations saved in `localStorage`
- Seeded generation and seed rebuild
- PWA manifest + service worker
- Fully local; no backend, no API calls
- Editable word banks in `src/data/banks.js`

## Quick start

```bash
npm install
npm run dev
```

Then open the local URL Vite prints in your terminal.

## Build

```bash
npm run build
npm run preview
```

The static site will be in `dist/`.

## Deployment

This is simple static output. It can be hosted on GitHub Pages, Netlify, Vercel, Cloudflare Pages, or any static file host.

The Vite config uses `base: './'` so the built app behaves better when served from a GitHub Pages project subfolder.

## Editing word banks

Open:

```txt
src/data/banks.js
```

Each entry looks like:

```js
{ "text": "microtonal footwork lullaby", "tags": ["club", "skitter", "tender", "weird"] }
```

- `text` is the phrase that can appear in the final style block.
- `tags` are loose compatibility hints used by the generator.

Add as many entries as you want. The more genre substrate, rhythm, texture, vocal, hook, lyric, and contradiction entries you add, the more alien the thing gets.

## Seed behavior

Every generation gets a seed. The **Rebuild Seed** button regenerates from the typed seed using the current slider settings and no locks. Loading a history item restores the exact saved generation, including any locked-category result.

