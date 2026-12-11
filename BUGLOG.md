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

