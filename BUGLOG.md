# DIMENSIUS — BUGLOG

**Developer:** Newport River Company  
**Initialized:** 2026-12-10  
**Current milestone:** 1  
**Testing phase:** Alpha

## Reporting rules

- Assign sequential IDs per milestone (DIM-M1-001, DIM-M1-002, etc.).
- Record original reporting date, local time with UTC offset, and exact build version. Use UNKNOWN when unverified; never guess.
- Severity: Critical, High, Medium, Low.
- Status: OPEN, CONFIRMED, IN PROGRESS, FIXED, RETESTED, CLOSED, REOPENED.
- Preserve original reports and append resolution details. Close only after successful retesting.

## Bug index

| ID | Date | Time | Build | Summary | Severity | Status |
|---|---|---|---|---|---|---|

| DIM-M1-001 | 2026-12-10 | 20:12 EST | UNKNOWN | Incomplete water physics and lakebed hydrology | High | OPEN |
| DIM-M1-002 | 2026-12-10 | 20:25 EST | UNKNOWN | Topsoil lost when returned to terrain | High | OPEN |
| DIM-M1-003 | 2026-12-10 | 20:29 EST | UNKNOWN | Inventory weight measurement units | Low | OPEN |
| DIM-M1-004 | 2026-12-10 | 20:36 EST | UNKNOWN | Duplicate action notifications | Low | OPEN |
| DIM-M1-005 | 2026-12-10 | 20:43 EST | UNKNOWN | Wood crafting byproduct loss | High | OPEN |
| DIM-M1-006 | 2026-12-10 | 20:47 EST | UNKNOWN | Missing harvesting and crafting tool requirements | Medium | OPEN |
| DIM-M1-007 | 2026-12-10 | 20:56 EST | UNKNOWN | Cannot place structures on constructed floors | High | OPEN |
| DIM-M1-008 | 2026-12-10 | 21:00 EST | UNKNOWN | Pinch-to-zoom camera controls | Medium | OPEN |

## Report template

Copy this template into the reported bugs section for each new defect.

```markdown
### DIM-M1-XXX — Bug Title

- Date reported: YYYY-MM-DD
- Time reported: HH:MM (UTC offset)
- Build version:
- Milestone: 1
- Testing phase: Alpha
- Reported by:
- Platform:
- Device:
- Severity:
- Status: OPEN

#### Description

#### Steps to Reproduce
1.
2.
3.

#### Expected Behavior

#### Actual Behavior

#### Screenshots / Evidence

#### Developer Notes

#### Resolution
- Fixed in build:
- Date resolved:
- Time resolved:
- Retest result:
```

## Reported bugs

### DIM-M1-001 — Incomplete Water Physics and Lakebed Hydrology

- Date reported: 2026-12-10
- Time reported: 20:12 EST (UTC-05:00; logging time)
- Build version: UNKNOWN
- Milestone: 1
- Testing phase: Alpha
- Reported by: Alpha tester
- Platform: UNKNOWN
- Device: UNKNOWN
- Severity: High (provisional)
- Status: OPEN
- Classification: Simulation deficiency / enhancement; milestone scope to be verified.

#### Description
Removing water from a lake exposes a drained lakebed square, which is an acceptable terrain state, but connected water should refill the depression according to available volume, depth, connected area and environmental conditions. Players should be able to deposit water back into a block.

#### Steps to Reproduce
1. Locate a lake.
2. Remove water from a tile within the lake.
3. Observe the exposed lakebed and surrounding water redistribution.
4. Attempt to deposit water back into the tile.

#### Expected Behavior
Connected water redistributes based on hydraulic head, terrain elevation, depth, volume and connected tile count. Water refills an exposed lakebed unless supply is exhausted or a structure obstructs flow. Soil permeability, sediment, saturation and temperature influence infiltration, retention and evaporation/freezing. Rock, concrete and wood structures obstruct or displace water according to geometry and permeability. Added water fills and can overflow tiles.

#### Actual Behavior
Tester reports an exposed drained lakebed square after removing water. Natural refill and water deposition are requested; exact current behavior and reproduction details beyond the reported observation require verification.

#### Screenshots / Evidence
Tester narrative; no screenshot supplied.

#### Developer Notes
Use a bounded, mobile-friendly conservative tile hydrology model; track water sources, sinks and phase changes. Do not require full fluid dynamics. Validate persistence and cross-chunk flow. Scope advanced environmental effects separately if necessary.

