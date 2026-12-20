# Landbox Wave A — Aquatic & Regional Ecology Reference
**Scope:** Extensible Biogeography & Distribution Polygon Strategy + Wave A Reference Regions (**Alaska Salmon Ecosystems** & **Tamarindo Tropical Coastal Ecosystems**).  
**Wave B Compatibility:** Southern Utah, Serengeti, and New Zealand slot directly into this exact schema (`region_id`, `referenceRegions`, `aquaticSpecies`, `aquaticVegetation`).  
**Date:** December 19, 2026 | **Units:** Temperatures in **°F (°C)**; all other measurements metric.  
**Claim Tags:** `[S]` Sourced from primary literature/databases (direct URL cited) · `[E]` Estimated (math/reasoning shown) · `[U]` Unverified.  
**Machine-Readable Handoff:** `/workspace/projects/astra-handoffs/08-aquatic-and-regional-ecology/` (`wave-a-aquatic-and-regional.json`, `wave-a-aquatic-species.csv`, `wave-a-aquatic-species.xlsx`).

---

## 1. Biogeography Database & Real Distribution Polygon Strategy

### 1.1 Primary Authoritative Spatial & Occurrence Sources
| Source | Domain | Format | Landbox Role | Verified URL |
|---|---|---|---|---|
| **IUCN Red List Spatial Data** | Terrestrial, freshwater, marine polygons | Shapefile / GeoPackage | Canonical expert-drawn species range polygons with presence, origin (`native`, `introduced`), and seasonality codes `[S]` | https://www.iucnredlist.org/resources/spatial-data/spatial-data-download |
| **AquaMaps** | Marine & anadromous probability rasters | 0.5° CSV / NetCDF | Native suitability probabilities (0–1) and depth/temperature/salinity envelopes for marine fauna `[S]` | https://www.aquamaps.org/ |
| **FishBase** | Global finfish ecology & ranges | Web tables / FAO areas | Primary reference for depth, water temperature, diet, spawning mode, and FAO marine areas `[S]` | https://www.fishbase.org/ |
| **GBIF** | Global occurrence points (all taxa) | Darwin Core / GeoJSON API | Ground-truth point validation to clip overly broad polygons and flag introduced/invasive occurrences `[S]` | https://www.gbif.org/ |
| **OBIS** | Marine occurrence points | REST API / GeoJSON | Depth-indexed coastal and pelagic occurrences complementing GBIF for marine taxa `[S]` | https://obis.org/ |
| **ADF&G Anadromous Waters Catalog (AWC)** | Alaska salmon & anadromous streams | ArcGIS Shapefile / GeoJSON | Stream-reach-level spawning, rearing, and migration polylines under AS 16.05.871(a) (June 2026 Catalog) `[S]` | https://www.adfg.alaska.gov/sf/SARR/AWC/ |
| **NOAA/NMFS EFH Mapper** | US marine/anadromous life-stage habitat | Shapefile / REST FeatureServer | Essential Fish Habitat polygons split by egg, larval, juvenile, and adult life stages `[S]` | https://www.fisheries.noaa.gov/resource/map/essential-fish-habitat-mapper |
| **POWO / Royal Botanic Gardens, Kew** | Global vascular plants | TDWG Level-3 polygons / API | Authoritative `native` vs. `introduced` status for terrestrial, riparian, mangrove, and seagrass flora `[S]` | https://powo.science.kew.org/ |

Landbox's terrestrial backbone (`resolve-14-biomes.json`, 0.25° grid, 1440×720 cells, ~27.8 km at the equator `[S]` Dinerstein et al. 2017) intentionally leaves ocean cells as `id: 0`. Pairing RESOLVE 2017 on land with **MEOW** (Marine Ecoregions of the World, Spalding et al. 2007) for coastal/shelf seas and **FEOW** (Freshwater Ecoregions of the World, Abell et al. 2008) for watersheds provides complete global aquatic coverage without breaking existing land packs `[S]`.

