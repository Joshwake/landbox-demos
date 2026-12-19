/**
 * Landbox v2.0 — Procedural Low-Poly Small Animal Model Library
 * 30 static, flat-shaded, instancing-ready small fauna models across all 14 RESOLVE biomes.
 *
 * Conventions:
 * - Y-up right-handed meters (y = 0 ground plane, footprint centered at X=0, Z=0).
 * - Non-indexed flat-shaded triangles with per-face normals and vertex RGB colors (0..1).
 * - Static poses only (no skeletal rigs or animation), ZERO external props.
 * - Small animals only (size_class: "small"); large megafauna reserved for ChatGPT Astra.
 * - Deterministic seeded PRNG for subtle organic variation in group layouts.
 */

export const RESOLVE_BIOMES = {
  1:  { id: 1,  shortName: 'Tropical moist forest',      color: '#38A700' },
  2:  { id: 2,  shortName: 'Tropical dry forest',        color: '#CCCD65' },
  3:  { id: 3,  shortName: 'Tropical conifer forest',    color: '#88CE66' },
  4:  { id: 4,  shortName: 'Temperate broadleaf forest', color: '#00734C' },
  5:  { id: 5,  shortName: 'Temperate conifer forest',   color: '#458970' },
  6:  { id: 6,  shortName: 'Boreal forest / Taiga',      color: '#7AB6F5' },
  7:  { id: 7,  shortName: 'Tropical savanna',           color: '#FEAA01' },
  8:  { id: 8,  shortName: 'Temperate grassland',        color: '#FEFF73' },
  9:  { id: 9,  shortName: 'Flooded grassland',          color: '#BEE7FF' },
  10: { id: 10, shortName: 'Montane grassland',          color: '#D6C39D' },
  11: { id: 11, shortName: 'Tundra',                     color: '#9ED7C2' },
  12: { id: 12, shortName: 'Mediterranean',              color: '#FE0000' },
  13: { id: 13, shortName: 'Desert & xeric shrub',       color: '#CC6767' },
  14: { id: 14, shortName: 'Mangroves',                  color: '#FE01C4' },
};

export const VALID_REALMS = [
  'Nearctic', 'Palearctic', 'Neotropic', 'Afrotropic', 'Indomalayan', 'Australasia', 'Oceania'
];

export const VALID_HABITATS = ['land', 'tree', 'water', 'air', 'burrow'];

