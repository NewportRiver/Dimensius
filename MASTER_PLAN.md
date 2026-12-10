# DIMENSIUS — Unified Master Game Design & Development Plan v0.7

Developer: Newport River Company | December 10, 2026
Current development: Tesana.ai. Prospective engine: Godot 4.x; Unity and Unreal subject to evaluation. Android and PC; original 2D pixel art; persistent open-world socioeconomic civilization MMORPG; mobile-first, modular, simulation-driven.

Live a life. Discover a world. Build a civilization. Leave a legacy.

This consolidated textual baseline incorporates [GAME_DESIGN.md](GAME_DESIGN.md) and [expansion.md](expansion.md). Those historical documents remain intact and provide supporting detail. Where they conflict, the finite universe, sanctuary policies and unified roadmap below govern planning. No engine migration or real-money activation is authorized.

# Part I — Project foundation

## 1. Executive vision
One persistent digital civilization in a finite solar system modeled after ours. Citizens become farmers, entrepreneurs, investors, engineers, explorers, industrialists, scientists, political leaders, military personnel or civilization builders. Resources, transactions, property, businesses and technology form an interconnected economy. Begin on Earth-like Terra around Newport, NC; advance toward orbital and interplanetary civilization. Shared persistent identities, material accounting, ownership and economic infrastructure. Eventual eligible liquid wealth redemption requires financial backing, reserves, security and regulatory approval.

## 2. Inspirations
Minecraft: destructible resources; Stardew Valley: community and professions; Zelda: exploration; Monopoly: property; CASHFLOW: personal finance; Capitalism Lab: industry; Civilization: government and science; Risk: territorial strategy; The Sims: generations; EVE Online: persistent economy; PlanetSide 2: population management; DayZ: protected trading and transport risk; Rust: persistent construction and offline raiding; cryptocurrency: external settlement.

## 3. Pillars
Explore, Live, Harvest, Produce, Build, Prosper, Govern, Defend, Innovate, Recycle, Preserve, Endure. No universal victory condition.

## 4. Ten laws
1. Conservation of Matter: account for every physical resource throughout its lifecycle.
2. Conservation of Financial Claims: redeemable currency requires backing.
3. Persistence: modifications, ownership, history and economic activity persist.
4. Economic Valuation: utility, scarcity, production, demand and regional conditions determine value.
5. Transformation: technology and labor transform resources.
6. Ownership: legally owned assets have identifiable owners and transaction histories.
7. Protection: individuals and civilizations protect and maintain resources.
8. Interdependence: decisions influence households, businesses, communities, nations and the wider economy.
9. Discovery: reveal existing resources without creating redeemable currency or unlimited matter.
10. Accountability: transformations and financial transactions are mathematically traceable.

## 5. Development strategy
Tesana.ai builds the initial playable framework: movement, character creation, interactions, world generation, saves, interfaces, resource interactions and developer diagnostics. Independently verify reported features. Godot remains preferred future 2D candidate; evaluate alternatives only on measured benefits. Keep simulation, resources, coordinates, ownership and economic data portable. GitHub is official documentation and eventual source-control home. Preserve GAME_DESIGN.md and expansion.md.

# Part II — Universal world architecture

## 6. Finite solar system
Terra, Moon, Mars, Mercury, Venus, outer planets and moons, asteroids, orbital habitats, stations and interplanetary infrastructure. Interstellar expansion outside scope. Each body has defined dimensions, boundaries, material budgets and environmental characteristics. Procedural generation reveals allocated detail.

## 7. Terra
Earth reference: mean radius 6,371 km, diameter 12,742 km, surface 510 million km², land 149 million km², water 361 million km². Hybrid geographic/deterministic generation. Playable scale, movement and travel compression remain open; do not materialize every square meter.

## 8. Newport geographic prototype
Newport Township, Newport River, coastal waterways, forests, wetlands, agriculture, roads, nearby communities and maritime infrastructure. Investigate OpenStreetMap, USGS, NOAA, licensed land cover, QGIS and GDAL. Google Maps visual reference only where permitted; no unauthorized redistribution. Pipeline: select bounds; acquire licensed data; establish CRS; import elevation/water/roads/vegetation; classify terrain; convert to playable tiles; assign material definitions; apply original sprites; validate distances, continuity and accounting; export portable world data.