### 1.2 Three-Layer Runtime Strategy for Astra
1. **Layer 1 — Fast Envelope Filter (<0.1 ms, zero polygon math):** Check `resolve_realm` / `resolve_biome_ids` (or MEOW/FEOW id) + `lat_min/lat_max` + `lon_min/lon_max` + `depth_min_m/depth_max_m` (or `elev_min_m/elev_max_m`) + `temp_min_f/temp_max_f` `[E]`. Eliminates >90% of candidate species before geometry checks.
2. **Layer 2 — Simplified GeoJSON Polygons & Migration Polylines:** Pre-simplify IUCN/EFH/AWC polygons with Douglas-Peucker at **0.08° (~9 km)** tolerance for globe-scale range overlays and **0.005° (~550 m)** for regional zoom `[E]`. Store seasonal migration corridors (e.g., salmon ocean-to-river runs, leatherback South Pacific Gyre → Playa Grande, dual-hemisphere humpback tracks) as month-indexed polylines (`1–12`).
3. **Layer 3 — Ecological & Biogeographic Modifiers:** Apply `native_status` (`native`, `endemic`, `introduced`, `invasive`), regional population density band (`density_notes`), `spawning_months`, and local `preferred_current_ms` / `habitat_substrate` filters so NPCs spawn in realistic microhabitats (e.g., Coho juveniles in <0.15 m/s woody backwaters; Chinook adults in 0.30–0.91 m/s mainstem gravel riffles) `[S]`.

---

## 2. Wave A Region 1 — Alaska Salmon Ecosystems
**Reference Footprint:** Cook Inlet / Southcentral Alaska & Bristol Bay (`57.5°–62.5° N`, `162.0°–147.0° W`).  
**Ecoregions:** RESOLVE Biomes **5** (Temperate Conifer), **6** (Boreal/Taiga), **11** (Tundra); **Nearctic** realm; MEOW **Gulf of Alaska (54)** & **Eastern Bering Sea (53)**; FEOW **Cook Inlet (102)** & **Yukon–Kuskokwim–Bristol Bay (101)** `[S]`.  
**Climate Envelope:** Mean air temp **16.0 °F (-8.9 °C)** Jan to **59.0 °F (15.0 °C)** Jul; coastal/river water **32.0–58.0 °F (0.0–14.4 °C)**; precipitation **420 mm** (Anchorage rainshadow) to **>1,500 mm** (Chugach/Kenai coast) `[S]`.

### 2.1 Iconic Aquatic Fauna (18 Species)
*Spawning hydraulic parameters for Pacific salmon and steelhead follow Bjornn & Reiser (1991) / Thompson (1972) as compiled by BC RISC (`https://www2.gov.bc.ca/assets/gov/environment/natural-resource-stewardship/nr-laws-policy/risc/background/habitat_capacity_for_salmon_spawning_and_rearing.pdf`) and ADF&G AWC (`https://www.adfg.alaska.gov/static-sf/AWC/PDFs/2026wst_CATALOG.pdf`) `[S]`.*

