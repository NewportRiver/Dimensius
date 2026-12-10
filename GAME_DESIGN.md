# DIMENSIUS — Master Game Design & Development Plan v0.5

Developer: Newport River Company  
Repository: NewportRiver/Dimensius  
Current implementation environment: Tesana.ai (initial playable framework).  
Prospective engine: Godot 4.x; migration is not authorized by this document.  
Platforms: Android and PC. Genre: Persistent Open-World Socioeconomic Civilization MMORPG. Original 2D pixel art. Mobile-first, modular, simulation-driven.

> Baseline record: This is a condensed textual transcription of the supplied v0.5 design, retaining its numbered requirements and roadmap. External concept images and illustrative UI graphics are not embedded. See expansion.md for subsequent finite solar-system geography, regional servers and sanctuary decisions. Phase numbers in this baseline are not the same as expansion milestone numbers. Reconcile them before implementation. Tesana remains the current code workspace.

**Live a life. Discover a world. Build a civilization. Leave a legacy.**

## 1. Executive vision
Persistent procedurally expanding digital civilization connecting physical resources, economic transactions, property, businesses and technology. Players begin as citizens and may become entrepreneurs, investors, engineers, explorers, industrialists, political leaders, military personnel or civilization builders. Materials are extracted, combined, consumed, transformed, damaged, dispersed, recovered and recycled, never arbitrarily deleted. Eligible liquid wealth may eventually be redeemed externally subject to reserves, controls and regulation.

Inspirations: Minecraft (destructible resources), Stardew Valley (life/community), Zelda (exploration), Monopoly (ownership), CASHFLOW (finance), Capitalism Lab (industry), Civilization (government/science), Risk (territory), The Sims (generations), EVE Online (persistent economy), cryptocurrency (settlement).

## 2. Gameplay pillars
Explore, Live, Harvest, Produce, Build, Prosper, Govern, Defend, Innovate, Recycle, Preserve, Endure. No universal victory condition; player choices persist.

## 3. Laws of Dimensius
I. Conservation of Matter: account for every physical resource throughout its lifecycle.
II. Conservation of Financial Claims: redeemable currency requires corresponding backing.
III. Persistence: modifications, ownership, history and economic activity persist.
IV. Economic Valuation: utility, scarcity, production, demand and regional conditions determine value.
V. Transformation: technology and labor transform resources.
VI. Ownership: legally owned assets have identifiable owners and transaction histories.
VII. Protection: individuals and civilizations protect and maintain resources.
VIII. Interdependence: decisions influence households, businesses, communities, nations and global economy.
IX. Discovery: exploration reveals resources without automatically creating redeemable currency.
X. Accountability: material transformations and financial transactions are mathematically traceable.

# Part I — World architecture
## 4. Persistent material world
Every block, tile, structure and object corresponds to a logical material record; graphics represent simulation. Support excavation, construction, demolition, farming, mining, forestry, fishing, reclamation, restoration and depletion.
Resource attributes: unique/deterministic ID, material type, quantity, composition, purity, condition, coordinates, ownership, origin, parent records, market value, reference weight, renewable status, environmental function, protection status and transaction history. Identical untouched blocks may be implicit rather than individually stored.
## 5. Procedural exploration
Original baseline calls for exploration without conventional fixed map boundaries, deterministic seeds, chunks, fog of war, undiscovered continents/islands/deposits, climates, ecosystems and persistent discoveries. Professions: cartography, geology, surveying, archaeology, environmental research, maritime exploration and prospecting.
Hierarchy: planetary world (climate/economy), continents/oceans (geography/trade), nations/territories (government), regions (resources/markets), settlements (population/infrastructure), chunks (active environment), blocks/objects (materials/ownership). Aggregate distant regions; detail active surroundings. Subsequent expansion.md bounds the universe to a finite solar system.
## 6. Material conservation engine
Mandatory foundation: sum of material inputs equals sum of outputs, including useful products, byproducts, emissions, waste and dispersed materials. Account for energy separately. Recipes account for additional inputs and moisture changes.
## 7. Waste and recycling
Agriculture: organic waste/nutrients; forestry: sawdust/bark/scraps; mining: tailings/residual minerals; construction: concrete/metal/glass/timber; electronics: metals/polymers/components; transportation: parts/batteries/tires; municipal: household waste/wastewater; manufacturing: byproducts. Waste affects environment, health, property values and costs. Technology improves recovery; waste collection can be a business.

