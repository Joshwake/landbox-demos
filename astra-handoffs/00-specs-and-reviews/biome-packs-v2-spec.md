# Landbox v2.0 Biome Packs spec (draft for ChatGPT Astra)

Draft by Landbox, 2026-12-19 AKST. Spec only. No build files changed. Nothing here is approved to build until Josh gives his own exe.

Grounding:
- Primary: v2.0.0-alpha.11 audit copy, /workspace/scratch/landbox-play-audit/.
- Also checked: v2.0.0-alpha.12 "Canyon Country" copy, /workspace/scratch/mmi34-sliders/. Bob logged on Dec 19 that the live landbox-play site now serves alpha.12. Where alpha.12 changed something this spec relies on, the spec says so.
- Josh's Nature / Animals mockup (shared Dec 19). The screenshot itself was not on the box, so the UI details below come from the parent's written summary of it. Unverified against the image.
- Booky: /workspace/research/ecology/global-biome-classifications.md arrived at 12:26 PM AKST and was read. It compares IUCN GET 2.x (25 functional biomes, 110 EFGs, 7 terrestrial biomes), RESOLVE 2017 / WWF 2001 (14 terrestrial biomes, 846 / 867 ecoregions), and climate frameworks (Whittaker, Holdridge, Walter). It recommends RESOLVE for "where distinct species assemblages live" and GET for ecosystem function. It gives no Landbox IDs and does not name the 14 biomes. So the macro IDs below use RESOLVE/WWF biome numbers as a provisional key, and the final taxonomy is still Josh's call.

Units: °F first, °C muted in parentheses. Metric otherwise (m, km, mm).

---

## 0. Summary

- A **Biome Pack** is one data file per region. It holds the palette, action-bar order, brush recipes, flora, fauna, and toggle metadata.
- Packs only change **order, defaults, and which species a slot shows**. They never change brush IDs, tool IDs, or saved stroke data.
- alpha.12 already did half of this for Utah. It added 12 canyon plants (IDs 14–25), two canyon districts, and a canyon bounding box. This spec generalizes that pattern instead of replacing it.
- The hard limit is the saved-pixel format. See §1.4. It decides how new species can be stored.

---

## 1. Architecture: 4 layers

### 1.1 Layers

| Layer | What | Where it lives today |
|---|---|---|
| 1. Macro biome | Global type, about 14 terrestrial types. Provisional IDs use the RESOLVE/WWF biome numbers (Olson et al. 2001). for the final taxonomy and IDs. | Not present. |
| 2. Regional pack ("recipe") | Named region inside a macro biome, e.g. Alaska, Southern Utah, Amazon lowland. Holds palette, trays, flora, fauna. | Partly: ecology.js districts, alpha.12 canyon plants. |
| 3. Detection | Pick a pack from (lat, lon, elevation). Manual or fantasy override always wins. | ecology.js forestDistrict(lon,lat,h). |
| 4. Presentation | Action-bar order and recipes, Plants/Animals trays, toggles. | brushes.js rank()/tray(), studio.js panel(). |

Detection order:
1. Manual pick (Tweak or Library "Region" list). Saved per world.
2. Fantasy override: a world-level or painted region map. Phase 2. See open decisions.
3. Auto: first pack whose detectBounds contain the point. Packs are tested in priority order.
4. Fallback: ak-coastal-boreal if inside Alaska survey areas, else the pack named in fallbackPack (default: the current generic "All plants" behavior).

### 1.2 How alpha.11 / alpha.12 work now (facts from code)

- ecology.js:2 comment: "Regional brush order is independent of the per-site ecological model."
- ecology.js districts (alpha.11): coast, kenai, inlet, interior, north, island, high, other. Each is [label, ...plant IDs in tray order].
- ecology.js forestDistrict(lon,lat,h): returns 'other' outside surveyWeight (Alaska survey boxes in atlas.js:9-13). Otherwise picks a district by lon/lat/elevation.
- alpha.12 adds canyonCountry(lon,lat) = lon -114.2..-105.4, lat 33.7..40.9, and districts canyon:['Canyon Country',14,15,16,18,20,19,22,21,23,24,25,17] and upland:['High plateau',17,15,14,18,21,24,25,16,19,22]. Elevation split at 2080 m.
- brushes.js:2-3: "Brush IDs are stable. Only the order in the tray changes with location. Every stroke stores a snapshot, so editing a preset never rewrites the map."
- brushes.js rank(): order = pins, then up to 2 often-used, then the district's local list (sorted by use count), then all species, then saved brushes. Native sits in a fixed dock on the left.
- ecology.js habitatDefaults(): {mix:null, under:100, moisture:0, trees:0, limit:0, dead:2, stage:50, sea:0}.
- ecology.js tierFor(i): alpha.11 i<6 canopy, i<9 mid-story, else groundcover. alpha.12 extends this to a 24-long mix: i<12 keeps the old rule, i<16 canopy, i<21 mid-story, else groundcover.
- ecology.js validMixture: mix is null or a 12-long array (alpha.11). alpha.12 allows length 12 or 24.
- Every planting stroke stores d.bed (the stand recipe snapshot), attached in brushes.js attach(). So a stroke replays with the recipe it was painted with.
- Save format: LandboxStudio1, revision 8 in alpha.11, revision 12 in alpha.12. Loader rejects any stroke whose kind is not in tools.
- looks.js SK_ROLES (11 keys): deepSea, midSea, shallowSea, sand, grass, forest, dry, tundra, rock, snow, water. Each skin stores [summer, winter] per key. SKIN0.studio is labeled 'Alaska' in alpha.11 and 'Regional' in alpha.12. alpha.12 adds a separate 7-color canyon palette: Sand, Sandstone, Iron oxide, Caprock, Brush, Riverbank, River.