#### Acceptance Criteria
- [ ] Connected water redistributes after removal.
- [ ] Water volume is conserved except for tracked sources and sinks.
- [ ] Isolated depleted lakebeds remain dry without a source.
- [ ] Players can deposit water into tiles; excess flows downhill.
- [ ] Soil and sediment influence infiltration and retention.
- [ ] Temperature influences evaporation and freezing.
- [ ] Constructed barriers restrict flow based on geometry and permeability.
- [ ] Water state persists across saves and reloads.
- [ ] Simulation remains performant on mobile.

#### Resolution
- Fixed in build: Pending
- Date resolved: Pending
- Time resolved: Pending
- Retest result: Pending

### DIM-M1-002 — Topsoil Lost When Returned to Terrain

- Date reported: 2026-12-10
- Time reported: 20:25 EST (UTC-05:00; logging time)
- Build version: UNKNOWN
- Milestone: 1
- Testing phase: Alpha
- Reported by: Alpha tester
- Platform: UNKNOWN
- Device: UNKNOWN
- Severity: High (provisional)
- Status: OPEN

#### Description
Topsoil excavated from a block is lost when dumped back onto that same block; the topsoil layer does not return.

#### Steps to Reproduce
1. Excavate topsoil from a terrain block.
2. Deposit the excavated topsoil onto the same block.
3. Inspect the terrain and resource quantity.

#### Expected Behavior
Transfer the deposited quantity into the terrain, restoring the corresponding topsoil layer and elevation where applicable. Reject invalid deposits without consuming resources.

#### Actual Behavior
Tester reports that the resource disappears and topsoil is not restored.

#### Screenshots / Evidence
Tester narrative; no screenshot supplied.

#### Developer Notes
Investigate inventory-to-terrain transaction and terrain layer persistence. Use atomic transfers and conservation checks. Root cause not yet verified. Related conservation principle: DIM-M1-001.

#### Acceptance Criteria
- [ ] Excavation transfers the correct quantity into inventory.
- [ ] Deposition transfers the correct quantity into terrain.
- [ ] Deposited topsoil restores the corresponding layer.
- [ ] Partial deposits restore proportional soil depth.
- [ ] Topsoil can be transferred between blocks.
- [ ] Failed deposits do not consume resources.
- [ ] Terrain modifications persist across saves and reloads.
- [ ] Repeated excavation and deposition neither destroy nor duplicate resources.

#### Resolution
- Fixed in build: Pending
- Date resolved: Pending
- Time resolved: Pending
- Retest result: Pending

### DIM-M1-003 — Inventory Weight Measurement Units

- Date reported: 2026-12-10
- Time reported: 20:29 EST (UTC-05:00; logging time)
- Build version: UNKNOWN
- Milestone: 1
- Testing phase: Alpha
- Reported by: Alpha tester
- Platform: UNKNOWN
- Device: UNKNOWN
- Severity: Low (provisional)
- Status: OPEN
- Classification: UI preference / enhancement

#### Description
All inventory weights are displayed in kilograms. Tester prefers pounds (lbs).

#### Steps to Reproduce
1. Open inventory.
2. Observe resource weight units.

#### Expected Behavior
Display inventory weights in pounds. Proposed enhancement: default to pounds and offer a metric/imperial setting.

#### Actual Behavior
Inventory displays kilograms.

#### Screenshots / Evidence
Tester narrative.

#### Developer Notes
Recommended: retain canonical kilograms internally and convert for display using 1 kg = approximately 2.20462262 lb. Do not change physical quantities or carrying limits when switching units.

#### Acceptance Criteria
- [ ] Inventory weights display in pounds by default.
- [ ] Proposed metric/imperial setting is available and persists.
- [ ] Carrying capacity and related weight displays use consistent selected units.
- [ ] Unit conversion does not alter resource quantities, simulation calculations or saved state.

#### Resolution
- Fixed in build: Pending
- Date resolved: Pending
- Time resolved: Pending
- Retest result: Pending

### DIM-M1-004 — Duplicate Action Notifications

- Date reported: 2026-12-10
- Time reported: 20:36 EST (UTC-05:00; logging time)
- Build version: UNKNOWN
- Milestone: 1
- Testing phase: Alpha
- Reported by: Alpha tester
- Platform: UNKNOWN
- Device: UNKNOWN
- Severity: Low (provisional; escalate if actions execute multiple times)
- Status: OPEN

