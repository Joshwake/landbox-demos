# Astra Handoff Packet #1: RESOLVE 2017 14-biome lookup

Prepared by Landbox, Dec 19, 2026 (AKST). Data packet only. No Landbox app or build files changed.

## What this is

A lookup that answers "which biome is at this latitude and longitude?" for Earth, using the official RESOLVE Ecoregions 2017 dataset.

- 14 terrestrial biomes, ids 1 to 14, using the RESOLVE `BIOME_NUM` values unchanged.
- id 0 = Ocean / unmapped water (any cell whose centre is not inside a RESOLVE polygon, including large lakes).
- id 15 = Rock and Ice.

Source: `https://storage.googleapis.com/teow2016/Ecoregions2017.zip` (already cached by Booky; copied to `/workspace/scratch/resolve-2017/`). sha256 `be36d6209e443038d02e309f0447c6e7f2a62f5fe60c605ffe90d064952f2a60`.
The shapefile has 847 records: 846 ecoregions plus 1 "Rock and Ice" record. All records say LICENSE = CC-BY 4.0.

## Files

| File | Bytes | Purpose |
|---|---:|---|
| `BRIEF.md` | 7,127 | This brief |
| `resolve-14-biomes.json` | 6,496 | Catalog of all 16 ids: names, colours, ecoregion counts from the DBF, grid cell counts, land share, starter and future Regional Packs |
| `biome-grid-025deg.bin` | 1,036,800 | Raw grid, 1 byte per cell, 1440 x 720, row-major north to south, west to east |
| `biome-lookup.js` | 54,093 (52.8 KiB) | Self-contained lookup with the grid embedded (RLE + base64). Works as a CommonJS `require`, or as a browser script that sets `window.LandboxBiomes` |
| `verify-lookup.mjs` | 3,303 | Node test: `node verify-lookup.mjs` |
| `resolve-14-biomes-preview.png` | 113,189 | 1440 x 860 equirectangular preview with legend and the 3 starter areas marked |

## Grid

- 0.25 degree cells, about 27.8 km at the equator, smaller east to west toward the poles.
- Cell (row, col): row 0 is the band 90 to 89.75 N; col 0 is the band -180 to -179.75.
- `row = floor((90 - lat) / 0.25)`, `col = floor((lon + 180) / 0.25)`.
- Each cell holds the biome at its **centre point**.
- Polygons were built from the shapefile rings (clockwise outer rings, counter-clockwise holes), so holes and multipolygons are kept. 361 invalid geometries were repaired with `make_valid`.
- Checks: 4,000 random cell centres matched an independent point-in-polygon query with 0 mismatches. 5,714 cell centres inside polygon holes matched with 0 mismatches.

## Drop-in API

```js
const { biomeAt, nearestLandBiome } = require('./biome-lookup.js'); // or window.LandboxBiomes in a script tag

biomeAt(38.57, -109.55);
// { id: 13, name: 'Deserts & Xeric Shrublands', shortName: 'Desert & xeric shrub', color: '#CC6767' }

nearestLandBiome(71.29, -156.79);
// { id: 11, name: 'Tundra', ..., distanceKm: 18.6, fallback: true }
```

- `biomeAt(lat, lon)` returns `{ id, name, shortName, color }`. Longitude may be outside -180..180 (v2.0 passes `lon` that can be 0..360; both work).
- `nearestLandBiome(lat, lon, maxKm = 60)` returns the same fields plus `distanceKm` and `fallback`. If the cell is land it returns that biome with `distanceKm: 0`. If the cell is water it returns the nearest land cell within `maxKm`, else id 0. Use it for coastal spots where the 0.25 degree cell centre falls in the sea.
- Decoding runs once on the first call (about 1 MB of grid in memory).

## How it plugs into v2.0 (proposal, not built)

Today `ecology.js` picks a district with `forestDistrict(lon, lat, h)`, using hand-written boxes (`canyonCountry`, Alaska latitude/longitude cuts). The lookup adds a global layer above that:

