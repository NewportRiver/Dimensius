# Dimensius — Expansion Plan
**Newport River Company | Draft v0.1 | December 10, 2026**

> Planning document only. Gameplay implementation currently lives in Tesana. This document does not authorize changes to the running build or activation of real-money systems.

## Vision
Dimensius is one persistent, geographically grounded civilization simulation, beginning around Newport, North Carolina, on an Earth-scale Terra and eventually extending across a finite solar system. Players can survive, farm, build, own, trade, transport, govern, negotiate, and fight. All regions share persistent player identities and one authoritative economic and ownership reality.

## Design principles
1. One continuous universe; no separate economic universes for geographic servers.
2. Geography, compute partitions, political jurisdictions, sanctuary boundaries, and market jurisdictions are separate layers.
3. Physical goods occupy locations and require transport; payments can settle separately.
4. Resource budgets are finite and conserved through extraction, manufacturing, reuse, and waste accounting. Procedural generation reveals allocated matter rather than creating unlimited matter.
5. Safe areas support community and basic survival; economic opportunity and exposure generally increase outside them.
6. Any player can leave a sanctuary at any experience level, and any player may remain in one indefinitely.
7. Sanctuary invulnerability is an **initial gameplay safeguard**, not a permanent physical law. Mature security can depend on treaties, NPC forces, defenses, and politics.
8. The initial economy is simulated. Any real-money conversion requires separate technical, legal, and security review.

## Area of Operations (AO)
Each place has stable geographic coordinates and a layered set of attributes:
- **Physical geography:** terrain, water, climate, deposits, infrastructure.
- **Simulation authority:** regional server or worker; dynamically split or combine regions as load changes.
- **Political authority:** town, state, nation, alliance, international organization, or later planetary jurisdiction.
- **Sanctuary status:** protection policy, NPC enforcement, shared resources, and entry/exit rules.
- **Economy:** ownership, local markets, taxation, production, and transport.

Server boundaries must not determine political borders, economic isolation, or combat outcomes.

### Scale and initial region
Terra approximates Earth's radius (~6,371 km) and surface area (~510 million km²), but its surface is not materialized at one-meter resolution. Use stable coordinates, hierarchical level of detail, deterministic generation, and persistent player changes. Prototype detailed terrain around Newport and the Newport River using appropriately licensed geospatial data (e.g., USGS and OpenStreetMap); validate licensing and accuracy before distribution.

## Distributed simulation
Regional authoritative workers handle movement, local physics, NPCs, environment, construction, combat, and physical inventory. Shared services enforce identities, ownership, and a canonical ledger. Crossing regions requires transactional authority transfer, destination admission, and replay/duplication protection. Distant or inactive regions can run aggregated, low-frequency updates. Test 100, 250, 500, and 1,000 concurrent players as benchmarks, not promised capacities. Prevent player-slot saturation from becoming a military exploit.

## Sanctuary and trade network
Sanctuaries can be community/town, state/regional, national, international, planetary, orbital, or solar-system-wide facilities. They may provide shared farms, basic shelter, water, food, storage, public facilities, marketplaces, and neutral diplomacy. NPC security enforces local rules. They support sustainable basic survival, **not** infinite free production or guaranteed wealth. Enemies may negotiate and trade peacefully inside protected territory.

Trading inside a sanctuary can be secure while physically carrying purchased cargo outside exposes it to theft, interception, weather, or war. That supports freight, escorts, warehousing, insurance, and route planning. In the initial version, sanctuary combat/theft protections are absolute and server-enforced. In mature gameplay, designated government sanctuaries may become vulnerable under explicit political/military conditions; ensure player recovery and onboarding remain possible. Design boundary anti-exploits before enabling combat.