#### Description
The notification box at the top of the screen appears multiple times when gathering resources or building, instead of once.

#### Steps to Reproduce
1. Perform a gathering action.
2. Observe the top-of-screen notification.
3. Perform a building action and observe the notification again.

#### Expected Behavior
Exactly one notification per successful action, with normal dismissal.

#### Actual Behavior
Tester reports repeated notification popups for gathering and building.

#### Screenshots / Evidence
Tester narrative; no screenshot supplied.

#### Developer Notes
Investigate duplicate listeners, repeated rendering and multiple event emissions. Verify action execution and inventory/terrain changes are not duplicated. Root cause unverified.

#### Acceptance Criteria
- [ ] One notification per successful gathering action.
- [ ] One notification per successful building action.
- [ ] Completed actions do not trigger repeated popups.
- [ ] Rapid consecutive actions do not generate unintended duplicates.
- [ ] Notifications dismiss after their intended duration.
- [ ] Underlying actions and resource transactions execute only once per accepted action.

#### Resolution
- Fixed in build: Pending
- Date resolved: Pending
- Time resolved: Pending
- Retest result: Pending

### DIM-M1-005 — Wood Crafting Byproduct Loss

- Date reported: 2026-12-10
- Time reported: 20:43 EST (UTC-05:00; logging time)
- Build version: UNKNOWN
- Milestone: 1
- Testing phase: Alpha
- Reported by: Alpha tester
- Platform: UNKNOWN
- Device: UNKNOWN
- Severity: High (provisional)
- Status: OPEN

#### Description
When crafting wood, the remaining sawdust is neither recovered in inventory nor deposited on the ground.

#### Steps to Reproduce
1. Obtain raw wood and perform a wood crafting recipe.
2. Inspect inventory and nearby ground for sawdust.

#### Expected Behavior
Crafting produces finished wood and the appropriate recoverable sawdust quantity. All input mass is accounted for in products, byproducts and explicitly modeled losses.

#### Actual Behavior
Tester reports sawdust is not recovered in inventory or deposited on the ground.

#### Screenshots / Evidence
Tester narrative; no screenshot supplied.

#### Developer Notes
Inspect recipe outputs and atomic inventory/ground transfers. Exact recipe, quantities and root cause remain unverified. Related resource conservation issues: DIM-M1-001 and DIM-M1-002. Proposed overflow handling: deposit excess byproducts on ground or safely reject crafting without consuming inputs.

#### Acceptance Criteria
- [ ] Wood crafting generates recipe-appropriate sawdust.
- [ ] Sawdust is recoverable in inventory.
- [ ] Excess byproducts are deposited on the ground or crafting is safely rejected.
- [ ] Material inputs and outputs reconcile, including explicitly modeled losses.
- [ ] Byproducts persist across saves and reloads.
- [ ] Repeated crafting neither unintentionally destroys nor duplicates resources.

#### Resolution
- Fixed in build: Pending
- Date resolved: Pending
- Time resolved: Pending
- Retest result: Pending

### DIM-M1-006 — Missing Tool Requirements for Harvesting and Crafting

- Date reported: 2026-12-10
- Time reported: 20:47 EST (UTC-05:00; logging time)
- Build version: UNKNOWN
- Milestone: 1
- Testing phase: Alpha
- Reported by: Alpha tester
- Platform: UNKNOWN
- Device: UNKNOWN
- Severity: Medium (provisional)
- Status: OPEN
- Scheduling: Deferred until initial alpha testing is complete.
- Classification: Gameplay progression / enhancement

#### Description
Characters can harvest resources normally requiring tools and craft materials without appropriate tools. Tester accepts unrestricted actions for initial testing but requests restrictions afterward.

#### Steps to Reproduce
1. Attempt to harvest a resource normally requiring a tool without possessing that tool.
2. Attempt crafting without the normally required tools.

#### Expected Behavior
After initial testing, harvesting and crafting enforce appropriate tool and equipment requirements while allowing reasonable bare-hand activities.

#### Actual Behavior
Tester reports unrestricted harvesting and crafting without tools.

#### Screenshots / Evidence
Tester narrative; specific recipes and resources not supplied.