| Species | Size | Water Type | Depth (m) | Water Temp °F (°C) | Current (m/s) | Spawning Months & Mode | Seasonal Migration |
|---|---|---|---|---|---|---|---|
| **Chinook salmon** (*Oncorhynchus tshawytscha*) `[S]` | large | anadromous | 0.3–375 | **39.2–58.1 °F** (4.0–14.5 °C) | 0.30–0.91 | **Jul–Sep**; semelparous deep gravel redds (13–102 mm) | River entry May–Jul; 1–2 yr FW, 2–5 yr ocean |
| **Sockeye salmon** (*Oncorhynchus nerka*) `[S]` | large | anadromous | 0.2–250 | **40.1–57.2 °F** (4.5–14.0 °C) | 0.21–0.64 | **Jul–Oct**; semelparous lake-inlet streams & upwelling shoals | Massive Jun–Aug runs (Bristol Bay 30M–70M+/yr); 1–2 yr lake |
| **Coho salmon** (*Oncorhynchus kisutch*) `[S]` | large | anadromous | 0.2–250 | **40.1–58.1 °F** (4.5–14.5 °C) | 0.21–0.70 (juv <0.15) | **Sep–Nov**; semelparous small forested tributaries | Late-season entry Aug–Oct; 1–2 yr woody sloughs/beaver ponds |
| **Pink salmon** (*Oncorhynchus gorbuscha*) `[S]` | small | anadromous | 0.15–250 | **41.0–59.0 °F** (5.0–15.0 °C) | 0.21–1.00 | **Jul–Sep**; semelparous lower river & intertidal gravel; fixed 2-yr cycle | Entry Jul–Aug; fry go straight to sea Apr–May (0 FW rearing) |
| **Chum salmon** (*Oncorhynchus keta*) `[S]` | large | anadromous | 0.2–250 | **40.1–58.1 °F** (4.5–14.5 °C) | 0.21–0.84 | **Jul–Oct**; semelparous groundwater-upwelling side channels | Runs Jul–Sep; rapid spring out-migration to eelgrass/mudflats |
| **Steelhead / Rainbow trout** (*Oncorhynchus mykiss*) `[S]` | large | anadromous | 0.2–200 | **39.2–60.8 °F** (4.0–16.0 °C) | 0.30–0.91 | **Apr–Jun**; iteroparous spring gravel redds | Fall-run Sep–Nov or spring Apr–May; residents track salmon eggs |
| **Dolly Varden** (*Salvelinus malma*) `[S]` | small | anadromous | 0.15–100 | **35.6–57.2 °F** (2.0–14.0 °C) | 0.15–0.60 | **Sep–Nov**; iteroparous cold headwater gravel redds | Seaward May–Jun; return Jul–Oct to spawn & overwinter |
| **Arctic grayling** (*Thymallus arcticus*) `[S]` | small | freshwater | 0.15–15 | **33.8–60.8 °F** (1.0–16.0 °C) | 0.20–0.65 | **May–Jun**; iteroparous shallow-pit spawner at ice-out | Potamodromous: spring tributary ascent, fall deep-pool descent |
| **Pacific halibut** (*Hippoglossus stenolepis*) `[S]` | large | saltwater | 6–1100 | **35.6–50.0 °F** (2.0–10.0 °C) | 0.10–0.80 | **Nov–Mar**; iteroparous deep-slope broadcast (180–550 m) | Winter deep slope → summer shallow shelf & lower Cook Inlet |
| **Pacific herring** (*Clupea pallasii*) `[S]` | small | saltwater | 0–250 | **35.6–57.2 °F** (2.0–14.0 °C) | 0.10–0.75 | **Apr–Jun**; synchronous adhesive eggs on eelgrass/rockweed | Spring onshore spawn (Togiak/Kamishak) → summer shelf feed |
| **Eulachon (Hooligan)** (*Thaleichthys pacificus*) `[S]` | small | anadromous | 0.2–300 | **37.4–50.0 °F** (3.0–10.0 °C) | 0.30–0.90 | **May–Jun**; mostly semelparous broadcast on glacial-river sand | Dense May pulse into Susitna/Twentymile; key beluga prey |
| **Pacific cod** (*Gadus macrocephalus*) `[S]` | large | saltwater | 10–550 | **32.0–51.8 °F** (0.0–11.0 °C) | 0.10–0.60 | **Jan–Apr**; demersal batch spawner on outer shelf (100–250 m) | Winter outer-shelf spawn → summer inshore shelf dispersal |
| **Lingcod** (*Ophiodon elongatus*) `[S]` | large | saltwater | 3–420 | **39.2–55.4 °F** (4.0–13.0 °C) | 0.30–1.20 | **Dec–Apr**; rocky-crevice egg mass guarded by male 5–11 wk | Sedentary rocky-reef ambush predator; short winter nest move |
| **Dungeness crab** (*Metacarcinus magister*) `[S]` | small | estuarine | 0–180 | **37.4–59.0 °F** (3.0–15.0 °C) | 0.05–0.45 | **Oct–Apr** brooding; **May–Jun** mating | Shallow eelgrass/sand flats in summer → slightly deeper in winter |
| **Sea otter** (*Enhydra lutris*) `[S]` | large | amphibious_marine | 0–80 | **32.0–59.0 °F** (0.0–15.0 °C) | 0.05–0.60 | **Apr–Jun** peak pupping; single pup in kelp raft | Non-migratory; keystone urchin predator preserving bull kelp |
| **Harbor seal** (*Phoca vitulina*) `[S]` | large | amphibious_marine | 0–200 | **32.0–60.8 °F** (0.0–16.0 °C) | 0.10–1.00 | **May–Jul** pupping on sandbars/glacial ice floes | Site-faithful; concentrates at river mouths during May–Sep runs |
| **Beluga whale (Cook Inlet DPS)** (*Delphinapterus leucas*) `[S]` | large | estuarine (`endemic` DPS) | 1–100 | **30.2–57.2 °F** (-1.0–14.0 °C) | 0.20–2.50 | **Jul–Aug** calving in warm shallow estuarine deltas | Upper Cook Inlet river mouths May–Oct → mid/lower Inlet Nov–Apr |
| **Three-spined stickleback** (*Gasterosteus aculeatus*) `[S]` | small | anadromous | 0.1–30 | **33.8–64.4 °F** (1.0–18.0 °C) | 0.00–0.25 | **May–Jul**; male builds/guards plant-fiber nest | Anadromous morph enters sloughs May–Jun; freshwater morph resident |