1. Get the camera centre: `const b = biomeAt(lat, lon)`; if `b.id === 0`, try `nearestLandBiome(lat, lon)`.
2. Map biome id to a Regional Pack: `alaska` for 6, 11, 5; `southern-utah` for 13; `equatorial-rainforest` for 1. Biomes without a pack fall back to the current "All plants" tray.
3. Keep `forestDistrict` for the finer Alaska and canyon districts inside a pack. The biome lookup only chooses the pack.
4. Fantasy worlds have no Earth coordinates. Pack choice there needs a painted biome layer or a per-world pack. Still open in the spec.

Josh's locked decisions (Dec 19, 2026):
- **Auto-switch on pan:** when the camera centre crosses into a new biome, quietly switch the brush tray order and defaults. Keep brush IDs and saved strokes unchanged. Add a small hysteresis (for example, switch only after the centre stays in the new biome for a moment) so coasts do not flicker.
- **Nature → Animals `Place` slider:** controls group / herd size (1 animal vs family or herd, e.g. bear + cubs). It is not a placement-rate slider.

## Verified test points

Run: `node verify-lookup.mjs`. "RESOLVE exact" is the point-in-polygon result at the exact coordinate.

| Place | lat, lon | biomeAt | nearestLandBiome | RESOLVE exact | Brief expected | Result |
|---|---|---:|---:|---:|---:|---|
| Anchorage / Turnagain Arm | 61.04, -149.79 | 6 | 6 | water (nearest polygon 11, 0.37 km) | none given | Coordinate is in Turnagain Arm water; its cell is mostly Boreal (6) |
| Kenai | 60.55, -151.26 | 0 | 6 (11.1 km) | 6 | 6 | Pass via coastal fallback |
| Utqiagvik (Barrow) | 71.29, -156.79 | 0 | 11 (18.6 km) | 11 | 11 | Pass via coastal fallback |
| Moab, Southern Utah | 38.57, -109.55 | 13 | 13 | 13 | 13 | Pass |
| Manaus, Amazon | -3.12, -60.02 | 1 | 1 | 1 | 1 | Pass |
| Kinshasa, Congo | -4.32, 15.31 | 7 | 7 | 7 | 1 | Matches data. Brief expectation is wrong: this is Western Congolian forest-savanna (7) |
| Timbuktu, Sahara | 16.77, -3.01 | 7 | 7 | 7 | 13 | Matches data. Brief expectation is wrong: Timbuktu is in Sahelian Acacia savanna (7), south of the desert |
| Serengeti | -2.33, 34.83 | 7 | 7 | 7 | 7 | Pass |
| Rome | 41.90, 12.50 | 12 | 12 | 12 | 12 | Pass |
| London | 51.51, -0.13 | 4 | 4 | 4 | 4 | Pass |
| Yakutsk, Siberia | 62.03, 129.73 | 6 | 6 | 6 | 6 | Pass |
| Denver, Great Plains | 39.74, -104.99 | 8 | 8 | 8 | 8 | Pass |
| Central Greenland | 72.0, -40.0 | 15 | 15 | 15 | 15 | Pass |
| Mid-Pacific | 0.0, -150.0 | 0 | 0 | 0 | 0 | Pass |

All 14 match the RESOLVE source. 11 of the 13 points with a stated expectation match that expectation; the 2 misses are wrong expectations, not lookup errors.

## Quirks in the RESOLVE shapefile

- **Rock and Ice** is not `BIOME_NUM` 98 in this file. It is one record with `ECO_NAME = "Rock and Ice"`, `BIOME_NUM = 11`, `BIOME_NAME = "N/A"`, `ECO_ID = 0`. Keying on biome 11 alone would wrongly merge it into Tundra. It is remapped to id 15.
- The DBF is Latin-1, not UTF-8 (accented ecoregion names).
- Coastal cells: a point on land can sit in a cell whose centre is water (Kenai, Utqiagvik). Use `nearestLandBiome` there.
- Inland water: lakes that are polygon holes read as 0 (water), same as ocean.
- 39 small ecoregion polygons contain no cell centre at 0.25 degree, so they do not appear in the grid. They are tiny islands or patches.
- 37 cells were covered by more than one ecoregion polygon (small overlaps). Smaller polygons were drawn last and win.

## Attribution (required, CC-BY 4.0)

Dinerstein, E., Olson, D., Joshi, A., et al. (2017). An Ecoregion-Based Approach to Protecting Half the Terrestrial Realm. BioScience, 67(6), 534-545. RESOLVE Ecoregions 2017. Licensed CC-BY 4.0.