## 9. Scale
Graphics and physical scale separate. Candidate tile scales: 0.5 m interiors/construction; 1 m detailed terrain; 5 m settlements; 10 m regional terrain; 100 m strategic geography; 1 km planetary/macro representation. Proposals only; different representations may describe the same area.

## 10. Hierarchy
Solar system > celestial body > planetary geography > continents/oceans > nations/territories > regions > settlements > simulation cells > chunks > blocks/objects > material compositions. Aggregate distant regions; detail active surroundings. Shared chemical/atomic definitions rather than independent atom objects.

## 11. Geographic identity
Stable universe/body IDs, coordinates, elevation/depth, region/chunk/local tile references. Server reassignment must not change location identity. Record generation versions to preserve existing property.

# Part III — Area of operations

## 12. AO layers
Geographic (terrain), simulation (compute authority), political (jurisdiction), sanctuary (protection/community rules), economic (markets/tax/ownership). Independent boundaries; sanctuaries may span cells and markets may cross political jurisdictions.

## 13. Regional simulation
One universe distributed among authoritative workers managing movement, players, NPCs, environment, construction, extraction, inventory, combat and transport. Shared canonical identity, ownership, accounting and economy.

## 14. Handoff
Destination validates admission; source prepares authoritative state; verify identity/inventory; transactionally transfer authority; destination assumes responsibility; source relinquishes. Prevent duplicate characters/resources/claims, lost inventory, concurrent control and unauthorized changes. Deterministic recovery from interruptions.

## 15. Population management
Spatial partitioning, interest management, prioritized updates, dynamic cells, lower-frequency distant simulation, worker allocation, aggregation and admission queues. Server saturation cannot guarantee territorial immunity.

## 16. Capacity
Concentrated regional benchmark stages: 10, 50, 100, 250, 500, 1,000 concurrent players. Universe-wide 100,000+ is aspirational only. No unmeasured capacity claims. Planetary size also depends on density, travel, accessibility and costs.

# Part IV — Material universe

## 17. Records
Every physical block, structure and object corresponds to a logical record; untouched terrain implicit; modifications and significant assets persistent. Attributes: ID, material type, quantity, composition, purity, condition, coordinates, owner, origin, parents, market value, reference weight, renewability, environmental function, protection and history.

## 18. Finite budgets
Per-body geological, oceanic, atmospheric, biological, extracted, manufactured, infrastructure and waste reservoirs. Discovery reveals allocated resources. Reconcile across geographic levels.

## 19. Conservation
Input mass equals all accounted outputs within defined precision: products, byproducts, emissions, waste, dispersed and recoverable materials. Account for energy separately. Fixed-point quantities and validated recipes.

## 20. Transformation
Mining, forestry, farming, fishing, excavation, refining, manufacturing, construction, demolition, recycling and restoration. Recipes specify inputs, outputs, energy, labor, time, equipment, technology and waste.

## 21. Recycling
Agriculture: organic waste/nutrients; forestry: sawdust/bark/scraps; mining: tailings/minerals; construction: concrete/metal/glass/timber; electronics: metals/polymers/components; transport: parts/batteries/tires; municipal: household waste/wastewater; manufacturing: byproducts. Waste affects health, property, environment and costs. Technology improves recovery.

# Part V — Sanctuary and security network

## 22. Philosophy
Community, camaraderie, basic survival, diplomacy, peaceful commerce, shared infrastructure and services. Not beginner-only; players may remain indefinitely or leave at any level. Survival accessible; substantial expansion generally requires effort and risk.

## 23. Hierarchy
Community: shared farms/housing; municipal: services/security; state: infrastructure/trade; national: government/commercial facilities; international: neutral diplomacy/exchange; planetary: commerce/administration; orbital: spaceports/trade; solar system: neutral interplanetary trade/diplomacy. Not necessarily nested.

