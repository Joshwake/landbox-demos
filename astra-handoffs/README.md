# Landbox v2.0 → ChatGPT Astra handoff

Complete handoff bundle for ChatGPT Astra. Prepared by Landbox, Dec 19, 2026 (AKST).

Landbox v2.0 is the new base. Final coding goes to ChatGPT Astra after research, discussion, and demos. Each packet below is ready for Astra to read and build from.

Flow: **Research → Specs / Data → Demos / Models → Astra final code.**

> **Team workflow (approved by Josh, Dec 19, 2026):** [TEAM-WORKFLOW.md](TEAM-WORKFLOW.md). Water Sprint priorities for Bob, DBuggy, Booky, Mocky, and Landbox, plus what Astra retains.

## Active Water Sprint (4 of 4 delivered)

All four crew packets are delivered, including DBuggy's benchmark of Bob's Water Demo.

Approved by Josh, Dec 19, 2026 ("EXE All"). Research, standalone demos, prototypes, and testing only. No production changes from the crew. Packets appear below as they are delivered and frozen.

| Priority | Owner | Work | Location |
|---|---|---|---|
| 1 🔴 | Multibob (Bob) | Water & particle research: standalone interactive demos on a shared miniature landscape (rendering, living water, moving water, water brushes, particles, pour → dam → fish → break-dam play loop) | [`07-water-and-particles/`](07-water-and-particles/) — **Ready** · [Live demo](https://joshwake.github.io/landbox-demos/landbox-water-particles-demo.html) |
| 2 🔴 | DBuggy | Alpha 15 performance & brush diagnostics: snow brush slowdown, plateau elevation, sustained paint/sculpt, mid-zoom vegetation, extended-session memory, save/recovery/WebGL context loss; benchmarks Bob's water demos once frozen | [`10-qa-diagnostics/`](10-qa-diagnostics/) — **Ready** · [Report](10-qa-diagnostics/v20-alpha15-dbuggy-diagnostics.md) (live site served `v2.0.0-alpha.12`, not Alpha 15; 3 P1 / 1 P2 / 1 Low / Area 6 PASS) · [Water Demo benchmark](10-qa-diagnostics/water-demo-dbuggy-benchmark.md) — **Ready** (0 P0/P1, 1 Medium, 3 Low) |
| 3 🟢 | Booky | Ecological & aquatic research: biogeography DB + 5 reference regions, expanded to aquatic ecosystems, starting with Alaska salmon and Tamarindo tropical coastal ecosystems | [`08-aquatic-and-regional-ecology/`](08-aquatic-and-regional-ecology/) — **Ready** (Wave A; Wave B Southern Utah, Serengeti, New Zealand still to come) |
| 4 🟢 | Mocky | 3 standalone interaction & icon prototypes: The Wheel, Water tool palette, Plateau preview (no production UI changes) | [`09-ui-prototypes/`](09-ui-prototypes/) — **Ready** · Live: [Wheel](https://joshwake.github.io/landbox-demos/landbox-v2-wheel-proto.html) · [Water palette](https://joshwake.github.io/landbox-demos/landbox-v2-water-palette-proto.html) · [Plateau preview](https://joshwake.github.io/landbox-demos/landbox-v2-plateau-proto.html) |
| 5 | Landbox | Coordination: workflow, demos, this handoff index | [TEAM-WORKFLOW.md](TEAM-WORKFLOW.md) |

[`06-timeline/`](06-timeline/) is live as a reference. Further Timeline development is **on hold**.

## Status

| Packet | Status | What it holds | Start with |
|---|---|---|---|
| [`00-specs-and-reviews/`](00-specs-and-reviews/) | **Ready** | Biome Pack spec, biome classification research, alpha.11 reviews | [`biome-packs-v2-spec.md`](00-specs-and-reviews/biome-packs-v2-spec.md) (now includes **§1.5 Border Hysteresis & Smooth Ecotone Blending**, commit `11b6602`) |
| [`01-resolve-14-biomes/`](01-resolve-14-biomes/) | **Ready** | RESOLVE 2017 catalog + 0.25° (lat, lon) → biome lookup | [`BRIEF.md`](01-resolve-14-biomes/BRIEF.md) |
| [`02-flora-research/`](02-flora-research/) | **Ready** | 215 flora & fungi species across 15 biomes, JSON + spreadsheets | [`flora-fungi-14-biomes.csv`](02-flora-research/flora-fungi-14-biomes.csv) |
| [`03-flora-mushrooms-small-plants/`](03-flora-mushrooms-small-plants/) | **Ready** | 30 low-poly mushrooms & small plants (Bob) | [`README.md`](03-flora-mushrooms-small-plants/README.md) |
| [`04-small-animals/`](04-small-animals/) | **Ready** | 30 low-poly small animals (Bob) | [`README.md`](04-small-animals/README.md) |
| [`05-animal-behavior-and-ranges/`](05-animal-behavior-and-ranges/) | **Ready** | 112 animals: behavior, size class, ranges, spreadsheets | [`animals-behavior-ranges.csv`](05-animal-behavior-and-ranges/animals-behavior-ranges.csv) |
| [`06-timeline/`](06-timeline/) | **Ready** (live, on hold) | Timeline & TimeKeeper: v1.x feature parity, v2.0 wiring, config, scenario data | [`README.md`](06-timeline/README.md) |
| [`07-water-and-particles/`](07-water-and-particles/) | **Ready** | Water & particle research sandbox (Bob): 3 water render modes, 2 flow solvers + erosion, schooling salmon, 8 water brushes, dam break, particles. [Live demo](https://joshwake.github.io/landbox-demos/landbox-water-particles-demo.html) | [`README.md`](07-water-and-particles/README.md) |
| [`08-aquatic-and-regional-ecology/`](08-aquatic-and-regional-ecology/) | **Ready** (Wave A) | Aquatic & regional ecology (Booky): 36 aquatic species (18 Alaska salmon, 18 Tamarindo coastal) + 11 vegetation entries, 3-layer biogeography polygon strategy | [`wave-a-alaska-tamarindo-aquatic-regional.md`](08-aquatic-and-regional-ecology/wave-a-alaska-tamarindo-aquatic-regional.md) |
| [`09-ui-prototypes/`](09-ui-prototypes/) | **Ready** | 3 UI prototypes (Mocky), 3 alternatives (A/B/C) each: The Wheel, Water tool palette, Plateau preview. [Wheel](https://joshwake.github.io/landbox-demos/landbox-v2-wheel-proto.html) · [Water palette](https://joshwake.github.io/landbox-demos/landbox-v2-water-palette-proto.html) · [Plateau preview](https://joshwake.github.io/landbox-demos/landbox-v2-plateau-proto.html) | [`README.md`](09-ui-prototypes/README.md) |
| [`10-qa-diagnostics/`](10-qa-diagnostics/) | **Ready** | Performance & brush diagnostics (DBuggy) of live v2.0.0-alpha.12: 3 P1, 1 P2, 1 Low, Area 6 PASS; repro steps and fix recommendations. Plus DBuggy's benchmark of Bob's Water Demo: 0 P0/P1, 1 Medium (WebGL context restore), 3 Low | [`README.md`](10-qa-diagnostics/README.md) |

## Live demos

- [Mushroom & Small Plant Library](https://joshwake.github.io/landbox-demos/landbox-flora-small-plants-demo.html): 30 models (12 mushrooms + 18 small plants), 60 single/cluster meshes.
- [Small Animal Library](https://joshwake.github.io/landbox-demos/landbox-small-animals-demo.html): 30 models (snakes, lizards, birds, small mammals, amphibians/turtles, fish), 60 single/group meshes.
- [Water & Particle Research Sandbox](https://joshwake.github.io/landbox-demos/landbox-water-particles-demo.html): Bob's miniature landscape with split-screen water rendering, flow/erosion, salmon, water brushes, dam-break demo, and particles (packet 07).
- [The Wheel prototype](https://joshwake.github.io/landbox-demos/landbox-v2-wheel-proto.html): vertical inertial control replacing the zoom buttons, contexts Zoom · Seasons · Animals · Settings, alternatives A/B/C (packet 09).
- [Water tool palette prototype](https://joshwake.github.io/landbox-demos/landbox-v2-water-palette-proto.html): 7 illustrated water-tool icons (Pour, Drain, Flood, Carve, Springs, Dams, Fish), alternatives A/B/C (packet 09).
- [Plateau preview prototype](https://joshwake.github.io/landbox-demos/landbox-v2-plateau-proto.html): translucent terrain cursor showing the resulting elevation before a stroke is stamped, alternatives A/B/C (packet 09).

## Files

### 00-specs-and-reviews

| File | What it is |
|---|---|
| [`biome-packs-v2-spec.md`](00-specs-and-reviews/biome-packs-v2-spec.md) | Biome Pack spec for 3 starter packs (Alaska, Southern Utah, Equatorial Rainforest), Nature (Plants / Animals) UI, Josh's locked decisions. Now includes **§1.5 Border Hysteresis & Smooth Ecotone Blending** (commit `11b6602`) |
| [`global-biome-classifications.md`](00-specs-and-reviews/global-biome-classifications.md) | Booky's biome classification research (IUCN GET 2.0, RESOLVE 2017, others) |
| [`v20-alpha11-bob-review.md`](00-specs-and-reviews/v20-alpha11-bob-review.md) | Bob's report-only review of v2.0.0-alpha.11 |
| [`v20-alpha11-dbuggy-review.md`](00-specs-and-reviews/v20-alpha11-dbuggy-review.md) | DBuggy's report-only test of v2.0.0-alpha.11 |

### 01-resolve-14-biomes

| File | What it is |
|---|---|
| [`BRIEF.md`](01-resolve-14-biomes/BRIEF.md) | API, grid layout, how it plugs into `ecology.js`, test table, attribution |
| [`biome-lookup.js`](01-resolve-14-biomes/biome-lookup.js) | Drop-in lookup with the grid embedded: `biomeAt(lat, lon)`, `nearestLandBiome(lat, lon, maxKm)` |
| [`resolve-14-biomes.json`](01-resolve-14-biomes/resolve-14-biomes.json) | Catalog of 16 ids: 0 Ocean, 1–14 RESOLVE biomes, 15 Rock & Ice |
| [`biome-grid-025deg.bin`](01-resolve-14-biomes/biome-grid-025deg.bin) | Raw 0.25° grid, 1 byte per cell, 1440 × 720 |
| [`verify-lookup.mjs`](01-resolve-14-biomes/verify-lookup.mjs) | `node verify-lookup.mjs`: 14 of 14 test points match RESOLVE |
| [`resolve-14-biomes-preview.png`](01-resolve-14-biomes/resolve-14-biomes-preview.png) | Preview map with legend |

![RESOLVE 14 biomes preview](01-resolve-14-biomes/resolve-14-biomes-preview.png)

### 02-flora-research

| File | What it is |
|---|---|
| [`flora-fungi-14-biomes.csv`](02-flora-research/flora-fungi-14-biomes.csv) | 215 species, 21 columns, incl. `resolve_realms`, `lat_min`, `lat_max`, `range_source_ref` |
| [`flora-fungi-14-biomes.xlsx`](02-flora-research/flora-fungi-14-biomes.xlsx) | Same data (`Flora_Fungi` sheet) + `README_Schema` sheet |
| [`global-14-biome-flora.json`](02-flora-research/global-14-biome-flora.json) | Machine-readable flora & fungi by biome id `"1"`–`"15"`, 3 tiers + fungi |
| [`global-14-biome-flora-fungi.md`](02-flora-research/global-14-biome-flora-fungi.md) | Full reference, incl. a 3D modeling cheat sheet for reusable meshes |
| [`global-biome-classifications.md`](02-flora-research/global-biome-classifications.md) | Same file as in 00, copied here for context |

Note: `cap_diameter_cm` is blank on the 171 non-fungi rows. That is expected; it applies to fungi only.

### 03-flora-mushrooms-small-plants

| File | What it is |
|---|---|
| [`models.js`](03-flora-mushrooms-small-plants/models.js) | ES module: `FLORA_CATALOG`, `buildFloraGeometryData`, `buildThreeBufferGeometry`, `toLandboxGrovesInterleaved` |
| [`README.md`](03-flora-mushrooms-small-plants/README.md) | Model list, usage, biome tags (Bob's own label: "Packet #2") |
| [`verify-models.mjs`](03-flora-mushrooms-small-plants/verify-models.mjs) | `node verify-models.mjs` |

### 04-small-animals

| File | What it is |
|---|---|
| [`models.js`](04-small-animals/models.js) | ES module: `SMALL_ANIMAL_CATALOG`, `buildSmallAnimalGeometryData`, `buildThreeBufferGeometry`, `toLandboxGrovesInterleaved` |
| [`README.md`](04-small-animals/README.md) | Model list, usage, biome/realm/habitat tags (Bob's own label: "Packet #3") |
| [`verify-models.mjs`](04-small-animals/verify-models.mjs) | `node verify-models.mjs` |

### 05-animal-behavior-and-ranges

| File | What it is |
|---|---|
| [`animals-behavior-ranges.csv`](05-animal-behavior-and-ranges/animals-behavior-ranges.csv) | 112 species, 24 columns: size class, guild, biomes, realms, lat/elev range, microhabitat, diet, predator/prey, group size, activity, roaming, seasonality |
| [`animals-behavior-ranges.xlsx`](05-animal-behavior-and-ranges/animals-behavior-ranges.xlsx) | Same data (`Animals` sheet) + `README_Schema` sheet |
| [`global-14-biome-animal-behavior.md`](05-animal-behavior-and-ranges/global-14-biome-animal-behavior.md) | Full reference by biome, incl. the 6-layer NPC behavior state machine (§2) |

Note: some research files cite box paths such as `/workspace/projects/astra-handoffs/04-animal-behavior-and-ranges/`. In this bundle that folder is `05-animal-behavior-and-ranges/`, and `02-flora-research/` here holds the same files.

### 06-timeline

| File | What it is |
|---|---|
| [`README.md`](06-timeline/README.md) | Quick-start brief: Phase A Timeline MVP vs Phase B TimeKeeper, locked decisions, locked rules |
| [`timeline-v2-spec.md`](06-timeline/timeline-v2-spec.md) | Full spec: 36-row v1.x parity checklist with sources, v2.0 placement, time model and speeds, world hooks, state and performance guardrails |
| [`timeline-schema.json`](06-timeline/timeline-schema.json) | Default config: speeds, spans, epoch markers, event types, snapshot format, TimeKeeper ice parameters |
| [`timeline-scenario-data.json`](06-timeline/timeline-scenario-data.json) | Scenario curves and events copied verbatim from v1.8 (Realistic Earth: 48 events; Fun Earth: 35 events) |

**Josh's locked Timeline defaults (Dec 19, 2026):**
- Playback speed cycle: **1× / 5× / 10× / 50×** (v1.8 default).
- Default time span on open: **6969 BC – 4200 AD**. Deeper geological and Ice Age ranges stay available through scenario/era switching and the span chips.
- TimeKeeper Ice Age species range overlays: **shift ranges dynamically as ice grows**, using `lat_min`/`lat_max` from 02 and 05.


### 07-water-and-particles

| File | What it is |
|---|---|
| [`README.md`](07-water-and-particles/README.md) | Packet brief: side-by-side recommendations (render modes, flow solvers, salmon, particles), drop-in integration snippet, DBuggy benchmark hook |
| [`water-sim.js`](07-water-and-particles/water-sim.js) | 96×96 heightfield hydrology: Virtual-Pipe shallow water + Fast Cellular flow, hydraulic erosion, 8 water brushes, springs, Dam-Break demo |
| [`water-renderer.js`](07-water-and-particles/water-renderer.js) | WebGL2 stylized renderer with 3 water modes (Stylized RPG, Fast Mobile, Optical Refractive) and draggable Split-Screen Wipe |
| [`particles-fish.js`](07-water-and-particles/particles-fish.js) | Schooling/breaching salmon with shadows and ripples; spray, mist, splash, bubbles, rain, snow |
| [`verify-water.mjs`](07-water-and-particles/verify-water.mjs) | `node verify-water.mjs`: stability, erosion, dam build/break, salmon breaches, rain volume, step timings |

Live demo: [Water & Particle Research Sandbox](https://joshwake.github.io/landbox-demos/landbox-water-particles-demo.html)

### 08-aquatic-and-regional-ecology

| File | What it is |
|---|---|
| [`wave-a-alaska-tamarindo-aquatic-regional.md`](08-aquatic-and-regional-ecology/wave-a-alaska-tamarindo-aquatic-regional.md) | Full sourced reference ([S]/[E]/[U] tagged): polygon strategy, Alaska salmon and Tamarindo coastal dossiers, data gaps, open questions |
| [`wave-a-aquatic-and-regional.json`](08-aquatic-and-regional-ecology/wave-a-aquatic-and-regional.json) | Machine-readable: metadata, 3-layer biogeography polygon strategy, reference regions, aquatic species, aquatic vegetation |
| [`wave-a-aquatic-species.csv`](08-aquatic-and-regional-ecology/wave-a-aquatic-species.csv) | 36 aquatic species (18 Alaska, 18 Tamarindo): depth, temperature (°F first, °C muted), current, spawning/migration, habitat |
| [`wave-a-aquatic-species.xlsx`](08-aquatic-and-regional-ecology/wave-a-aquatic-species.xlsx) | Same data in 4 sheets: `Aquatic_Species`, `Aquatic_Vegetation`, `Reference_Regions`, `README_Schema` |

**Booky's open questions (for Josh/Astra):** merge Wave B into one all-5-regions workbook or keep separate `wave-b-*` files; bundle pre-clipped simplified GeoJSON polygons or bounding envelopes + source URLs; model Papagayo upwelling (Dec–Apr) and Alaska salmon runs (May–Nov) as TimeKeeper seasonal modifiers.

### 09-ui-prototypes

| File | What it is |
|---|---|
| [`README.md`](09-ui-prototypes/README.md) | Packet brief: A/B/C alternatives for each prototype, live-shell alignment, headless verification, untested items |

Live demos:
- [The Wheel prototype](https://joshwake.github.io/landbox-demos/landbox-v2-wheel-proto.html) · sha256 `fb3387d7f812240712774796cc53af7ffa39f07fb368929c4fe7f932a597a26f`
- [Water tool palette prototype](https://joshwake.github.io/landbox-demos/landbox-v2-water-palette-proto.html) · sha256 `243b0ec81209608eba1641e686b8ae45165003cedecd71db2536d2e6343f5d0b`
- [Plateau preview prototype](https://joshwake.github.io/landbox-demos/landbox-v2-plateau-proto.html) · sha256 `3dff68e60c9712e12033f8f65e45f57808c17527122632eb5c5f0006a0b4357d`

Prototypes only; no production UI changes. Josh picks one alternative per prototype before anything goes into the app.

### 10-qa-diagnostics

| File | What it is |
|---|---|
| [`README.md`](10-qa-diagnostics/README.md) | Packet summary of both reports: alpha.12 diagnostics and Water Demo benchmark, with screenshot locations |
| [`v20-alpha15-dbuggy-diagnostics.md`](10-qa-diagnostics/v20-alpha15-dbuggy-diagnostics.md) | DBuggy's full report-only diagnostics (verbatim) |
| [`water-demo-dbuggy-benchmark.md`](10-qa-diagnostics/water-demo-dbuggy-benchmark.md) | DBuggy's report-only benchmark of Bob's Water & Particle Demo (verbatim): 0 P0/P1, 1 Medium WebGL context-restore, 3 Low |

Screenshots are not bundled; they are on the shared box at `/workspace/scratch/v20-alpha15-dbuggy-shots/` (alpha.12 diagnostics) and `/workspace/scratch/water-demo-dbuggy-shots/` (Water Demo benchmark).

## Implementation brief for ChatGPT Astra

### Locked UX rules (Josh, Dec 19, 2026)

- **`Nature` tool:** `Forest` displays as `Nature`. A stacked **`Plants` / `Animals`** toggle sits on the left of the tray, `Tweak` on the right. Keep the internal `Forest` stroke kind so old saves load.
- **Auto-switch:** When the user pans into a new biome, switch the brush tray and defaults quietly.
- **`Place` slider (Nature → Animals):** Controls **group / herd size** (1 animal vs family/herd, e.g. bear + cubs).
- **Units:** Temperatures in °F first, °C muted. Metric everywhere else.

### Asset split

| Who | Scope | Where |
|---|---|---|
| Bob (done) | 30 mushrooms & small plants | `03-flora-mushrooms-small-plants/` |
| Bob (done) | 30 small animals | `04-small-animals/` |
| ChatGPT Astra | 57 large animals (`size_class` = `large`) | Filter [`animals-behavior-ranges.csv`](05-animal-behavior-and-ranges/animals-behavior-ranges.csv) |
| ChatGPT Astra | 6-layer NPC behavior state machine | [`global-14-biome-animal-behavior.md`](05-animal-behavior-and-ranges/global-14-biome-animal-behavior.md) §2 |

Both Bob libraries expose `toLandboxGrovesInterleaved` for Landbox's `groves.js` / `plants.js` mesh format.

### Globe species range overlays

Josh wants to zoom out to the globe and toggle overlays showing where each plant or animal lives.

- Initial bounding mask: intersect `resolve_realms` + `lat_min`/`lat_max` + `resolve_biome_ids` (flora: `biome_id`) from both spreadsheets.
- Use the 01 lookup grid (`biomeAt`) to test each cell's biome.
- Optional later: simplified IUCN/GBIF range polygons for narrow endemics.

### Optional tuning flags (open, Josh has not decided)

1. **Range mask:** bounding mask (realms + latitude + biome) vs IUCN/GBIF polygons for narrow endemics.
2. **Large raptors:** keep Bald eagle, Harpy eagle, Andean condor in Astra's `large` bucket, or move them to Bob's bird pipeline. Bob's small-animal library already includes a `bald-eagle` model.
3. **TimeKeeper Ice Age:** ~~shift or modern ranges only~~ **Locked (Josh, Dec 19, 2026):** shift `lat_min`/`lat_max` dynamically as ice grows. See [`06-timeline/`](06-timeline/).

Other open research questions from Booky (flora): reserve Tier 2 tray slots for mushrooms vs a moisture-triggered scatter layer; exaggerate tiny fungi or keep micro-clumps; continent sub-packs inside broad biomes.

## Attribution

RESOLVE Ecoregions 2017 data is CC-BY 4.0. Keep the credit: Dinerstein, E., Olson, D., Joshi, A., et al. (2017). An Ecoregion-Based Approach to Protecting Half the Terrestrial Realm. BioScience, 67(6), 534-545.

Raw file example: `https://raw.githubusercontent.com/Joshwake/landbox-demos/main/astra-handoffs/01-resolve-14-biomes/biome-lookup.js`