export const SMALL_ANIMAL_CATALOG = [
  // ==================== SNAKES (5) ====================
  {
    id: 'western-diamondback',
    name: 'Western Diamondback Rattlesnake',
    latin: 'Crotalus atrox',
    category: 'snake',
    size_class: 'small',
    resolve_biome_ids: [13, 8, 12],
    resolve_realms: ['Nearctic'],
    habitat: 'land',
    realLengthM: 1.25,
    footprintRadiusM: 0.28,
    paletteHex: ['#a88d68', '#5c4630', '#dfd2b8', '#221c16'],
    notes: 'Coiled desert pit viper with triangular head, dark dorsal diamonds, and raised segmented tail rattle.',
    params: { style: 'rattle-coil', radius: 0.026, coilR: 0.17, turns: 1.65, headScale: 1.45, pattern: 'diamond', rattle: true, liftHead: 0.11 }
  },
  {
    id: 'emerald-tree-boa',
    name: 'Emerald Tree Boa',
    latin: 'Corallus caninus',
    category: 'snake',
    size_class: 'small',
    resolve_biome_ids: [1],
    resolve_realms: ['Neotropic'],
    habitat: 'tree',
    realLengthM: 1.45,
    footprintRadiusM: 0.24,
    paletteHex: ['#1d9c44', '#f2f7ea', '#d6c848', '#145828'],
    notes: 'Compact saddle-draped bright emerald arboreal constrictor with pale cream dorsal bars and broad triangular head.',
    params: { style: 'arboreal-coil', radius: 0.025, coilR: 0.15, turns: 1.85, headScale: 1.4, pattern: 'bars', rattle: false, liftHead: 0.09 }
  },
  {
    id: 'common-garter-snake',
    name: 'Common Garter Snake',
    latin: 'Thamnophis sirtalis',
    category: 'snake',
    size_class: 'small',
    resolve_biome_ids: [4, 5, 6, 8, 9],
    resolve_realms: ['Nearctic'],
    habitat: 'land',
    realLengthM: 0.72,
    footprintRadiusM: 0.26,
    paletteHex: ['#2b3b2c', '#e6cf4c', '#586b42', '#171c16'],
    notes: 'Slender S-curved meadow snake in dark olive-black with bright yellow longitudinal stripe and slim head.',
    params: { style: 's-wave', radius: 0.015, length: 0.56, amp: 0.11, headScale: 1.1, pattern: 'stripe', rattle: false, liftHead: 0.04 }
  },
  {
    id: 'european-adder',
    name: 'European Adder',
    latin: 'Vipera berus',
    category: 'snake',
    size_class: 'small',
    resolve_biome_ids: [4, 5, 6, 10, 11],
    resolve_realms: ['Palearctic'],
    habitat: 'land',
    realLengthM: 0.62,
    footprintRadiusM: 0.22,
    paletteHex: ['#8c8478', '#2a221d', '#b8ad9c', '#b83c24'],
    notes: 'Compact basking northern viper with stark dark dorsal zigzag bands and coppery-red eye accents.',
    params: { style: 'bask-coil', radius: 0.019, coilR: 0.13, turns: 1.35, headScale: 1.3, pattern: 'zigzag', rattle: false, liftHead: 0.05 }
  },
  {
    id: 'banded-sea-krait',
    name: 'Banded Sea Krait',
    latin: 'Laticauda colubrina',
    category: 'snake',
    size_class: 'small',
    resolve_biome_ids: [14, 1, 2],
    resolve_realms: ['Indomalayan', 'Australasia', 'Oceania'],
    habitat: 'water',
    realLengthM: 1.10,
    footprintRadiusM: 0.34,
    paletteHex: ['#5c92b0', '#181c22', '#e8dc82', '#d2e2ec'],
    notes: 'Bold blue-grey and jet-black ringed sea snake in a sinuous swimming S-curve with flattened paddle tail.',
    params: { style: 'swim-wave', radius: 0.018, length: 0.72, amp: 0.13, headScale: 1.05, pattern: 'bands', paddleTail: true, liftHead: 0.03 }
  },

  // ==================== LIZARDS (5) ====================
  {
    id: 'eastern-collared-lizard',
    name: 'Eastern Collared Lizard',
    latin: 'Crotaphytus collaris',
    category: 'lizard',
    size_class: 'small',
    resolve_biome_ids: [8, 13, 4],
    resolve_realms: ['Nearctic'],
    habitat: 'land',
    realLengthM: 0.30,
    footprintRadiusM: 0.14,
    paletteHex: ['#32a88c', '#e6b83c', '#1c1e20', '#eef4ee'],
    notes: 'Alert turquoise-green desert runner with yellow-gold head, crisp black double neck collar, and long whip tail.',
    params: { bodyL: 0.12, bodyW: 0.036, bodyH: 0.028, tailL: 0.18, legL: 0.045, headL: 0.042, feature: 'collar', posture: 'alert' }
  },
  {
    id: 'tokay-gecko',
    name: 'Tokay Gecko',
    latin: 'Gekko gecko',
    category: 'lizard',
    size_class: 'small',
    resolve_biome_ids: [1, 2, 14],
    resolve_realms: ['Indomalayan', 'Australasia'],
    habitat: 'tree',
    realLengthM: 0.32,
    footprintRadiusM: 0.14,
    paletteHex: ['#6b8ea6', '#e8682c', '#9ec0d4', '#f0b840'],
    notes: 'Stout slate-blue arboreal gecko spotted with orange-vermilion tubercles, broad head, and wide fan toe pads.',
    params: { bodyL: 0.14, bodyW: 0.044, bodyH: 0.030, tailL: 0.15, legL: 0.040, headL: 0.050, feature: 'gecko-pads', posture: 'low' }
  },
  {
    id: 'panther-chameleon',
    name: 'Panther Chameleon',
    latin: 'Furcifer pardalis',
    category: 'lizard',
    size_class: 'small',
    resolve_biome_ids: [1, 2],
    resolve_realms: ['Afrotropic'],
    habitat: 'tree',
    realLengthM: 0.38,
    footprintRadiusM: 0.14,
    paletteHex: ['#24b59c', '#e84c38', '#f2c83c', '#186a5e'],
    notes: 'Laterally compressed vibrant turquoise-and-coral chameleon with cranial casque, dorsal crest, and spiral-curled tail.',
    params: { bodyL: 0.15, bodyW: 0.030, bodyH: 0.056, tailL: 0.16, legL: 0.052, headL: 0.054, feature: 'chameleon', posture: 'high' }
  },
  {
    id: 'texas-horned-lizard',
    name: 'Texas Horned Lizard',
    latin: 'Phrynosoma cornutum',
    category: 'lizard',
    size_class: 'small',
    resolve_biome_ids: [13, 8],
    resolve_realms: ['Nearctic'],
    habitat: 'land',
    realLengthM: 0.14,
    footprintRadiusM: 0.09,
    paletteHex: ['#b89268', '#6e4c2e', '#d9c29c', '#4a321e'],
    notes: 'Broad flattened pancake-shaped desert lizard with spiky lateral fringe and twin crown horns.',
    params: { bodyL: 0.095, bodyW: 0.068, bodyH: 0.022, tailL: 0.048, legL: 0.030, headL: 0.030, feature: 'horned', posture: 'flat' }
  },
  {
    id: 'green-anole',
    name: 'Green Anole',
    latin: 'Anolis carolinensis',
    category: 'lizard',
    size_class: 'small',
    resolve_biome_ids: [4, 5, 9, 14],
    resolve_realms: ['Nearctic'],
    habitat: 'tree',
    realLengthM: 0.18,
    footprintRadiusM: 0.09,
    paletteHex: ['#4ec444', '#e84a72', '#a8e878', '#2c7a26'],
    notes: 'Slender lime-green tree lizard with pointed snout, flared rose-pink throat dewlap, and delicate tapered tail.',
    params: { bodyL: 0.075, bodyW: 0.019, bodyH: 0.017, tailL: 0.11, legL: 0.026, headL: 0.030, feature: 'dewlap', posture: 'alert' }
  },

  // ==================== SMALL BIRDS (6) ====================
  {
    id: 'bald-eagle',
    name: 'Bald Eagle / Gliding Raptor',
    latin: 'Haliaeetus leucocephalus',
    category: 'bird',
    size_class: 'small',
    resolve_biome_ids: [5, 6, 4, 9, 11],
    resolve_realms: ['Nearctic'],
    habitat: 'air',
    realLengthM: 0.85,
    footprintRadiusM: 0.55,
    paletteHex: ['#3b2a1e', '#f4f4f0', '#f0b828', '#241912'],
    notes: 'Gliding dark-brown raptor with crisp white head and fan tail, golden hooked beak, and broad outstretched wings.',
    params: { pose: 'glide', bodyL: 0.38, bodyW: 0.13, span: 1.05, beakL: 0.07, beakType: 'hook', tailL: 0.24, whiteHead: true, whiteTail: true }
  },
  {
    id: 'american-robin',
    name: 'American Robin / Songbird',
    latin: 'Turdus migratorius',
    category: 'bird',
    size_class: 'small',
    resolve_biome_ids: [4, 5, 6, 8, 12],
    resolve_realms: ['Nearctic'],
    habitat: 'tree',
    realLengthM: 0.24,
    footprintRadiusM: 0.09,
    paletteHex: ['#4b525c', '#d85c30', '#23262b', '#e8c444'],
    notes: 'Perched woodland songbird with slate-grey wings and back, warm brick-red breast, and bright yellow bill.',
    params: { pose: 'perch', bodyL: 0.14, bodyW: 0.068, span: 0.16, beakL: 0.028, beakType: 'song', tailL: 0.09, breastAccent: true }
  },
  {
    id: 'toco-toucan',
    name: 'Toco Toucan',
    latin: 'Ramphastos toco',
    category: 'bird',
    size_class: 'small',
    resolve_biome_ids: [1, 2, 7],
    resolve_realms: ['Neotropic'],
    habitat: 'tree',
    realLengthM: 0.55,
    footprintRadiusM: 0.16,
    paletteHex: ['#1c1e24', '#f5881e', '#f6f2e8', '#3c96e6'],
    notes: 'Glossy jet-black canopy toucan with snow-white throat bib, blue eye ring, and oversized bright orange black-tipped bill.',
    params: { pose: 'perch', bodyL: 0.24, bodyW: 0.11, span: 0.24, beakL: 0.16, beakType: 'toucan', tailL: 0.15, throatBib: true }
  },
  {
    id: 'scarlet-macaw',
    name: 'Scarlet Macaw',
    latin: 'Ara macao',
    category: 'bird',
    size_class: 'small',
    resolve_biome_ids: [1, 2, 3],
    resolve_realms: ['Neotropic'],
    habitat: 'air',
    realLengthM: 0.82,
    footprintRadiusM: 0.42,
    paletteHex: ['#e02c24', '#f5c828', '#2468d4', '#f2ece0'],
    notes: 'Vibrant scarlet-red parrot in mid-glide with golden-yellow wing coverts, cobalt flight tips, and long tapered tail.',
    params: { pose: 'glide', bodyL: 0.26, bodyW: 0.095, span: 0.78, beakL: 0.055, beakType: 'parrot', tailL: 0.36, triWing: true }
  },
  {
    id: 'atlantic-puffin',
    name: 'Atlantic Puffin',
    latin: 'Fratercula arctica',
    category: 'bird',
    size_class: 'small',
    resolve_biome_ids: [11, 6, 5],
    resolve_realms: ['Palearctic', 'Nearctic'],
    habitat: 'water',
    realLengthM: 0.30,
    footprintRadiusM: 0.11,
    paletteHex: ['#1b1e24', '#f5f7f8', '#f05a24', '#f2c434'],
    notes: 'Upright tuxedo-plumage seabird with pale cheek patch, triangular red-and-gold striped bill, and bright orange webbed feet.',
    params: { pose: 'upright', bodyL: 0.18, bodyW: 0.11, span: 0.20, beakL: 0.052, beakType: 'puffin', tailL: 0.05, tuxedo: true }
  },
  {
    id: 'snowy-owl',
    name: 'Snowy Owl',
    latin: 'Bubo scandiacus',
    category: 'bird',
    size_class: 'small',
    resolve_biome_ids: [11, 6, 8],
    resolve_realms: ['Nearctic', 'Palearctic'],
    habitat: 'air',
    realLengthM: 0.58,
    footprintRadiusM: 0.18,
    paletteHex: ['#f2f5f7', '#5a626b', '#f2c828', '#1e2226'],
    notes: 'Stout tundra owl in snow-white plumage with sparse charcoal wing barring, round facial disc, and bright yellow eyes.',
    params: { pose: 'owl', bodyL: 0.30, bodyW: 0.17, span: 0.32, beakL: 0.036, beakType: 'hook', tailL: 0.12, owlFace: true }
  },

  // ==================== SMALL MAMMALS & RODENTS (7) ====================
  {
    id: 'red-fox',
    name: 'Red Fox',
    latin: 'Vulpes vulpes',
    category: 'mammal',
    size_class: 'small',
    resolve_biome_ids: [4, 5, 6, 8, 11, 12],
    resolve_realms: ['Nearctic', 'Palearctic'],
    habitat: 'land',
    realLengthM: 0.95,
    footprintRadiusM: 0.32,
    paletteHex: ['#d86024', '#f4f0e6', '#24201e', '#b24818'],
    notes: 'Lithe rust-orange woodland fox with sharp pointed ears, black stockings, cream chest, and plush white-tipped brush tail.',
    params: { pose: 'quad', bodyL: 0.52, bodyW: 0.17, bodyH: 0.18, legH: 0.24, headL: 0.17, earH: 0.09, tailStyle: 'brush', tailL: 0.38, darkLegs: true, whiteChest: true }
  },
  {
    id: 'sea-otter',
    name: 'Sea Otter',
    latin: 'Enhydra lutris',
    category: 'mammal',
    size_class: 'small',
    resolve_biome_ids: [5, 6, 11, 12],
    resolve_realms: ['Nearctic', 'Palearctic'],
    habitat: 'water',
    realLengthM: 1.15,
    footprintRadiusM: 0.36,
    paletteHex: ['#5c4330', '#c8b698', '#3d2c1e', '#221c18'],
    notes: 'Stout dark-chocolate marine mustelid with pale cream head and whiskers, webbed hind flippers, and flattened rudder tail.',
    params: { pose: 'otter', bodyL: 0.64, bodyW: 0.22, bodyH: 0.19, legH: 0.11, headL: 0.16, earH: 0.03, tailStyle: 'rudder', tailL: 0.32, paleHead: true }
  },
  {
    id: 'eastern-gray-squirrel',
    name: 'Eastern Gray Squirrel',
    latin: 'Sciurus carolinensis',
    category: 'mammal',
    size_class: 'small',
    resolve_biome_ids: [4, 5],
    resolve_realms: ['Nearctic'],
    habitat: 'tree',
    realLengthM: 0.44,
    footprintRadiusM: 0.14,
    paletteHex: ['#8c9094', '#e8e4dc', '#686c70', '#202226'],
    notes: 'Perched nimble tree squirrel in silvery grey with cream belly and tall S-plumed bushy tail arched over its back.',
    params: { pose: 'hunch', bodyL: 0.21, bodyW: 0.095, bodyH: 0.11, legH: 0.06, headL: 0.075, earH: 0.032, tailStyle: 'plume', tailL: 0.22, whiteChest: true }
  },
  {
    id: 'american-pika',
    name: 'American Pika',
    latin: 'Ochotona princeps',
    category: 'mammal',
    size_class: 'small',
    resolve_biome_ids: [10, 5],
    resolve_realms: ['Nearctic'],
    habitat: 'burrow',
    realLengthM: 0.18,
    footprintRadiusM: 0.09,
    paletteHex: ['#9a856e', '#d6c8b2', '#6e5c4a', '#24201c'],
    notes: 'Compact egg-shaped alpine lagomorph in grizzled taupe-brown with large rounded Mickey-style ears and virtually no tail.',
    params: { pose: 'compact', bodyL: 0.15, bodyW: 0.095, bodyH: 0.095, legH: 0.03, headL: 0.06, earH: 0.038, earRound: true, tailStyle: 'none', tailL: 0.01 }
  },
  {
    id: 'snowshoe-hare',
    name: 'Snowshoe Hare',
    latin: 'Lepus americanus',
    category: 'mammal',
    size_class: 'small',
    resolve_biome_ids: [6, 5, 10, 11],
    resolve_realms: ['Nearctic'],
    habitat: 'land',
    realLengthM: 0.45,
    footprintRadiusM: 0.18,
    paletteHex: ['#f0f3f6', '#c8cfd6', '#222428', '#e6b8bc'],
    notes: 'Winter-phase snow-white boreal hare with black-tipped tall ears, tucked haunches, oversized hind snowshoe feet, and cotton tail.',
    params: { pose: 'hare', bodyL: 0.34, bodyW: 0.15, bodyH: 0.16, legH: 0.10, headL: 0.10, earH: 0.12, earTipDark: true, tailStyle: 'cotton', tailL: 0.05 }
  },
  {
    id: 'lesser-egyptian-jerboa',
    name: 'Lesser Egyptian Jerboa',
    latin: 'Jaculus jaculus',
    category: 'mammal',
    size_class: 'small',
    resolve_biome_ids: [13, 12],
    resolve_realms: ['Palearctic', 'Afrotropic'],
    habitat: 'burrow',
    realLengthM: 0.28,
    footprintRadiusM: 0.14,
    paletteHex: ['#d8b888', '#f5eee0', '#24201c', '#b59260'],
    notes: 'Bipedal sandy desert rodent with round body, huge radar ears, stilt-like kangaroo hind legs, and long black-and-white tufted tail.',
    params: { pose: 'biped', bodyL: 0.10, bodyW: 0.068, bodyH: 0.072, legH: 0.095, headL: 0.048, earH: 0.055, tailStyle: 'tuft', tailL: 0.19 }
  },
  {
    id: 'meerkat',
    name: 'Meerkat',
    latin: 'Suricata suricatta',
    category: 'mammal',
    size_class: 'small',
    resolve_biome_ids: [13, 7],
    resolve_realms: ['Afrotropic'],
    habitat: 'burrow',
    realLengthM: 0.48,
    footprintRadiusM: 0.13,
    paletteHex: ['#c4a478', '#3c2e22', '#e8d8be', '#221c18'],
    notes: 'Upright sentinel mongoose standing tripod-style on hind feet and stiff tail, with dark eye masks and subtle back bars.',
    params: { pose: 'sentinel', bodyL: 0.28, bodyW: 0.10, bodyH: 0.11, legH: 0.10, headL: 0.085, earH: 0.022, tailStyle: 'tripod', tailL: 0.20 }
  },

  // ==================== AMPHIBIANS & SMALL TURTLES (4) ====================
  {
    id: 'blue-poison-dart-frog',
    name: 'Blue Poison Dart Frog',
    latin: 'Dendrobates tinctorius azureus',
    category: 'amphibian-turtle',
    size_class: 'small',
    resolve_biome_ids: [1],
    resolve_realms: ['Neotropic'],
    habitat: 'land',
    realLengthM: 0.045,
    footprintRadiusM: 0.032,
    paletteHex: ['#1c5ce8', '#141a2e', '#3896ff', '#0e2c82'],
    notes: 'Jewel-like electric cobalt-blue rainforest frog with midnight-black dorsal blotches and alert hunched stance.',
    params: { kind: 'frog', bodyL: 0.046, bodyW: 0.032, bodyH: 0.024, eyeColor: '#141a2e', spotPattern: true }
  },
  {
    id: 'red-eyed-tree-frog',
    name: 'Red-Eyed Tree Frog',
    latin: 'Agalychnis callidryas',
    category: 'amphibian-turtle',
    size_class: 'small',
    resolve_biome_ids: [1, 2, 3],
    resolve_realms: ['Neotropic'],
    habitat: 'tree',
    realLengthM: 0.070,
    footprintRadiusM: 0.048,
    paletteHex: ['#46c834', '#e82424', '#f58820', '#2b78d4'],
    notes: 'Sleek neon-lime canopy frog with huge bulging ruby-red eyes, cobalt-striped flanks, and bright tangerine toe pads.',
    params: { kind: 'frog', bodyL: 0.068, bodyW: 0.036, bodyH: 0.028, eyeColor: '#e82424', orangeFeet: true, blueFlanks: true }
  },
  {
    id: 'fire-salamander',
    name: 'Fire Salamander',
    latin: 'Salamandra salamandra',
    category: 'amphibian-turtle',
    size_class: 'small',
    resolve_biome_ids: [4, 12, 10],
    resolve_realms: ['Palearctic'],
    habitat: 'land',
    realLengthM: 0.20,
    footprintRadiusM: 0.09,
    paletteHex: ['#1b1c20', '#f6c822', '#2e3038', '#d9a414'],
    notes: 'Glossy jet-black European woodland salamander boldly patterned with bright canary-yellow dorsal patches and rounded snout.',
    params: { kind: 'salamander', bodyL: 0.11, bodyW: 0.028, bodyH: 0.022, tailL: 0.095 }
  },
  {
    id: 'painted-pond-turtle',
    name: 'Painted Pond Turtle',
    latin: 'Chrysemys picta',
    category: 'amphibian-turtle',
    size_class: 'small',
    resolve_biome_ids: [4, 5, 8, 9],
    resolve_realms: ['Nearctic'],
    habitat: 'water',
    realLengthM: 0.18,
    footprintRadiusM: 0.10,
    paletteHex: ['#2e4632', '#d84228', '#e8c438', '#1e2820'],
    notes: 'Low-domed olive-black freshwater turtle with crimson-edged carapace marginals, yellow-striped neck, and webbed feet.',
    params: { kind: 'turtle', shellL: 0.15, shellW: 0.115, shellH: 0.052 }
  },

  // ==================== FISH & AQUATIC (3) ====================
  {
    id: 'sockeye-salmon',
    name: 'Sockeye Salmon',
    latin: 'Oncorhynchus nerka',
    category: 'fish',
    size_class: 'small',
    resolve_biome_ids: [5, 6, 11],
    resolve_realms: ['Nearctic', 'Palearctic'],
    habitat: 'water',
    realLengthM: 0.62,
    footprintRadiusM: 0.24,
    paletteHex: ['#d83226', '#3d7448', '#a8221a', '#e8dfd0'],
    notes: 'Spawning-phase crimson-bodied Pacific salmon with contrasting olive-green hooked-jaw head and deeply forked tail.',
    params: { bodyL: 0.58, bodyW: 0.09, bodyH: 0.15, shape: 'salmon', headDistinct: true }
  },
  {
    id: 'rainbow-trout',
    name: 'Rainbow Trout',
    latin: 'Oncorhynchus mykiss',
    category: 'fish',
    size_class: 'small',
    resolve_biome_ids: [5, 6, 10, 12],
    resolve_realms: ['Nearctic'],
    habitat: 'water',
    realLengthM: 0.45,
    footprintRadiusM: 0.18,
    paletteHex: ['#5b8278', '#e26a84', '#d8e4e6', '#2e4440'],
    notes: 'Streamlined silver-olive river trout featuring its signature iridescent rose-pink lateral stripe and crisp fins.',
    params: { bodyL: 0.44, bodyW: 0.068, bodyH: 0.11, shape: 'trout', lateralStripe: true }
  },
  {
    id: 'red-bellied-piranha',
    name: 'Red-Bellied Piranha',
    latin: 'Pygocentrus nattereri',
    category: 'fish',
    size_class: 'small',
    resolve_biome_ids: [1, 7, 9],
    resolve_realms: ['Neotropic'],
    habitat: 'water',
    realLengthM: 0.28,
    footprintRadiusM: 0.12,
    paletteHex: ['#6b7c8a', '#d83024', '#3d4854', '#f0a832'],
    notes: 'Deep-bodied silver-slate Amazon characin with vivid crimson chest and belly, blunt bulldog underbite, and dark tail band.',
    params: { bodyL: 0.28, bodyW: 0.062, bodyH: 0.15, shape: 'piranha', redBelly: true }
  }
];