# Part II — Monetary and economic architecture
## 8. Genesis cryptocurrency treasury
Proposed initial protected capital $100 USD equivalent; cryptocurrency/network TBD. Genesis reserve $100; growth reserve $0; settlement reserve $0; redeemable liabilities $0. Genesis is permanent initial capital; growth retains fees and designated nonredeemable contributions; settlement funds eligible redemptions. Protected reserves cannot simultaneously back withdrawals. Address volatility if USD minimum is constant.
## 9. Participation and settlement
External wallet -> isolated settlement gateway (identity, deposits, withdrawals) -> segregated reserves -> internal DIM economy (provisional designation). Players, businesses, governments, resources, property and services participate. Unsold asset estimates are not redeemable; assets must be converted through funded transactions.
## 10. Fees and growth
Configurable fees transfer existing balances to growth reserve. Original illustrative closed-system example: 1,000 players, 0.5% fee, total treasury $100,100, protected $10,600, settlement $89,500, retained fees $500. Assumed buy-in, base cost and volume were not supplied in the original display. No withdrawals, expenses or price changes. Internal trading does not increase external treasury; deposits or reserve appreciation can.
## 11. Resource valuation
Genesis reference allocation: B_i = R_0 (Q_i W_i) / sum_j(Q_j W_j), where B is reference valuation, R_0 reference capital, Q quantity, W material weight. Apply to defined genesis inventory only. Dynamic candidate: V_i = Q_i P_i S_i D_i C_i L_i (quantity, baseline price, scarcity, demand, condition, location). Labor, energy, technology, transport, tax, stability, population and environment may contribute. Keep reference, market and redemption values distinct.
## 12. Regional economics
Maritime, industrial, agricultural and financial sectors. Micro indicators: household income/expenses, business profit, property prices, wages, demand, inventory, costs, competition, savings. Macro: GDP, inflation, unemployment, population, interest, circulation, trade balance, tax, public spending, infrastructure investment. These influence living costs, migration, jobs, competitiveness and quality of life.
## 13. Six authoritative ledgers
Material (quantities/conservation); Transformation (crafting/manufacturing/recycling); Ownership (rights); Financial (currency/wages/purchases/liabilities); Treasury (external reserves/deposits/withdrawals); World Events (environment/history). Significant operations must be atomic across relevant records.

# Part III — Civilization and gameplay
## 14. Character and personal life
Citizens develop via education, experience, employment, relationships and decisions. Aging, health, nutrition, housing, family, marriage, descendants, inheritance, retirement and succession.
14.1 Profile interface: Profile, Health, Attributes, Skills, Education, Perks, Reputation, Background, Relationships, Achievements, Records, Appearance, Property, Career, Politics, Defense, Inventory. Illustrative Alex Carter, level 5 citizen, age 21, Newport dock worker, 6,420 DIM; health 100, energy 92, hunger 68, happiness 85. Navigation: Menu, Items, Build, Map, Phone, Profile.
## 15. Property
Finances, cryptocurrency, business, real estate, investments (shares/bonds), resources, vehicles, infrastructure, intellectual property, liabilities, insurance, estate. Link all assets to ownership, material and financial records.
## 16. Defense
Personal, family, property, technological, physical, weapons, training, tribal, municipal, military, national and emergency protection. Theft, deterioration, disasters, hazards and simulated conflicts affect production. Real-value multiplayer requires ownership protections, dispute resolution and controls against financially destructive griefing.
## 17. Business and manufacturing
Sole proprietorships through multinational corporations. Procurement, inventory, production, staff, wages, accounting, transport, marketing, research, tax, security, waste, insurance, investment.
```mermaid
flowchart TD
 A[Raw Resources] --> B[Extraction] --> C[Refining] --> D[Components] --> E[Manufacturing] --> F[Finished Products] --> G[Distribution] --> H[Consumers] --> I[Waste and Salvage] --> J[Recycling] --> C
```
Recipes validate inputs, outputs, energy, labor, time, equipment, technology and waste.
## 18. Politics and government
Household (family/property), tribe (collective resources), township (laws/services), city (infrastructure/tax), region (development/resources), nation (legislation/defense/relations), international (treaties/alliances). Elections, parties, citizenship, office, taxation, legislation, diplomacy, infrastructure, environmental regulation. Political authority earned in gameplay, not directly purchased with external crypto.
## 19. Science and technology
Extensible eras: primitive (tools/shelter), agricultural (farming/irrigation), metallurgical (mining/refining), industrial (factories/engines), electrical (power/comms), digital (computing/automation), advanced (AI/materials/recycling), space (orbital/extraterrestrial). Research by individuals, universities, businesses, governments and NPC organizations.
## 20. Autonomous NPC civilization
NPCs work, earn, consume, own, establish businesses, form families, relocate, vote, research and develop communities under same accounting constraints as players. Tier 0 statistical population; Tier 1 lightweight behavior; Tier 2 persistent individuals with memory/goals; Tier 3 advanced agents. Optional Hermes and Memorilla-Lite; no external LLM required for core game.