## 24. Shared resources
Community farms, government housing, water, food, crafting, protected warehouses, medical services, public transport, markets and employment. Conservation and replenishment apply; no unlimited free matter or risk-free wealth.

## 25. NPC security
Patrols, public safety, access control, rule enforcement, emergency response and protection of infrastructure/commerce. Eventually requires personnel, equipment, funding, maintenance and logistics.

## 26. Protection evolution
Early: absolute server-enforced protection from combat, theft and destructive raids. Intermediate: NPC security and funded defenses become relevant. Mature: protection conditional on treaties, politics, war, stability and defensive capability, including international/orbital sanctuaries. Recovery and continued participation must remain possible.

## 27. Commerce and transport
Protected markets enable safe exchange; goods leaving boundaries face theft, interception, environmental hazards, transport failures, conflict and piracy. Creates logistics, escort, insurance and warehousing demand.

# Part VI — Monetary and economic architecture

## 28. Genesis treasury
Simulated initial protected capital $100 USD equivalent; genesis $100, growth $0, settlement $0, total $100, redeemable liabilities $0. Genesis permanent; growth retains fees/nonredeemable contributions; settlement backs eligible withdrawals. Never double-count protected funds.

## 29. DIM
Provisional internal unit for commerce, wages, businesses, property, commodities, taxes, services, investment, transport and contracts. Eligible redeemable balances require corresponding reserves. Unsold asset valuations are not redeemable.

## 30. Settlement
USDC on Base (Ethereum-compatible) is a candidate, not approved. Conventional authoritative internal ledger; blockchain for eligible deposits, withdrawals and selected external settlement, not every gameplay operation. Isolated gateway, signing-key security, deposit verification, withdrawal authorization, replay protection, reconciliation, reserve monitoring, fraud detection, audit, emergency suspension and independent security review. Core game operates without blockchain.

## 31. Fees
Configurable fees transfer existing balances into growth reserve. Original illustrative closed system: 1,000 players, 0.5% fee, total $100,100, protected $10,600, settlement $89,500, fees $500. Buy-in/base cost/volume assumptions need clarification. No withdrawals, expenses or price changes. Internal trading does not increase external treasury; deposits or appreciation can.

## 32. Valuation
Genesis reference B_i = R_0 * Q_i W_i / sum_j(Q_j W_j), where R_0 is reference capital, Q quantity, W material weight. Defined genesis inventory only. Dynamic candidate V_i = Q_i P_i S_i D_i C_i L_i (quantity, price, scarcity, demand, condition, location). Labor, energy, technology, transport, tax, stability, population and environment may contribute. Calibrate; distinguish reference, market and redemption values.

## 33. Dimensius Exchange
Linked regional markets: raw/refined commodities, agriculture, manufactured goods, real estate, vehicles, businesses, services, transport contracts, IP and eligible financial instruments. Candidate order books, market/limit orders, history, price discovery and regional comparisons. Real-value financial instruments require legal review.

## 34. Regional economics
Micro: household income/expenses, business profit, property prices, wages, demand, inventory, costs, competition, savings. Macro: GDP, inflation, unemployment, population, interest, circulation, trade balance, tax, public spending, infrastructure investment. Regional differences reflect scarcity, supply/demand, transport, taxes, production and security.

## 35. Delivery
Buying does not teleport goods. Distinguish ownership, custody, location, delivery obligations and transport risk.

## 36. Six ledgers
Material (quantities), Transformation (production/recycling), Ownership (rights), Financial (currency/wages/liabilities), Treasury (external reserves/deposits/withdrawals), World Events (environment/history). Logical domains, not necessarily separate databases. Preserve consistency atomically across affected records.

# Part VII — Civilization

## 37. Personal life
Appearance, health, nutrition, energy, attributes, education, skills, employment, reputation, relationships, housing, marriage, descendants, aging, retirement, inheritance and succession. Character identity separate from account identity.

