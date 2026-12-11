# DIM-TES-001 — Persistent Material World Foundation: acceptance report

Developer: Newport River Company · Milestone 1 · build measured on the Studio's test computer (headless Chromium, GPU).
"RUN" = executed and measured. "NOT VERIFIED" = a target or a claim nobody has measured yet.
Re-run any time: open the game, press the backquote key (or tap the coordinates 3×), Diagnostics ▸ Tests.

## Results (all RUN)

| # | Requirement | Result | Evidence |
|---|---|---|---|
| 1 | Gathering moves material from terrain into the bag | PASS | one block, then 530 kg across 11 blocks: ground −530,000,000 mg, bag +530,000,000 mg (identical); every element balanced |
| 2 | Building moves material from the bag into structures | PASS | bag −40 kg → structure +40 kg; ground untouched; second wall on the same tile refused |
| 3 | Demolition → recoverable resources + waste | PASS | all 6 structure types: recovered + waste = original to the milligram (e.g. stone wall 36 + 4 = 40 kg) |
| 4 | Crafting accounts for every input and output | PASS | all 6 recipes ×2: mass in = mass out and every element equal; product, leftover, waste and emissions each credited to the right place; smelting/baking refused without a furnace |
| 5 | Save/load preserves quantities and world changes | PASS | ledger, changed tiles, bag, position, treasury and discovered chunks identical after reload |
| 6 | Revisiting chunks never regenerates extracted resources | PASS | dug tile stayed empty through 3 trips of 50 chunks away and 20 unload/reload cycles; nothing re-registered |
| 7 | Repeated actions cannot duplicate resources | PASS | 700 repeated dig attempts on one tile moved matter exactly once; a replayed finished transaction was refused |
| 8 | Rotating the device preserves gameplay state | PASS (browser emulation) | portrait → landscape → portrait with the Build panel open and a tile selected: bag, structures, waste, position, selection, open panel, session and page identity all unchanged. New land revealed by the taller/wider view is registered as normal discovery. NOT VERIFIED on a physical phone. |
| — | Constituent (element-by-element) conservation | PASS | 8 invalid transactions refused, including same-mass-wrong-element (granite → iron); recipe off by 1 mg flagged |
| — | Atomic transfers / unique transaction ids | PASS | fault injected before and in the middle of commit: previous state intact; retry completes once; duplicate id refused |
| — | Interrupted material transfer | PASS | see above (both fault points) |
| — | Interrupted save | PASS | save cut off after 3 writes: revision 1 still loads exactly; next save succeeds, nothing duplicated |
| — | Conflicting cloud saves | PASS (simulated cloud) | second device stopped at the conflict; nothing merged though both copies balance; "keep mine" leaves the other version as a checkpoint; checkpoint restores exactly |
| — | Damaged save | PASS | one flipped digit caught; nothing overwritten; previous checkpoint loads |
| — | Money vs matter | PASS | $100.00 genesis intact and unspendable; discovery/crafting/building created $0.00 redeemable; redeemable credit refused |
| — | Deterministic generation, discovery once | PASS | 49 chunks identical for the same seed; chunk loaded/unloaded 30× registered once; unknown generator versions refused |
| — | 10,000-action stress | PASS | 10,000 mixed actions (8,311 accepted: dig 3,408 · build 1,616 · craft 1,911 · demolish 1,011 · dump 365; 1,689 refused, incl. 1,362 deliberate invalid/replayed/forged transactions); 20 full conservation checks + final: 0 discrepancy in any element; save/load round trip identical |

17 of 17 in-game tests passed; plus the browser runs: rotation, save → reload → continue, keyboard walking, touch stick with a negative pointer id (iOS case), tap-to-select, far travel.

## Measured numbers (this test computer — NOT a phone)

- Stress run: 10,000 actions in about 0.3 s (simulation only).
- Generation + registering 100 chunks: about 5 ms.
- Large world: 1,600 chunks explored, 211 changed chunks, 4,000 digs → save = 8 keys, 108,685 characters in total, largest part 62,318 characters (limit 100,000 per part, 256 KB cloud limit); load/rebuild 105 ms; identical and balanced after reload.
- Frame rate while playing: ~60 fps; drawn chunks stay at 24–31 even after travelling 1,000+ tiles; JS memory ~23–32 MB.

## NOT VERIFIED

- Phone frame rate (target 30 fps mid-range phone, 60 fps computer) — never measured on a phone.
- Real Tesana cloud, two physical devices: conflict logic was tested against a simulated cloud with the same version rules; the live service was not exercised from two devices.
- Physical-device rotation and iOS Safari behaviour.
- Very large worlds (10,000+ explored chunks): loading re-derives untouched chunks, expected to take a few seconds; not measured.
- Concept images/storyboards were not supplied; visuals follow the written direction.

## Platform limits

- Browser-only: the world does not run while the player is away (needs a separate server later).
- A tab can be closed at any moment: the game autosaves (after crafts/builds/demolishing within ~2.5 s, otherwise ~every 12 s when something changed, and when the page is hidden).
- Autosave rewrites all changed-chunk parts each time; delta saves are future work for very large worlds.
- Simulation is single-player, one citizen per world; ownership/identity records already allow several.
- Everything money-related is simulated: no wallet, no keys, no exchange.

## Out of scope on purpose (Milestone 2+)

Dynamic market, NPCs, businesses, government, defence, research, seasons, day/night, fog of war, multiplayer, real settlement.