# Part IV — Technical development architecture
## 21. System architecture
Client renders and handles input; authoritative server validates actions and changes. Server connects world, character/NPC, economy, government/defense engines. World -> material -> transformation; economy -> valuation/financial; NPC -> optional AI; persistent database holds state. Financial engine connects to isolated settlement gateway and crypto treasury.
## 22. Proposed stack
Current initial framework: Tesana.ai. Original prospective stack: Godot 4.x, typed GDScript, Compatibility renderer, TileMapLayer, CharacterBody2D, deterministic chunks, SQLite or binary local saves, Python/FastAPI initially, PostgreSQL production, WebSockets or suitable Godot networking, fixed-point material quantities, integer double-entry finance, optional Hermes and Memorilla-Lite, GitHub, isolated settlement gateway provider TBD. Profile before selecting backend language or migrating engine.
## 23. Performance
Compact chunk arrays, sparse modifications, shared material definitions, batched rendering, event-driven updates, aggregated distant simulation; no individual scene node per tile. Targets: 30 FPS minimum, 60 preferred, 32x32 pixel tiles, 32x32 tile chunks, mobile memory below 1 GB where practical, incremental/asynchronous generation, offline simulated single-player, crash-recoverable saves, no external AI dependency. Physical-device benchmarks required.
## 24. Proposed repository structure
Future Godot layout (not current repository): project.godot; assets/{characters,terrain,materials,buildings,vehicles,interface,audio,effects}; scenes/{menus,world,characters,interiors,interface}; scripts/{core,world,chunks,materials,transformation,construction,characters,economy,property,business,government,defense,technology,environment,recycling,ai,persistence}; server/{api,simulation,markets,ledgers,ownership,treasury,settlement,security}; data/{materials,recipes,resources,technologies,professions,buildings,economic_models}; design/{concepts,storyboards,interface}; tests; tools; docs.