## 38. Property
Finances, crypto, business, real estate, investments, resources, vehicles, infrastructure, IP, liabilities, insurance and estate. Link underlying material, ownership and financial records.

## 39. Business
Sole proprietorship through interplanetary corporations. Procurement, production, inventory, staff, wages, accounting, transport, marketing, research, tax, security, waste, insurance and investment. Raw resources → extraction → refining → components → manufacturing → distribution → consumption → waste → recycling. Conservation throughout.

## 40. Logistics
Walking, animals, roads, rail, rivers, maritime shipping, aviation, orbital launch, spacecraft and interplanetary freight. Account for distance, capacity, time, energy, maintenance, costs and security.

## 41. Government
Household, tribe, township, city, state, nation, international, planetary and interplanetary jurisdictions. Family/property, collective resources, services, infrastructure, policy, legislation, defense, treaties and commerce. Authority earned through gameplay, not purchased directly with external crypto. Elections, citizenship, taxation, laws, treaties, sanctions and alliances.

## 42. Defense
Personal, family, property, technological, physical, equipment, training, community, municipal, military, national and emergency protection. War affects territory, resources, infrastructure, commerce and production.

## 43. Offline defense
Eligible assets outside protected sanctuaries may be vulnerable offline. Fortifications, NPC guards, automated security, surveillance, equipment, ammunition, energy and maintenance. Offline raids intended in eligible areas; protection periods, damage limits and recovery rules require balancing. Never grant access to external wallets or withdrawal credentials.

## 44. Technology
Primitive, agricultural, metallurgical, industrial, electrical, digital, advanced and space eras. Extensible progression; civilizations advance at different rates.

## 45. NPCs
Work, wages, consumption, ownership, business, family, relocation, voting, research and community development under same accounting rules. Tier 0 statistical; Tier 1 lightweight behavior; Tier 2 persistent individuals with goals/memory; Tier 3 advanced agents. Optional Hermes and Memorilla-Lite; no required external LLM.

# Part VIII — Technical architecture

## 46. Components
Client, authoritative workers, regional coordinator, geographic engine, material and transformation engines, character/NPC engines, ownership, markets/exchange, financial ledger, government/defense, persistent database, developer administration, isolated settlement gateway. Client presentation/input; server validates persistent changes.

## 47. Stack
Tesana.ai now; Godot 4.x/typed GDScript candidate; lightweight 2D compatibility rendering; QGIS/GDAL; compact chunks; SQLite/binary local storage; Python/FastAPI candidate; PostgreSQL candidate; WebSockets or suitable networking; fixed-point material quantities; integer double-entry finance; optional Hermes/Memorilla-Lite; GitHub; USDC/Base candidate. Profile costs, performance and security before selection.

## 48. Developer control
Region inspection, seeds, terrain editing, map imports, sprites/assets, materials, budgets, recipes, NPCs, sanctuaries, political boundaries, server populations, diagnostics, economic monitoring, reconciliation, recovery, profiling and admin audit. Separate development/production permissions. No silent matter, redeemable currency or ownership creation. Restrict debug operations to development or authorized audited maintenance.

## 49. Performance
30 FPS minimum, 60 preferred; 32×32 pixel graphics, 32×32 tile chunks; mobile memory below 1 GB where practical; incremental/asynchronous generation; crash recovery; offline simulated single-player; no core external AI dependency; benchmark-driven concurrency. Compact arrays, sparse modifications, shared definitions, batching and event-driven updates; no scene node per tile.

## 50. Repository
Proposed assets/, scenes/, scripts/, server/, data/, design/, tests/, tools/, docs/; README.md, GAME_DESIGN.md, expansion.md, MASTER_PLAN.md, ARCHITECTURE.md, ROADMAP.md, DEVELOPMENT_LOG.md, TEST_REPORT.md, KNOWN_ISSUES.md, CHANGELOG.md. Engine-specific structure after selection.