## Physical economy
Track deposits, extracted goods, refined inputs, manufactured products, installed infrastructure, inventories, and recoverable waste. Use aggregated material/energy models rather than simulating atoms. Ownership and monetary transfers use an auditable, authoritative double-entry ledger. Regional prices reflect scarcity, labor, taxes, transport, and security. Goods cannot teleport when money changes hands. Candidate future external settlement: USDC on Base, with a distinct internal DIM unit; neither is an approved launch decision. Game raids must never grant access to external wallets or withdrawal permissions.

## Land, production, and transport
Support persistent parcels, construction, farms, mines, factories, warehouses, roads, ports, vehicles, and eventually spacecraft. Assets have physical location, ownership, production requirements, maintenance, and appropriate jurisdiction rules. Expansion from roads and rivers to maritime, aviation, orbital, and interplanetary logistics follows actual technological development.

## Conflict, NPCs, and governance
Future factions and governments may establish laws, taxes, treaties, tariffs, protected zones, and territorial control. Offline raids are permitted in eligible areas; NPC guards, fortifications, automated defenses, ammunition, power, and maintenance continue to matter when owners disconnect. Use authoritative combat and audit logs to distinguish legitimate losses from software faults. Initial safe-zone protection is guaranteed for gameplay stability; later security is conditional, not magical. Do not implement full warfare or treaty politics before geographic, persistence, and ownership foundations work.

## Proposed expansion sequence
**M2 — Architecture and geography:** Audit the actual Tesana Milestone 1 build/source; define coordinates, AO identifiers, level-of-detail data, generation versions, persistence and migration tests; create Newport prototype.

**M3 — Community sanctuaries:** Boundaries, enforced noncombat protection, basic survival, shared farms, protected trading, elementary NPC security.

**M4 — Ownership and materials:** Parcels, structures, physical inventories, extraction/refining, conservation invariants, persistent changes.

**M5 — Regions and logistics:** Authoritative regional handoff, cargo movement, local market differences, sanctuary-to-frontier risk transitions.

**M6 — Canonical multiplayer economy:** Double-entry accounting, concurrent transaction validation, reconciliation, taxes/fees, anti-duplication; simulated money only.

**M7 — Scale and recovery:** Interest management, dynamic partitioning, low-frequency distant simulation, fault recovery, load tests and fairness checks.

**M8 — Factions and conflict:** Territorial ownership, automated defenses, offline raiding, supply chains, conflict audit, recovery rules.

**M9 — Government and diplomacy:** Jurisdictions, laws, treaties, international trade sanctuaries, conditional protection policies.

**M10 — Space expansion:** Orbital infrastructure, Moon, Mars, asteroids, interplanetary transport, orbital and solar-system sanctuaries, shared ledger continuity.

**M11 — Real-money readiness (separate gate):** Threat modeling, fraud prevention, custody/withdrawal controls, legal/regulatory assessment, economic stress tests, independent security review, explicit launch authorization.

Milestone numbers and ordering are proposals; dependencies may require reordering. No future feature is represented as already built.

## Engineering gates for Hermes
Before each milestone: inspect existing implementation; identify reused versus missing systems; propose the smallest compatible increment; define acceptance tests; protect save formats and player identity; keep core simulation independent of rendering engine; test authoritative state transitions and failure recovery; report actual measurements rather than assumed scale. Godot 4 is an option, not a forced migration from Tesana.

## Immediate next actions
1. Independently test Milestone 1, including mobile layout and save/reload.
2. Verify whether Tesana exports source, world data, and save schema; document the actual integration path.
3. Write an AO schema and regional-authority handoff contract before implementing distributed play.
4. Prototype one Newport sanctuary and nearby frontier using simulated currency.
5. Review and approve each expansion milestone before changing the playable game.

## Open design questions
- Exact terrain resolution and geospatial projection.
- How community shared resources replenish and are governed.
- Sanctuary boundary cooldowns and anti-exploit rules.
- How conditional sanctuary protection is announced and contested in mature gameplay.
- Server deployment model, population limits, and operating costs.
- Legal classification and risk controls for future real-money assets.

**Status:** Architecture proposal for discussion; not a completed implementation specification.