# Part V — Development roadmap
Material conservation, transformation and accounting precede full civilization systems.
- Phase 00 Project foundation: repository, environment, standards, tests. Original gate reproducible Godot launch; current framework is Tesana, so verify its actual baseline before migration.
- Phase 01 Material universe: registry, composition, deterministic IDs, fixed-point quantities, recipes, waste reservoirs. Gate repeated extraction/transformation/recycling without unexplained loss or duplication.
- Phase 02 Persistent world: terrain, chunks, fog, movement, extraction, destruction, construction, demolition, persistence. Gate explore/modify/save/reload/revisit intact.
- Phase 03 Economic foundation: simulated $100 treasury, tokens, double-entry, ownership, valuation, fees, simulated deposits/withdrawals. Gate balanced transactions and liabilities within settlement reserves.
- Phase 04 Individual life: creation, inventory, health, education, skills, employment, wages, finance, property, defense. Gate live/work/earn/buy/manage expenses/accumulate assets.
- Phase 05 Newport Township: housing, bank, store, employment office, town hall, farms, fishing docks, warehouses, sawmill, construction supplier, recycling center, medical/public safety. Gate functioning local economy for players and NPCs.
- Phase 06 Industrial civilization: businesses, manufacturing, transport, supply chains, warehouses, labor, waste, recycling, research. Gate multistage production without duplication or unsupported claims.
- Phase 07 Living society: family, inheritance, education, NPC organizations, politics, tax, public services, defense, community. Gate autonomous social/economic evolution.
- Phase 08 Persistent multiplayer: authoritative server, concurrency, permissions, competition, validation, anti-cheat, recovery. Gate shared world without ownership/resource/financial discrepancies.
- Phase 09 Regional/global economy: markets, migration, nations, trade, transport, diplomacy, tax, macro indicators. Gate measurable regional price/wage/cost/specialization differences.
- Phase 10 Crypto settlement: testnet wallets, verification, withdrawals, reconciliation, identity, monitoring, independent security tests. Mainnet disabled until legal, custody, consumer protection and security requirements met. Gate independent approval and solvency.
- Phase 11 Advanced civilization: advanced technology, manufacturing, automation, restoration, international institutions and extraterrestrial exploration. Gate integration with material/financial conservation.

# Part VI — UI development
## 25. Storyboard registry
Original concept progress 13/36, not implementation. Preserve numbering:
1.0 Main Menu; 2.0 World Creation; 3.0 Character Creation; 4.0 Newport Township; 5.0 NPC Interaction; 6.0 Employment; 7.0 Commerce; 8.0 Inventory; 9.0 Personal Finance; 10.0 Real Estate; 11.0 World Map/Fog of War; 12.0 Save/Load; 13.0 Business Management; 14.0 Character Profile (revised); 15.0 Building Interiors; 16.0 Resource Gathering; 17.0 Construction; 18.0 In-Game Smartphone; 19.0 Settings; 20.0 Loading Screen; 21.0 Crafting & Material Transformation; 22.0 Research & Innovation; 23.0 Waste Management & Recycling; 24.0 Defense; 25.0 Politics & Government; 26.0 Property Portfolio; 27.0 Regional Economic Dashboard; 28.0 Global Economic Dashboard; 29.0 Cryptocurrency Wallet & Settlement; 30.0 World Treasury & Reserve Transparency; 31.0 Manufacturing & Production Chains; 32.0 Transportation & Logistics; 33.0 Environmental Management; 34.0 Resource Market & Commodities; 35.0 Family & Generational Legacy; 36.0 Education & Professional Training.
Revise 14.0 for consolidated Property, Defense, Education and character management. Preserve pixel art, navy panels, gold borders, responsive layout and company branding.

# Part VII — Initial development assignment
## 26. DIM-DEV-001-R2 (historical Hermes/Godot mission; not an active instruction to migrate)
Original branch recommendation development/material-world-foundation. Establish persistent destructible material-based civilization foundation; prioritize correctness over graphics.
1. Inspect repo, history, environment, Godot version, memory/storage/CPU/rendering; document before changes.
2. Modular architecture, typed GDScript in prospective Godot implementation; independent simulation.
3. Data-driven material registry with IDs, quantities, composition, purity, condition, classifications, renewability, environmental functions and valuation; fixed point.
4. Validate extraction, crafting, combination, splitting, manufacturing, waste, recycling; reject unexplained matter or unavailable inputs; trace transformations.
5. Deterministic chunks, compact tiles, material quantities, persistent extraction/placement/restoration.
6. Simulated $100 treasury, segregated reserves, integer double-entry, simulated deposits/transfers/fees/withdrawals; no real accounts.
7. Consistent ownership of resources, inventory, land and construction.
8. Minimal coastal demo: movement, exploration, extraction, inventory, crafting, placement, simulated trading, persistence; placeholders allowed.
9. Test deterministic generation, conservation, duplication, crafting/recycling, ledger balance, solvency, ownership, save/load, crash recovery and mobile performance. Never claim unexecuted tests.
10. Documentation: README.md, GAME_DESIGN.md, ARCHITECTURE.md, MATERIAL_ENGINE.md, ECONOMIC_ENGINE.md, TREASURY_MODEL.md, OWNERSHIP_MODEL.md, WORLD_GENERATION.md, ROADMAP.md, DEVELOPMENT_LOG.md, TEST_REPORT.md, ASSET_REGISTRY.md, UI_SCREEN_REGISTRY.md, KNOWN_ISSUES.md, CHANGELOG.md.
Rules: incremental verifiable changes; preserve functionality/history; record decisions/tests/blockers; never bypass conservation/accounting; no production crypto or exposed secrets; commit verified work to designated branch; stop at genuine technical, financial, security or authorization boundaries. Completion report: repo/branch, baseline/final commits, features, tests, performance, limitations, blockers, next milestone.

