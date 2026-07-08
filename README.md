# Signal Jumbler — static no-build PWA

This version is intentionally boring in the best possible way: no npm, no Vite build step, no terminal required.

It is a plain static PWA made from:

- `index.html`
- `styles.css`
- `app.js`
- `src/generator.js`
- `src/data/banks.js`
- `manifest.webmanifest`
- `sw.js`
- `icons/`

## Fast GitHub Pages deploy from the web

1. Create a new GitHub repository.
2. Upload every file and folder from this project into the repository root.
3. Commit the files.
4. Open the repository `Settings` tab.
5. Go to `Pages`.
6. Under `Build and deployment`, choose `Deploy from a branch`.
7. Choose branch `main` and folder `/root`.
8. Save.
9. After GitHub publishes it, open the Pages URL on your phone.
10. Use the browser share menu and choose `Add to Home Screen` / `Install App`.

## Editing the word banks

Open:

```text
src/data/banks.js
```

Each entry looks like this:

```js
{
  text: "microtonal footwork lullaby",
  tags: ["club", "skitter", "tender", "weird"]
}
```

- `text` is what appears in the generated style block.
- `tags` help the generator loosely choose compatible material.

You can add, remove, rename, or retag entries. Keep commas valid.

## Important PWA notes

- The service worker only works from `https://` or `localhost`, not from a raw file opened directly from your computer.
- GitHub Pages uses HTTPS, so the install/offline behavior should work once published.
- If you edit files and the phone keeps showing an old cached version, change `CACHE_NAME` in `sw.js` from `signal-jumbler-static-v1` to something like `signal-jumbler-static-v2`.

## Local preview without terminal

You can double-click `index.html` to see the basic page, but service-worker/offline install behavior will not fully work from a `file://` URL. Publish to GitHub Pages for the real test.