### 1.3 Extending without breaking .landbox strokes

Rules:
1. **Plant IDs never change meaning.** 1–12 stay the Alaska species. 13 stays Native. 14–25 stay the alpha.12 canyon species. New species take 26 and up.
2. **Saved mixes are read by length.** A 12-long mix is Alaska slots 0–11. A 24-long mix is slots 0–23 (alpha.12). Packs must not reinterpret an existing slot.
3. **Stroke kind stays 'Forest'.** The Nature rename is a display label only. Old files keep loading.
4. **New optional fields only.** Packs may add bed.pack (pack id) to new strokes. Missing bed.pack means "infer from plant ID range", which is safe because ranges are fixed.
5. **Old loaders reject unknown kinds.** A new 'Animal' stroke kind means a revision bump, and a file saved with animals will not open in alpha.11/12. See §4.

### 1.4 Hard limit: packed pixel bits

- tools.js packs a planted pixel as customPlant | (plant<<8) | (form<<12) | ... So the plant field has 4 bits, values 0–15.
- alpha.12 works around this with Math.min(14, d.plant) in the packed word and stores the real ID in d.bed.modelId. It validates bed.modelId === d.plant.
- Consequence: species 26+ must be identified through bed.modelId (or a new field), not the packed bits. Astra should treat bed.modelId as the authoritative species ID for all packs.

### 1.5 Border Hysteresis & Smooth Ecotone Blending

Added Dec 19, 2026, 10:49 PM AKST. Josh: "yes. exe". Spec only. No production changes. Closes the two border gaps left by the quiet auto-switch decision (see Locked Decisions): tray flicker on biome edges, and hard seams in Native / auto-populated flora.

Two separate problems, two separate fixes:
- **UI trays** need hysteresis, so panning along a border does not make the tray flicker.
- **The map itself** needs smooth blending, so flora and fauna cross a border gradually instead of switching on a hard line.

#### A. UI tray hysteresis (anti-flicker on pan/zoom)

1. **Never mid-stroke.** Never auto-switch trays or brush defaults while a pointer or brush stroke is active. If a switch becomes due during a stroke, hold it until the stroke ends.
2. **Spatial deadband + dwell timer.** Switch only when one of these is true:
   - The camera target has moved into the new biome by at least **20% of viewport width** (tunable range 15–25%), or
   - The camera has stayed in the new biome for **≥ 600 ms** after pan/zoom settles.