const CATALOG_MAP = new Map(SMALL_ANIMAL_CATALOG.map(m => [m.id, m]));

// ==================== PRNG & VECTOR HELPERS ====================
function makeRng(seed) {
  let s = (seed >>> 0) || 1337;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function hashString(str) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h;
}

function hexToRgb(hex) {
  const n = typeof hex === 'number' ? hex : parseInt(String(hex).replace('#', ''), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

function shadeRgb(rgb, f) {
  return [
    Math.min(1, Math.max(0, rgb[0] * f)),
    Math.min(1, Math.max(0, rgb[1] * f)),
    Math.min(1, Math.max(0, rgb[2] * f)),
  ];
}

const TAU = Math.PI * 2;
const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const mul = (a, s) => [a[0] * s, a[1] * s, a[2] * s];
const cross = (a, b) => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];
const len = a => Math.hypot(a[0], a[1], a[2]);
const unit = a => {
  const d = len(a) || 1;
  return [a[0] / d, a[1] / d, a[2] / d];
};
function rotY(p, a) {
  const c = Math.cos(a), s = Math.sin(a);
  return [p[0] * c + p[2] * s, p[1], -p[0] * s + p[2] * c];
}

// ==================== MESH BUILDER ====================
class MeshBuilder {
  constructor(rng) {
    this.rng = rng;
    this.pos = [];
    this.nor = [];
    this.col = [];
    this.tx = [0, 0, 0];
    this.yaw = 0;
    this.scale = 1;
  }

  setTransform(offset = [0, 0, 0], yaw = 0, scale = 1) {
    this.tx = offset;
    this.yaw = yaw;
    this.scale = scale;
  }

  xform(p) {
    let q = this.scale === 1 ? p : [p[0] * this.scale, p[1] * this.scale, p[2] * this.scale];
    if (this.yaw !== 0) q = rotY(q, this.yaw);
    return [q[0] + this.tx[0], q[1] + this.tx[1], q[2] + this.tx[2]];
  }

  tri(a, b, c, rgb, doubleSided = false) {
    const pa = this.xform(a), pb = this.xform(b), pc = this.xform(c);
    const n = cross(sub(pb, pa), sub(pc, pa));
    const d = len(n);
    if (d < 1e-10) return;
    const nx = n[0] / d, ny = n[1] / d, nz = n[2] / d;
    const [r, g, bl] = rgb;
    this.pos.push(pa[0], pa[1], pa[2], pb[0], pb[1], pb[2], pc[0], pc[1], pc[2]);
    this.nor.push(nx, ny, nz, nx, ny, nz, nx, ny, nz);
    this.col.push(r, g, bl, r, g, bl, r, g, bl);
    if (doubleSided) {
      const k = 0.92;
      this.pos.push(pa[0], pa[1], pa[2], pc[0], pc[1], pc[2], pb[0], pb[1], pb[2]);
      this.nor.push(-nx, -ny, -nz, -nx, -ny, -nz, -nx, -ny, -nz);
      this.col.push(r * k, g * k, bl * k, r * k, g * k, bl * k, r * k, g * k, bl * k);
    }
  }

  quad(a, b, c, d, rgb, doubleSided = false) {
    this.tri(a, b, c, rgb, doubleSided);
    this.tri(a, c, d, rgb, doubleSided);
  }

  // Faceted ellipsoid / gem centered at c with half-extents rx, ry, rz
  ellipsoid(c, rx, ry, rz, rgb, segs = 6, rings = 2) {
    const top = [c[0], c[1] + ry, c[2]];
    const bot = [c[0], c[1] - ry, c[2]];
    const ringPts = [];
    for (let r = 1; r <= rings; r++) {
      const phi = (Math.PI * r) / (rings + 1);
      const sp = Math.sin(phi), cp = Math.cos(phi);
      const pts = [];
      for (let i = 0; i < segs; i++) {
        const a = (TAU * i) / segs;
        pts.push([c[0] + Math.cos(a) * rx * sp, c[1] + ry * cp, c[2] + Math.sin(a) * rz * sp]);
      }
      ringPts.push(pts);
    }
    for (let i = 0; i < segs; i++) {
      const j = (i + 1) % segs;
      const sh = 0.93 + 0.08 * ((i + 1) % 2);
      this.tri(top, ringPts[0][j], ringPts[0][i], shadeRgb(rgb, sh));
      this.tri(bot, ringPts[rings - 1][i], ringPts[rings - 1][j], shadeRgb(rgb, sh * 0.88));
    }
    for (let r = 0; r < rings - 1; r++) {
      for (let i = 0; i < segs; i++) {
        const j = (i + 1) % segs;
        this.quad(ringPts[r][i], ringPts[r][j], ringPts[r + 1][j], ringPts[r + 1][i], shadeRgb(rgb, 0.95 + 0.06 * (i % 2)));
      }
    }
  }

  // Tapered tube from a to b with N sides
  tube(a, b, r0, r1, rgb, N = 5, capA = false, capB = true) {
    const dir = unit(sub(b, a));
    const ref = Math.abs(dir[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0];
    const u = unit(cross(dir, ref));
    const v = cross(dir, u);
    const ring0 = [], ring1 = [];
    for (let i = 0; i < N; i++) {
      const ang = (TAU * i) / N;
      const ca = Math.cos(ang), sa = Math.sin(ang);
      const off = [u[0] * ca + v[0] * sa, u[1] * ca + v[1] * sa, u[2] * ca + v[2] * sa];
      ring0.push(add(a, mul(off, r0)));
      ring1.push(add(b, mul(off, r1)));
    }
    for (let i = 0; i < N; i++) {
      const j = (i + 1) % N;
      this.quad(ring0[i], ring0[j], ring1[j], ring1[i], shadeRgb(rgb, 0.94 + 0.08 * (i % 2)));
      if (capA && r0 > 1e-5) this.tri(a, ring0[j], ring0[i], shadeRgb(rgb, 0.88));
      if (capB && r1 > 1e-5) this.tri(b, ring1[i], ring1[j], shadeRgb(rgb, 1.04));
    }
  }

  // Lofted polyline along points[] with per-point radius (scalar or [rx, ry]) and colorFn(segIdx)
  loft(pts, radii, colorFn, N = 5, capStart = true, capEnd = true) {
    const rings = [];
    let prevU = null;
    for (let k = 0; k < pts.length; k++) {
      const p = pts[k];
      const tan = k === 0
        ? unit(sub(pts[1], pts[0]))
        : k === pts.length - 1
          ? unit(sub(pts[k], pts[k - 1]))
          : unit(sub(pts[k + 1], pts[k - 1]));
      const up = Math.abs(tan[1]) > 0.92 ? [1, 0, 0] : [0, 1, 0];
      let u = unit(cross(up, tan));
      if (prevU && (u[0] * prevU[0] + u[1] * prevU[1] + u[2] * prevU[2]) < 0) u = mul(u, -1);
      prevU = u;
      const v = unit(cross(tan, u));
      const rad = radii[k];
      const rx = Array.isArray(rad) ? rad[0] : rad;
      const ry = Array.isArray(rad) ? rad[1] : rad;
      const ring = [];
      for (let i = 0; i < N; i++) {
        const ang = (TAU * i) / N;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        ring.push([
          p[0] + u[0] * ca * rx + v[0] * sa * ry,
          p[1] + u[1] * ca * rx + v[1] * sa * ry,
          p[2] + u[2] * ca * rx + v[2] * sa * ry,
        ]);
      }
      rings.push(ring);
    }
    for (let k = 0; k < pts.length - 1; k++) {
      const c = colorFn(k);
      for (let i = 0; i < N; i++) {
        const j = (i + 1) % N;
        const sh = 0.92 + 0.10 * ((i + k) % 2);
        this.quad(rings[k][i], rings[k][j], rings[k + 1][j], rings[k + 1][i], shadeRgb(c, sh));
      }
    }
    if (capStart) {
      const c0 = colorFn(0);
      for (let i = 0; i < N; i++) this.tri(pts[0], rings[0][(i + 1) % N], rings[0][i], shadeRgb(c0, 0.9));
    }
    if (capEnd) {
      const cE = colorFn(pts.length - 2);
      const last = rings[pts.length - 1];
      for (let i = 0; i < N; i++) this.tri(pts[pts.length - 1], last[i], last[(i + 1) % N], shadeRgb(cE, 1.02));
    }
  }

  // Cone / pyramid from base center to tip
  cone(base, tip, r, rgb, N = 4) {
    const dir = unit(sub(tip, base));
    const ref = Math.abs(dir[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0];
    const u = unit(cross(dir, ref));
    const v = cross(dir, u);
    const ring = [];
    for (let i = 0; i < N; i++) {
      const a = (TAU * i) / N;
      const ca = Math.cos(a), sa = Math.sin(a);
      ring.push([
        base[0] + (u[0] * ca + v[0] * sa) * r,
        base[1] + (u[1] * ca + v[1] * sa) * r,
        base[2] + (u[2] * ca + v[2] * sa) * r,
      ]);
    }
    for (let i = 0; i < N; i++) {
      const j = (i + 1) % N;
      this.tri(ring[i], ring[j], tip, shadeRgb(rgb, 0.94 + 0.08 * (i % 2)));
      this.tri(base, ring[j], ring[i], shadeRgb(rgb, 0.85));
    }
  }

  // Low-poly 3D fin/wing plate (thin double-sided prism or faceted quad)
  fin(a, b, c, d, rgb) {
    this.quad(a, b, c, d, rgb, true);
  }

  finalize() {
    const vertexCount = this.pos.length / 3;
    let minX = Infinity, minY = Infinity, minZ = Infinity;
    let maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;
    for (let i = 0; i < this.pos.length; i += 3) {
      const x = this.pos[i], y = this.pos[i + 1], z = this.pos[i + 2];
      if (x < minX) minX = x; if (x > maxX) maxX = x;
      if (y < minY) minY = y; if (y > maxY) maxY = y;
      if (z < minZ) minZ = z; if (z > maxZ) maxZ = z;
    }
    const cx = (minX + maxX) * 0.5;
    const cz = (minZ + maxZ) * 0.5;
    const positions = new Float32Array(this.pos.length);
    for (let i = 0; i < this.pos.length; i += 3) {
      positions[i]     = this.pos[i] - cx;
      positions[i + 1] = this.pos[i + 1] - minY;
      positions[i + 2] = this.pos[i + 2] - cz;
    }
    const bounds = {
      min: [minX - cx, 0, minZ - cz],
      max: [maxX - cx, maxY - minY, maxZ - cz],
      size: [maxX - minX, maxY - minY, maxZ - minZ],
      center: [0, (maxY - minY) * 0.5, 0],
    };
    return {
      positions,
      normals: new Float32Array(this.nor),
      colors: new Float32Array(this.col),
      triangleCount: vertexCount / 3,
      vertexCount,
      bounds,
    };
  }
}

// ==================== GROUP LAYOUT HELPER ====================
function groupInstances(variant, spread, count = 3) {
  if (variant !== 'group') return [{ pos: [0, 0, 0], yaw: 0, scale: 1 }];
  if (count === 2) {
    return [
      { pos: [-spread * 0.45, 0, -spread * 0.18], yaw: 0.25, scale: 1.0 },
      { pos: [ spread * 0.48, 0,  spread * 0.22], yaw: -0.65, scale: 0.88 },
    ];
  }
  return [
    { pos: [0, 0, -spread * 0.35], yaw: 0.15, scale: 1.0 },
    { pos: [-spread * 0.58, 0,  spread * 0.32], yaw: 0.85, scale: 0.86 },
    { pos: [ spread * 0.56, 0,  spread * 0.28], yaw: -0.75, scale: 0.82 },
  ];
}

// ==================== 1. SNAKE BUILDER ====================
function buildSnake(mb, meta, variant) {
  const p = meta.params;
  const pal = meta.paletteHex.map(hexToRgb);
  const insts = groupInstances(variant, meta.footprintRadiusM * 1.45, variant === 'group' ? 2 : 1);
  const segCount = variant === 'group' ? 11 : 15;
  const sides = variant === 'group' ? 4 : 5;

  for (const inst of insts) {
    mb.setTransform(inst.pos, inst.yaw, inst.scale);
    const pts = [];
    const rads = [];
    for (let i = 0; i <= segCount; i++) {
      const t = i / segCount;
      // Taper tail (t=0) and neck (t=1)
      const bodyTaper = Math.sin(Math.pow(t, 0.7) * Math.PI) * 0.7 + 0.35;
      const r = p.radius * (i === 0 ? 0.32 : i === segCount ? 0.72 : bodyTaper);
      let x = 0, y = r, z = 0;
      if (p.style === 'rattle-coil' || p.style === 'arboreal-coil' || p.style === 'bask-coil') {
        const ang = t * TAU * p.turns;
        const rad = p.coilR * (1.0 - 0.55 * t) + (p.style === 'arboreal-coil' ? Math.sin(t * TAU * 2) * 0.015 : 0);
        x = Math.cos(ang) * rad;
        z = Math.sin(ang) * rad;
        const lift = t > 0.78 ? ((t - 0.78) / 0.22) * p.liftHead : (p.style === 'arboreal-coil' ? Math.sin(t * Math.PI) * 0.055 : 0);
        y = r + lift;
      } else {
        // S-wave or swim-wave along +Z
        z = (t - 0.5) * p.length;
        x = Math.sin(t * TAU * 1.35) * p.amp * (0.45 + 0.55 * Math.sin(t * Math.PI));
        y = r + (t > 0.82 ? ((t - 0.82) / 0.18) * p.liftHead : 0);
      }
      pts.push([x, y, z]);
      rads.push(p.paddleTail && i <= 2 ? [r * 0.45, r * 1.55] : r);
    }

    mb.loft(pts, rads, k => {
      if (p.pattern === 'bands') return k % 2 === 0 ? pal[0] : pal[1];
      if (p.pattern === 'diamond' || p.pattern === 'zigzag') return k % 2 === 0 ? pal[0] : pal[1];
      if (p.pattern === 'bars') return k % 3 === 0 ? pal[1] : pal[0];
      return k % 2 === 0 ? pal[0] : pal[2];
    }, sides, true, true);

    // Dorsal stripe accent for garter snake
    if (p.pattern === 'stripe') {
      const stripePts = pts.slice(2, -1).map(q => [q[0], q[1] + p.radius * 0.9, q[2]]);
      mb.loft(stripePts, stripePts.map(() => p.radius * 0.34), () => pal[1], 3, false, false);
    }

    // Triangular / sculpted head at last point
    const neck = pts[pts.length - 2];
    const headBase = pts[pts.length - 1];
    const fwd = unit(sub(headBase, neck));
    const headMid = add(headBase, mul(fwd, p.radius * 1.3 * p.headScale));
    const snout = add(headBase, mul(fwd, p.radius * 2.9 * p.headScale));
    mb.loft([headBase, headMid, snout], [
      [p.radius * 0.85, p.radius * 0.72],
      [p.radius * 1.35 * p.headScale, p.radius * 0.82 * p.headScale],
      [p.radius * 0.45, p.radius * 0.38],
    ], () => pal[0], 4, false, true);

    // Eyes
    const side = unit(cross([0, 1, 0], fwd));
    const eyeC = pal[3];
    for (const sgn of [-1, 1]) {
      const ep = add(add(headMid, mul(side, sgn * p.radius * 0.92 * p.headScale)), [0, p.radius * 0.35, 0]);
      mb.ellipsoid(ep, p.radius * 0.28, p.radius * 0.28, p.radius * 0.28, eyeC, 4, 1);
    }

    // Rattle tip for diamondback
    if (p.rattle) {
      const tailDir = unit(sub(pts[0], pts[1]));
      const r0 = pts[0];
      const r1 = add(r0, [tailDir[0] * 0.025, 0.045, tailDir[2] * 0.025]);
      const r2 = add(r1, [tailDir[0] * 0.015, 0.042, tailDir[2] * 0.015]);
      mb.loft([r0, r1, r2], [p.radius * 0.45, p.radius * 0.62, p.radius * 0.32], k => k === 0 ? pal[2] : pal[1], 4, false, true);
    }
  }
}

// ==================== 2. LIZARD BUILDER ====================
function buildLizard(mb, meta, variant) {
  const p = meta.params;
  const pal = meta.paletteHex.map(hexToRgb);
  const insts = groupInstances(variant, meta.footprintRadiusM * 1.65, variant === 'group' ? 2 : 1);
  const segN = variant === 'group' ? 4 : 5;

  for (const inst of insts) {
    mb.setTransform(inst.pos, inst.yaw, inst.scale);
    const groundClear = p.posture === 'flat' ? p.bodyH * 0.55 : p.posture === 'high' ? p.legL * 0.82 : p.legL * 0.62;
    const yMid = groundClear + p.bodyH * 0.5;
    const headLift = p.posture === 'alert' ? p.bodyH * 0.7 : p.posture === 'high' ? p.bodyH * 0.35 : 0;

    // Spine from tail tip (-Z) through torso to snout (+Z)
    const pts = [];
    const rads = [];
    if (p.feature === 'chameleon') {
      // Spiral curled prehensile tail
      const tPts = [
        [0, yMid - p.bodyH * 0.55, -p.bodyL * 0.72],
        [0, yMid - p.bodyH * 0.72, -p.bodyL * 0.96],
        [0, yMid - p.bodyH * 0.30, -p.bodyL * 1.04],
        [0, yMid - p.bodyH * 0.05, -p.bodyL * 0.82],
      ];
      const tRads = [p.bodyW * 0.14, p.bodyW * 0.22, p.bodyW * 0.30, p.bodyW * 0.42];
      mb.loft(tPts, tRads, k => k % 2 ? pal[1] : pal[0], 4, true, false);
      pts.push(tPts[3]);
      rads.push([p.bodyW * 0.42, p.bodyH * 0.36]);
    } else {
      pts.push([0, p.bodyH * 0.18, -p.bodyL * 0.55 - p.tailL]);
      rads.push([p.bodyW * 0.12, p.bodyH * 0.12]);
      pts.push([p.tailL * 0.12, p.bodyH * 0.35, -p.bodyL * 0.55 - p.tailL * 0.5]);
      rads.push([p.bodyW * 0.28, p.bodyH * 0.26]);
      pts.push([0, yMid * 0.85, -p.bodyL * 0.52]);
      rads.push([p.bodyW * 0.46, p.bodyH * 0.44]);
    }

    // Torso & head
    pts.push(
      [0, yMid, -p.bodyL * 0.15],
      [0, yMid + headLift * 0.25, p.bodyL * 0.25],
      [0, yMid + headLift * 0.65, p.bodyL * 0.50],
      [0, yMid + headLift * 0.85, p.bodyL * 0.50 + p.headL * 0.45],
      [0, yMid + headLift * 0.72, p.bodyL * 0.50 + p.headL]
    );
    rads.push(
      [p.bodyW * 0.56, p.bodyH * 0.54],
      [p.bodyW * 0.52, p.bodyH * 0.50],
      [p.bodyW * 0.38, p.bodyH * 0.36],
      [p.bodyW * 0.48, p.bodyH * 0.44],
      [p.bodyW * 0.20, p.bodyH * 0.20]
    );

    const torsoStart = p.feature === 'chameleon' ? 1 : 3;
    mb.loft(pts, rads, k => {
      if (p.feature === 'collar' && k === torsoStart + 1) return pal[2];
      if (p.feature === 'collar' && k >= torsoStart + 2) return pal[1];
      if (p.feature === 'chameleon') return k % 2 === 0 ? pal[0] : pal[1];
      if (p.feature === 'gecko-pads') return k % 2 === 0 ? pal[0] : pal[2];
      return k >= torsoStart && k <= torsoStart + 1 ? pal[0] : pal[1];
    }, segN, true, true);

    // 4 splayed legs
    const legZ = [p.bodyL * 0.26, -p.bodyL * 0.28];
    const legR = Math.max(0.004, p.bodyW * 0.14);
    for (let li = 0; li < 2; li++) {
      for (const sgn of [-1, 1]) {
        const hip = [sgn * p.bodyW * 0.40, yMid * 0.85, legZ[li]];
        const knee = [sgn * (p.bodyW * 0.75 + p.legL * 0.45), yMid * 0.65, legZ[li] + (li === 0 ? p.legL * 0.22 : -p.legL * 0.18)];
        const foot = [sgn * (p.bodyW * 0.68 + p.legL * 0.65), legR * 0.8, legZ[li] + (li === 0 ? p.legL * 0.42 : -p.legL * 0.08)];
        mb.tube(hip, knee, legR, legR * 0.85, pal[0], 4, false, false);
        mb.tube(knee, foot, legR * 0.85, legR * (p.feature === 'gecko-pads' ? 1.45 : 0.75), pal[2], 4, false, true);
      }
    }

    // Species-specific accents
    const headPt = pts[pts.length - 2];
    if (p.feature === 'chameleon') {
      // Cranial casque + dorsal crest
      mb.cone([0, headPt[1] + p.bodyH * 0.3, headPt[2] - p.headL * 0.15], [0, headPt[1] + p.bodyH * 0.95, headPt[2] - p.headL * 0.42], p.bodyW * 0.36, pal[2], 4);
      mb.fin(
        [0, yMid + p.bodyH * 0.48, -p.bodyL * 0.35],
        [0, yMid + p.bodyH * 0.78, -p.bodyL * 0.05],
        [0, yMid + p.bodyH * 0.75,  p.bodyL * 0.32],
        [0, yMid + p.bodyH * 0.42,  p.bodyL * 0.42],
        pal[2]
      );
    } else if (p.feature === 'horned') {
      // Twin crown horns + lateral spines
      for (const sgn of [-1, 1]) {
        mb.cone([sgn * p.bodyW * 0.16, headPt[1] + p.bodyH * 0.25, headPt[2] - p.headL * 0.15], [sgn * p.bodyW * 0.26, headPt[1] + p.bodyH * 0.95, headPt[2] - p.headL * 0.45], p.bodyW * 0.08, pal[3], 4);
        mb.cone([sgn * p.bodyW * 0.52, yMid, 0], [sgn * p.bodyW * 0.76, yMid + p.bodyH * 0.1, -0.005], p.bodyW * 0.08, pal[2], 3);
      }
    } else if (p.feature === 'dewlap') {
      // Flared rose-pink throat dewlap
      mb.fin(
        [0, headPt[1] - p.bodyH * 0.25, headPt[2] + p.headL * 0.18],
        [0, headPt[1] - p.bodyH * 1.45, headPt[2] - p.headL * 0.08],
        [0, headPt[1] - p.bodyH * 1.05, headPt[2] - p.headL * 0.55],
        [0, headPt[1] - p.bodyH * 0.20, headPt[2] - p.headL * 0.45],
        pal[1]
      );
    } else if (p.feature === 'gecko-pads') {
      // Orange dorsal spots
      for (let s = -1; s <= 1; s++) {
        mb.ellipsoid([0, yMid + p.bodyH * 0.50, s * p.bodyL * 0.22], p.bodyW * 0.16, p.bodyH * 0.12, p.bodyW * 0.16, pal[1], 4, 1);
      }
    }

    // Eyes
    for (const sgn of [-1, 1]) {
      mb.ellipsoid([sgn * p.bodyW * 0.36, headPt[1] + p.bodyH * 0.22, headPt[2] + p.headL * 0.05], p.bodyW * 0.12, p.bodyW * 0.12, p.bodyW * 0.12, pal[3], 4, 1);
    }
  }
}

// ==================== 3. BIRD BUILDER ====================
function buildBird(mb, meta, variant) {
  const p = meta.params;
  const pal = meta.paletteHex.map(hexToRgb);
  const insts = groupInstances(variant, meta.footprintRadiusM * 1.55, variant === 'group' ? 2 : 1);
  const segN = variant === 'group' ? 5 : 6;

  for (const inst of insts) {
    mb.setTransform(inst.pos, inst.yaw, inst.scale);
    const isGlide = p.pose === 'glide';
    const isUpright = p.pose === 'upright' || p.pose === 'owl';
    const legH = isGlide ? 0.04 : p.bodyL * (isUpright ? 0.28 : 0.42);
    const bodyY = legH + p.bodyW * (isGlide ? 0.65 : 0.72);

    // Torso
    const bodyPts = isUpright
      ? [
          [0, bodyY - p.bodyL * 0.32, -p.bodyW * 0.15],
          [0, bodyY, 0],
          [0, bodyY + p.bodyL * 0.32, p.bodyW * 0.10],
          [0, bodyY + p.bodyL * 0.56, p.bodyW * 0.16],
        ]
      : [
          [0, bodyY - (isGlide ? 0 : p.bodyW * 0.12), -p.bodyL * 0.48],
          [0, bodyY, 0],
          [0, bodyY + (isGlide ? 0.01 : p.bodyW * 0.32), p.bodyL * 0.40],
          [0, bodyY + (isGlide ? 0.02 : p.bodyW * 0.58), p.bodyL * 0.60],
        ];
    const bodyRads = [
      [p.bodyW * 0.30, p.bodyW * 0.26],
      [p.bodyW * 0.55, p.bodyW * 0.50],
      [p.bodyW * 0.44, p.bodyW * 0.42],
      [p.bodyW * 0.36, p.bodyW * 0.36],
    ];
    mb.loft(bodyPts, bodyRads, k => {
      if (p.whiteHead && k === 2) return pal[1];
      if (p.tuxedo && k <= 1) return pal[1];
      if (p.breastAccent && k === 1) return pal[1];
      if (p.throatBib && k === 2) return pal[2];
      return pal[0];
    }, segN, true, true);

    // Head sphere
    const headC = bodyPts[3];
    const headR = p.bodyW * (p.owlFace ? 0.48 : 0.38);
    const headCol = p.whiteHead ? pal[1] : p.breastAccent ? pal[2] : pal[0];
    mb.ellipsoid(headC, headR, headR * 0.94, headR * 1.05, headCol, segN, 2);

    // Owl facial disc / Puffin cheek
    if (p.owlFace) {
      mb.ellipsoid([headC[0], headC[1], headC[2] + headR * 0.72], headR * 0.85, headR * 0.72, headR * 0.32, pal[0], 6, 1);
    }

    // Beak
    const beakBase = [headC[0], headC[1] - headR * 0.08, headC[2] + headR * 0.85];
    const beakTip = [headC[0], headC[1] - headR * (p.beakType === 'hook' || p.beakType === 'parrot' ? 0.45 : 0.14), headC[2] + headR * 0.85 + p.beakL];
    const beakCol = p.beakType === 'toucan' ? pal[1] : p.beakType === 'puffin' ? pal[2] : p.beakType === 'song' ? pal[3] : pal[2];
    if (p.beakType === 'toucan') {
      const mid = [headC[0], headC[1] + headR * 0.08, beakBase[2] + p.beakL * 0.58];
      mb.loft([beakBase, mid, beakTip], [[headR * 0.34, headR * 0.56], [headR * 0.28, headR * 0.48], [headR * 0.08, headR * 0.12]], k => k === 0 ? pal[1] : pal[0], 4, false, true);
    } else if (p.beakType === 'puffin') {
      mb.loft([beakBase, [headC[0], headC[1] - headR * 0.05, beakBase[2] + p.beakL * 0.5], beakTip], [[headR * 0.24, headR * 0.55], [headR * 0.20, headR * 0.45], [headR * 0.06, headR * 0.10]], k => k === 0 ? pal[3] : pal[2], 4, false, true);
    } else {
      mb.cone(beakBase, beakTip, headR * (p.beakType === 'parrot' ? 0.44 : 0.28), beakCol, 4);
    }

    // Eyes
    const eyeCol = p.owlFace ? pal[2] : p.beakType === 'toucan' ? pal[3] : [0.08, 0.09, 0.10];
    for (const sgn of [-1, 1]) {
      mb.ellipsoid([sgn * headR * 0.68, headC[1] + headR * 0.18, headC[2] + headR * 0.58], headR * 0.19, headR * 0.19, headR * 0.19, eyeCol, 4, 1);
    }

    // Wings
    for (const sgn of [-1, 1]) {
      if (isGlide) {
        const w0 = [sgn * p.bodyW * 0.40, bodyY + p.bodyW * 0.10, p.bodyL * 0.22];
        const w1 = [sgn * p.span * 0.50, bodyY + p.bodyW * 0.22, p.bodyL * 0.10];
        const w2 = [sgn * p.span * 0.46, bodyY + p.bodyW * 0.14, -p.bodyL * 0.26];
        const w3 = [sgn * p.bodyW * 0.36, bodyY + p.bodyW * 0.04, -p.bodyL * 0.22];
        const wm1 = [sgn * p.span * 0.26, bodyY + p.bodyW * 0.20, p.bodyL * 0.18];
        const wm2 = [sgn * p.span * 0.24, bodyY + p.bodyW * 0.10, -p.bodyL * 0.24];
        mb.fin(w0, wm1, wm2, w3, p.triWing ? pal[1] : pal[0]);
        mb.fin(wm1, w1, w2, wm2, p.triWing ? pal[2] : shadeRgb(pal[0], 0.85));
      } else {
        // Folded side wings
        const wingC = [sgn * p.bodyW * 0.52, bodyY, -p.bodyL * 0.04];
        const wCol = p.tuxedo ? pal[0] : p.owlFace ? pal[1] : shadeRgb(pal[0], 0.86);
        mb.ellipsoid(wingC, p.bodyW * 0.18, p.bodyW * 0.42, p.bodyL * 0.42, wCol, 5, 1);
      }
    }

    // Tail fan
    const tailBase = bodyPts[0];
    const tailCol = p.whiteTail ? pal[1] : p.triWing ? pal[2] : shadeRgb(pal[0], 0.82);
    const tailSpread = p.whiteTail ? p.bodyW * 0.85 : p.bodyW * 0.38;
    const tailDrop = isGlide ? 0 : -p.tailL * 0.42;
    mb.fin(
      [tailBase[0] - p.bodyW * 0.18, tailBase[1], tailBase[2]],
      [tailBase[0] + p.bodyW * 0.18, tailBase[1], tailBase[2]],
      [tailBase[0] + tailSpread, tailBase[1] + tailDrop, tailBase[2] - p.tailL],
      [tailBase[0] - tailSpread, tailBase[1] + tailDrop, tailBase[2] - p.tailL],
      tailCol
    );

    // Legs & feet (for non-gliding birds)
    if (!isGlide) {
      const footCol = p.tuxedo ? pal[2] : [0.32, 0.26, 0.22];
      for (const sgn of [-1, 1]) {
        const hip = [sgn * p.bodyW * 0.26, bodyY - p.bodyW * 0.40, 0];
        const ankle = [sgn * p.bodyW * 0.26, 0.008, p.bodyW * 0.06];
        mb.tube(hip, ankle, p.bodyW * 0.06, p.bodyW * 0.05, footCol, 4, false, false);
        mb.cone(ankle, [ankle[0], 0.004, ankle[2] + p.bodyW * 0.36], p.bodyW * 0.14, footCol, 3);
      }
    }
  }
}

// ==================== 4. SMALL MAMMAL BUILDER ====================
function buildMammal(mb, meta, variant) {
  const p = meta.params;
  const pal = meta.paletteHex.map(hexToRgb);
  const insts = groupInstances(variant, meta.footprintRadiusM * 1.60, variant === 'group' ? 2 : 1);
  const segN = variant === 'group' ? 5 : 6;

  for (const inst of insts) {
    mb.setTransform(inst.pos, inst.yaw, inst.scale);

    if (p.pose === 'sentinel') {
      // Upright meerkat standing tripod-style
      const bodyPts = [
        [0, p.legH, -0.01],
        [0, p.legH + p.bodyL * 0.45, 0.005],
        [0, p.legH + p.bodyL * 0.88, 0.015],
        [0, p.legH + p.bodyL * 1.08, 0.025],
      ];
      mb.loft(bodyPts, [
        [p.bodyW * 0.48, p.bodyW * 0.46],
        [p.bodyW * 0.50, p.bodyW * 0.48],
        [p.bodyW * 0.36, p.bodyW * 0.36],
        [p.bodyW * 0.32, p.bodyW * 0.32],
      ], k => k === 1 ? pal[2] : pal[0], segN, true, true);
      const hc = [0, p.legH + p.bodyL * 1.15, 0.045];
      mb.ellipsoid(hc, p.bodyW * 0.36, p.bodyW * 0.34, p.headL * 0.52, pal[2], segN, 2);
      mb.cone([0, hc[1] - 0.005, hc[2] + p.headL * 0.32], [0, hc[1] - 0.010, hc[2] + p.headL * 0.72], p.bodyW * 0.16, pal[1], 4);
      // Dark eye masks & tiny ears
      for (const sgn of [-1, 1]) {
        mb.ellipsoid([sgn * p.bodyW * 0.24, hc[1] + 0.006, hc[2] + p.headL * 0.34], 0.012, 0.011, 0.010, pal[1], 4, 1);
        mb.ellipsoid([sgn * p.bodyW * 0.36, hc[1] + 0.012, hc[2] - 0.008], 0.010, 0.012, 0.008, pal[1], 4, 1);
        // Hind legs & tucked forepaws
        mb.tube([sgn * p.bodyW * 0.26, p.legH * 1.05, 0], [sgn * p.bodyW * 0.28, 0.012, 0.025], p.bodyW * 0.16, p.bodyW * 0.13, pal[0], 4, false, true);
        mb.tube([sgn * p.bodyW * 0.34, p.legH + p.bodyL * 0.72, 0.03], [sgn * p.bodyW * 0.22, p.legH + p.bodyL * 0.48, 0.06], p.bodyW * 0.11, p.bodyW * 0.09, pal[0], 4, false, true);
      }
      // Tripod tail
      mb.loft([[0, p.legH * 0.9, -0.02], [0, p.legH * 0.4, -0.08], [0, 0.012, -0.15]], [0.018, 0.013, 0.008], k => k === 1 ? pal[1] : pal[0], 4, false, true);
      continue;
    }

    if (p.pose === 'biped') {
      // Jerboa: round body, huge ears, stilt hind legs, long tufted tail
      const by = p.legH + p.bodyH * 0.42;
      mb.ellipsoid([0, by, 0], p.bodyW * 0.52, p.bodyH * 0.50, p.bodyL * 0.56, pal[0], segN, 2);
      const hc = [0, by + p.bodyH * 0.22, p.bodyL * 0.50];
      mb.ellipsoid(hc, p.bodyW * 0.38, p.bodyH * 0.38, p.headL * 0.54, pal[0], segN, 2);
      // Huge ears
      for (const sgn of [-1, 1]) {
        mb.cone([sgn * p.bodyW * 0.20, hc[1] + p.bodyH * 0.22, hc[2] - 0.005], [sgn * p.bodyW * 0.52, hc[1] + p.bodyH * 0.22 + p.earH, hc[2] - 0.02], p.bodyW * 0.16, pal[3], 4);
        mb.ellipsoid([sgn * p.bodyW * 0.28, hc[1] + 0.005, hc[2] + p.headL * 0.28], 0.007, 0.007, 0.007, pal[2], 4, 1);
        // Stilt hind leg (thigh -> ankle -> long foot)
        const hip = [sgn * p.bodyW * 0.36, by - p.bodyH * 0.18, -p.bodyL * 0.18];
        const knee = [sgn * p.bodyW * 0.42, p.legH * 0.55, -p.bodyL * 0.35];
        const ankle = [sgn * p.bodyW * 0.38, 0.008, -p.bodyL * 0.05];
        const toe = [sgn * p.bodyW * 0.38, 0.006, p.bodyL * 0.38];
        mb.tube(hip, knee, 0.009, 0.006, pal[3], 4, false, false);
        mb.tube(knee, ankle, 0.006, 0.005, pal[1], 4, false, false);
        mb.tube(ankle, toe, 0.005, 0.004, pal[1], 4, false, true);
      }
      // Long tufted tail
      const tPts = [[0, by - p.bodyH * 0.15, -p.bodyL * 0.48], [0, by * 0.52, -p.bodyL * 0.48 - p.tailL * 0.48], [0, 0.015, -p.bodyL * 0.48 - p.tailL]];
      mb.loft(tPts, [0.008, 0.006, 0.005], () => pal[3], 4, false, false);
      mb.ellipsoid([0, 0.018, -p.bodyL * 0.48 - p.tailL - 0.018], 0.013, 0.011, 0.022, pal[2], 4, 1);
      mb.ellipsoid([0, 0.018, -p.bodyL * 0.48 - p.tailL - 0.036], 0.010, 0.009, 0.014, pal[1], 4, 1);
      continue;
    }

    // Quadruped / hunched / compact / hare / otter
    const by = p.legH + p.bodyH * 0.50;
    const bodyPts = [
      [0, by - p.bodyH * 0.06, -p.bodyL * 0.48],
      [0, by + (p.pose === 'hunch' || p.pose === 'hare' ? p.bodyH * 0.18 : 0), -p.bodyL * 0.14],
      [0, by + (p.pose === 'hunch' ? p.bodyH * 0.10 : 0.01), p.bodyL * 0.24],
      [0, by + (p.pose === 'otter' ? 0.02 : p.bodyH * 0.36), p.bodyL * 0.48],
    ];
    mb.loft(bodyPts, [
      [p.bodyW * 0.38, p.bodyH * 0.38],
      [p.bodyW * 0.54, p.bodyH * 0.54],
      [p.bodyW * 0.48, p.bodyH * 0.48],
      [p.bodyW * 0.34, p.bodyH * 0.34],
    ], k => (p.whiteChest && k === 2) ? pal[1] : pal[0], segN, true, true);

    // Head & snout
    const hc = [0, bodyPts[3][1] + (p.pose === 'otter' ? 0.01 : p.bodyH * 0.18), bodyPts[3][2] + p.headL * 0.34];
    const headCol = p.paleHead ? pal[1] : pal[0];
    mb.ellipsoid(hc, p.bodyW * 0.34, p.bodyH * 0.34, p.headL * 0.50, headCol, segN, 2);
    if (p.pose !== 'compact') {
      const snoutEnd = [0, hc[1] - p.bodyH * 0.08, hc[2] + p.headL * 0.72];
      mb.cone([0, hc[1] - p.bodyH * 0.04, hc[2] + p.headL * 0.28], snoutEnd, p.bodyW * 0.20, p.whiteChest ? pal[1] : headCol, 4);
      mb.ellipsoid(snoutEnd, p.bodyW * 0.08, p.bodyW * 0.07, p.bodyW * 0.07, [0.10, 0.10, 0.11], 4, 1);
    }

    // Ears
    for (const sgn of [-1, 1]) {
      const eb = [sgn * p.bodyW * 0.22, hc[1] + p.bodyH * 0.26, hc[2] - p.headL * 0.10];
      if (p.earRound) {
        mb.ellipsoid([eb[0] * 1.15, eb[1] + p.earH * 0.35, eb[2]], p.earH * 0.45, p.earH * 0.48, p.earH * 0.20, pal[1], 5, 1);
      } else {
        const tip = [sgn * p.bodyW * 0.30, eb[1] + p.earH, eb[2] - p.earH * (p.pose === 'hare' ? 0.35 : 0.05)];
        mb.cone(eb, tip, p.bodyW * 0.14, p.earTipDark ? pal[2] : pal[0], 4);
      }
      // Eyes
      mb.ellipsoid([sgn * p.bodyW * 0.26, hc[1] + p.bodyH * 0.08, hc[2] + p.headL * 0.24], p.bodyW * 0.07, p.bodyW * 0.07, p.bodyW * 0.07, [0.09, 0.09, 0.10], 4, 1);
    }

    // 4 limbs
    const legCol = p.darkLegs ? pal[2] : shadeRgb(pal[0], 0.90);
    const legR = Math.max(0.010, p.bodyW * 0.16);
    const zPairs = [p.bodyL * 0.28, -p.bodyL * 0.28];
    for (let li = 0; li < 2; li++) {
      for (const sgn of [-1, 1]) {
        const top = [sgn * p.bodyW * 0.34, by - p.bodyH * 0.22, zPairs[li]];
        const bot = [sgn * p.bodyW * 0.34, legR * 0.5, zPairs[li] + (li === 1 && p.pose === 'hare' ? 0.05 : 0)];
        mb.tube(top, bot, legR, legR * 0.78, legCol, 4, false, true);
        if (li === 1 && (p.pose === 'hare' || p.pose === 'otter')) {
          // Oversized hind foot / webbed flipper
          mb.ellipsoid([bot[0], legR * 0.45, bot[2] + p.bodyL * (p.pose === 'hare' ? 0.15 : -0.06)], legR * 1.15, legR * 0.48, p.bodyL * 0.17, pal[1], 4, 1);
        }
      }
    }

    // Tail styles
    const tb = bodyPts[0];
    if (p.tailStyle === 'brush') {
      mb.loft([
        tb,
        [0, by - p.bodyH * 0.08, tb[2] - p.tailL * 0.48],
        [0, by - p.bodyH * 0.22, tb[2] - p.tailL * 0.85],
        [0, by - p.bodyH * 0.18, tb[2] - p.tailL],
      ], [p.bodyW * 0.22, p.bodyW * 0.36, p.bodyW * 0.30, p.bodyW * 0.10], k => k === 2 ? pal[1] : pal[0], 5, false, true);
    } else if (p.tailStyle === 'rudder') {
      mb.loft([
        tb,
        [0, by * 0.65, tb[2] - p.tailL * 0.52],
        [0, 0.03, tb[2] - p.tailL],
      ], [[p.bodyW * 0.34, p.bodyH * 0.22], [p.bodyW * 0.28, p.bodyH * 0.13], [p.bodyW * 0.12, p.bodyH * 0.07]], () => pal[2], 4, false, true);
    } else if (p.tailStyle === 'plume') {
      mb.loft([
        tb,
        [0, by + p.bodyH * 0.30, tb[2] - p.tailL * 0.36],
        [0, by + p.bodyH * 1.15, tb[2] - p.tailL * 0.22],
        [0, by + p.bodyH * 1.38, tb[2] + p.tailL * 0.12],
      ], [p.bodyW * 0.24, p.bodyW * 0.38, p.bodyW * 0.44, p.bodyW * 0.22], k => k === 2 ? pal[1] : pal[0], 5, false, true);
    } else if (p.tailStyle === 'cotton') {
      mb.ellipsoid([0, tb[1] + 0.01, tb[2] - p.tailL * 0.5], p.tailL * 0.65, p.tailL * 0.65, p.tailL * 0.65, pal[0], 5, 1);
    }
  }
}

// ==================== 5. AMPHIBIAN & SMALL TURTLE BUILDER ====================
function buildAmphibianTurtle(mb, meta, variant) {
  const p = meta.params;
  const pal = meta.paletteHex.map(hexToRgb);
  const insts = groupInstances(variant, meta.footprintRadiusM * 1.70, variant === 'group' ? 3 : 1);
  const segN = variant === 'group' ? 5 : 6;

  for (const inst of insts) {
    mb.setTransform(inst.pos, inst.yaw, inst.scale);

    if (p.kind === 'frog') {
      const y = p.bodyH * 0.85;
      // Hunched torso angled slightly up toward snout
      mb.loft([
        [0, y * 0.65, -p.bodyL * 0.46],
        [0, y * 1.05, -p.bodyL * 0.06],
        [0, y * 1.18,  p.bodyL * 0.32],
        [0, y * 0.98,  p.bodyL * 0.54],
      ], [
        [p.bodyW * 0.34, p.bodyH * 0.32],
        [p.bodyW * 0.54, p.bodyH * 0.52],
        [p.bodyW * 0.44, p.bodyH * 0.40],
        [p.bodyW * 0.22, p.bodyH * 0.18],
      ], k => (p.spotPattern && k === 1) ? pal[1] : (p.blueFlanks && k === 0) ? pal[3] : pal[0], segN, true, true);

      // Bulging eyes
      const eyeCol = hexToRgb(p.eyeColor);
      for (const sgn of [-1, 1]) {
        mb.ellipsoid([sgn * p.bodyW * 0.34, y * 1.38, p.bodyL * 0.28], p.bodyW * 0.18, p.bodyW * 0.18, p.bodyW * 0.18, eyeCol, 5, 1);
        // Folded hind leg (thigh -> knee -> foot)
        const footCol = p.orangeFeet ? pal[2] : pal[3];
        const hip = [sgn * p.bodyW * 0.38, y * 0.72, -p.bodyL * 0.32];
        const knee = [sgn * p.bodyW * 0.78, y * 0.92, -p.bodyL * 0.04];
        const foot = [sgn * p.bodyW * 0.58, 0.003, -p.bodyL * 0.36];
        mb.tube(hip, knee, p.bodyW * 0.14, p.bodyW * 0.11, pal[0], 4, false, false);
        mb.tube(knee, foot, p.bodyW * 0.11, p.bodyW * 0.09, footCol, 4, false, true);
        // Front leg
        const sh = [sgn * p.bodyW * 0.38, y * 0.85, p.bodyL * 0.24];
        const hand = [sgn * p.bodyW * 0.52, 0.003, p.bodyL * 0.40];
        mb.tube(sh, hand, p.bodyW * 0.10, p.bodyW * 0.09, footCol, 4, false, true);
      }
    } else if (p.kind === 'salamander') {
      const y = p.bodyH * 0.88;
      const pts = [
        [0, p.bodyH * 0.25, -p.bodyL * 0.5 - p.tailL],
        [p.tailL * 0.16, p.bodyH * 0.50, -p.bodyL * 0.5 - p.tailL * 0.45],
        [0, y * 0.90, -p.bodyL * 0.45],
        [0, y, 0],
        [0, y * 1.04, p.bodyL * 0.42],
        [0, y * 0.95, p.bodyL * 0.68],
      ];
      mb.loft(pts, [
        p.bodyW * 0.14, p.bodyW * 0.32, [p.bodyW * 0.46, p.bodyH * 0.42],
        [p.bodyW * 0.54, p.bodyH * 0.50], [p.bodyW * 0.46, p.bodyH * 0.44], [p.bodyW * 0.28, p.bodyH * 0.26]
      ], k => k % 2 === 1 ? pal[1] : pal[0], segN, true, true);
      for (const lz of [p.bodyL * 0.28, -p.bodyL * 0.26]) {
        for (const sgn of [-1, 1]) {
          mb.tube([sgn * p.bodyW * 0.40, y * 0.78, lz], [sgn * p.bodyW * 1.05, 0.004, lz + 0.01], p.bodyW * 0.14, p.bodyW * 0.11, pal[0], 4, false, true);
        }
      }
    } else {
      // Painted Pond Turtle: domed carapace, crimson marginal rim, plastron, head & 4 legs
      const baseY = p.shellH * 0.34;
      const L = p.shellL * 0.5, W = p.shellW * 0.5, H = p.shellH;
      // Carapace dome (2 rings + apex)
      const apex = [0, baseY + H, 0];
      const rMid = [], rRim = [], rBot = [];
      for (let i = 0; i < segN; i++) {
        const a = (TAU * i) / segN;
        const ca = Math.cos(a), sa = Math.sin(a);
        rMid.push([ca * W * 0.68, baseY + H * 0.72, sa * L * 0.70]);
        rRim.push([ca * W, baseY + H * 0.18, sa * L]);
        rBot.push([ca * W * 0.80, baseY * 0.55, sa * L * 0.80]);
      }
      for (let i = 0; i < segN; i++) {
        const j = (i + 1) % segN;
        mb.tri(apex, rMid[j], rMid[i], shadeRgb(pal[0], 0.94 + 0.08 * (i % 2)));
        mb.quad(rMid[i], rMid[j], rRim[j], rRim[i], shadeRgb(pal[0], 0.86 + 0.08 * (i % 2)));
        // Crimson marginal edge
        mb.quad(rRim[i], rRim[j], rBot[j], rBot[i], pal[1]);
        mb.tri([0, baseY * 0.45, 0], rBot[i], rBot[j], pal[2]);
      }
      // Head & yellow-striped neck
      const neck = [0, baseY + H * 0.25, L * 0.86];
      const head = [0, baseY + H * 0.45, L * 1.28];
      mb.tube(neck, head, W * 0.22, W * 0.24, pal[3], 5, false, true);
      mb.ellipsoid([0, head[1] + H * 0.04, head[2] + L * 0.12], W * 0.22, H * 0.24, L * 0.22, pal[3], 5, 1);
      for (const sgn of [-1, 1]) {
        mb.ellipsoid([sgn * W * 0.18, head[1] + H * 0.08, head[2] + L * 0.18], 0.004, 0.004, 0.004, pal[2], 4, 1);
        // Front & back webbed legs
        mb.tube([sgn * W * 0.65, baseY + H * 0.06, L * 0.45], [sgn * W * 1.15, 0.005, L * 0.72], W * 0.15, W * 0.18, pal[3], 4, false, true);
        mb.tube([sgn * W * 0.62, baseY + H * 0.06, -L * 0.48], [sgn * W * 1.05, 0.005, -L * 0.76], W * 0.15, W * 0.19, pal[3], 4, false, true);
      }
      mb.cone([0, baseY + H * 0.05, -L * 0.88], [0, baseY * 0.5, -L * 1.18], W * 0.10, pal[3], 3);
    }
  }
}

// ==================== 6. FISH & AQUATIC BUILDER ====================
function buildFish(mb, meta, variant) {
  const p = meta.params;
  const pal = meta.paletteHex.map(hexToRgb);
  const insts = variant === 'group'
    ? [
        { pos: [0, 0.03, 0], yaw: 0, scale: 1.0 },
        { pos: [-p.bodyL * 0.34, 0.0, -p.bodyL * 0.38], yaw: 0.12, scale: 0.88 },
        { pos: [ p.bodyL * 0.32, 0.05, -p.bodyL * 0.34], yaw: -0.10, scale: 0.84 },
      ]
    : [{ pos: [0, 0, 0], yaw: 0, scale: 1.0 }];
  const segN = variant === 'group' ? 5 : 6;

  for (const inst of insts) {
    mb.setTransform(inst.pos, inst.yaw, inst.scale);
    const L = p.bodyL, W = p.bodyW * 0.5, H = p.bodyH * 0.5;
    const cy = H * 1.15;
    const isPiranha = p.shape === 'piranha';

    // Fusiform / deep-bodied spine along +Z (tail at -L/2, snout at +L/2)
    const pts = [
      [0, cy, -L * 0.46],
      [0, cy, -L * 0.24],
      [0, cy,  0],
      [0, cy,  L * 0.28],
      [0, cy + (isPiranha ? -H * 0.06 : 0), L * 0.50],
    ];
    const rads = isPiranha
      ? [[W * 0.32, H * 0.32], [W * 0.72, H * 0.82], [W * 1.00, H * 1.05], [W * 0.88, H * 0.88], [W * 0.32, H * 0.40]]
      : [[W * 0.26, H * 0.28], [W * 0.68, H * 0.74], [W * 1.00, H * 0.96], [W * 0.82, H * 0.80], [W * 0.24, H * 0.30]];

    mb.loft(pts, rads, k => {
      if (p.headDistinct && k === 3) return pal[1];
      if (p.redBelly && k >= 2) return pal[1];
      return pal[0];
    }, segN, true, true);

    // Lateral pink stripe for rainbow trout
    if (p.lateralStripe) {
      for (const sgn of [-1, 1]) {
        mb.fin(
          [sgn * W * 0.95, cy + H * 0.14,  L * 0.24],
          [sgn * W * 0.95, cy - H * 0.14,  L * 0.24],
          [sgn * W * 0.55, cy - H * 0.10, -L * 0.30],
          [sgn * W * 0.55, cy + H * 0.10, -L * 0.30],
          pal[1]
        );
      }
    }

    // Forked caudal tail fin
    const tailCol = p.redBelly ? pal[2] : shadeRgb(pal[0], 0.80);
    mb.fin([0, cy + H * 0.26, -L * 0.44], [0, cy + H * 0.88, -L * 0.68], [0, cy, -L * 0.56], [0, cy, -L * 0.44], tailCol);
    mb.fin([0, cy, -L * 0.44], [0, cy, -L * 0.56], [0, cy - H * 0.88, -L * 0.68], [0, cy - H * 0.26, -L * 0.44], tailCol);

    // Dorsal fin
    const finCol = p.headDistinct ? pal[2] : pal[3];
    mb.fin([0, cy + H * 0.90, L * 0.08], [0, cy + H * 1.48, -L * 0.04], [0, cy + H * 1.24, -L * 0.18], [0, cy + H * 0.72, -L * 0.16], finCol);

    // Anal / ventral fin
    mb.fin([0, cy - H * 0.76, -L * 0.12], [0, cy - H * 1.15, -L * 0.22], [0, cy - H * 0.96, -L * 0.34], [0, cy - H * 0.54, -L * 0.32], p.redBelly ? pal[1] : finCol);

    // Pectoral fins & eyes
    for (const sgn of [-1, 1]) {
      mb.fin(
        [sgn * W * 0.78, cy - H * 0.35, L * 0.20],
        [sgn * W * 1.85, cy - H * 0.78, L * 0.06],
        [sgn * W * 1.55, cy - H * 0.85, -L * 0.06],
        [sgn * W * 0.72, cy - H * 0.45, L * 0.04],
        p.redBelly ? pal[1] : finCol
      );
      mb.ellipsoid([sgn * W * 0.66, cy + H * 0.20, L * 0.34], W * 0.18, W * 0.18, W * 0.18, p.redBelly ? pal[3] : [0.10, 0.11, 0.12], 4, 1);
    }
  }
}

// ==================== CATEGORY DISPATCH ====================
const CATEGORY_BUILDERS = {
  'snake': buildSnake,
  'lizard': buildLizard,
  'bird': buildBird,
  'mammal': buildMammal,
  'amphibian-turtle': buildAmphibianTurtle,
  'fish': buildFish,
};

/**
 * Build flat-shaded geometry data for a small animal species.
 * @param {string} id - Species id from SMALL_ANIMAL_CATALOG
 * @param {{ variant?: 'single' | 'group', seed?: number }} [opts]
 */
export function buildSmallAnimalGeometryData(id, opts = {}) {
  const meta = CATALOG_MAP.get(id);
  if (!meta) throw new Error(`Unknown small animal model id: "${id}"`);
  const fn = CATEGORY_BUILDERS[meta.category];
  if (!fn) throw new Error(`Unknown category "${meta.category}" for "${id}"`);
  const variant = opts.variant === 'group' ? 'group' : 'single';
  const seed = opts.seed !== undefined ? (opts.seed >>> 0) : hashString(`${id}:${variant}`);
  const mb = new MeshBuilder(makeRng(seed));
  fn(mb, meta, variant);
  const data = mb.finalize();
  return { ...data, meta, variant, seed };
}

/**
 * Drop-in Three.js BufferGeometry helper (ready for Mesh / InstancedMesh with vertexColors: true, flatShading: true).
 * @param {object} THREE - Three.js namespace
 * @param {string} id - Species id from SMALL_ANIMAL_CATALOG
 * @param {{ variant?: 'single' | 'group', seed?: number }} [opts]
 */
export function buildThreeBufferGeometry(THREE, id, opts = {}) {
  const data = buildSmallAnimalGeometryData(id, opts);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(data.positions, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(data.normals, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(data.colors, 3));
  geo.computeBoundingBox();
  geo.computeBoundingSphere();
  geo.userData = {
    id,
    variant: data.variant,
    triangleCount: data.triangleCount,
    size_class: data.meta.size_class,
    resolve_biome_ids: data.meta.resolve_biome_ids,
    resolve_realms: data.meta.resolve_realms,
    habitat: data.meta.habitat,
    category: data.meta.category,
    realLengthM: data.meta.realLengthM,
  };
  return geo;
}

/**
 * Optional adapter for Landbox v2.0's native WebGL2 groves.js / plants.js shader:
 * Converts Y-up meter geometry into Z-up height-normalized 10-float interleaved layout
 * [x, y, z, r, g, b, nx, ny, nz, tissue].
 * @param {ReturnType<typeof buildSmallAnimalGeometryData>} geomData
 * @param {number} [tissue=0] - Landbox tissue code (0=static solid/fauna, no wind sway)
 * @returns {Float32Array}
 */
export function toLandboxGrovesInterleaved(geomData, tissue = 0) {
  const { positions, normals, colors, vertexCount, bounds } = geomData;
  const h = Math.max(1e-4, bounds.size[1]);
  const out = new Float32Array(vertexCount * 10);
  for (let i = 0; i < vertexCount; i++) {
    const o3 = i * 3;
    const o10 = i * 10;
    out[o10 + 0] = positions[o3 + 0] / h;
    out[o10 + 1] = -positions[o3 + 2] / h;
    out[o10 + 2] = positions[o3 + 1] / h;
    out[o10 + 3] = colors[o3 + 0];
    out[o10 + 4] = colors[o3 + 1];
    out[o10 + 5] = colors[o3 + 2];
    out[o10 + 6] = normals[o3 + 0];
    out[o10 + 7] = -normals[o3 + 2];
    out[o10 + 8] = normals[o3 + 1];
    out[o10 + 9] = tissue;
  }
  return out;
}