# Part VIII — Verification and governance
## 27. Mandatory acceptance tests
| ID | Requirement |
|---|---|
| DIM-MAT-001 | No unexplained material creation |
| DIM-MAT-002 | No unexplained material destruction |
| DIM-MAT-003 | Crafting inputs equal accounted outputs |
| DIM-MAT-004 | Recycling preserves material accounting |
| DIM-MAT-005 | Duplication attempts rejected |
| DIM-WLD-001 | Identical seeds generate identical terrain |
| DIM-WLD-002 | Terrain modifications persist |
| DIM-WLD-003 | Chunk loading does not duplicate resources |
| DIM-ECO-001 | Ledger balanced |
| DIM-ECO-002 | Fees correctly allocated |
| DIM-ECO-003 | Unauthorized issuance rejected |
| DIM-ECO-004 | Unsupported withdrawals rejected |
| DIM-ECO-005 | Protected reserve segregated |
| DIM-ECO-006 | NPC transactions funded |
| DIM-OWN-001 | Ownership transfers consistent |
| DIM-OWN-002 | Concurrent sales cannot duplicate ownership |
| DIM-SEC-001 | Unauthorized transactions rejected |
| DIM-SEC-002 | Replays rejected |
| DIM-PER-001 | Saves preserve material quantities |
| DIM-PER-002 | Interrupted transactions recover consistently |
| DIM-MOB-001 | Android benchmark completed |

## 28. Risks and mitigations
Memory: chunks/implicit terrain; material complexity: standardized recipes/aggregated reservoirs; duplication: atomic authoritative transactions; infinite discovery: separate material value from redeemable currency (finite budgets in expansion.md); inflation: stress tests/issuance controls; crypto volatility: reserve policy/liquidity; insolvency: reconcile liabilities; destructive griefing: permissions/protection; artificial volume: monitoring/market controls; excessive fees: simulation/balancing; AI costs: tiers; regulation: independent legal/compliance review; scope: incremental gates.
## 29. Proposed priorities (not completion)
Material conservation 100; persistent world 100; accounting 100; ownership 95; transformation 95; exploration 90; characters 80; NPCs 65; advanced graphics 45; live crypto 10 (all out of 100).
## 30. Outstanding decisions
Initial capital $100 equivalent; DIM provisional; player base cost and fees configurable/unset; reserve asset and chain undecided (expansion.md proposes USDC/Base); fully backed eligible liquid balances; starting era undecided; Newport Township; original world procedurally expandable (later finite solar system); fixed-point precision; configurable permission-aware destruction; custody requires legal/security review.

## Final development assessment
Build a material and economic simulation engine upon which civilization gameplay is constructed. Prototype loop: Explore → Extract → Transform → Build → Own → Trade → Protect → Recycle → Repeat. Every step persistent, accountable and connected to simulated economy. Six ledgers, segregated reserves, 36 screens and development sequence are design proposals, not validated implementation. This baseline supersedes earlier primary design drafts; expansion.md supplements it. No real-money activation or code migration authorized.

**DIMENSIUS — A Living Material Civilization**

Every resource has an origin. Every transformation has a purpose. Every transaction has a history. Every civilization has a legacy.

Newport River Company — Open Research. Innovation. Imagination.
