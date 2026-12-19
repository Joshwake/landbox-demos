# Astra Handoff Packet #2: Landbox v2.0 Mushroom & Small Plant Model Library

Prepared by Multibob, Dec 19, 2026 (AKST). Zero-dependency procedural low-poly geometry module for Landbox v2.0.

## What This Is

30 static, flat-shaded, instancing-ready botanical models (**12 mushrooms/fungi + 18 small plants/groundcover**) covering **all 14 terrestrial RESOLVE Ecoregions 2017 biomes** (`biomeIds` 1–14, matching Packet #1 `01-resolve-14-biomes/resolve-14-biomes.json`).

- **Variants:** Every species supports both `single` and `cluster` (patch/bouquet/ring) variants plus deterministic `seed`.
- **Poly budgets (verified):**
  - `single`: **72–252 tris** (avg 137 tris)
  - `cluster`: **136–517 tris** (avg 312 tris)
- **Conventions:** Y-up right-handed meters (`y = 0` ground plane, footprint centered at X=0, Z=0), non-indexed flat-shaded per-face normals, vertex RGB colors (0..1), static poses, zero external props (no logs, rocks, dirt mounds, or pots).
- **Live Interactive Showcase:** https://joshwake.github.io/landbox-demos/landbox-flora-small-plants-demo.html

## Files

| File | Purpose |
|---|---|
| `models.js` | Zero-dependency ES module exporting `FLORA_CATALOG`, `RESOLVE_BIOMES`, `buildFloraGeometryData`, `buildThreeBufferGeometry`, and `toLandboxGrovesInterleaved` |
| `verify-models.mjs` | Node.js verification suite (`node verify-models.mjs`) asserting finite floats, valid RESOLVE `biomeIds`, grounding, and poly budgets across all 60 meshes |
| `README.md` | This engineering brief |

## Quick-Start API

### 1. Raw Flat-Shaded Geometry Data (WebGL2 / Custom Engine)

```js
import { FLORA_CATALOG, buildFloraGeometryData } from "./models.js";

const mesh = buildFloraGeometryData("fly-agaric", { variant: "cluster", seed: 42 });
// Returns:
// {
//   positions: Float32Array, // length = vertexCount * 3 (Y-up meters)
//   normals:   Float32Array, // length = vertexCount * 3 (per-triangle flat face normals)
//   colors:    Float32Array, // length = vertexCount * 3 (0..1 RGB)
//   triangleCount: 517,
//   vertexCount: 1551,
//   bounds: { min: [x,0,z], max: [x,y,z], size: [w,h,d], center: [cx,cy,cz] },
//   meta: { id, name, latin, category, biomeIds, substrate, realHeightM, footprintRadiusM, paletteHex }
// }
```

### 2. Three.js `InstancedMesh` Drop-In

```js
import * as THREE from "three";
import { buildThreeBufferGeometry } from "./models.js";

const geo = buildThreeBufferGeometry(THREE, "sword-fern", { variant: "cluster" });
const mat = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
const inst = new THREE.InstancedMesh(geo, mat, 500);
// Set per-instance transforms with inst.setMatrixAt(i, dummy.matrix), then inst.instanceMatrix.needsUpdate = true;
```

### 3. Native Landbox v2.0 `plants.js` / `groves.js` Integration

Landbox v2.0's native instanced scenery shader (`groves.js`) expects **Z-up, height-normalized** vertices in a 10-float interleaved layout: `[x, y, z, r, g, b, nx, ny, nz, tissue]` where `anchor.w` scales by real height in meters. Use the built-in converter:

```js
import { buildFloraGeometryData, toLandboxGrovesInterleaved } from "./models.js";

const data = buildFloraGeometryData("golden-chanterelle", { variant: "cluster" });
// tissue codes in groves.js: 0 = bark/fungus (no seasonal leaf drop), 3 = groundcover/herb, 4 = blossom
const interleaved = toLandboxGrovesInterleaved(data, data.meta.category === "mushroom" ? 0 : 3);
// Pass directly into the VBO expected by groves.js (stride 40 bytes, 10 floats/vertex)
```

### Biome Filtering with Packet #1 (`biome-lookup.js`)

```js
import { FLORA_CATALOG } from "./models.js";
const floraForBiome = (biomeId, substrate) =>
  FLORA_CATALOG.filter(m => m.biomeIds.includes(biomeId) && (!substrate || m.substrate === substrate));
```

## Complete 30-Model Catalog (Verified)

| # | ID | Species | Category | RESOLVE `biomeIds` | Substrate | Height | Single Tris | Cluster Tris |
|---:|---|---|---|---|---|---:|---:|---:|
| 1 | `fly-agaric` | Fly Agaric (*Amanita muscaria*) | mushroom | 4, 5, 6 | `forest-floor` | 0.20 m | 200 | 517 |
| 2 | `golden-chanterelle` | Golden Chanterelle (*Cantharellus cibarius*) | mushroom | 4, 5, 6 | `forest-floor` | 0.10 m | 88 | 330 |
| 3 | `yellow-morel` | Yellow Morel (*Morchella esculenta*) | mushroom | 4, 5 | `forest-floor` | 0.13 m | 116 | 333 |
| 4 | `porcini-bolete` | Porcini / King Bolete (*Boletus edulis*) | mushroom | 4, 5, 6 | `forest-floor` | 0.20 m | 114 | 279 |
| 5 | `chicken-of-the-woods` | Chicken of the Woods Shelf (*Laetiporus sulphureus*) | mushroom | 4, 5 | `log-bark` | 0.22 m | 160 | 256 |
| 6 | `turkey-tail` | Turkey Tail Rosette (*Trametes versicolor*) | mushroom | 1, 4, 5, 6 | `log-bark` | 0.09 m | 160 | 320 |
| 7 | `bioluminescent-canopy-cap` | Bioluminescent Canopy Cap (*Mycena chlorophos*) | mushroom | 1, 14 | `canopy-epiphyte` | 0.08 m | 72 | 327 |
| 8 | `giant-puffball` | Giant Puffball (*Calvatia gigantea*) | mushroom | 4, 8 | `grassland` | 0.30 m | 100 | 210 |
| 9 | `fairy-ring-mushroom` | Fairy-Ring Mushroom (*Marasmius oreades*) | mushroom | 4, 8, 10 | `grassland` | 0.09 m | 88 | 490 |
| 10 | `shaggy-ink-cap` | Shaggy Ink Cap (*Coprinus comatus*) | mushroom | 4, 8 | `grassland` | 0.24 m | 108 | 344 |
| 11 | `veiled-lady` | Veiled Lady / Bamboo Fungus (*Phallus indusiatus*) | mushroom | 1, 2 | `forest-floor` | 0.18 m | 192 | 348 |
| 12 | `red-cage-fungus` | Red Cage Fungus (*Clathrus ruber*) | mushroom | 1, 4, 12 | `forest-floor` | 0.12 m | 164 | 364 |
| 13 | `sword-fern` | Sword Fern (*Polystichum munitum*) | small-plant | 4, 5 | `forest-floor` | 0.85 m | 192 | 316 |
| 14 | `cattails-reeds` | Cattails & Reeds (*Typha latifolia*) | small-plant | 4, 5, 6, 8, 9 | `wetland` | 1.85 m | 112 | 305 |
| 15 | `arctic-cottongrass` | Arctic Cottongrass (*Eriophorum scheuchzeri*) | small-plant | 6, 10, 11 | `tundra` | 0.40 m | 150 | 342 |
| 16 | `fireweed` | Fireweed (*Chamaenerion angustifolium*) | small-plant | 5, 6, 10, 11 | `alpine` | 1.30 m | 92 | 312 |
| 17 | `wild-lupine` | Wild Lupine (*Lupinus polyphyllus*) | small-plant | 4, 5, 6, 8, 10 | `alpine` | 0.85 m | 156 | 300 |
| 18 | `moss-lichen-mat` | Moss & Reindeer Lichen Mat (*Cladonia / Hylocomium*) | small-plant | 4, 5, 6, 10, 11 | `forest-floor` | 0.10 m | 76 | 142 |
| 19 | `prickly-pear` | Prickly Pear Cactus (*Opuntia*) | small-plant | 7, 8, 12, 13 | `desert` | 0.75 m | 78 | 158 |
| 20 | `golden-barrel-cactus` | Golden Barrel Cactus (*Echinocactus grusonii*) | small-plant | 13 | `desert` | 0.55 m | 128 | 384 |
| 21 | `blue-agave` | Blue Agave / Yucca Rosette (*Agave*) | small-plant | 2, 12, 13 | `desert` | 1.15 m | 210 | 420 |
| 22 | `big-sagebrush` | Big Sagebrush (*Artemisia tridentata*) | small-plant | 8, 10, 13 | `desert` | 1.10 m | 182 | 390 |
| 23 | `rainforest-monstera` | Rainforest Monstera (*Monstera deliciosa*) | small-plant | 1, 2 | `forest-floor` | 1.25 m | 216 | 360 |
| 24 | `giant-elephant-ear` | Giant Elephant Ear (*Alocasia*) | small-plant | 1, 9, 14 | `wetland` | 1.65 m | 85 | 136 |
| 25 | `scarlet-bromeliad` | Scarlet Bromeliad (*Guzmania*) | small-plant | 1, 3, 14 | `canopy-epiphyte` | 0.45 m | 84 | 182 |
| 26 | `tundra-berry-shrub` | Tundra Berry Shrub (*Vaccinium / Empetrum*) | small-plant | 6, 10, 11 | `tundra` | 0.32 m | 132 | 176 |
| 27 | `savanna-tussock-grass` | Savanna Tussock Grass (*Themeda*) | small-plant | 2, 7, 8 | `grassland` | 0.90 m | 154 | 302 |
| 28 | `coastal-sea-oats` | Coastal Sea Oats (*Uniola paniculata*) | small-plant | 7, 12, 14 | `coastal-dune` | 1.20 m | 252 | 498 |
| 29 | `mediterranean-lavender` | Mediterranean Lavender Bush (*Lavandula*) | small-plant | 12 | `grassland` | 0.65 m | 180 | 372 |
| 30 | `water-lily-lotus` | Water Lily Pad & Lotus (*Nymphaea*) | small-plant | 1, 4, 7, 8, 9 | `water-surface` | 0.16 m | 72 | 160 |

## Verification

Run `node verify-models.mjs` inside this folder:
- Confirms all 30 models (60 meshes) generate finite `positions`, `normals`, `colors`.
- Confirms every `biomeId` exists in `01-resolve-14-biomes/resolve-14-biomes.json` (14/14 terrestrial biomes covered).
- Confirms `minY === 0` grounding, Three.js `BufferGeometry` attribute binding, and `groves.js` 10-float interleaved export.
