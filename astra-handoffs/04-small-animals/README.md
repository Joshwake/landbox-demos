# Astra Handoff Packet #3: Landbox v2.0 Small Animal Model Library

Prepared by Multibob, Dec 19, 2026 (AKST). Zero-dependency procedural low-poly small fauna geometry module for Landbox v2.0.

## What This Is

30 static, flat-shaded, instancing-ready **small animal** models (**5 snakes, 5 lizards, 6 small birds, 7 small mammals & rodents, 4 amphibians & small turtles, 3 fish & aquatic**) covering **all 14 terrestrial RESOLVE Ecoregions 2017 biomes** (`resolve_biome_ids` 1–14, matching Packet #1 `01-resolve-14-biomes/resolve-14-biomes.json`), all **7 RESOLVE realms**, and all **5 habitats** (`land`, `tree`, `water`, `air`, `burrow`).

- **Strict Scope:** `size_class: "small"` only. Larger animals (bears, moose, elephants, big cats, crocodilians, etc.) are intentionally reserved for ChatGPT Astra.
- **Variants:** Every species supports both `single` and `group` (natural small-group / school / lookout arrangements) plus deterministic `seed`.
- **Poly budgets (verified):**
  - `single`: **100–268 tris** (avg 167 tris)
  - `group`: **208–384 tris** (avg 318 tris)
- **Conventions:** Y-up right-handed meters (`y = 0` ground plane, footprint centered at X=0, Z=0), non-indexed flat-shaded per-face normals, vertex RGB colors (0..1), static poses (no rigs/animation), zero external props.
- **Live Interactive Showcase:** https://joshwake.github.io/landbox-demos/landbox-small-animals-demo.html

## Files

| File | Purpose |
|---|---|
| `models.js` | Zero-dependency ES module exporting `SMALL_ANIMAL_CATALOG`, `RESOLVE_BIOMES`, `buildSmallAnimalGeometryData`, `buildThreeBufferGeometry`, and `toLandboxGrovesInterleaved` |
| `verify-models.mjs` | Node.js verification suite (`node verify-models.mjs`) asserting finite floats, `size_class: "small"`, 14/14 RESOLVE biomes, valid realms & habitats, grounding, and poly budgets across all 60 meshes |
| `README.md` | This engineering brief |

## Quick-Start API

### 1. Raw Flat-Shaded Geometry Data (WebGL2 / Custom Engine)

```js
import { SMALL_ANIMAL_CATALOG, buildSmallAnimalGeometryData } from "./models.js";

const mesh = buildSmallAnimalGeometryData("red-fox", { variant: "group", seed: 42 });
// Returns: { positions, normals, colors, triangleCount, vertexCount, bounds, meta, variant, seed }
```

### 2. Three.js `InstancedMesh` Drop-In

```js
import * as THREE from "three";
import { buildThreeBufferGeometry } from "./models.js";

const geo = buildThreeBufferGeometry(THREE, "atlantic-puffin", { variant: "single" });
const mat = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
const inst = new THREE.InstancedMesh(geo, mat, 100);
```

### 3. Native Landbox v2.0 `groves.js` / `plants.js` Interleaved Buffer

```js
import { buildSmallAnimalGeometryData, toLandboxGrovesInterleaved } from "./models.js";

const geom = buildSmallAnimalGeometryData("sockeye-salmon", { variant: "group" });
// Z-up height-normalized 10-float interleaved layout: [x, y, z, r, g, b, nx, ny, nz, tissue]
const interleaved = toLandboxGrovesInterleaved(geom, 0);
```

## Verified 30-Model Catalog

| ID | Species | Category | Habitat | RESOLVE Biomes | Realms | Single Tris | Group Tris | Real Length |
|---|---|---|---|---|---|---:|---:|---:|
| `western-diamondback` | Western Diamondback Rattlesnake (*Crotalus atrox*) | snake | land | 13, 8, 12 | Nearctic | 216 | 304 | 1.25m |
| `emerald-tree-boa` | Emerald Tree Boa (*Corallus caninus*) | snake | tree | 1 | Neotropic | 196 | 264 | 1.45m |
| `common-garter-snake` | Common Garter Snake (*Thamnophis sirtalis*) | snake | land | 4, 5, 6, 8, 9 | Nearctic | 268 | 360 | 0.72m |
| `european-adder` | European Adder (*Vipera berus*) | snake | land | 4, 5, 6, 10, 11 | Palearctic | 196 | 264 | 0.62m |
| `banded-sea-krait` | Banded Sea Krait (*Laticauda colubrina*) | snake | water | 14, 1, 2 | Indomalayan, Australasia, Oceania | 196 | 264 | 1.10m |
| `eastern-collared-lizard` | Eastern Collared Lizard (*Crotaphytus collaris*) | lizard | land | 8, 13, 4 | Nearctic | 176 | 320 | 0.30m |
| `tokay-gecko` | Tokay Gecko (*Gekko gecko*) | lizard | tree | 1, 2, 14 | Indomalayan, Australasia | 200 | 368 | 0.32m |
| `panther-chameleon` | Panther Chameleon (*Furcifer pardalis*) | lizard | tree | 1, 2 | Afrotropic | 196 | 368 | 0.38m |
| `texas-horned-lizard` | Texas Horned Lizard (*Phrynosoma cornutum*) | lizard | land | 13, 8 | Nearctic | 204 | 376 | 0.14m |
| `green-anole` | Green Anole (*Anolis carolinensis*) | lizard | tree | 4, 5, 9, 14 | Nearctic | 180 | 328 | 0.18m |
| `bald-eagle` | Bald Eagle / Gliding Raptor (*Haliaeetus leucocephalus*) | bird | air | 5, 6, 4, 9, 11 | Nearctic | 116 | 208 | 0.85m |
| `american-robin` | American Robin / Songbird (*Turdus migratorius*) | bird | tree | 4, 5, 6, 8, 12 | Nearctic | 148 | 272 | 0.24m |
| `toco-toucan` | Toco Toucan (*Ramphastos toco*) | bird | tree | 1, 2, 7 | Neotropic | 160 | 296 | 0.55m |
| `scarlet-macaw` | Scarlet Macaw (*Ara macao*) | bird | air | 1, 2, 3 | Neotropic | 116 | 208 | 0.82m |
| `atlantic-puffin` | Atlantic Puffin (*Fratercula arctica*) | bird | water | 11, 6, 5 | Palearctic, Nearctic | 160 | 296 | 0.30m |
| `snowy-owl` | Snowy Owl (*Bubo scandiacus*) | bird | air | 11, 6, 8 | Nearctic, Palearctic | 160 | 296 | 0.58m |
| `red-fox` | Red Fox (*Vulpes vulpes*) | mammal | land | 4, 5, 6, 8, 11, 12 | Nearctic, Palearctic | 203 | 382 | 0.95m |
| `sea-otter` | Sea Otter (*Enhydra lutris*) | mammal | water | 5, 6, 11, 12 | Nearctic, Palearctic | 204 | 384 | 1.15m |
| `eastern-gray-squirrel` | Eastern Gray Squirrel (*Sciurus carolinensis*) | mammal | tree | 4, 5 | Nearctic | 203 | 382 | 0.44m |
| `american-pika` | American Pika (*Ochotona princeps*) | mammal | burrow | 10, 5 | Nearctic | 156 | 288 | 0.18m |
| `snowshoe-hare` | Snowshoe Hare (*Lepus americanus*) | mammal | land | 6, 5, 10, 11 | Nearctic | 194 | 364 | 0.45m |
| `lesser-egyptian-jerboa` | Lesser Egyptian Jerboa (*Jaculus jaculus*) | mammal | burrow | 13, 12 | Palearctic, Afrotropic | 168 | 320 | 0.28m |
| `meerkat` | Meerkat (*Suricata suricatta*) | mammal | burrow | 13, 7 | Afrotropic | 180 | 336 | 0.48m |
| `blue-poison-dart-frog` | Blue Poison Dart Frog (*Dendrobates tinctorius azureus*) | amphibian-turtle | land | 1 | Neotropic | 132 | 372 | 0.04m |
| `red-eyed-tree-frog` | Red-Eyed Tree Frog (*Agalychnis callidryas*) | amphibian-turtle | tree | 1, 2, 3 | Neotropic | 132 | 372 | 0.07m |
| `fire-salamander` | Fire Salamander (*Salamandra salamandra*) | amphibian-turtle | land | 4, 12, 10 | Palearctic | 120 | 324 | 0.20m |
| `painted-pond-turtle` | Painted Pond Turtle (*Chrysemys picta*) | amphibian-turtle | water | 4, 5, 8, 9 | Nearctic | 131 | 375 | 0.18m |
| `sockeye-salmon` | Sockeye Salmon (*Oncorhynchus nerka*) | fish | water | 5, 6, 11 | Nearctic, Palearctic | 100 | 270 | 0.62m |
| `rainbow-trout` | Rainbow Trout (*Oncorhynchus mykiss*) | fish | water | 5, 6, 10, 12 | Nearctic | 108 | 294 | 0.45m |
| `red-bellied-piranha` | Red-Bellied Piranha (*Pygocentrus nattereri*) | fish | water | 1, 7, 9 | Neotropic | 100 | 270 | 0.28m |