# Part IX — Unified roadmap
| Phase | Work | Exit gate |
|---|---|---|
| 00 | Foundation, documentation, standards, inventory, Tesana verification | Reproducible documented baseline |
| 01 | Core movement, interaction, UI, generation, saves, diagnostics | Stable Android/PC prototype |
| 02 | Material universe, IDs, recipes, budgets, conservation | No unexplained matter loss or creation |
| 03 | Terra coordinates, finite geography, imports, Newport, chunks | Consistent exploration, modification and reload |
| 04 | Simulated treasury, DIM, reserves, ownership, valuation | Balanced ledgers and reconciled liabilities |
| 05 | Newport sanctuary, individual life, housing, jobs, farms, docks, markets, warehouses, medical, NPC security | Functioning player/NPC economy |
| 06 | Industry, logistics, construction, waste and recycling | Complete chains without duplication or unsupported claims |
| 07 | Authoritative multiplayer, permissions, anti-cheat, recovery | Consistent shared world |
| 08 | Regional handoffs, partitioning, population, exchange, load tests | Consistent cross-region transfers |
| 09 | NPC society, families, inheritance, education, tax and services | Autonomous social/economic evolution |
| 10 | Governments, diplomacy, factions, conflict, offline defense, conditional sanctuaries | Persistent political/territorial changes integrate with ledgers |
| 11 | Regional/global civilization, nations, commerce, macro indicators, technology | Distinct economies in shared world |
| 12 | Testnet settlement, verification, withdrawal controls, reconciliation, fraud and security | Independent technical/legal/financial/security approval; explicit mainnet authorization |
| 13 | Advanced civilization, orbital infrastructure, extraterrestrial exploration, interplanetary transport and sanctuaries | Off-world conservation and accounting |

Phase numbers are planning identifiers, not completed work.

# Part X — UI
## 51. Original storyboard registry
- 1.0 — Main Menu
- 2.0 — World Creation
- 3.0 — Character Creation
- 4.0 — Newport Township
- 5.0 — NPC Interaction
- 6.0 — Employment
- 7.0 — Commerce
- 8.0 — Inventory
- 9.0 — Personal Finance
- 10.0 — Real Estate
- 11.0 — World Map / Fog of War
- 12.0 — Save / Load
- 13.0 — Business Management
- 14.0 — Character Profile
- 15.0 — Building Interiors
- 16.0 — Resource Gathering
- 17.0 — Construction
- 18.0 — In-Game Smartphone
- 19.0 — Settings
- 20.0 — Loading Screen
- 21.0 — Crafting and Material Transformation
- 22.0 — Research and Innovation
- 23.0 — Waste Management and Recycling
- 24.0 — Defense
- 25.0 — Politics and Government
- 26.0 — Property Portfolio
- 27.0 — Regional Economic Dashboard
- 28.0 — Global Economic Dashboard
- 29.0 — Cryptocurrency Wallet and Settlement
- 30.0 — Treasury and Reserve Transparency
- 31.0 — Manufacturing and Production Chains
- 32.0 — Transportation and Logistics
- 33.0 — Environmental Management
- 34.0 — Resource Market and Commodities
- 35.0 — Family and Generational Legacy
- 36.0 — Education and Professional Training

## 52. Proposed expansion interfaces
- 37.0 — Developer Management Console
- 38.0 — Geographic Terrain Editor
- 39.0 — Area of Operations Dashboard
- 40.0 — Regional Server Management
- 41.0 — Sanctuary Management
- 42.0 — Community Resource Management
- 43.0 — Dimensius Exchange
- 44.0 — Trade Routes and Cargo Management
- 45.0 — International Diplomacy
- 46.0 — Territorial Security
- 47.0 — Planetary Map
- 48.0 — Solar System Navigation
- 49.0 — Orbital Station Management
- 50.0 — Interplanetary Commerce
New identifiers require concept approval. Preserve pixel art, navy panels, gold borders, responsive layouts and branding.

