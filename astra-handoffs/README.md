# Landbox v2.0 → ChatGPT Astra handoffs

Index for Josh and ChatGPT Astra. Prepared by Landbox, Dec 19, 2026 (AKST).

Landbox v2.0 is the new base. Final coding goes to ChatGPT Astra after research, discussion, and demos. Each packet here is one piece of that work, ready for Astra to read and build from.

Flow: **Research → Specs / Data → Demos / Models → Astra final code.**

## Packets

| Packet | Status | Contents | Astra should read first |
|---|---|---|---|
| [`00-specs-and-reviews/`](00-specs-and-reviews/) | **Ready** | Specs and v2.0 alpha.11 reviews | [`biome-packs-v2-spec.md`](00-specs-and-reviews/biome-packs-v2-spec.md) |
| [`01-resolve-14-biomes/`](01-resolve-14-biomes/) | **Ready** | RESOLVE 2017 14-biome catalog + 0.25° (lat, lon) → biome lookup | [`BRIEF.md`](01-resolve-14-biomes/BRIEF.md) |
| [`02-flora-research/`](02-flora-research/) | **In progress** (Booky) | Extensive 14-biome flora & fungi reference + JSON | Added when Booky finishes |
| [`03-flora-mushrooms-small-plants/`](03-flora-mushrooms-small-plants/) | **In progress** (Bob) | Low-poly 3D mushroom & small plant showcase + drop-in JS geometry | Added when Bob finishes |

### 00-specs-and-reviews (Ready)

| File | What it is |
|---|---|
| [`biome-packs-v2-spec.md`](00-specs-and-reviews/biome-packs-v2-spec.md) | Biome Pack spec for 3 starter packs (Alaska, Southern Utah, Equatorial Rainforest): schema, Nature (Plants / Animals) UI, migration notes, Josh's locked decisions |
| [`global-biome-classifications.md`](00-specs-and-reviews/global-biome-classifications.md) | Booky's global biome classification research (IUCN GET 2.0, RESOLVE/WWF 14 biomes, others) |
| [`v20-alpha11-bob-review.md`](00-specs-and-reviews/v20-alpha11-bob-review.md) | Bob's review of v2.0.0-alpha.11: performance, rendering, architecture (report-only) |
| [`v20-alpha11-dbuggy-review.md`](00-specs-and-reviews/v20-alpha11-dbuggy-review.md) | DBuggy's test report of v2.0.0-alpha.11: bugs, mobile UI, suggestions (report-only) |

### 01-resolve-14-biomes (Ready)

| File | What it is |
|---|---|
| [`BRIEF.md`](01-resolve-14-biomes/BRIEF.md) | Handoff brief: API, grid layout, how it plugs into `ecology.js`, test table, attribution |
| [`biome-lookup.js`](01-resolve-14-biomes/biome-lookup.js) | Drop-in lookup (54 KB) with the grid embedded. `biomeAt(lat, lon)`, `nearestLandBiome(lat, lon, maxKm)`. Node `require` or browser `window.LandboxBiomes` |
| [`resolve-14-biomes.json`](01-resolve-14-biomes/resolve-14-biomes.json) | Catalog of 16 ids: 0 Ocean, 1–14 RESOLVE biomes, 15 Rock & Ice |
| [`biome-grid-025deg.bin`](01-resolve-14-biomes/biome-grid-025deg.bin) | Raw 0.25° grid, 1 byte per cell, 1440 × 720 |
| [`verify-lookup.mjs`](01-resolve-14-biomes/verify-lookup.mjs) | Node test: `node verify-lookup.mjs` (14 of 14 test points match RESOLVE source) |
| [`resolve-14-biomes-preview.png`](01-resolve-14-biomes/resolve-14-biomes-preview.png) | Preview map with legend and the 3 starter areas |

![RESOLVE 14 biomes preview](01-resolve-14-biomes/resolve-14-biomes-preview.png)

Note: in the brief's test table, Kinshasa and Timbuktu are both biome 7 (Tropical savanna) per the RESOLVE source. The "brief listed" column there shows earlier wrong expectations, not lookup errors.

## How to hand off to ChatGPT Astra

- Point Astra at this folder, `astra-handoffs/README.md` on GitHub, or the raw URLs, e.g. `https://raw.githubusercontent.com/Joshwake/landbox-demos/main/astra-handoffs/01-resolve-14-biomes/biome-lookup.js`. Start with `00-specs-and-reviews/biome-packs-v2-spec.md`, then `01-resolve-14-biomes/BRIEF.md`.
- RESOLVE Ecoregions 2017 data is CC-BY 4.0. Keep the attribution: Dinerstein, E., Olson, D., Joshi, A., et al. (2017). An Ecoregion-Based Approach to Protecting Half the Terrestrial Realm. BioScience, 67(6), 534-545.
- Josh's Dec 19, 2026 decisions: panning into a new biome auto-switches the brush tray and defaults quietly; the Nature → Animals `Place` slider controls group / herd size (1 animal vs family/herd). The macro-biome backbone is still open: Josh asked to see RESOLVE 2017 and IUCN GET 2.0 skinned on a globe first, then chose RESOLVE 2017 as the working division for packet 01.
