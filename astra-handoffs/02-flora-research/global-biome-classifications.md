# Global biome classifications: the best resources, from a biologist's perspective
Booky research for Josh, Dec 19, 2026 (AKST). Question: "what are the best resources for biome divisions of the planet. search this from the perspective of a biologist"
Tags: [S] sourced (link given), [E] estimated or reasoned (math shown), [U] unverified.
Link check, Dec 19, 2026: every URL below was fetched. Publisher pages at OUP, Wiley, Science and Zenodo return **403 to curl** (bot wall). The OUP, Science, Nature and Zenodo pages load through the fetch tool. Three Wiley DOI links (Dantas 2016, Bond 2005, Ratnam 2011) timed out in the fetch tool, but the DOI registry and Crossref confirm each DOI resolves to the right paper. No 404s among the cited links.

## 0. The biologist's framing: three kinds of "biome map"
- **Functional / process-based:** units are grouped by shared ecological processes and assembly filters (climate, resources, disturbance such as fire and herbivory, biotic interactions). Main example: IUCN GET [S](https://www.nature.com/articles/s41586-022-05318-4).
- **Biogeographic / evolutionary:** units are grouped by shared species assemblages and evolutionary history (endemism, realms). Examples: WWF/RESOLVE ecoregions, MEOW, FEOW [S](https://www.cbd.int/doc/articles/2002-/A-00513.pdf).
- **Climate-envelope proxies:** vegetation is predicted from climate alone. Examples: Whittaker, Holdridge, Köppen-Geiger, Walter's zonobiomes. Köppen was built to classify *climates*, and Beck et al. pitch their maps for "species and vegetation distribution modeling" [S](https://www.nature.com/articles/sdata2018214).
- Why the distinction matters: at intermediate rainfall (1,000–2,500 mm/yr) with mild seasonality (<7 dry months), tree cover is **bimodal**, and only fire separates savanna from forest. These may be alternative states across large areas, including parts of Amazonia and the Congo [S](https://doi.org/10.1126/science.1210465) (Staver, Archibald & Levin 2011, *Science*). So one climate can hold two biomes, and a climate map can't choose between them [E].

## 1. Modern gold standard, all realms, functional: IUCN Global Ecosystem Typology
- **Paper:** Keith et al. 2022, "A function-based typology for Earth's ecosystems", *Nature*, open access [S](https://www.nature.com/articles/s41586-022-05318-4). The IUCN report is *GET 2.0* (2020) [S](https://portals.iucn.org/library/node/49250).
- **Counts:** the paper defines **25 functional biomes** and **110 ecosystem functional groups** (EFGs) [S](https://www.nature.com/articles/s41586-022-05318-4). It lists **5 core realms**: terrestrial, freshwater (including inland saline waters), marine, subterranean and atmospheric. The atmospheric realm's lower levels were left unresolved [S](same). Transitional realms cover the interfaces, such as floodplains and estuaries [S](same).
- **Portal:** [global-ecosystems.org](https://global-ecosystems.org/) shows **4 core realms** plus **6 transitional realms** [S]. Biomes / EFGs per realm, as shown on the portal [S]:

  | Realm | Biomes | EFGs |
  |---|---|---|
  | Terrestrial | 7 | 34 |
  | Marine | 4 | 24 |
  | Freshwater | 3 | 22 |
  | Subterranean | 2 | 3 |
  | Marine–Terrestrial | 3 | 7 |
  | Subterranean–Freshwater | 2 | 4 |
  | Freshwater–Marine | 1 | 3 |
  | Marine–Freshwater–Terrestrial | 1 | 3 |
  | Subterranean–Marine | 1 | 3 |
  | Terrestrial–Freshwater | 1 | 7 |
  | **Total** | **25** | **110** |

  The totals are my sums of the portal figures [E], and they match the paper's 25 and 110 [S].
- **Hierarchy:** 6 levels. Levels 1–3 are global (realm, functional biome, EFG). Level 4 is ecoregional expressions of EFGs, and levels 5–6 link to national classifications [S](https://www.nature.com/articles/s41586-022-05318-4). The IUCN page also describes the six-level hierarchy [S](https://iucn.org/resources/conservation-tool/iucn-global-ecosystem-typology).
- **GIS:** "Indicative distribution maps for Ecosystem Functional Groups – Level 3", Zenodo, v2023-11-08 [S](https://zenodo.org/records/10081251). The paper's data link, doi 10.5281/zenodo.3546513 [S](https://zenodo.org/records/3546513), resolves to the same record (checked through the Zenodo API).
- **Strengths:** it covers land, sea, fresh water, underground and transitions in one scheme. It defines units by function, including disturbance regimes, rather than climate alone [S](https://www.nature.com/articles/s41586-022-05318-4). It is the reference for the IUCN Red List of Ecosystems [S](https://iucn.org/resources/conservation-tool/iucn-global-ecosystem-typology).
- **Limitations:** the authors say maps for only **60–80 of the 110 EFGs** are "potentially suitable for global spatial analysis" [S](https://www.nature.com/articles/s41586-022-05318-4). The maps are *indicative*. The upper levels deliberately ignore species composition, so use levels 4–6 for endemism questions [S](same). The appendix profiles are labelled "v2.1" [S](same), so the version naming (2.0 report vs 2.1 profiles) is slightly inconsistent [E].

## 2. Terrestrial conservation and mapping standard, biogeographic
### RESOLVE Ecoregions 2017 (Dinerstein et al. 2017, *BioScience*)
- **Paper:** "An Ecoregion-Based Approach to Protecting Half the Terrestrial Realm", doi 10.1093/biosci/bix014 [S](https://academic.oup.com/bioscience/article/67/6/534/3102935). It revises the 2001 WWF map [S](same).
- **Counts:** **846 terrestrial ecoregions nested within 14 terrestrial biomes** [S](same). I checked the official shapefile myself: 846 ecoregions with unique IDs, 14 biome numbers, and **8 realms** (Afrotropic, Antarctica, Australasia, Indomalayan, Nearctic, Neotropic, Oceania, Palearctic), plus one "Rock and Ice" record marked N/A [E](https://storage.googleapis.com/teow2016/Ecoregions2017.zip). The paper's text says "seven biogeographical realms" [S](same). That wording conflicts with the 8 realms in the data and with Olson's eight [E].
- **Downloads:** map and shapefile (CC-BY 4.0) at [ecoregions.appspot.com](https://ecoregions.appspot.com/). The URL cited in the paper, ecoregions2017.appspot.com, redirects there [S]. Direct zip: [Ecoregions2017.zip](https://storage.googleapis.com/teow2016/Ecoregions2017.zip). Also on [Google Earth Engine](https://developers.google.com/earth-engine/datasets/catalog/RESOLVE_ECOREGIONS_2017) and [ArcGIS](https://www.arcgis.com/home/item.html?id=37ea320eebb647c6838c23f72abae5ef) [S].
- **Changes from 2001:** the Arabian Peninsula, some African dry ecoregions, Antarctica and the southeastern US [S](https://academic.oup.com/bioscience/article/67/6/534/3102935).

### WWF Terrestrial Ecoregions of the World (Olson et al. 2001, *BioScience*)
- **Counts:** "We subdivided the terrestrial world into **14 biomes and eight biogeographic realms**… Nested within these are **867 ecoregions**" [S](https://www.cbd.int/doc/articles/2002-/A-00513.pdf) (full text hosted by CBD). Paper: [OUP](https://academic.oup.com/bioscience/article-abstract/51/11/933/227116) [S].
- Ecoregions are defined as distinct assemblages of communities and species, with boundaries approximating their extent before major land-use change [S](same OUP page).

### One Earth Bioregions 2023
- **185 bioregions** nested within realms. They were built by intersecting biomes with large topographic features and ecoregional groupings [S](https://www.oneearth.org/bioregions-2023/).
- It builds on Ecoregions 2017 [S](https://www.oneearth.org/what-is-a-bioregion/). One Earth lists **14 realm groupings** (for example, the Nearctic is split into Subarctic America and Northern America) [S](https://www.oneearth.org/bioregions-2023/).
- ⚠️ One Earth says Dinerstein et al. identified **844** ecoregions [S](https://www.oneearth.org/ecoregion-list/). The paper and the shapefile both give 846 [S][E]. Use 846.
- It is a communication and philanthropy framework, not a peer-reviewed classification [E, based on the page's stated uses].

## 3. Foundational ecological frameworks (climate envelopes and textbooks)
- **Whittaker (1975), *Communities and Ecosystems* (2nd ed.; 1st ed. 1970):** biome-types are plotted as mean annual precipitation against mean annual temperature [S](https://en.wikipedia.org/wiki/Biome) (tertiary source). Strength: simple and widely taught. Limit: vegetation structure only, with no disturbance or history [E].
- **Holdridge life zones (1947; updated 1967):** three axes: mean annual **biotemperature** (temperatures below 0 °C or above 30 °C counted as 0), annual precipitation, and the **PET ratio** (potential evapotranspiration / precipitation) [S](https://en.wikipedia.org/wiki/Holdridge_life_zones). It assumes climax vegetation can be mapped once climate is known [S](same).
- **Walter & Breckle, *Walter's Vegetation of the Earth* (4th ed. 2002):** **9 zonobiomes** (ZB I–IX), defined by climate and zonal soils, plus orobiomes (altitude) and pedobiomes (soil) [S](https://en.wikipedia.org/wiki/Biome). Walter treats savannas as large-scale pedobiomes [S](https://link.springer.com/chapter/10.1007/978-3-662-06812-0_19). I did not verify the Walter-Lieth climate diagram format from a primary source [U].
- **Bailey ecoregions (USFS):** Bailey 2014, *Ecoregions: The ecosystem geography of the oceans and continents*, 2nd ed., covers land and ocean zones and fire regimes [S](https://research.fs.usda.gov/treesearch/80219).
- **Köppen-Geiger:** Beck et al. 2018, 1 km maps for present (1980–2016) and future [S](https://www.nature.com/articles/sdata2018214). Data: [gloh2o.org/koppen](https://www.gloh2o.org/koppen/) [S]. It is a climate classification, so treat it as an input, not a biome map [E].

## 4. Marine and freshwater
- **MEOW** (Spalding et al. 2007, *BioScience*): "a nested system of **12 realms, 62 provinces, and 232 ecoregions**" for **coastal and shelf** waters [S](https://academic.oup.com/bioscience/article/57/7/573/238419). Download: [Marine Regions](https://www.marineregions.org/downloads.php) [S].
- **Longhurst provinces** (pelagic, biogeochemical): 4 biomes (Polar, Westerlies, Trade-Winds, Coastal Boundary Zone), subdivided into provinces. The boundaries shift with the seasons [S](https://geo.abds.is/geonetwork/srv/api/records/e903ac58-ff9b-40aa-b2f6-1592a46b4f41). The Marine Regions v4 (2010) layer on ArcGIS has **54 province features** [E](https://services.arcgis.com/bDAhvQYMG4WL8O5o/ArcGIS/rest/services/Global_Biogeochemical_Provinces__Longhurst_/FeatureServer/0), which I counted from its attributes. Download page: [Marine Regions](https://www.marineregions.org/downloads.php) [S].
- **FEOW** (Abell et al. 2008, *BioScience*): **426 freshwater ecoregions**, mostly following watersheds, excluding Antarctica, Greenland and some small islands. Delineation was driven mainly by fish [S](https://www.feow.org/files/downloads/Abell_et_al_08_BioScience.pdf). The site confirms 426 units [S](https://feow.org/background). The shapefile boundaries were updated in 2013 to follow HydroBASINS [S](https://www.feow.org/download).

## 5. Key reviews and critiques
- **Mucina 2019, "Biome: evolution of a crucial ecological and biogeographical concept", *New Phytologist* 222: 97–114** [S](https://pmc.ncbi.nlm.nih.gov/articles/PMC6590505/). The major drivers are "Macroclimate, soil, water and, finally, disturbance" [S](same). Feedbacks involving fire and megaherbivore grazing can create multiple stable biome states [S](same). Regional comparisons show that the expected convergence across continents is "seldom realized", which points to strong biogeographic contingency [S](same).
- **Moncrieff, Bond & Higgins 2016, *Journal of Biogeography*** (the "Higgins et al. 2016" in the brief): structural and functional divergence occurs within biomes across floristically distinct regions, and multiple stable biome states are possible under the same climate [S](https://doi.org/10.1111/jbi.12701).
- **Bond 2005, *Journal of Vegetation Science*, "Large parts of the world are brown or black":** climate sets limits to growth, but large areas are controlled by consumers (large herbivores and fire) rather than being at equilibrium with climate [S](https://doi.org/10.1111/j.1654-1103.2005.tb02364.x) (abstract).
- **Dantas et al. 2016, *Ecology Letters*:** fire feedbacks keep savanna and forest as alternative states in the Neotropics and Afrotropics. Fire vs herbivory feedbacks separate wooded grassland from savanna in Africa [S](https://doi.org/10.1111/ele.12537).
- **Ratnam et al. 2011:** savannas are often mislabelled as forests, which matters for restoration and carbon policy [S](https://doi.org/10.1111/j.1466-8238.2010.00634.x) (title and DOI only; abstract not read) [U on details].

## 6. Which resource to pick, by biological question
| Biological question | Best pick | Why |
|---|---|---|
| Ecosystem function, risk of collapse, restoration, Red List of Ecosystems | IUCN GET 2.x | Function-based, all realms, 110 EFGs [S] |
| Where distinct species assemblages live; conservation planning; representativeness | RESOLVE 2017 (land), MEOW (coast), FEOW (fresh water) | Biogeographic units built on endemism [S] |
| Open-ocean productivity and pelagic ecology | Longhurst provinces | Based on physical forcing of phytoplankton [S] |
| Teaching climate–vegetation relationships; simple baselines | Whittaker, Holdridge, Walter | Transparent climate envelopes [S] |
| Climate inputs for models | Köppen-Geiger (Beck 2018) | 1 km climate classes, not biomes [S] |
| Savanna vs forest, fire or herbivory questions | GET + disturbance literature (Staver 2011, Bond 2005) | Climate alone can't separate alternative states [S] |
| Public outreach, bioregional framing | One Earth Bioregions 2023 | 185 nested bioregions [S] |

## 7. Bias and funding notes
- **IUCN GET:** framed around conservation policy and the CBD post-2020 framework [S](https://www.nature.com/articles/s41586-022-05318-4). Funded by the PLuS Alliance, ARC Linkage grants and the MAVA Foundation, with support from the IUCN Commission on Ecosystem Management. The authors declare no competing interests [S](same). It is expert consensus rather than a data-driven clustering [E].
- **RESOLVE 2017:** an advocacy paper arguing for protecting "half the terrestrial realm", tied to RESOLVE and Nature Needs Half [S](https://academic.oup.com/bioscience/article/67/6/534/3102935). The units are still useful for science, but the framing is a campaign [E].
- **FEOW:** WWF/TNC project, supported partly by grants from the **Coca-Cola Company** and JohnsonDiversey, plus USAID (Parks in Peril) [S](https://www.feow.org/files/downloads/Abell_et_al_08_BioScience.pdf).
- **One Earth:** an NGO. Its framework has not been peer-reviewed as far as I found, and its ecoregion count (844) is off [S][E].
- **Weight of evidence:** the peer-reviewed primary papers (Keith 2022, Olson 2001, Dinerstein 2017, Spalding 2007, Abell 2008, Mucina 2019) carry the most weight. Wikipedia is used only for the textbook frameworks [E].

## Open questions
[Why does Dinerstein 2017 say "seven" realms when the shapefile and Olson 2001 have eight?]
[Longhurst province count: 54 in the v4 layer; I did not check Longhurst's book for the original count.]
[Walter-Lieth climate diagram details not checked against a primary source.]
[Whether GET level-4 (ecoregional) units are available as a downloadable layer.]