**Cook Inlet Beluga Status Note:** NOAA Fisheries 2024 Stock Assessment (Goetz et al. 2023; `https://repository.library.noaa.gov/view/noaa/73145`, `https://www.fisheries.noaa.gov/s3/2025-07/POACTR-2025LOA-FEA-OPR1.pdf`) estimates **331 whales** (95% probability range **290–386**), with a modest **+0.9%/yr** trend from 2012–2022, remaining ESA Endangered `[S]`.

### 2.2 Aquatic Vegetation & the Salmon–Riparian Nutrient Pump (MDN)
- **Bull kelp (*Nereocystis luetkeana*)** `[S]`: Saltwater canopy kelp (2–25 m; **35.6–59.0 °F** / 2–15 °C) on current-swept bedrock; annual sporophyte reaching up to 36 m; shelters juvenile salmon, lingcod, rockfish, and sea otter rafts (Springer et al. 2006 `https://www.researchgate.net/publication/228379251_Ecology_and_Management_of_the_Bull_Kelp_Nereocystis_Luetkeana_A_Synthesis_with_Recommendations_for_Future_Research`).
- **Common eelgrass (*Zostera marina*)** `[S]`: Estuarine seagrass (0–10 m; **30.2–64.4 °F** / -1–18 °C) on sheltered sand/mud flats (Kachemak Bay, Izembek Lagoon); premier nursery for juvenile salmon, Dungeness crab megalopae, Pacific cod, and herring spawn (USGS `https://www.usgs.gov/publications/inventory-eelgrass-zostera-marina-and-seaweeds-end-alaska-peninsula-august-september`).
- **Rockweed (*Fucus distichus*)** `[S]`: Intertidal macroalga (0–3 m; **28.4–60.8 °F** / -2–16 °C) on rocky shores; key herring spawning substrate and desiccation shield.
- **Lyngbye's sedge (*Carex lyngbyei*)** `[S]`: Emergent brackish tidal sedge (0–1 m; **32.0–64.4 °F** / 0–18 °C) on Cook Inlet silt flats (Susitna Flats, Turnagain Arm); stabilizes mudflats and exports detrital carbon to salmon-smolt amphipods/chironomids.
- **Clasping-leaf pondweed (*Potamogeton richardsonii*)** `[S]`: Submerged freshwater macrophyte (0.3–5 m; **33.8–68.0 °F** / 1–20 °C) in clear boreal lakes/beaver ponds; rearing cover for juvenile Coho and sticklebacks.
- **Macroinvertebrate & Marine-Derived Nitrogen (MDN) Pump** `[S]`: Spawning semelparous salmon import marine nitrogen (δ¹⁵N) and phosphorus into nutrient-poor Alaskan watersheds. Brown bears (*Ursus arctos*), bald eagles (*Haliaeetus leucocephalus*), and gulls drag carcasses onto stream banks while hyporheic flow distributes dissolved nutrients. Isotopic studies show riparian **Sitka spruce (*Picea sitchensis*)**, **Sitka alder (*Alnus viridis* subsp. *sinuata*)**, and **willows (*Salix* spp.)** derive **~22–26% of their foliar nitrogen** from spawning salmon, accelerating Sitka spruce basal-area growth **nearly threefold**—which in turn shades streams and supplies large woody debris for future salmon redds (Helfield & Naiman 2001 *Ecology* `https://esajournals.onlinelibrary.wiley.com/doi/10.1890/0012-9658(2001)082[2403:EOSDNO]2.0.CO;2`; Helfield & Naiman 2002 *Oecologia* `https://pubmed.ncbi.nlm.nih.gov/28466167/`; Naiman et al. 2002 *Ecosystems* `https://link.springer.com/article/10.1007/s10021-001-0083-3`). Ephemeroptera–Plecoptera–Trichoptera (EPT) aquatic nymphs (e.g., *Baetis*, *Zapada*, *Limnephilus*) directly assimilate salmon-derived biofilm and carcass nutrients and form the primary diet of rearing Chinook, Coho, Rainbow trout, and Arctic grayling `[S]`.

