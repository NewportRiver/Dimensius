# Dimensius

Exported from Tesana on 2026-12-11 (game `game-20261210-511cf9b6`).

A complete web game: plain TypeScript on Vite, with its source, its assets, and the library versions it was built with. It calls Tesana's play SDK for the pieces listed under [Tesana runtime](#tesana-runtime), which you can keep, stub or replace.

## Run it locally

Needs Node.js 20.19 or newer (Vite 7).

```bash
npm install
npm run dev        # http://localhost:5173, reloads as you edit
npm run build      # a static site in dist/
npm run preview    # serves dist/ on http://localhost:4173
```

`dist/` is plain HTML, JavaScript and assets: put it on any static host. The game loads files from `assets/` by relative URL, so serve `dist/` from a web server (not `file://`).

## What's in this folder

| Path | What it holds |
|---|---|
| `index.html` | the page that boots the game; Vite's entry, it loads `src/main.ts` |
| `src/` | the game's TypeScript source (22 files); `src/main.ts` is the entry |
| `assets/` | everything the game loads at runtime: models, textures, sounds, fonts, data (9 files, 596 KB); listed in `ASSETS.md` |
| `docs/` | game files (1 file) |
| `README.md` | this file |
| `ASSETS.md` | every asset: path, kind, size and where it came from |
| `assets.json` | the same list as data, with generation prompts where there are any |
| `package.json` | standalone: the npm scripts and the library versions the game was built with |
| `vite.config.ts` | standalone Vite config: copies `assets/` into the build and three's Draco/Basis decoders into `public/decoders/` |
| `tsconfig.json` | standalone TypeScript settings (the same compiler options as on Tesana) |
| `.gitignore` | keeps `node_modules/`, `dist/` and the copied decoders out of git |

Inside `assets/`:

- `assets/ui/` (9 files): UI art and text, and the store-page art Tesana made for the game (cover, banner, poster, icon)

## Libraries

The game imports `phaser` 3.90.0. `package.json` lists every library Tesana builds games with, pinned to the same versions; remove the ones the game doesn't import if you like.

## Tesana runtime

Found by reading the game's code. Each one comes from the play SDK (`window.Tesana`, npm package `@tesana/sdk`):

| Call | What it does |
|---|---|
| `window.__TESANA_READY__` | a promise of the SDK client, set when the SDK loads |

`index.html` loads the SDK from a pinned URL and names this game by its play id in a bootstrap: three `<script data-tesana-bootstrap>` tags before the game's entry. Your choices:

- **Keep it**: saves, leaderboards and the shop keep working against Tesana's play service, as on Tesana. Nothing in it is secret.
- **Run offline**: delete the first tag (`id="tesana-bootstrap-data"`). With no game id the SDK runs offline: saves stay in the browser's `localStorage`, and every call still resolves.
- **Replace it**: delete all three tags and load your own implementation of the calls above, for example the stub below, saved as `public/tesana-stub.js` and loaded with `<script src="./tesana-stub.js"></script>` before the game's entry.

```js
// tesana-stub.js: load before src/main.ts to run with no Tesana services.
// A call not listed here does nothing.
const quiet = (o, fallback = () => () => undefined) => new Proxy(o, {
  get: (t, k) => (k in t || typeof k === "symbol" || k === "then" ? t[k] : fallback()),
});
const tesana = quiet({
  init: async () => tesana,
}, () => quiet(() => undefined));
window.Tesana = tesana;
window.__TESANA_READY__ = Promise.resolve(tesana);
window.__TESANA_REVEAL__ = () => {};
```

## Assets

9 files: 8 generated, 1 project. Each one's path, kind, size and source is in `ASSETS.md` (and `assets.json`).

## Left out of this zip

- Tesana's own files: version history, the agent's notes and task list, asset jobs and ledgers, generation records (their facts are in the asset list), play-test captures, store-page copy, and run state.
- Build output and installed packages (`web-export/`, `node_modules/`): `npm install` and `npm run build` make them again.
- The Tesana loading screen and watermark the platform adds when it publishes.
