# DIM-GIT-001 Baseline

## Mission and status

- Mission: DIM-GIT-001 — initial external GitHub source-code baseline.
- Milestone: DIM-TES-001 — Persistent Material World Foundation.
- Version: `v0.1.0-alpha`.
- Milestone status: Conditionally accepted; stabilization and regression testing in progress.
- Baseline status: source preservation and repository import.

## Provenance

- Original development platform: Tesana.
- Source export date: 2026-12-11 (recorded in the exported README).
- Source directory: `/storage/emulated/0/Download/Dimensius` (equivalent Termux path: `~/storage/downloads/Dimensius`).
- Repository: https://github.com/NewportRiver/Dimensius
- Branch: `feature/tesana-milestone-001`.
- Default branch at baseline: `main`.
- Original Android export was read-only during this mission; no files were written there.

## Exported project structure

- Imported files: 40.
- Imported source size: 833715 bytes.
- Top-level content includes `assets/`, `docs/`, `src/`, `assets.json`, `ASSETS.md`, `index.html`, `package.json`, `README.md`, `tsconfig.json`, and `vite.config.ts`.
- Additional exported file: `.gitignore`.
- The pre-existing repository `README.md` conflicted with the exported `README.md`; the exported version is present on this branch, while the previous version remains preserved in the parent commit history.

## Source inventory and SHA-256