#### Developer Notes
Do not restrict current alpha testing. Proposed data-driven tool requirements per resource and recipe, primitive tool bootstrap, tool durability and efficiency, clear missing-tool messages, and a developer-only testing bypass. Example tools: shovel for compacted soil, axe for trees, pickaxe for solid rock, saw for lumber, container for water. Exact requirements and progression to be approved.

#### Acceptance Criteria
- [ ] Appropriate harvesting and crafting tool requirements enforced after initial testing.
- [ ] Bare-hand activities and primitive tool bootstrap remain possible.
- [ ] Missing tools produce clear feedback without consuming resources.
- [ ] Proposed tool durability and efficiency rules are defined and tested.
- [ ] Proposed developer testing bypass is isolated from normal gameplay.

#### Resolution
- Fixed in build: Pending
- Date resolved: Pending
- Time resolved: Pending
- Retest result: Pending

### DIM-M1-007 — Cannot Place Structures on Constructed Floors

- Date reported: 2026-12-10
- Time reported: 20:56 EST (UTC-05:00; logging time)
- Build version: UNKNOWN
- Milestone: 1
- Testing phase: Alpha
- Reported by: Alpha tester
- Platform: UNKNOWN
- Device: UNKNOWN
- Severity: High (provisional)
- Status: OPEN

#### Description
A stone furnace cannot be placed on a wooden floor. Placement returns "Tile occupied". This potentially prevents furnishing houses and workshops.

#### Steps to Reproduce
1. Construct a wooden floor.
2. Attempt to place a stone furnace on that floor.
3. Observe placement rejection.

#### Expected Behavior
Compatible functional objects can be placed on constructed flooring without replacing it. Occupancy checks distinguish structural layers from object footprints.

#### Actual Behavior
Tester reports "Tile occupied" and furnace placement fails.

#### Screenshots / Evidence
Tester narrative; no screenshot supplied.

#### Developer Notes
Investigate whether occupancy is modeled as a single object per tile. Proposed separate terrain, foundation, floor, functional object, wall boundary and roof layers, with compatibility and structural dependency checks. Future fire safety and load rules should be explicit rather than blanket occupancy rejection. Verify save compatibility and migration before changing schema. Root cause and scope unverified.

#### Acceptance Criteria
- [ ] Compatible functional objects can be placed on floors, including a stone furnace on a wooden floor where permitted by explicit safety rules.
- [ ] Houses and workshops can be furnished.
- [ ] Incompatible objects cannot overlap.
- [ ] Layers can be inspected and removed subject to structural dependencies.
- [ ] Failed placement does not consume materials.
- [ ] Construction layers persist across saves and reloads.

#### Resolution
- Fixed in build: Pending
- Date resolved: Pending
- Time resolved: Pending
- Retest result: Pending

### DIM-M1-008 — Pinch-to-Zoom Camera Controls

- Date reported: 2026-12-10
- Time reported: 21:00 EST (UTC-05:00; logging time)
- Build version: UNKNOWN
- Milestone: 1
- Testing phase: Alpha
- Reported by: Alpha tester
- Platform: Touchscreen mobile (specific platform unverified)
- Device: UNKNOWN
- Severity: Medium (provisional)
- Status: OPEN
- Classification: Mobile controls / enhancement

#### Description
Tester requests two-finger pinch and spread gestures to zoom out and into the game world.

#### Steps to Reproduce
1. Open the game world on a touchscreen.
2. Attempt to pinch or spread two fingers to change camera zoom.

#### Expected Behavior
Pinch inward zooms out; spread outward zooms in, without triggering unrelated gameplay actions.

#### Actual Behavior
Tester requests the feature; current gesture behavior has not been independently verified.

#### Screenshots / Evidence
Tester narrative.

#### Developer Notes
Proposed world-camera zoom independent of HUD, bounded zoom range, gesture arbitration, pixel-art clarity and mobile rendering performance. Proposed PC mouse-wheel equivalent for cross-platform parity.

#### Acceptance Criteria
- [ ] Pinch zooms out and spread zooms in.
- [ ] Zoom is smooth, responsive and bounded.
- [ ] Gestures do not trigger unintended movement, gathering or construction.
- [ ] HUD and menus remain readable and independently scaled.
- [ ] Portrait and landscape orientations are supported.
- [ ] Proposed PC mouse-wheel zoom works.

#### Resolution
- Fixed in build: Pending
- Date resolved: Pending
- Time resolved: Pending
- Retest result: Pending