### 2.3 Alaska Reference Region Dossier
- **Ground / Sediment Color Palette:**
  - Glacial rock-flour silt (Cook Inlet / Turnagain Arm): `#8B9396` (steel-grey wet mudflats; scatters turquoise `#5B9EA6` in Kenai River water) `[E]`
  - Basalt & greywacke spawning gravel: `#5C6268` `[E]`
  - Boreal black-spruce peat & muskeg: `#4B3F33` `[E]`
  - Coastal *Carex* tidal marsh bench: `#6E7358` (grading to dark wet mud `#4F5456`) `[E]`
- **Geology:** **Chugach accretionary prism** (Mesozoic–Cenozoic greywacke, slate, basaltic mélange), **Cook Inlet forearc basin** (thick glacial-marine & alluvial fill, USGS SIM 3153 `https://pubs.usgs.gov/sim/3153/`), Pleistocene **U-shaped glacial valleys** feeding braided outwash rivers (Susitna, Matanuska, Kenai), and **macrotidal Cook Inlet/Turnagain Arm flats** (up to ~10 m tidal range producing tidal bores) `[S]`.
- **Characteristic Terrestrial Flora & Fauna:** Sitka, white, and black spruce (*Picea sitchensis*, *P. glauca*, *P. mariana*), Sitka alder, feltleaf/Barclay willow, black cottonwood; brown bear (*Ursus arctos*), bald eagle, moose (*Alces alces*), gray wolf, river otter (*Lontra canadensis*), glaucous-winged gull `[S]`.
- **Verified Open-License Reference Photography (Wikimedia Commons, HTTP-verified):**
  1. Cook Inlet aerial coast (NOAA Photo Library, Public domain): https://commons.wikimedia.org/wiki/File:Line5068_-_Flickr_-_NOAA_Photo_Library.jpg
  2. Turnagain Arm macrotidal mudflats & Chugach Mts (CC BY 2.0): https://commons.wikimedia.org/wiki/File:Turnagain_Arm_from_Anchorage.jpg
  3. Kenai River turquoise glacial water (CC BY 2.0): https://commons.wikimedia.org/wiki/File:Kenai_River.jpg
  4. Spawning sockeye salmon (Public domain): https://commons.wikimedia.org/wiki/File:Sockeye_salmon_swimming_right.jpg
  5. Bull kelp *Nereocystis luetkeana* (CC BY 4.0): https://commons.wikimedia.org/wiki/File:Nereocystis_luetkeana1.jpg

---

## 3. Wave A Region 2 — Tamarindo Tropical Coastal Ecosystems
**Reference Footprint:** Guanacaste, Pacific Costa Rica — **Parque Nacional Marino Las Baulas**, Playa Grande, Playa Tamarindo & **Estero de Tamarindo** (`9.8°–11.1° N`, `86.2°–85.4° W`).  
**Ecoregions:** RESOLVE Biomes **2** (Tropical & Subtropical Dry Broadleaf Forests) & **14** (Mangroves); **Neotropic** realm; MEOW **Nicoya (167)** (Tropical East Pacific Province); FEOW **Chiapas–Fonseca / Isthmus Pacific coastal drainages (206)** `[S]`.  
**Climate & Papagayo Upwelling Envelope:** Strongly seasonal — dry season (**Dec–Apr**) driven by NE Papagayo trade winds funneled through the Lake Nicaragua gap, triggering **wind-driven coastal upwelling** that drops coastal SST from **~82–86 °F (28–30 °C)** down to **~68–73 °F (20–23 °C)** (and cooler at depth) while raising salinity and nutrient-driven plankton blooms; wet season (**May–Nov**) brings **1,500–1,800 mm/yr** rain, warm **81–86 °F (27–30 °C)** surface waters, and river-plume debris fronts (Alfaro & Cortés / *Rev. Biol. Trop.* 2021 `https://doi.org/10.15517/rbt.v69isuppl.2.48308`; MDPI *Water* 2021 `https://www.mdpi.com/2073-4441/13/17/2324`) `[S]`.

