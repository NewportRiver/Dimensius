# DIMENSIUS — BUGLOG

**Developer:** Newport River Company  
**Initialized:** 2026-12-10  
**Current milestone:** 1  
**Testing phase:** Alpha

## Reporting rules

- Assign sequential IDs per milestone across BUGLOG.md and FEATURES.md; never reuse IDs.
- Log defects here and requested improvements in [FEATURES.md](FEATURES.md).
- Record original reporting date, local time with UTC offset, and exact build version. Use UNKNOWN when unverified; never guess.
- Severity: Critical, High, Medium, Low.
- Status: OPEN, CONFIRMED, IN PROGRESS, FIXED, RETESTED, CLOSED, REOPENED.
- Preserve original reports and append resolution details. Close only after successful retesting.

## Bug index

| ID | Date | Time | Build | Summary | Severity | Status |
|---|---|---|---|---|---|---|

| DIM-M1-002 | 2026-12-10 | 20:25 EST | UNKNOWN | Topsoil lost when returned to terrain | High | OPEN |
| DIM-M1-004 | 2026-12-10 | 20:36 EST | UNKNOWN | Duplicate action notifications | Low | OPEN |
| DIM-M1-005 | 2026-12-10 | 20:43 EST | UNKNOWN | Wood crafting byproduct loss | High | OPEN |
| DIM-M1-007 | 2026-12-10 | 20:56 EST | UNKNOWN | Cannot place structures on constructed floors | High | OPEN |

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


## Reclassified reports — 2026-12-11

Original reports preserved in [FEATURES.md](FEATURES.md); no longer counted as open defects. Water hydrology is classified as an enhancement pending verification of original milestone requirements; any independently confirmed water defect should be logged separately.

- DIM-M1-001 — Incomplete Water Physics and Lakebed Hydrology
- DIM-M1-003 — Inventory Weight Measurement Units
- DIM-M1-006 — Missing Tool Requirements for Harvesting and Crafting
- DIM-M1-008 — Pinch-to-Zoom Camera Controls

## Reported bugs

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