| Relative path | Bytes | SHA-256 |
|---|---:|---|
| `.gitignore` | 47 | `e4183f867c0339bae2c0b684197f183054e8a1083883bf3f0d0741263d8b3b4d` |
| `ASSETS.md` | 1104 | `fe2ba1107255ab17be05693b6803462eddaa03c30115c1ec86a9469e01a8f4ba` |
| `README.md` | 4114 | `84b199b86fdeebe2498a8b70ecedadd5445091435ea68397f7dd4e695d82be4d` |
| `assets/ui/app_icon.webp` | 95390 | `a5cc8f67eb2014b578c42b566e31cb754d2cf0150068a82a9117147a6b37a0c1` |
| `assets/ui/banner.webp` | 176804 | `1d2c1e47ed5fd897b8070f76c8beb67c97e4b44f3a37dc6f9ab7fc28a2304d3b` |
| `assets/ui/cover.webp` | 176540 | `444299194ffb2ecfbb2b941f86c270c4e93f16e92847ac23e86ed37c8eafd231` |
| `assets/ui/cover_sm.webp` | 60946 | `4bb8d9e540154bce7d613fa0d920e0e38832fb28c145586a07717f8bb38514f3` |
| `assets/ui/explore_frame.webp` | 48820 | `9e2bcd57c369b39110cbea1b865e1b03f3358266df530809c53d6d8580f01a3f` |
| `assets/ui/explore_frame_sm.webp` | 9296 | `52a50fe9c995d06054560c7edbb941a6348fb1173eee6a77dca824c9d625575a` |
| `assets/ui/input.json` | 44 | `3511f9c3d19fc9d91a68a1573a15117a0a0f3fda75803bb52a07524c7bc97797` |
| `assets/ui/title_poster.webp` | 36616 | `4d18e1bc0bb5ec852babf1344a173348bbf06501346773210e326565ba089b17` |
| `assets/ui/title_poster_sm.webp` | 6108 | `2cc1e2e850bbe4e7840ff94bb79895f15aeaef5ad2c334eb34504af92926795f` |
| `assets.json` | 1807 | `b61614ea7bd9eb803f568ae35cdf8aa45ab832e197bc0a1c9d34693226f769ad` |
| `docs/DIM-TES-001_acceptance.md` | 5733 | `61c4223886a90d966320204ff8d9d52a09bd6d6afe645f607cc951cf13245cf2` |
| `index.html` | 10171 | `d5752e234538e426eb6304e6183e03b3819adfc75eb7662f2f54ad3a06c4cd1a` |
| `package.json` | 470 | `b68e674970d3bc3f53f75a26ef0a28685371ee1d4f596d0416a1e64be774c132` |
| `src/app/input.ts` | 3262 | `e9fe823d09917d93d9700e4ae4de3172d7e7da29862e9a6622aea806191a1c90` |
| `src/app/platform.ts` | 1166 | `e3c5207ee4f5b5bf12705978090d49f1f2b838549663a33cb5af81cbde0789ba` |
| `src/app/session.ts` | 5284 | `24512271240619dc6a1abf18792197f3e933d46d50b893fa7ca470ab57d9ae14` |
| `src/main.ts` | 2560 | `a65d0eacbca46f17cafc276653081324632dce7e10fef13be514cc2595c7404b` |
| `src/persist/save.ts` | 11429 | `4a5435bd6af6ac74c3f0bc3070feaa21a7081836baa1718e61d41fdba15243bf` |
| `src/persist/serialize.ts` | 9431 | `55961ffbbf7a009be5e029fd94440fddc00e7922f7f6659c5db227c07b7836bf` |
| `src/persist/storage.ts` | 4089 | `e9fb08ac55dbdaa6260d22199a4ef0ae306aaf17892c3205c8ca3b29c7d70ef4` |
| `src/render/art.ts` | 10848 | `29cda6c89228defe831b7363a24a497fddbad4835429fefaaa6332e21b30329e` |
| `src/render/scene.ts` | 8720 | `4ac2bc49e896e6f10318e72e937e8f2b7ce525ef224f879dae8a08483d33f1ea` |
| `src/sim/character.ts` | 2481 | `27a8a76e3e0146dfe65c852b6e20a9427036d0e20b78cf01d20f32f0a000c058` |
| `src/sim/economy.ts` | 4505 | `c2e35f90cc71df94c2acd2c1b6e17c30cf20c2910f73aaf5893ba21b18291151` |
| `src/sim/ledger.ts` | 10659 | `d106b4b5ec528af6deec132b0c7bf7497a8f2e04cb1cd156799d8b61662e0497` |
| `src/sim/materials.ts` | 5737 | `7596de06eb864de600cbdada0dcc53f74f0c17a46d89df92e54e2bcea5773784` |
| `src/sim/recipes.ts` | 3735 | `7005724b29e729836a560f0a83496ba9a15fe79d546901298c9714169a262c86` |
| `src/sim/tiles.ts` | 3501 | `fd873e06708bfe04dd8c147d53736a33129a6fee200e6dd75f4c5d5477bb128d` |
| `src/sim/world.ts` | 17513 | `d9ab3d26a0a6ce237461461af4f84af247daa1ffa778c7d5ec71a14519059636` |
| `src/sim/worldgen.ts` | 4934 | `f1eac53c0cdf94869733e72eb6028eea6aa7046a4ef1bf0d49429980881159bd` |
| `src/tests/selftest.ts` | 34913 | `51eb4b0bcd29c795177e0b183b96e92906184c3793cb11e552f804ab8b528c63` |
| `src/ui/diag.ts` | 11801 | `106860a3b6864928c94ed4e01c80a53b60e012669e3c93a41c5adacbf2a19b00` |
| `src/ui/dom.ts` | 1044 | `a6b68e39242ea0a70e63dcade105ecadb6679ba9541b23719dc72af29d484611` |
| `src/ui/ui.ts` | 38013 | `1cb9bf970f06767c7f0f87e48fedb0e2ef687150041c81964a9d42c4d53fbc95` |
| `src/ui/util.ts` | 1496 | `f2bb5d744bb12f5a9bb39c595c0d2019ba3a62c2c3c1180cc970660bb372e010` |
| `tsconfig.json` | 677 | `23c4d651fde4c28c73cb26d9c721ff0ff92e131bdba3df5cf2794fe26c119bda` |
| `vite.config.ts` | 1907 | `0bd56e2205dc2a9d99b0b3195083bc376a4cea7d6bef28eea4c73a8b379176e1` |