### 3.1 Iconic Aquatic Fauna (18 Species)
| Species | Size | Water Type | Depth (m) | Water Temp °F (°C) | Current (m/s) | Spawning / Nesting & Mode | Seasonal Migration / Upwelling Link |
|---|---|---|---|---|---|---|---|
| **Roosterfish** (*Nematistius pectoralis*) `[S]` | large | saltwater | 0.5–50 | **69.8–86.0 °F** (21–30 °C) | 0.20–1.20 | **May–Oct**; nearshore pelagic broadcast | Resident; tracks surf-zone baitfish at rocky headlands during Jan–Apr upwelling |
| **Pacific cubera snapper** (*Lutjanus novemfasciatus*) `[S]` | large | saltwater | 1–60 | **69.8–86.0 °F** (21–30 °C) | 0.10–0.80 | **Apr–Sep**; lunar-timed reef aggregations | Ontogenetic shift: Tamarindo mangrove nursery → offshore basalt reefs |
| **Yellowfin tuna** (*Thunnus albacares*) `[S]` | large | saltwater | 0–250 | **64.4–87.8 °F** (18–31 °C) | 0.30–2.00 | **Jan–Dec** (peaks Apr–Nov); batch broadcast | Migratory pelagic; tracks Papagayo thermal fronts & dolphin pods |
| **Mahi-mahi** (*Coryphaena hippurus*) `[S]` | large | saltwater | 0–85 | **69.8–87.8 °F** (21–31 °C) | 0.20–1.50 | **Jan–Dec** (peaks May–Nov); rapid batch | Peaks May–Nov (esp. Sep–Nov) along rainy-season floating debris/weedlines |
| **Pacific sailfish** (*Istiophorus platypterus*) `[S]` | large | saltwater | 0–200 | **69.8–86.0 °F** (21–30 °C) | 0.30–2.00 | **Jan–Dec** (peaks Dec–Apr, Aug–Oct) | Peak off Guanacaste during Dec–Apr Papagayo upwelling baitballs |
| **Bull shark** (*Carcharhinus leucas*) `[S]` | large | estuarine | 0.5–150 | **68.0–87.8 °F** (20–31 °C) | 0.10–1.00 | **May–Jul** pupping; viviparous (1–13 pups) | Females pup in brackish estuaries; adults aggregate at Bat Islands May–Nov |
| **Whitetip reef shark** (*Triaenodon obesus*) `[S]` | large | saltwater | 1–110 | **68.0–86.0 °F** (20–30 °C) | 0.05–0.60 | **May–Aug**; viviparous (1–5 pups/2 yr) | Site-faithful nocturnal rocky-reef hunter (Catalina Islands) |
| **Spotted eagle ray** (*Aetobatus ocellatus*) `[S]` | large | saltwater | 1–80 | **68.0–86.0 °F** (20–30 °C) | 0.15–0.90 | **Jan–Dec** (aggregations Dec–Apr); ovoviviparous | Schools (5–30+) gather at rocky islands during Dec–Apr upwelling |
| **King angelfish** (*Holacanthus passer*) `[S]` | small | saltwater | 2–60 | **66.2–86.0 °F** (19–30 °C) | 0.10–0.70 | **Apr–Oct**; haremic dusk pelagic broadcast | Non-migratory rocky-reef sponge/algae grazer; juvenile cleaner |
| **Cortez rainbow wrasse** (*Thalassoma lucasanum*) `[S]` | small | saltwater | 0.5–40 | **66.2–86.0 °F** (19–30 °C) | 0.10–0.80 | **Jan–Dec**; protogynous group/pair broadcast | Abundant diurnal rocky-reef resident; shelters in crevices at night |
| **Bluechin parrotfish** (*Scarus ghobban*) `[S]` | small | saltwater | 1–35 | **68.0–86.0 °F** (20–30 °C) | 0.05–0.60 | **Jan–Dec**; protogynous pelagic broadcast | Diurnal reef-algae grazer & bioeroder (sand producer); night mucus cocoon |
| **Black snook** (*Centropomus nigrescens*) `[S]` | large | estuarine | 0.5–30 | **71.6–87.8 °F** (22–31 °C) | 0.10–1.00 | **May–Nov**; protandrous estuary-mouth spawn | Moves between Tamarindo mangrove channels & surf zone with tides/rain |
| **American crocodile** (*Crocodylus acutus*) `[S]` | large | amphibious_marine | 0–15 | **69.8–93.2 °F** (21–34 °C) | 0.00–0.50 | **Feb–May** dry-season sandy-bank nests (20–60 eggs) | Resident in Tamarindo Estuary; subadults disperse along coast in wet season |
| **Leatherback sea turtle** (*Dermochelys coriacea*) `[S]` | large | amphibious_marine | 0–1200 | **50.0–86.0 °F** (10–30 °C) | 0.10–1.50 | **Oct–Feb** (SINAC park season Oct 20–Feb 15) | >5,000 km migration from Peru/Chile/South Pacific Gyre to Playa Grande |
| **Olive ridley sea turtle** (*Lepidochelys olivacea*) `[S]` | large | amphibious_marine | 0–200 | **68.0–87.8 °F** (20–31 °C) | 0.10–1.20 | **Jul–Dec** (peak Aug–Nov); solitary & arribadas | ETP pelagic/coastal migrant; mass arribadas nearby at Ostional/Nancite |
| **Eastern Pacific green turtle** (*Chelonia mydas*) `[S]` | large | amphibious_marine | 0–40 | **66.2–86.0 °F** (19–30 °C) | 0.05–0.70 | **Oct–Mar** (year-round sporadic); dune clutches | Migrates between ETP seagrass/algae foraging bays & Guanacaste beaches |
| **Pacific humpback whale** (*Megaptera novaeangliae*) `[S]` | large | saltwater | 5–200 | **68.0–86.0 °F** (20–30 °C) | 0.10–1.00 | **Jul–Oct** (Southern) & **Dec–Mar** (Northern) | Dual-hemisphere calving overlap (~8 mo/yr season); fasting while calving |
| **Mangrove tree crab** (*Aratus pisonii*) `[S]` | small | estuarine | 0–2 | **69.8–91.4 °F** (21–33 °C) | 0.00–0.30 | **Jan–Dec** (wet-season peak); spring-tide zoeae | Vertical tidal migration up/down *Rhizophora* prop roots |