# Part XI — Verification and governance
## 53. Original acceptance tests
- DIM-MAT-001: No unexplained material creation
- DIM-MAT-002: No unexplained material destruction
- DIM-MAT-003: Crafting inputs equal accounted outputs
- DIM-MAT-004: Recycling preserves accounting
- DIM-MAT-005: Reject duplication
- DIM-WLD-001: Identical seeds generate identical terrain
- DIM-WLD-002: Modifications persist
- DIM-WLD-003: Chunk loading cannot duplicate resources
- DIM-ECO-001: Ledger balanced
- DIM-ECO-002: Fees correctly allocated
- DIM-ECO-003: Reject unauthorized issuance
- DIM-ECO-004: Reject unsupported withdrawals
- DIM-ECO-005: Protected reserve segregated
- DIM-ECO-006: NPC transactions funded
- DIM-OWN-001: Ownership transfers consistent
- DIM-OWN-002: Concurrent sales cannot duplicate ownership
- DIM-SEC-001: Reject unauthorized transactions
- DIM-SEC-002: Reject replays
- DIM-PER-001: Saves preserve quantities
- DIM-PER-002: Interrupted transactions recover consistently
- DIM-MOB-001: Android benchmark completed

## 54. Expansion acceptance tests
- DIM-GEO-001: Stable geographic coordinates
- DIM-GEO-002: Imports preserve intended scale
- DIM-GEO-003: Exploration respects finite budgets
- DIM-AO-001: Political and server boundaries independent
- DIM-NET-001: Handoffs preserve character identity
- DIM-NET-002: No duplicate inventories during handoff
- DIM-NET-003: Interrupted handoffs recover
- DIM-NET-004: Stress tests report measured performance
- DIM-NET-005: Saturation cannot guarantee immunity
- DIM-SAN-001: Early protection server-enforced
- DIM-SAN-002: Protection follows jurisdiction
- DIM-SAN-003: Shared resources conserved
- DIM-SAN-004: Exit allowed at any level
- DIM-LOG-001: Settlement does not teleport goods
- DIM-LOG-002: Cargo location and custody traceable
- DIM-DEF-001: Offline defense follows persistent resource rules
- DIM-DEF-002: Raids cannot access external wallets
- DIM-ADM-001: Administrative changes permission-controlled
- DIM-ADM-002: Administrative actions auditable
- DIM-SPC-001: Interplanetary transfers preserve canonical accounting

## 55. Risks
Memory: chunks/implicit terrain; material complexity: recipes/aggregation; duplication: atomic authority; scale errors: coordinate validation; overload: partitioning/interest management; capacity exploitation: fair admission; cross-server inconsistencies: transactional handoff; infinite matter: finite budgets; inflation: stress tests; volatility: reserve policy; insolvency: reconciled liabilities; griefing: disclosure/permissions/recovery; sanctuary exploits: boundary rules; artificial volume: monitoring; AI cost: tiers; map licensing: verification/attribution; migration: portable modules; regulation: independent review; scope: incremental gates.

## 56. Agent rules
Inspect implementation before changes; preserve functionality/history; incremental verifiable changes; document decisions/issues; never bypass conservation/accounting; report only executed tests; protect credentials/signing keys; no unauthorized deployment; maintain approved requirements; stop at genuine technical, financial, security or authorization boundaries. Reports include features, tests, measurements, limitations, blockers and next actions.

# Part XII — Outstanding decisions
## 57. Registry
Tesana now; Godot candidate; Newport Township; Earth-derived Terra; finite solar system; Earth-scale physical reference; playable scale and travel compression undecided; fixed-point material precision; $100 initial protected capital; DIM provisional; USDC/Base candidates; fully backed eligible liquid balances; base cost undecided; configurable fees; starting era undecided; benchmark-driven capacity; early absolute sanctuary protection, mature conditional; offline raids in eligible territories; custody requires review; production infrastructure undecided.

## 58. Immediate direction
Continue basic Tesana framework; do not prematurely implement full multiplayer, politics or finance. Stabilize mechanics; independently verify initial build; establish persistent data structures; evaluate developer controls; preserve material/economic extensibility; research geographic conversion; prototype Newport; evaluate migration only when justified.

# Part XIII — Cross-platform compatibility