## Dependency and execution findings

- Required Node.js: `20.19` or newer, per exported README (Vite 7 requirement).
- Package manager: npm is implied by the documented commands; no lockfile was included in the export.
- Runtime dependencies declared: `three@0.185.1`, `phaser@3.90.0`, `@dimforge/rapier3d-compat@0.20.0`, `@dimforge/rapier2d-compat@0.20.0`, `three.quarks@0.17.1`.
- Development dependencies declared: `@types/three@0.185.4`, `typescript@^5.9.2`, `vite@^7.1.5`.
- Documented commands: `npm run dev`, `npm run build`, and `npm run preview`.
- No dedicated type-check or automated-test npm script is declared. `tsconfig.json` is configured for strict checking, but no independent type-check was run.
- Tesana runtime dependency: `index.html` loads the Tesana play SDK through `window.__TESANA_READY__`, `window.Tesana`, and Tesana bootstrap tags. The README documents offline and replacement options; neither was changed.
- Cloud/service dependency: Tesana play service for saves, leaderboards, and shop when bootstrap data is retained. Live cross-device synchronization was not independently verified.
- Independent deployment requirement: serve the built `dist/` directory through a web server; `file://` is not supported. Node/npm dependencies were not installed or executed during this mission.

## Security and content review

- Static scan of text source found no API keys, authentication credentials, private tokens, passwords, bearer tokens, or private-key material. The only matches were documentation references to Tesana runtime concepts.
- No files were excluded from the export for content reasons.
- Build output, installed packages, decoder copies, environment files, local files, and caches are covered by `.gitignore` and were not present in the export.
- Asset licensing restrictions were not independently audited; provenance is recorded in `ASSETS.md` and `assets.json`.
- No gameplay code, recipes, formulas, simulation logic, or save behavior was modified.

## Historical Tesana results (reported, not independently executed by Hermes)

- Automated acceptance tests: 17/17 passed.
- Independent Android field tests: 27/28 passed.
- Initial field-test acceptance rate: 96.43%.
- Reported material conservation discrepancies: zero.
- Desktop performance: approximately 60 FPS.
- Physical Android performance benchmark: unverified.
- Live cross-device cloud synchronization: unverified.
- Milestone 1: conditionally accepted.
- Milestone 2: not authorized.

## Hermes verification

- Verified Android Downloads access and matching source availability through both Android and Termux paths.
- Verified Git 2.54.0 and GitHub CLI 2.93.0.
- Verified GitHub authentication as `NewportRiver`; repository is private and the account has ADMIN permission.
- Verified remote default branch `main` and baseline commit before import: `b680761bf368617f91fc4051684ec0d42882cf84`.
- Verified source inventory and SHA-256 checksums before import.
- Independent build/typecheck/test execution: not run because dependencies were not installed, per mission restriction against executing unreviewed lifecycle/dependency setup.
- Source integrity will be rechecked against the Android export before commit and remote verification.

## Known limitations

- No `package-lock.json` or equivalent lockfile was included, so dependency resolution is not fully reproducible from the export alone.
- No independent Hermes execution of the application, build, type-check, or tests was performed.
- Physical Android performance, live cloud synchronization, and asset licensing remain unverified.
- Tesana-specific runtime behavior remains dependent on the retained bootstrap configuration.

## Verification status

- Repository privacy: verified private.
- Original Android source preservation: verified by pre/post file metadata and checksum comparison.
- Imported source accounting: verified by inventory and post-copy checksum comparison.
- Working tree: clean after commit and push.
- Local and remote branch HEAD after verification: `e2e8fa3d0342adad59d29d0e75c455c7ba258c96`.
- Branch URL: https://github.com/NewportRiver/Dimensius/tree/feature/tesana-milestone-001