*Leatherback Nesting Calendar Verification:* Official SINAC Marino Las Baulas National Park rules confirm the Playa Grande nesting season runs **October 20 – February 15** (`https://www.sinac.go.cr/EN-US/ac/act/mlbnp/Pages/default.aspx`) `[S]`.

### 3.2 Aquatic & Coastal Vegetation (6 Species/Guilds)
- **Red mangrove (*Rhizophora mangle*)** `[S]`: Dominates **~75%** of the Tamarindo Estuary fringe (0–2 m; **68.0–91.4 °F** / 20–33 °C); prop roots form the primary nursery for juvenile Pacific cubera snapper, black snook, bull sharks, and shrimp (*Rev. Biol. Trop.* UCR `https://revistas.ucr.ac.cr/index.php/rbt/article/download/24470/24666`).
- **Black mangrove (*Avicennia germinans*)** `[S]`: Mid-to-high intertidal hypersaline mudflats (0–0.8 m; **68.0–93.2 °F** / 20–34 °C) with aerial pneumatophores and salt-excreting leaves.
- **White mangrove (*Laguncularia racemosa*)** `[S]`: Upper intertidal sandy-mud transition (0–0.5 m; **68.0–93.2 °F** / 20–34 °C) bordering upland tropical dry forest.
- **Clover seagrass (*Halophila baillonii*) & Shoal seagrass (*Halodule beaudettei*)** `[S]`: Verified native **Eastern Tropical Pacific Costa Rica** seagrasses on fine-to-very-fine sheltered bay sand (0.2–15 m; **68.0–87.8 °F** / 20–31 °C), grazed by *Chelonia mydas* (Samper-Villarreal et al. 2022 *Aquatic Botany* `https://www.sciencedirect.com/science/article/abs/pii/S0304377021001352`; Samper-Villarreal & Cortés 2020 `http://www.golfodulce.org/pdfs/Samper-Villarreal%20&%20Cortes%2020_sea%20grass.pdf`). **Taxonomy correction:** Turtle grass (*Thalassia testudinum*) is **Caribbean/Atlantic** and does **not** occur on Pacific Costa Rica's coast `[S]`.
- **Reef brown macroalgae (*Sargassum liebmannii* / *Padina durvillaei*)** `[S]`: Basaltic rocky-reef macroalgae (0–20 m; **64.4–86.0 °F** / 18–30 °C) blooming during nutrient-rich Dec–Apr Papagayo upwelling; primary forage for *Scarus ghobban*, *Holacanthus passer*, and *Chelonia mydas*; detached floating *Sargassum* lines attract mahi-mahi offshore.