## 59. Supported platforms
Shared simulation architecture with platform-specific presentation and input. Android and iOS: touch, portrait and landscape. Windows, Linux and macOS: keyboard, mouse and controller. Web browser and PWA: gameplay without mandatory installation. Xbox, PlayStation and Nintendo: future candidates subject to certification and platform policies.

## 60. Unified cross-platform architecture
Android, iOS, desktop, web and future console clients use a unified versioned client protocol connected to authoritative game servers for identity, simulation and networking. Material, economy, ownership and world services maintain one persistent universe. Platform clients must not create separate economies, duplicate resources or conflicting ownership records.

## 61. Cross-progression
Players can begin on Android, continue on Windows, access businesses via browser, manage property on iPhone and return without losing progress. Character identity, inventory, property, finances, skills, relationships and location remain consistent. Concurrent sessions prevent character and inventory duplication. Authoritative online state takes precedence; offline simulated single-player saves must not introduce assets or financial claims into the online economy.

## 62. Adaptive interfaces and controls
Identical underlying gameplay rules with layouts adapted to screen size and input. Mobile touch controls and compact menus; desktop expanded interfaces and keyboard shortcuts. Support portrait and landscape, touchscreen, keyboard, mouse and game controllers, configurable bindings and accessibility options.

## 63. Platform priorities
| Priority | Platform | Stage |
|---|---|---|
| P0 | Android | Initial framework |
| P0 | Web browser | Initial framework |
| P0 | Windows | Initial framework |
| P1 | iOS | Compatibility expansion |
| P1 | Linux | Compatibility expansion |
| P1 | macOS | Compatibility expansion |
| P2 | Steam Deck | Controller optimization |
| P3 | Consoles | Future certification |

Integrate compatibility into existing phases: baseline platform inventory in Phase 00; responsive controls and device benchmarks in Phase 01; portable data and saves in Phases 02–04; authoritative cross-play and cross-progression in Phases 07–08; platform financial/distribution compliance in Phase 12. These are targets, not verified Tesana capabilities.

## 64. Cross-platform acceptance tests
| Test ID | Requirement |
|---|---|
| DIM-XPL-001 | Identical simulation rules across platforms |
| DIM-XPL-002 | Persistent character identity across devices |
| DIM-XPL-003 | Cross-platform multiplayer |
| DIM-XPL-004 | Cross-device save synchronization |
| DIM-XPL-005 | Concurrent session duplication prevention |
| DIM-XPL-006 | Responsive portrait and landscape layouts |
| DIM-XPL-007 | Touch, keyboard, mouse and controller support |
| DIM-XPL-008 | Consistent financial and ownership records |
| DIM-XPL-009 | Platform-specific performance benchmarks |
| DIM-XPL-010 | Recovery after device or network interruption |
| DIM-XPL-011 | Client and server version compatibility |
| DIM-XPL-012 | Platform-specific financial and distribution compliance |

## 65. Platform-independent development
Keep simulation independent of operating systems, rendering engines, hardware, inputs, storefronts and wallet providers. Platform adapters handle differences without changing fundamental laws. External cryptocurrency functionality may require restrictions on particular platforms due to storefront policies and financial regulations. No platform support or certification is claimed until tested and approved.

# Final assessment
One persistent material, geographic and economic simulation underpinning civilization gameplay. Finite solar system, Earth-derived Terra, stable geography, conserved resources, accountable transformations, interconnected economy, regional simulation, player civilization, sanctuaries, transport/security, technology, conditional protection and eventual regulated settlement.

Explore → Extract → Transform → Build → Own → Trade → Protect → Recycle → Repeat.

Every resource has an origin. Every transformation has a purpose. Every transaction has a history. Every civilization has a legacy.

DIMENSIUS — A Living Material Civilization
NEWPORT RIVER COMPANY — Open Research. Innovation. Imagination.

Documentation note: consolidated textual rendering of the approved chat draft, not a verbatim reproduction. Historical source documents retain supporting details; proposed scales, capacity, technology and settlement remain unvalidated. 10 laws, six ledgers, 14 phases, 50 interfaces and 53 acceptance requirements.
