# DIMENSIUS — FEATURES

**Developer:** Newport River Company  
**Initialized:** 2026-12-11  
**Current milestone:** 1  
**Testing phase:** Alpha

## Reporting rules

- Use the shared sequential DIM-M1 identifier sequence across FEATURES.md and BUGLOG.md; never reuse IDs.
- Record original date, time with UTC offset, and exact build (UNKNOWN if unverified).
- Track requested improvements separately from defects. Priority and target milestone are provisional until approved.
- Preserve original reports, acceptance criteria and implementation history.
- Status: OPEN, APPROVED, DEFERRED, IN PROGRESS, IMPLEMENTED, VERIFIED, CLOSED.
- Existing migrated reports retain original severity labels for historical traceability; these are not approved feature priorities.

## Feature index

| ID | Date | Time | Build | Summary | Original severity | Status |
|---|---|---|---|---|---|---|
| DIM-M1-001 | 2026-12-10 | 20:12 EST | UNKNOWN | Incomplete water physics and lakebed hydrology | High | OPEN |
| DIM-M1-003 | 2026-12-10 | 20:29 EST | UNKNOWN | Inventory weight measurement units | Low | OPEN |
| DIM-M1-006 | 2026-12-10 | 20:47 EST | UNKNOWN | Missing harvesting and crafting tool requirements | Medium | OPEN |
| DIM-M1-008 | 2026-12-10 | 21:00 EST | UNKNOWN | Pinch-to-zoom camera controls | Medium | OPEN |
| DIM-M1-009 | 2026-12-10 | 20:56 EST | UNKNOWN | Multilayer construction and structural architecture | TBD | OPEN |
| DIM-M1-010 | 2026-12-11 | 11:42 EST | UNKNOWN | Directional resource harvesting | TBD | OPEN |

## Feature report template

```markdown
### DIM-M1-XXX — Feature Title

- Date reported: YYYY-MM-DD
- Time reported: HH:MM (UTC offset)
- Build version: UNKNOWN
- Milestone reported: 1
- Target milestone: TBD
- Reported by:
- Platform / device:
- Priority: TBD
- Status: OPEN

#### Current Behavior

#### Requested Improvement

#### Rationale

#### Acceptance Criteria
- [ ]

#### Dependencies / Developer Notes

#### Implementation
- Implemented in build:
- Date / time:
- Verification result:
```

## Reported features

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

### DIM-M1-009 — Multilayer Construction and Structural Architecture

- Date reported: 2026-12-10 (original report DIM-M1-007)
- Time reported: 20:56 EST (UTC-05:00; original logging time)
- Extracted into feature register: 2026-12-11
- Build version: UNKNOWN
- Milestone reported: 1
- Target milestone: TBD
- Priority: TBD
- Status: OPEN
- Related defect: [DIM-M1-007](BUGLOG.md)

#### Current Behavior
The original furnace placement report suggests that floor and functional object occupancy may conflict. The underlying architecture is unverified.

#### Requested Improvement
Support independent compatible terrain, foundation, floor, functional object, wall boundary and roof layers. Define structural supports, load limits, material compatibility and fire hazards as explicit simulation rules.

#### Rationale
Enable residential, commercial and industrial construction without conflating flooring with furniture or equipment occupancy.

#### Acceptance Criteria
- [ ] Compatible construction layers coexist and can be independently inspected and removed subject to structural dependencies.
- [ ] Foundations and structural supports are modeled.
- [ ] Material compatibility, structural load limits and fire hazards have explicit rules.
- [ ] Invalid overlaps and placements are rejected without material loss.
- [ ] Layered construction persists across saves and reloads.

#### Dependencies / Developer Notes
Inspect existing occupancy schema and verify save compatibility and migration. Coordinate with DIM-M1-007; the immediate furnace placement defect need not wait for the full architecture. Detailed implementation scope and target milestone remain TBD.

#### Implementation
- Implemented in build: Pending
- Date / time: Pending
- Verification result: Pending

### DIM-M1-010 — Directional Resource Harvesting

- Date reported: 2026-12-11
- Time reported: 11:42 EST (UTC-05:00; logging time)
- Build version: UNKNOWN
- Milestone reported: 1
- Target milestone: TBD
- Priority: Medium (proposed)
- Status: OPEN
- Platform: Touchscreen web preview

#### Current Behavior
Tester reports needing to touch a resource block before harvesting. Screenshot shows character adjacent to a stone block while the interaction panel displays Water at tile 17,-21 and "Too far — move closer"; Dig button is visible.

#### Requested Improvement
Pressing Dig automatically targets and harvests the adjacent resource block in the character's facing direction, without preliminary touchscreen selection.

#### Rationale
Enable two-thumb movement and harvesting without repeated tile selection.

#### Acceptance Criteria
- [ ] Dig targets the adjacent block in the facing direction without preliminary selection.
- [ ] Changing facing direction updates the target.
- [ ] Stale distant selections do not override directional harvesting.
- [ ] Manual tile inspection remains available.
- [ ] Range, inventory capacity and future tool requirements remain enforced.
- [ ] One button press triggers one harvesting action.

#### Dependencies / Developer Notes
Verify existing targeting and facing logic; manual inspection behavior and target precedence are proposed design details. Screenshot supplied in alpha testing conversation (1000020441.jpg); not uploaded to repository.

#### Implementation
- Implemented in build: Pending
- Date / time: Pending
- Verification result: Pending