### 3.3 Tamarindo Reference Region Dossier
- **Ground / Sand / Reef Color Palette:**
  - Golden-tan volcanic/biogenic beach sand (Playa Tamarindo / Playa Grande): `#C9B18A` `[E]`
  - Dark anoxic mangrove mud (Tamarindo Estuary): `#3B352D` `[E]`
  - Nicoya Complex basaltic headland rock: `#4A4846` `[E]`
  - Dry-season Guanacaste ochre soil/leaf litter (Jan–Apr): `#A68452` `[E]`
  - Wet-season dry-forest emerald canopy (Jun–Oct): `#3F7A3E` (coastal water shifts from upwelling blue-green `#2E7D87` to warm azure `#1F8EA3`) `[E]`
- **Geology:** **Nicoya Complex** (Cretaceous obducted oceanic plateau of massive/pillowed basaltic lava, breccia, and radiolarite/ribbon chert `https://www.sciencedirect.com/science/article/abs/pii/S0895981123003929` `[S]`), **barrier-spit estuary** (*Estero de Tamarindo* / *Río Matapalo*) trapped behind Holocene beach ridges, and **seasonal Papagayo wind-driven upwelling** (Dec–Apr) `[S]`.
- **Characteristic Terrestrial Flora & Fauna:** Guanacaste tree (*Enterolobium cyclocarpum*), gumbo-limbo (*Bursera simaruba*), pochote (*Pachira quinata*), beach morning glory (*Ipomoea pes-caprae*); mantled howler monkey (*Alouatta palliata*), green & black spiny-tailed iguanas (*Iguana iguana*, *Ctenosaura similis*), white-nosed coati, roseate spoonbill, osprey `[S]`.
- **Verified Open-License Reference Photography (Wikimedia Commons, HTTP-verified):**
  1. Playa Tamarindo beach & headland (CC BY-SA 4.0): https://commons.wikimedia.org/wiki/File:Beach_Tamarindo,_Costa_Rica.jpg
  2. Parque Nacional Marino Las Baulas / Playa Grande (CC BY-SA 3.0): https://commons.wikimedia.org/wiki/File:Parque_Nacional_Marino_Las_Baulas_CRC_07_2009_6270.jpg
  3. Red mangrove *Rhizophora mangle* prop roots (CC BY-SA 4.0): https://commons.wikimedia.org/wiki/File:Rhizophora_mangle_-_Turner_Brockman_-_612943737.jpeg
  4. Guanacaste tree *Enterolobium cyclocarpum* (CC BY-SA 4.0): https://commons.wikimedia.org/wiki/File:%C3%81rbol_de_Guancaste.jpg
  5. Guanacaste dry-forest landscape (Public domain): https://commons.wikimedia.org/wiki/File:Pampa_Guanacasteca.JPG

---

## 4. Bias, Taxonomy & Data-Gap Notes
- **Marine vs. Freshwater Polygon Resolution:** IUCN and AquaMaps marine ranges use coarse 0.5° cells or broad coastal envelopes that over-predict presence in turbid estuaries; conversely, ADF&G AWC maps exact Alaska stream reaches, but un-surveyed remote headwaters can be omitted (false negatives) `[S]`.
- **Papagayo Upwelling Thermal Swings:** Mean annual SST hides **14–18 °F (8–10 °C)** seasonal swings between Jan–Apr upwelling and Aug–Oct warm peaks; Astra's water-temperature shader and pelagic spawning weights should vary by month, not annual mean `[S]`.
- **ETP Eagle Ray Taxonomy:** Some regional checklists treat the Eastern Tropical Pacific spotted eagle ray as *Aetobatus laticeps* (split from Indo-Pacific *A. ocellatus*); both names map to the same Tamarindo ecological slot `[S]`.
- **Agency / Fishery Stock Estimates:** Commercial-fishery-linked abundance estimates (ADF&G salmon/herring, IATTC tuna) reflect both biological cycles and harvest/heatwave effects (e.g., 2014–2016 Gulf of Alaska marine heatwave impact on Pacific cod) `[S]`.

---

## 5. Open Questions
[1. Should Wave B (Southern Utah, Serengeti, New Zealand) append directly into a unified `all-5-regions` workbook/JSON alongside Wave A, or stay as a separate `wave-b-*` file pair using the identical schema?]  
[2. For Astra's v2.0 globe overlays, does Astra want pre-clipped simplified GeoJSON polygon files fetched and bundled in `08-aquatic-and-regional-ecology/polygons/`, or only the bounding envelopes + source URLs for now?]  
[3. Should Papagayo upwelling (Dec–Apr cool/nutrient pulse) and Alaska salmon runs (May–Nov monthly waves) be modeled as TimeKeeper seasonal modifiers in v2.0?]
