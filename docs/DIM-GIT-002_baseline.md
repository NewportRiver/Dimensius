# DIM-GIT-002 Web-Playable Deployment Baseline

## Identity

- Project: Dimensius.
- Developer: Newport River Company.
- Milestone: DIM-TES-001 — Persistent Material World Foundation.
- Proposed version: `v0.1.0-alpha`.
- Export type: Web playable.
- Original export directory: `/storage/emulated/0/Download/Dimensius-web` (equivalent Termux path: `~/storage/downloads/Dimensius-web`).
- Deployment branch: `release/web-playable`.
- Source branch association: the export game identifier matches the DIM-GIT-001 Tesana source export (`game-20261210-511cf9b6`), but identical source/build content was not proven.

## Build manifest findings

- Build version: `6ed4dc116209`.
- Game name: `game-20261210-511cf9b6`.
- Built at: `2026-12-11T02:46:52.186202`.
- Runtime: `web`.
- Manifest-listed file sizes were checked against the export. All listed files matched except `index.html`: manifest reports 9,959 bytes, actual export is 10,009 bytes.

## Inventory and SHA-256

- Export files: 26.
- Total deployment size: 4640794 bytes.

| Relative path | Bytes | SHA-256 |
|---|---:|---|
| `_app/index-BPRDV7ne.js` | 112463 | `fc80d46c63a58e47dc3128ce08f2338a7cc4f1b4e5f6577bbbed1ef202bcef15` |
| `_app/phaser-Jt__PiWe.js` | 1208076 | `a2c274d1ccb88e5b46de7df31a49031c2ce66f4af2dcda61951033a8eed1c3f9` |
| `assets/ui/.storefront_pass.json` | 3706 | `cdbcfaa95a9317ed505564ac9da6cf9a2e503a6d152335d0957ae1e23fc3ad4b` |
| `assets/ui/.storefront_pieces.json` | 513 | `a8cbb3d9267b23b7b30a94f69fe808b63c85ee21417599b21b8272466df336b6` |
| `assets/ui/app_icon.webp` | 95390 | `a5cc8f67eb2014b578c42b566e31cb754d2cf0150068a82a9117147a6b37a0c1` |
| `assets/ui/banner.webp` | 176804 | `1d2c1e47ed5fd897b8070f76c8beb67c97e4b44f3a37dc6f9ab7fc28a2304d3b` |
| `assets/ui/cover.webp` | 176540 | `444299194ffb2ecfbb2b941f86c270c4e93f16e92847ac23e86ed37c8eafd231` |
| `assets/ui/cover_sm.webp` | 60946 | `4bb8d9e540154bce7d613fa0d920e0e38832fb28c145586a07717f8bb38514f3` |
| `assets/ui/explore_frame.webp` | 48820 | `9e2bcd57c369b39110cbea1b865e1b03f3358266df530809c53d6d8580f01a3f` |
| `assets/ui/explore_frame_sm.webp` | 9296 | `52a50fe9c995d06054560c7edbb941a6348fb1173eee6a77dca824c9d625575a` |
| `assets/ui/input.json` | 44 | `3511f9c3d19fc9d91a68a1573a15117a0a0f3fda75803bb52a07524c7bc97797` |
| `assets/ui/storefront.json` | 1207 | `95467e8dd969598b47badd76a871d6ea53f8230a821d0fb8d7de1a7417494297` |
| `assets/ui/title_poster.webp` | 36616 | `4d18e1bc0bb5ec852babf1344a173348bbf06501346773210e326565ba089b17` |
| `assets/ui/title_poster_sm.webp` | 6108 | `2cc1e2e850bbe4e7840ff94bb79895f15aeaef5ad2c334eb34504af92926795f` |
| `build_manifest.json` | 1216 | `a3f33a9f4aa0723a2bf8e67b7fc8ad6d72b6d46131f47637620ec6f422a1de3a` |
| `decoders/basis/basis_transcoder.js` | 57529 | `8478b5b6d6b74e7d3082b89f6417321d8d1dc0307f2b30d4484bb11b441696a1` |
| `decoders/basis/basis_transcoder.wasm` | 527333 | `6cf17dc889352c42e9acf8897107978d127005fe3386c36a0e3845e27967630a` |
| `decoders/draco/draco_decoder.js` | 719410 | `30e4d486fa020737af10e3c56197693e5b904bdc05b8bfa5d7b06751dec6da04` |
| `decoders/draco/draco_decoder.wasm` | 285747 | `c55a594e8ffd18426d36b27fea9618af3df5e173640a3e56d46f09d76f0574f2` |
| `decoders/draco/draco_wasm_wrapper.js` | 58763 | `e8049906ef3f8f75d3456c22a3f31bfdfe5b5b5bd09ccdec613b9e9a49d554d8` |
| `decoders/draco/gltf/draco_decoder.js` | 512465 | `8625489da79a805f4f2a7d511c3e52d8b4085608a9d2a4d5f4f9de5db0aea04f` |
| `decoders/draco/gltf/draco_decoder.wasm` | 192420 | `a680d927bed9cb864ddbd63521868891af2bfbe755092761b4837487618df8ac` |
| `decoders/draco/gltf/draco_wasm_wrapper.js` | 58456 | `8bb2952d2ba7d67e1414f8df819410cb0434a666be53f671fff75f68843d76f6` |
| `index.html` | 10009 | `f043881003a7607ee385fec086fa9fd188d8abc469354618fdad55a1ac4a2b54` |
| `tesana-play.js` | 216911 | `6fd7a0e4f6a74857ffb451b005f2cbf41d4555507de6557f0abbc87d3336695e` |
| `tesana-shell.js` | 64006 | `c19d7137052c7d27e14a2b1c9c410c226b878eede11878ac7742092f47bf7e17` |

## Runtime and hosting

- Root entry point: `index.html`.
- JavaScript runtime files: `_app/index-BPRDV7ne.js`, `_app/phaser-Jt__PiWe.js`, `tesana-play.js`, and `tesana-shell.js`.
- Decoders: Draco and Basis decoder trees under `decoders/`.
- Assets are referenced by relative paths under `assets/` and `decoders/`; hosting must preserve the export directory structure.
- `index.html` references `/sdk/v1/tesana-play.js` first and falls back to local `./tesana-play.js` if `window.Tesana` is unavailable.
- Tesana runtime/account/save services may require external host integration. The deployment does not bypass authentication or proprietary platform restrictions.
- A static HTTP server is required; `file://` is not a supported verification mode.

## Security and content review

- No credential-shaped API keys, GitHub tokens, private keys, or embedded bearer credentials were identified.
- Token/authentication terminology in `tesana-play.js` is runtime SDK logic and documentation, not evidence of a hard-coded credential.
- The export includes Tesana-generated storefront metadata and local generation paths/model metadata in `.storefront_pass.json`; these were preserved unchanged as part of the original export.
- Third-party distribution/licensing restrictions were not independently audited.
- Compiled JavaScript was not modified.

## Independent browser verification

- Browser automation was unavailable in this Hermes CLI environment; no claim is made that the main menu, character creation, gameplay, or browser console are runtime-verified.
- HTTP-level verification is performed separately: root HTML and representative JavaScript/assets/decoder files are requested from a localhost server.
- Offline functionality is not certified. The local Tesana fallback is present, but account, cloud-save, and platform-host behavior remain unverified.

## Integrity and limitations

- The original Android export was not modified.
- Source/export checksum comparison is performed before commit and remote verification.
- This branch intentionally contains deployment content only and is independent of `main` and `feature/tesana-milestone-001`.
- No GitHub Pages, public release, public hosting, merge, or force-push is performed.