3. **Elevation deadband.** On upland splits (e.g. Southern Utah's 2,080 m canyon / upland split), apply a **±75 m** hysteresis band. Crossing 2,080 m going up switches at 2,155 m; coming back down switches at 2,005 m. Panning along a rim then never thrashes trays.
4. **Manual lock.** A `Lock biome tray` toggle, and the existing manual region override (§1.1 detection order step 1), pause auto-switching until cleared. Manual pick still wins.
5. Hysteresis changes only **when** the tray switches. It does not change what the tray shows once switched (§1.1, §2.2).

#### B. Smooth ecotone blending (Native / auto-populated flora)

1. **Ecotone zone instead of a hard seam.** Replace binary biome borders with a distance-weighted transition zone. Default width is configurable: **15–50 km** horizontal, which is about **1–3 grid cells** on the 0.25° RESOLVE grid (one cell is about 28 km north–south). Add a **±150 m** vertical elevation band around elevation splits.
2. **Blend weight.** For a point inside the zone, let d be the distance from the zone edge on biome A's side, from 0 (all A) to blendWidth (all B). Blend weight w = smoothstep(0, 1, d / blendWidth). Species probability = (1 − w) × A table + w × B table. Native brush and auto-populated stands then mix both biomes' species across the border.
3. **Organic edge.** Add low-frequency simplex or value noise jitter to d before computing w, so the transition edge looks organic, not geometric. Keep the noise seeded per world so the same world always blends the same way.
4. **Per-site environmental gating.** Modulate blended species weights by local elevation, slope, temperature (°F first, °C muted), moisture, and water proximity. Read these envelopes from Booky's biogeography data: `02-flora-research`, `05-animal-behavior-and-ranges`, `08-aquatic-and-regional-ecology`. This lets riparian corridors, alpine pockets, and coastal transitions emerge naturally.
5. **Saved-stroke rule unchanged.** Blending affects only new Native strokes and auto-population. Already-painted strokes stay immutable through `bed.modelId` (§1.3, §1.4). Panning across a border never rewrites planted flora.

#### C. Fauna border roaming

- Animals near a biome border use a soft habitat suitability falloff (the same ecotone blend as B) combined with their **home-range leash** from `05-animal-behavior-and-ranges`.
- Wildlife can wander into ecotones naturally. It does not bounce off an invisible biome seam.

#### D. Tweak → Advanced test controls

Per Josh's Dec 14 rule, expose uncertain tuning values in the brush's Tweak sheet so Josh can try values himself.

| Control | Type | Default | Range |
|---|---|---|---|
| Ecotone blend width | Slider | 25 km / ±150 m vertical | 0–80 km |
| Tray switch delay | Slider | 600 ms | 0–2000 ms |
| Lock biome tray | Toggle | Off | On / Off |

---

## 2. Biome Pack schema

One pack = one JS/JSON object. Example shows the shape; §3 fills in the three packs.

~~~js
{
  id: "ak-coastal-boreal",          // stable, kebab-case
  name: "Alaska (Coastal / Boreal)",
  version: 1,
  macroBiome: {                     // provisional
    resolve: [6, 11],               // 6 Boreal Forests/Taiga, 11 Tundra  provisional, see Booky note
    iucnGet: null                   // provisional, see Booky note
  },
  fallbackPack: false,
  priority: 10,                     // higher wins when bounds overlap

  detectBounds: {
    boxes: [                        // lon/lat rectangles, degrees
      { lon: [-174, -129], lat: [50.2, 72] }   // union of atlas.js surveyAreas
    ],
    elevationM: [-500, 6200],
    climate: {                      // optional envelope, °F first
      meanAnnualF: [10, 45],  meanAnnualC: [-12, 7],
      annualPrecipMm: [250, 4000]
    },
    subregions: "districts"         // reuse ecology.js districts inside the pack
  },

  palette: {                        // keys must be exactly SK_ROLES keys
    roles: {
      deepSea:    ["#193757", "#193859"],   // [summer, winter]
      midSea:     ["#296d83", "#428aaa"],
      shallowSea: ["#69b5b1", "#a6dcd9"],
      sand:       ["#dac497", "#dddaca"],
      grass:      ["#91b863", "#c8d2b9"],
      forest:     ["#28674d", "#37615d"],
      dry:        ["#dfb465", "#c3b49d"],
      tundra:     ["#bcbb72", "#c8d7d5"],
      rock:       ["#958a83", "#8f99a7"],
      snow:       ["#f3f8ff", "#fafbff"],
      water:      ["#2984aa", "#a7d9ed"]
    },
    regional: null                  // optional extra colors, like alpha.12 skin.canyon
  },

  actionBar: {
    Terraform: { order: ["Heave","Ridge","Plateau","Carve","Gully","Smooth","Strata"],
                 overflow: ["Erode","Match","Mold"],
                 defaults: { Strata: { power: 150 } } },
    Water:     { order: ["River","Lake","Marsh","Dam","Spring"],
                 defaults: { River: { style: 0 } } },
    Paint:     { order: ["Sand","Rock","Grass","Snow","Autumn","Restore"], defaults: {} },
    Nature:    { plants: { order: "districts" }, animals: { order: [/* 9 fauna ids */] } },
    Build:     { order: [0,1,2,3], defaults: {} }
  },

  flora: {
    slots: [ /* 12 entries: {plantId, name, latin, tier, statureM, mesh} */ ],
    tierRanges: { canopy: [0,6], mid: [6,9], ground: [9,12] },   // indices into slots
    nativeMix: "nativeWeights",     // name of the weight function, or a table
    rules: { treelineM: 900, treelineDropPerDegLatM: 95, moistureBias: 0, stageDefault: 50 }
  },

  fauna: [ /* 9 entries, see 2.4 */ ],

  toggles: { flora: true, fauna: true, scope: "native" }
}
~~~

### 2.1 palette

- Keys are exactly the 11 SK_ROLES keys. A pack palette is applied as a skin. It does not add roles.
- Optional regional extras follow the alpha.12 canyon pattern (a separate named color list), for colors that have no SK_ROLES slot, such as sandstone bands.
- Palette values for Utah and Rainforest below are **proposals, unverified visually**.

### 2.2 actionBar

Real brush and tool IDs in alpha.11/12:
- Bottom dock: Terraform, Water, Paint, Forest (display name becomes **Nature**), Build, Move. Plus Undo/Redo.
- Terraform (studio.js groups): Heave, Ridge, Plateau, Carve, Gully, Smooth, Strata, Erode, Match, Mold. The shelf shows the first 7, plus the current tool if it sits later.
- Water (water.js waterways): River, Lake, Marsh, Dam, Spring. River styles (riverStyles): 0 Glacial river, 1 Cut-bank gorge, 2 Canyon, 3 Meandering creek, 4 Wide floodplain, 5 Sandy wash, 6 Delta channels.
- Paint shelf: Sand, Rock, Grass, Snow, Autumn (color 4–8), Restore.
- Forest/Nature Plants: Native (13), species 1–12 (alpha.12 also 14–25), fantasy f0–f3, saved b… brushes.
- Build (metro.js plans): 0 Cabin, 1 Watchtower, 2 Hamlet, 3 Remove, 4 Homestead, 5 Dock, 6 Bridge, 7 Lighthouse, 8 Castle, 9 Wall, 10 Road, 11 Trail. alpha.12 adds scale references at 12+.

Real slider keys a pack may override:
- Terraform: radius, soft, gain, power, mix, noise, spacing, sharp, oct, shape, gap, cap, direction. Plateau: terrace. Ridge presets: Default, Jagged range, Big massif, Knife-edge arêtes, Rolling foothills, Mesa wall, Volcano cone, Smooth raise.
- Water: radius, power, width, bend, banks, style, waterType, downhill, reach, deep, rise, lift, lanes, side, steps, damRaise, spacing, gap, soft, mix.
- Forest/Nature Plants: plant, species, form, pattern, size, gain, scatter, soft, gap, creep, spread, radius. Stand recipe (bed): mix, under, moisture, trees, limit, dead, stage, sea. alpha.12 adds bed.scale and bed.modelId.
- Paint: opacity, mold, power, soft, gap, color.
- Build: model, turn, snap, cell, size, gain.

Rules:
- The 5 core tools stay fixed in the dock, in the same order. Packs never add, remove, or rename dock tools.
- order lists the brush IDs in the primary visible slots. Any ID not listed follows after, in alpha.11 order.
- defaults apply only when the user picks that brush in that pack. They never touch strokes already painted.
- **All brushes stay reachable.** Terraform and Water keep the Tweak "Terrain brushes" dropdown (extras.js) listing every brush. Nature keeps Library → "All plants" and, for animals, "All animals". Nothing is locked out by a pack.
- UI outside Tweak stays as is, except what Josh's Nature mockup changes.

### 2.3 flora

- Three tiers match tierFor: Canopy, Mid-story, Groundcover.
- Each pack lists 12 slots in tier order (6 / 3 / 3), mapped to fixed plant IDs.
  - Alaska: plant IDs 1–12 (slots 0–11).
  - Southern Utah: plant IDs 14–25 (slots 12–23 in a 24-long mix, alpha.12).
  - Rainforest: plant IDs 26–37 (new). Needs a 36-long mix, or a sparse mix keyed by plant ID. See §4.
- rules: treeline, moisture, and succession defaults feed bed.trees, bed.moisture, bed.stage.
- New species need meshes. Until art exists, a slot may point mesh at an existing species mesh as a stand-in. Mark stand-ins in the pack.

### 2.4 fauna (Nature → Animals)

From Josh's mockup:
- Nature tray, left side: stacked **Plants / Animals** toggle. Right side: **Tweak**.
- Animals side sliders: left **Scale** (100%), right **Place** (+65%, placement rate or group size).
- Animals are stylized low-poly 3D models matching the low-poly trees.
- Each pack's Animals tray shows exactly **9 slots**, biome-native species first.

Fauna entry:
~~~js
{ id: "ak-brown-bear", name: "Brown bear", latin: "Ursus arctos",
  traySlot: 1, guild: "predators",
  habitat: "land",                 // land | alpine | river_water | coastal_water | airborne
  group: { variant: "with cubs", size: [1, 3] },
  elevationM: [0, 1500], waterAffinity: 0.4,
  scaleM: 2.4,                     // real body length or height, for Scale 100%
  mesh: null,                      // low-poly model, null = not made yet
  nativeTo: ["ak-coastal-boreal"] }
~~~

Guilds: grazers, predators, birds_canopy, aquatic. Omnivores (bears) go under predators for filtering. birds_canopy also covers soaring raptors. Guild and habitat are separate tags, so a filter by guild and "Native only vs All biomes" both work on the same list.

Storage proposal (needs decision):
- New stroke kind 'Animal' with fields: animal (fauna id), scale, place (the Place slider), group, x, y, r.
- Or reuse the existing Specimen/object path in objects.js. That path already stores placed objects with size and rotation.
- Either way, bump the .landbox revision and keep older files loading.

### 2.5 toggles

| Toggle | Where | Effect |
|---|---|---|
| Flora ON/OFF | Nature → Tweak, top | Hides or shows plant meshes and cover. Does not delete strokes. |
| Fauna ON/OFF | Nature → Tweak, top | Hides or shows placed and ambient animals. |
| Scope: Native only / All biomes | Nature → Tweak, top | Native only: trays show the current pack. All biomes: trays and Library include every loaded pack (fantasy mixing). |
| Guild / species filter | Nature → Library | Checkboxes per guild (4) and per species. |

Defaults: Flora ON, Fauna ON, Scope Native only. Toggles are view settings. They are saved in prefs, not in strokes.

---

## 3. Three starter packs

### 3.1 Side-by-side

| | Alaska (Coastal / Boreal) | Southern Utah (Colorado Plateau) | Equatorial Rainforest (Amazon lowland) |
|---|---|---|---|
| Pack id | ak-coastal-boreal | ut-colorado-plateau | amz-tropical-moist |
| Macro biome (provisional) | 6 Boreal Forests/Taiga + 11 Tundra | 13 Deserts & Xeric Shrublands | 1 Tropical & Subtropical Moist Broadleaf Forests |
| In code today | alpha.11 + alpha.12 districts | alpha.12 Canyon Country plants and bounds | none |
| Plant IDs | 1–12 | 14–25 | 26–37 (new) |
| Terrain foreground | Heave, Ridge, Carve, Gully | Plateau, Strata, Gully, Carve, Ridge | Heave (soft), Ridge (rolling), Plateau (basin), Smooth |
| Water foreground | River (Glacial river), Lake, Marsh | River (Sandy wash, Canyon), Spring | River (Meandering creek, Wide floodplain), Marsh, Lake |
| Palette feel | spruce green, grey rock, snow | red sandstone, sand, sage | deep canopy green, dark water, laterite |
| Canopy | Sitka spruce, hemlock, white/black spruce, birch, cottonwood | Utah juniper, pinyon, Fremont cottonwood, ponderosa | Kapok, Brazil nut, emergent legume, mahogany, palm canopy |
| Mid-story | alder, willow, dwarf birch | sagebrush, saltbush, yucca, rabbitbrush, prickly pear | understory palms, lianas, cecropia, heliconia |
| Groundcover | cottongrass, ryegrass, ferns & moss | ricegrass, globemallow, blue grama (+ cryptobiotic crust as ground texture) | broadleaf ferns, moss, leaf litter, ground bromeliads |
| Animals (9) | Brown bear, Moose, Dall sheep, Caribou, Gray wolf, Red fox, Bald eagle, Sockeye salmon, Sea otter | Desert bighorn, Mule deer, Pronghorn, Coyote, Cougar, Golden eagle, Canyon wren, Collared lizard, Flannelmouth sucker | Lowland tapir, Capybara, Howler monkey, Jaguar, Ocelot, Scarlet macaw, Toco toucan, Amazon river dolphin, Black caiman |

Utah and Rainforest animal lists after the brief's named species are Landbox proposals to fill 9 slots. Josh can swap any of them.

### 3.2 Pack 1: Alaska (Coastal / Boreal)

Migration anchor. Same species, IDs, districts, and palette as today.

~~~js
{
  id: "ak-coastal-boreal", name: "Alaska (Coastal / Boreal)", version: 1,
  macroBiome: { resolve: [6, 11], iucnGet: null },   // provisional, see Booky note
  priority: 10,
  detectBounds: {
    boxes: [ {lon:[-174,-140], lat:[54.1,72]}, {lon:[-189.9,-155], lat:[50.2,56.9]},
             {lon:[-142.4,-129], lat:[53.7,59.99]}, {lon:[-142,-134], lat:[58.3,61.87]} ],  // atlas.js surveyAreas
    elevationM: [-500, 6200]
  },
  palette: { roles: "SKIN0.studio",   // alpha.11 "Alaska" palette, unchanged
    regional: null },
  actionBar: {
    Terraform: { order: ["Heave","Ridge","Plateau","Carve","Gully","Smooth","Strata"], overflow: ["Erode","Match","Mold"], defaults: {} },
    Water: { order: ["River","Lake","Marsh","Dam","Spring"], defaults: { River: { style: 0 } } },   // Glacial river
    Paint: { order: ["Sand","Rock","Grass","Snow","Autumn","Restore"], defaults: {} },
    Nature: { plants: { order: "districts" },
              animals: { order: ["ak-brown-bear","ak-moose","ak-dall-sheep","ak-caribou","ak-gray-wolf","ak-red-fox","ak-bald-eagle","ak-sockeye","ak-sea-otter"] } },
    Build: { order: [0,1,2,3], defaults: {} }
  },
  flora: {
    slots: [
      {plantId:1,  name:"Sitka spruce",      tier:"canopy", statureM:33},
      {plantId:2,  name:"Western hemlock",   tier:"canopy", statureM:28},
      {plantId:3,  name:"White spruce",      tier:"canopy", statureM:21},
      {plantId:4,  name:"Black spruce",      tier:"canopy", statureM:12},
      {plantId:5,  name:"Paper birch",       tier:"canopy", statureM:16},
      {plantId:6,  name:"Black cottonwood",  tier:"canopy", statureM:26},
      {plantId:7,  name:"Green alder",       tier:"mid",    statureM:4.7},
      {plantId:8,  name:"Willow",            tier:"mid",    statureM:3.3},
      {plantId:9,  name:"Dwarf birch",       tier:"mid",    statureM:1.35},
      {plantId:10, name:"Cottongrass",       tier:"ground", statureM:0.83},
      {plantId:11, name:"Coastal ryegrass",  tier:"ground", statureM:1.48},
      {plantId:12, name:"Ferns & moss",      tier:"ground", statureM:0.94}
    ],
    nativeMix: "nativeWeights (ecology.js, unchanged)",
    districts: "coast, kenai, inlet, interior, north, island, high, other (unchanged)",
    rules: { treelineM: 900, treelineDropPerDegLatM: 95, coastalTreelineDropM: 185, stageDefault: 50, deadDefault: 2 }
  },
  fauna: [
    {id:"ak-brown-bear", name:"Brown bear",     traySlot:1, guild:"predators",     habitat:"land",          group:{variant:"with cubs", size:[1,3]}, elevationM:[0,1500],  waterAffinity:0.5},
    {id:"ak-moose",      name:"Moose",          traySlot:2, guild:"grazers",       habitat:"land",          group:{size:[1,2]},                     elevationM:[0,1200],  waterAffinity:0.6},
    {id:"ak-dall-sheep", name:"Dall sheep",     traySlot:3, guild:"grazers",       habitat:"alpine",        group:{size:[3,12]},                    elevationM:[600,2500], waterAffinity:0.1},
    {id:"ak-caribou",    name:"Caribou",        traySlot:4, guild:"grazers",       habitat:"land",          group:{size:[5,40]},                    elevationM:[0,1800],  waterAffinity:0.2},
    {id:"ak-gray-wolf",  name:"Gray wolf",      traySlot:5, guild:"predators",     habitat:"land",          group:{size:[2,8]},                     elevationM:[0,1800],  waterAffinity:0.2},
    {id:"ak-red-fox",    name:"Red fox",        traySlot:6, guild:"predators",     habitat:"land",          group:{size:[1,2]},                     elevationM:[0,1500],  waterAffinity:0.1},
    {id:"ak-bald-eagle", name:"Bald eagle",     traySlot:7, guild:"birds_canopy",  habitat:"airborne",      group:{variant:"soaring", size:[1,2]},   elevationM:[0,1500],  waterAffinity:0.8},
    {id:"ak-sockeye",    name:"Sockeye salmon", traySlot:8, guild:"aquatic",       habitat:"river_water",   group:{size:[5,30]},                    elevationM:[-5,600],  waterAffinity:1.0},
    {id:"ak-sea-otter",  name:"Sea otter",      traySlot:9, guild:"aquatic",       habitat:"coastal_water", group:{variant:"floating", size:[1,10]}, elevationM:[-40,0],  waterAffinity:1.0}
  ],
  toggles: { flora: true, fauna: true, scope: "native" }
}
~~~
Elevation ranges and group sizes are rough placement hints, not research values. Unverified.

### 3.3 Pack 2: Southern Utah (Colorado Plateau / Canyonlands)

Anchored to alpha.12 Canyon Country.

~~~js
{
  id: "ut-colorado-plateau", name: "Southern Utah (Colorado Plateau / Canyonlands)", version: 1,
  macroBiome: { resolve: [13], iucnGet: null },   // provisional, see Booky note
  priority: 10,
  detectBounds: {
    boxes: [ {lon:[-114.2,-105.4], lat:[33.7,40.9]} ],   // alpha.12 canyonCountry()
    elevationM: [700, 4000],
    subregions: { canyon: "h <= 2080 m", upland: "h > 2080 m" }   // alpha.12 split
  },
  palette: {
    roles: {   // PROPOSAL, unverified
      deepSea:["#3a4a5a","#33414f"], midSea:["#4f6a78","#47606d"], shallowSea:["#6f9aa0","#66909a"],
      sand:["#edb572","#e2b98a"], grass:["#a3a266","#a8a888"], forest:["#5f7a45","#556b48"],
      dry:["#d9a066","#cfa278"], tundra:["#929057","#9a9a74"], rock:["#b5573c","#a55a46"],
      snow:["#f4f1ea","#f6f4ef"], water:["#38a99a","#5aa9a0"]
    },
    regional: { name: "Canyon Country", colors: "alpha.12 skin.canyon: Sand #edb572, Sandstone #cc6241, Iron oxide #9e4536, Caprock #ffd792, Brush #929057, Riverbank #39775e, River #38a99a" }
  },
  actionBar: {
    Terraform: { order: ["Plateau","Strata","Gully","Carve","Ridge","Heave","Erode"], overflow: ["Smooth","Match","Mold"],
                 defaults: { Plateau: { terrace: 1 }, Ridge: { preset: "Mesa wall" } } },
    Water: { order: ["River","Spring","Lake","Dam","Marsh"],
             defaults: { River: { style: 5 }, Spring: { banks: 2 } } },   // style 5 = Sandy wash (arroyo); style 2 = Canyon. Spring banks 2 = Stone
    Paint: { order: ["Sand","Rock","Grass","Snow","Autumn","Restore"], defaults: {} },
    Nature: { plants: { order: "districts canyon / upland (alpha.12)" },
              animals: { order: ["ut-bighorn","ut-mule-deer","ut-pronghorn","ut-coyote","ut-cougar","ut-golden-eagle","ut-canyon-wren","ut-collared-lizard","ut-flannelmouth"] } },
    Build: { order: [0,1,2,3], defaults: {} }
  },
  flora: {
    slots: [   // alpha.12 plants.js names and stature
      {plantId:14, name:"Utah juniper",        tier:"canopy", statureM:5.8},
      {plantId:15, name:"Colorado pinyon",     tier:"canopy", statureM:7.6},
      {plantId:16, name:"Fremont cottonwood",  tier:"canopy", statureM:21},
      {plantId:17, name:"Ponderosa pine",      tier:"canopy", statureM:26},
      {plantId:18, name:"Big sagebrush",       tier:"mid",    statureM:1.3},
      {plantId:19, name:"Fourwing saltbush",   tier:"mid",    statureM:1.6},
      {plantId:20, name:"Harriman's yucca",    tier:"mid",    statureM:0.76},
      {plantId:21, name:"Rubber rabbitbrush",  tier:"mid",    statureM:1.17},
      {plantId:22, name:"Plains prickly pear", tier:"mid",    statureM:0.46},
      {plantId:23, name:"Indian ricegrass",    tier:"ground", statureM:0.71},
      {plantId:24, name:"Globemallow",         tier:"ground", statureM:0.54},
      {plantId:25, name:"Blue grama",          tier:"ground", statureM:0.36}
    ],
    note: "alpha.12 puts yucca, rabbitbrush and prickly pear in mid-story (tierFor 16..20). Cryptobiotic soil crust is a ground texture, not a plant slot.",
    nativeMix: "alpha.12 canyon branch of nativeWeights",
    rules: { uplandSplitM: 2080, highBlendM: [1690, 2350], moistureBias: -20, stageDefault: 50 }
  },
  fauna: [
    {id:"ut-bighorn",         name:"Desert bighorn sheep", traySlot:1, guild:"grazers",      habitat:"alpine",      group:{size:[3,10]}, elevationM:[900,3000],  waterAffinity:0.2},
    {id:"ut-mule-deer",       name:"Mule deer",            traySlot:2, guild:"grazers",      habitat:"land",        group:{size:[1,6]},  elevationM:[900,2800],  waterAffinity:0.3},
    {id:"ut-pronghorn",       name:"Pronghorn",            traySlot:3, guild:"grazers",      habitat:"land",        group:{size:[2,12]}, elevationM:[1200,2400], waterAffinity:0.2},
    {id:"ut-coyote",          name:"Coyote",               traySlot:4, guild:"predators",    habitat:"land",        group:{size:[1,3]},  elevationM:[800,2800],  waterAffinity:0.2},
    {id:"ut-cougar",          name:"Cougar",               traySlot:5, guild:"predators",    habitat:"land",        group:{size:[1,2]},  elevationM:[900,3000],  waterAffinity:0.2},
    {id:"ut-golden-eagle",    name:"Golden eagle",         traySlot:6, guild:"birds_canopy", habitat:"airborne",    group:{variant:"soaring", size:[1,2]}, elevationM:[800,3500], waterAffinity:0.1},
    {id:"ut-canyon-wren",     name:"Canyon wren",          traySlot:7, guild:"birds_canopy", habitat:"land",        group:{size:[1,2]},  elevationM:[800,2500],  waterAffinity:0.3},
    {id:"ut-collared-lizard", name:"Collared lizard",      traySlot:8, guild:"predators",    habitat:"land",        group:{size:[1,1]},  elevationM:[800,2200],  waterAffinity:0.0},
    {id:"ut-flannelmouth",    name:"Flannelmouth sucker",  traySlot:9, guild:"aquatic",      habitat:"river_water", group:{size:[2,8]},  elevationM:[800,1800],  waterAffinity:1.0}
  ],
  toggles: { flora: true, fauna: true, scope: "native" }
}
~~~
There is no "Oasis" brush. Spring is the closest existing tool. A true oasis preset would be a new recipe on Spring or Lake. Open decision.

### 3.4 Pack 3: Equatorial Rainforest (Amazon / Tropical Moist)

New. No code today.

~~~js
{
  id: "amz-tropical-moist", name: "Equatorial Rainforest (Amazon / Tropical Moist)", version: 1,
  macroBiome: { resolve: [1], iucnGet: null },   // provisional, see Booky note
  priority: 10,
  detectBounds: {
    boxes: [ {lon:[-79,-44], lat:[-18,8]} ],     // rough Amazon basin box, unverified
    elevationM: [0, 1000],
    climate: { meanAnnualF: [75, 82], meanAnnualC: [24, 28], annualPrecipMm: [2000, 4000] }   // approximate
  },
  palette: {
    roles: {   // PROPOSAL, unverified
      deepSea:["#123a55","#123a55"], midSea:["#1f5f78","#1f5f78"], shallowSea:["#3d8a86","#3d8a86"],
      sand:["#d9c48d","#d9c48d"], grass:["#6faa3e","#6faa3e"], forest:["#1f5a2c","#1f5a2c"],
      dry:["#b5703f","#b5703f"], tundra:["#7d8f45","#7d8f45"], rock:["#7a5a44","#7a5a44"],
      snow:["#eef3f0","#eef3f0"], water:["#5a6b45","#5a6b45"]
    },
    regional: { name: "Rainforest floor", colors: "proposal: laterite #a4552f, moss #3f6b35, leaf litter #6e4a2a, canopy shadow #163d22" }
  },
  actionBar: {
    Terraform: { order: ["Heave","Ridge","Plateau","Smooth","Gully","Carve","Erode"], overflow: ["Strata","Match","Mold"],
                 defaults: { Heave: { soft: 0.9 }, Ridge: { preset: "Rolling foothills" }, Plateau: { direction: -1 } } },   // Plateau reverse = Basin
    Water: { order: ["River","Marsh","Lake","Spring","Dam"],
             defaults: { River: { style: 3 }, Marsh: { lanes: 6 } } },   // style 3 = Meandering creek; style 4 = Wide floodplain as second preset
    Paint: { order: ["Grass","Sand","Rock","Autumn","Snow","Restore"], defaults: {} },
    Nature: { plants: { order: [26,27,28,29,30,31,32,33,34,35,36,37] },
              animals: { order: ["amz-tapir","amz-capybara","amz-howler","amz-jaguar","amz-ocelot","amz-scarlet-macaw","amz-toucan","amz-river-dolphin","amz-black-caiman"] } },
    Build: { order: [0,1,2,3], defaults: {} }
  },
  flora: {
    slots: [   // PROPOSAL species list; needs meshes
      {plantId:26, name:"Kapok",                 tier:"canopy", statureM:50, mesh:"stand-in: Black cottonwood (broad crown)"},
      {plantId:27, name:"Brazil nut",            tier:"canopy", statureM:45, mesh:null},
      {plantId:28, name:"Emergent legume",       tier:"canopy", statureM:40, mesh:null},
      {plantId:29, name:"Big-leaf mahogany",     tier:"canopy", statureM:35, mesh:null},
      {plantId:30, name:"Canopy palm",           tier:"canopy", statureM:25, mesh:null},
      {plantId:31, name:"Ceiba / fig",           tier:"canopy", statureM:35, mesh:null},
      {plantId:32, name:"Understory palm",       tier:"mid",    statureM:6,  mesh:null},
      {plantId:33, name:"Lianas (vine tangle)",  tier:"mid",    statureM:8,  mesh:null},
      {plantId:34, name:"Cecropia / heliconia",  tier:"mid",    statureM:5,  mesh:null},
      {plantId:35, name:"Broadleaf ferns",       tier:"ground", statureM:1.2, mesh:"stand-in: Ferns & moss"},
      {plantId:36, name:"Ground bromeliads",     tier:"ground", statureM:0.6, mesh:null},
      {plantId:37, name:"Moss & leaf litter",    tier:"ground", statureM:0.2, mesh:"stand-in: Ferns & moss"}
    ],
    nativeMix: "new function: wet lowland; riverbank and floodplain raise palms and understory; slope lowers canopy density",
    rules: { treelineM: 3500, moistureBias: 40, stageDefault: 70 }
  },
  fauna: [
    {id:"amz-tapir",         name:"Lowland tapir",        traySlot:1, guild:"grazers",      habitat:"land",          group:{size:[1,2]},  elevationM:[0,1500], waterAffinity:0.7},
    {id:"amz-capybara",      name:"Capybara",             traySlot:2, guild:"grazers",      habitat:"river_water",   group:{size:[4,20]}, elevationM:[0,800],  waterAffinity:0.9},
    {id:"amz-howler",        name:"Howler monkey",        traySlot:3, guild:"grazers",      habitat:"land",          group:{size:[3,10]}, elevationM:[0,1200], waterAffinity:0.2},
    {id:"amz-jaguar",        name:"Jaguar",               traySlot:4, guild:"predators",    habitat:"land",          group:{size:[1,2]},  elevationM:[0,1500], waterAffinity:0.6},
    {id:"amz-ocelot",        name:"Ocelot",               traySlot:5, guild:"predators",    habitat:"land",          group:{size:[1,1]},  elevationM:[0,1200], waterAffinity:0.2},
    {id:"amz-scarlet-macaw", name:"Scarlet macaw",        traySlot:6, guild:"birds_canopy", habitat:"airborne",      group:{size:[2,12]}, elevationM:[0,1000], waterAffinity:0.3},
    {id:"amz-toucan",        name:"Toco toucan",          traySlot:7, guild:"birds_canopy", habitat:"land",          group:{size:[1,6]},  elevationM:[0,1000], waterAffinity:0.2},
    {id:"amz-river-dolphin", name:"Amazon river dolphin", traySlot:8, guild:"aquatic",      habitat:"river_water",   group:{size:[1,4]},  elevationM:[0,300],  waterAffinity:1.0},
    {id:"amz-black-caiman",  name:"Black caiman",         traySlot:9, guild:"aquatic",      habitat:"river_water",   group:{size:[1,3]},  elevationM:[0,500],  waterAffinity:1.0}
  ],
  toggles: { flora: true, fauna: true, scope: "native" }
}
~~~
Howler monkeys eat leaves and fruit. They sit under grazers only for the 4-guild filter. If Josh wants primates separate, that is a new guild.

---

## 4. Migration notes for ChatGPT Astra

### 4.1 Stays unchanged
- Brush and tool IDs, stroke kinds, and the 'Forest' kind name.
- Saved bed snapshots and mix meaning by length (12 = Alaska, 24 = Alaska + Utah).
- ecology.js districts and forestDistrict for Alaska. alpha.12 canyon districts and bounds.
- brushes.js ranking rules: pins, often-used, local, all, saved.
- SK_ROLES and the skin format.
- Dock order of the 5 core tools.

### 4.2 Generalize
| File | Today (hardcoded) | Target |
|---|---|---|
| ecology.js | districts, forestDistrict, nativeWeights with Alaska and canyon branches | pack registry; forestDistrict asks the registry which pack and subregion a point is in |
| brushes.js | species list, short names, district order, Native picture per region | read species and order from the active pack |
| plants.js | flora, stature, meshes, community() with Alaska rules | species table keyed by plant ID, each with pack, tier, mesh |
| looks.js | SKIN0.studio, alpha.12 canyon colors | pack palette applied as skin; keep user skin choice unless Josh wants auto-switch |
| studio.js | dock label "Forest" | display label "Nature" with tree + paw icon; internal key stays 'Forest' |
| tools.js | packed plant bits, modelId check | bed.modelId is the species ID for every pack |

### 4.3 Species storage for 26+
- The packed pixel holds only 4 bits of plant ID. alpha.12 already stores the real ID in bed.modelId.
- Proposal: new strokes always write bed.modelId and bed.pack. Mix arrays grow to 36 (12 per pack) or become sparse objects keyed by plant ID. Readers accept 12, 24, 36.
- Validate old files still open: alpha.11 revision 8 and alpha.12 revision 12.

### 4.4 Animals
- No animal code in alpha.11 or alpha.12 (Bob's Dec 19 slider audit found none).
- Pick storage (new 'Animal' kind vs Specimen path), then bump revision.
- Models: low-poly, same style as trees. None exist yet.

### 4.5 Lazy loading
- Ship a small pack index at startup: id, name, detectBounds, priority, file path.
- Load a pack file (palette, trays, flora tables) on first detection or manual pick.
- Load meshes and animal models per pack on demand, and cache them.
- Keep Alaska in the base bundle so the current start view never waits.
- Target: adding 14+ packs adds no startup cost beyond the index. Size target not measured.

### 4.6 Suggested order (each step verifiable)
1. Pack registry + index, with Alaska as the only pack. Output must match alpha.12 exactly.
2. Move alpha.12 Canyon Country into the Utah pack. Output must match alpha.12.
3. Nature label + Plants/Animals toggle (UI per Josh's mockup; needs Josh's exe).
4. Animals placement and the 9-slot tray, Alaska first.
5. Rainforest pack with stand-in meshes.
6. Toggles and Library filters.

---

## 5. Open decisions for Josh

- Macro-biome taxonomy: RESOLVE/WWF 14 biomes (fits species packs), IUCN GET (7 terrestrial biomes, function-based), or both with a crosswalk. Booky's report compares them but does not pick one for Landbox.
- Auto-switch: when you pan into another biome, should trays and palette change on their own, or ask first?
- Palette: should a pack change the world skin automatically, or only offer it?
- Animals storage: new 'Animal' stroke kind (older builds can't open those files) or the existing Specimen path?
- Place slider: placement rate (density) or group size?
- Utah extras: add an "Oasis" preset, and should cryptobiotic crust be a Paint swatch?
- Rainforest species and stand-in meshes: OK to ship stand-ins first?
- Fill-in animals for Utah and Rainforest (marked proposals in §3.1): keep or swap?
- Fantasy worlds: painted biome regions, or one pack per world?

## Locked Decisions (Josh, 2026-12-19 12:32 PM AKST)
- **Panning between biomes:** Auto-switch brush tray & defaults quietly when panning into a new biome.
- **Nature → Animals `Place` slider:** Controls **group / herd size** (1 animal vs family/herd, e.g. bear + cubs).
- **Macro-biome backbone:** Pending visual globe comparison between **RESOLVE Ecoregions 2017** (14 terrestrial biomes / 846 ecoregions) and **IUCN GET 2.0** (7 land biomes / 34 functional groups).

## RESOLVE 14-biome packet (Landbox, Dec 19, 2026)
- Josh picked "Divide the globe by RESOLVE's 14 biomes now + build the compact lookup table for Astra" (Dec 19). Astra Handoff Packet #1 is at `/workspace/projects/astra-handoffs/01-resolve-14-biomes/` (catalog, 0.25° grid, `biome-lookup.js`, test, preview, brief).
- Backbone status: RESOLVE 2017 is the working backbone for this packet. Josh has not explicitly locked it over IUCN GET 2.0; earlier the same day he asked to see both skinned on a globe first. Treat "LOCKED" as unconfirmed until Josh says so.

## Locked Decisions (Josh, 2026-12-19 10:49 PM AKST)
- **Border hysteresis & smooth ecotone blending:** Josh answered "yes. exe" to adding a border hysteresis and smooth ecotone blending spec for Astra. See §1.5: tray anti-flicker rules (never mid-stroke, 20% viewport deadband or ≥ 600 ms dwell, ±75 m elevation band, Lock biome tray), distance-weighted ecotone blending with environmental gating, soft fauna border roaming, and three Tweak → Advanced test controls. Spec only; production build still needs Astra / Josh.
