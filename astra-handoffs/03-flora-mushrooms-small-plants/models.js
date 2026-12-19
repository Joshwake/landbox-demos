/**
 * Landbox v2.0 — Procedural Low-Poly Mushroom & Small Plant Model Library
 * 30 static, flat-shaded, instancing-ready botanical models (12 mushrooms + 18 small plants)
 *
 * Conventions:
 * - Y-up right-handed meters (y = 0 ground plane, footprint centered at X=0, Z=0).
 * - Non-indexed flat-shaded triangles with per-face normals and vertex RGB colors (0..1).
 * - Zero external props (no logs, rocks, pots, or soil mounds).
 * - Deterministic seeded PRNG for subtle organic variation.
 * - RESOLVE Ecoregions 2017 official biomeIds (1..14).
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

export const FLORA_CATALOG = [
  // ==================== MUSHROOMS / FUNGI (12) ====================
  {
    id: 'fly-agaric',
    name: 'Fly Agaric',
    latin: 'Amanita muscaria',
    category: 'mushroom',
    biomeIds: [4, 5, 6],
    substrate: 'forest-floor',
    realHeightM: 0.20,
    footprintRadiusM: 0.09,
    paletteHex: ['#d8261c', '#f7f3e8', '#efe6cf', '#b81d15'],
    notes: 'Crimson convex cap with raised white wart spots, cream stalk with skirt ring and bulbous base.'
  },
  {
    id: 'golden-chanterelle',
    name: 'Golden Chanterelle',
    latin: 'Cantharellus cibarius',
    category: 'mushroom',
    biomeIds: [4, 5, 6],
    substrate: 'forest-floor',
    realHeightM: 0.10,
    footprintRadiusM: 0.06,
    paletteHex: ['#f0a830', '#f6c65a', '#df8e22', '#c87718'],
    notes: 'Flared golden-apricot funnel with wavy rim and tapered fluted stalk.'
  },
  {
    id: 'yellow-morel',
    name: 'Yellow Morel',
    latin: 'Morchella esculenta',
    category: 'mushroom',
    biomeIds: [4, 5],
    substrate: 'forest-floor',
    realHeightM: 0.13,
    footprintRadiusM: 0.05,
    paletteHex: ['#c89b52', '#7a5528', '#e8dec5', '#4b3316'],
    notes: 'Honeycomb-pitted conical golden-tan cap on a pale hollow-looking stalk.'
  },
  {
    id: 'porcini-bolete',
    name: 'Porcini / King Bolete',
    latin: 'Boletus edulis',
    category: 'mushroom',
    biomeIds: [4, 5, 6],
    substrate: 'forest-floor',
    realHeightM: 0.20,
    footprintRadiusM: 0.11,
    paletteHex: ['#7a4a26', '#9a6838', '#d9c9a0', '#efe3c4'],
    notes: 'Thick chestnut bun cap with pale pore underside and stout bulbous cream-tan stalk.'
  },
  {
    id: 'chicken-of-the-woods',
    name: 'Chicken of the Woods Shelf',
    latin: 'Laetiporus sulphureus',
    category: 'mushroom',
    biomeIds: [4, 5],
    substrate: 'log-bark',
    realHeightM: 0.22,
    footprintRadiusM: 0.18,
    paletteHex: ['#f06e1e', '#f8a828', '#f6d854', '#d45214'],
    notes: 'Overlapping ruffled sulfur-orange and butter-yellow bracket shelves.'
  },
  {
    id: 'turkey-tail',
    name: 'Turkey Tail Rosette',
    latin: 'Trametes versicolor',
    category: 'mushroom',
    biomeIds: [1, 4, 5, 6],
    substrate: 'log-bark',
    realHeightM: 0.09,
    footprintRadiusM: 0.11,
    paletteHex: ['#5b3d2e', '#6f7c8a', '#b68953', '#eee7d6'],
    notes: 'Thin banded fan-shaped brackets in concentric umber, slate, ochre, and cream zones.'
  },
  {
    id: 'bioluminescent-canopy-cap',
    name: 'Bioluminescent Canopy Cap',
    latin: 'Mycena chlorophos',
    category: 'mushroom',
    biomeIds: [1, 14],
    substrate: 'canopy-epiphyte',
    realHeightM: 0.08,
    footprintRadiusM: 0.05,
    paletteHex: ['#7cf59b', '#3ad678', '#b9ffcb', '#c9f2d8'],
    notes: 'Delicate fluted jade-green glowing bell cap on slender arching translucent-pale stalk.'
  },
  {
    id: 'giant-puffball',
    name: 'Giant Puffball',
    latin: 'Calvatia gigantea',
    category: 'mushroom',
    biomeIds: [4, 8],
    substrate: 'grassland',
    realHeightM: 0.30,
    footprintRadiusM: 0.18,
    paletteHex: ['#f2ede0', '#dfd6c2', '#c8bba1', '#b6a68a'],
    notes: 'Large faceted creamy-white ovoid globe with subtly weathered tan base.'
  },
  {
    id: 'fairy-ring-mushroom',
    name: 'Fairy-Ring Mushroom',
    latin: 'Marasmius oreades',
    category: 'mushroom',
    biomeIds: [4, 8, 10],
    substrate: 'grassland',
    realHeightM: 0.09,
    footprintRadiusM: 0.04,
    paletteHex: ['#d8b27c', '#c2965a', '#ead9b7', '#a67b44'],
    notes: 'Buff-tan umbonate cap on slender tough stem; cluster forms a classic fairy-ring arc.'
  },
  {
    id: 'shaggy-ink-cap',
    name: 'Shaggy Ink Cap',
    latin: 'Coprinus comatus',
    category: 'mushroom',
    biomeIds: [4, 8],
    substrate: 'grassland',
    realHeightM: 0.24,
    footprintRadiusM: 0.06,
    paletteHex: ['#f3f0e8', '#c8a878', '#2c292b', '#e5dfd2'],
    notes: 'Tall bullet-shaped white cap with shaggy tan scales and inky black lower rim.'
  },
  {
    id: 'veiled-lady',
    name: 'Veiled Lady / Bamboo Fungus',
    latin: 'Phallus indusiatus',
    category: 'mushroom',
    biomeIds: [1, 2],
    substrate: 'forest-floor',
    realHeightM: 0.18,
    footprintRadiusM: 0.09,
    paletteHex: ['#534d2e', '#f5f0e3', '#e2d8c3', '#c8bfa8'],
    notes: 'Olive conical cap above a flared lacy white lattice skirt (indusium) and pale volva.'
  },
  {
    id: 'red-cage-fungus',
    name: 'Red Cage Fungus',
    latin: 'Clathrus ruber',
    category: 'mushroom',
    biomeIds: [1, 4, 12],
    substrate: 'forest-floor',
    realHeightM: 0.12,
    footprintRadiusM: 0.07,
    paletteHex: ['#e23b2c', '#f06449', '#3d3924', '#e8dfcd'],
    notes: 'Hollow coral-red geodesic lattice basket emerging from a pale basal volva cup.'
  },

  // ==================== SMALL PLANTS / GROUNDCOVER (18) ====================
  {
    id: 'sword-fern',
    name: 'Sword Fern',
    latin: 'Polystichum munitum',
    category: 'small-plant',
    biomeIds: [4, 5],
    substrate: 'forest-floor',
    realHeightM: 0.85,
    footprintRadiusM: 0.55,
    paletteHex: ['#2e6e36', '#468a3e', '#65a646', '#1e4e26'],
    notes: 'Arching rosette of crisp pinnate fronds with sawtooth opposite leaflet triangles.'
  },
  {
    id: 'cattails-reeds',
    name: 'Cattails & Reeds',
    latin: 'Typha latifolia',
    category: 'small-plant',
    biomeIds: [4, 5, 6, 8, 9],
    substrate: 'wetland',
    realHeightM: 1.85,
    footprintRadiusM: 0.35,
    paletteHex: ['#4b7a38', '#759e48', '#5a321e', '#c9b078'],
    notes: 'Tall sword-like wetland reed blades with dark brown cylindrical cattail seed spikes.'
  },
  {
    id: 'arctic-cottongrass',
    name: 'Arctic Cottongrass',
    latin: 'Eriophorum scheuchzeri',
    category: 'small-plant',
    biomeIds: [6, 10, 11],
    substrate: 'tundra',
    realHeightM: 0.40,
    footprintRadiusM: 0.22,
    paletteHex: ['#5b7d3c', '#88a14c', '#fff9e8', '#485233'],
    notes: 'Low tundra sedge tuft with slender stalks topped by bright snow-white cotton pom-poms.'
  },
  {
    id: 'fireweed',
    name: 'Fireweed',
    latin: 'Chamaenerion angustifolium',
    category: 'small-plant',
    biomeIds: [5, 6, 10, 11],
    substrate: 'alpine',
    realHeightM: 1.30,
    footprintRadiusM: 0.28,
    paletteHex: ['#d83c8a', '#f068ad', '#487638', '#7a3b45'],
    notes: 'Tall reddish-green stem with narrow leaves and a pyramidal spire of magenta blooms.'
  },
  {
    id: 'wild-lupine',
    name: 'Wild Lupine',
    latin: 'Lupinus polyphyllus',
    category: 'small-plant',
    biomeIds: [4, 5, 6, 8, 10],
    substrate: 'alpine',
    realHeightM: 0.85,
    footprintRadiusM: 0.30,
    paletteHex: ['#5346b8', '#7c6ee0', '#3f783b', '#c6c0f5'],
    notes: 'Palmate star-shaped leaf fans topped with dense conical cobalt-violet flower racemes.'
  },
  {
    id: 'moss-lichen-mat',
    name: 'Moss & Reindeer Lichen Mat',
    latin: 'Cladonia / Hylocomium',
    category: 'small-plant',
    biomeIds: [4, 5, 6, 10, 11],
    substrate: 'forest-floor',
    realHeightM: 0.10,
    footprintRadiusM: 0.38,
    paletteHex: ['#4f7d32', '#739e3e', '#cfd8c5', '#3a5e24'],
    notes: 'Undulating emerald feather-moss hummocks accented with pale silver-mint reindeer lichen.'
  },
  {
    id: 'prickly-pear',
    name: 'Prickly Pear Cactus',
    latin: 'Opuntia',
    category: 'small-plant',
    biomeIds: [7, 8, 12, 13],
    substrate: 'desert',
    realHeightM: 0.75,
    footprintRadiusM: 0.45,
    paletteHex: ['#568452', '#6ea062', '#d44268', '#e0be58'],
    notes: 'Articulated flat-oval blue-green cactus pads crowned with magenta-crimson tunas.'
  },
  {
    id: 'golden-barrel-cactus',
    name: 'Golden Barrel Cactus',
    latin: 'Echinocactus grusonii',
    category: 'small-plant',
    biomeIds: [13],
    substrate: 'desert',
    realHeightM: 0.55,
    footprintRadiusM: 0.34,
    paletteHex: ['#4b8248', '#689e5a', '#e8ca5e', '#c9a642'],
    notes: 'Deeply ribbed faceted emerald globe crowned with a golden woolly apex.'
  },
  {
    id: 'blue-agave',
    name: 'Blue Agave / Yucca Rosette',
    latin: 'Agave',
    category: 'small-plant',
    biomeIds: [2, 12, 13],
    substrate: 'desert',
    realHeightM: 1.15,
    footprintRadiusM: 0.75,
    paletteHex: ['#5a8b8c', '#76a8a6', '#416c70', '#5e3d28'],
    notes: 'Dramatic radial rosette of thick lance-shaped powder-blue leaves with dark terminal spines.'
  },
  {
    id: 'big-sagebrush',
    name: 'Big Sagebrush',
    latin: 'Artemisia tridentata',
    category: 'small-plant',
    biomeIds: [8, 10, 13],
    substrate: 'desert',
    realHeightM: 1.10,
    footprintRadiusM: 0.65,
    paletteHex: ['#879c84', '#a4b89e', '#6f856e', '#6c5a4b'],
    notes: 'Gnarled grey-brown woody stems branching into faceted silvery-sage foliage clouds.'
  },
  {
    id: 'rainforest-monstera',
    name: 'Rainforest Monstera',
    latin: 'Monstera deliciosa',
    category: 'small-plant',
    biomeIds: [1, 2],
    substrate: 'forest-floor',
    realHeightM: 1.25,
    footprintRadiusM: 0.75,
    paletteHex: ['#1d6938', '#2d8848', '#46a456', '#164d2a'],
    notes: 'Broad glossy dark-emerald notched/split leaves on arched petioles.'
  },
  {
    id: 'giant-elephant-ear',
    name: 'Giant Elephant Ear',
    latin: 'Alocasia',
    category: 'small-plant',
    biomeIds: [1, 9, 14],
    substrate: 'wetland',
    realHeightM: 1.65,
    footprintRadiusM: 0.85,
    paletteHex: ['#246e34', '#398f42', '#78ba54', '#1a5226'],
    notes: 'Towering thick stalks carrying massive arrowhead heart-shaped tropical leaves.'
  },
  {
    id: 'scarlet-bromeliad',
    name: 'Scarlet Bromeliad',
    latin: 'Guzmania',
    category: 'small-plant',
    biomeIds: [1, 3, 14],
    substrate: 'canopy-epiphyte',
    realHeightM: 0.45,
    footprintRadiusM: 0.28,
    paletteHex: ['#2f7d38', '#56a346', '#e02826', '#f78824'],
    notes: 'Cup-forming strap-leaf rosette with a vivid scarlet-and-flame star bract torch.'
  },
  {
    id: 'tundra-berry-shrub',
    name: 'Tundra Berry Shrub',
    latin: 'Vaccinium / Empetrum',
    category: 'small-plant',
    biomeIds: [6, 10, 11],
    substrate: 'tundra',
    realHeightM: 0.32,
    footprintRadiusM: 0.35,
    paletteHex: ['#9e3a2e', '#c4642c', '#587034', '#2c3668'],
    notes: 'Low wind-hugging autumnal crimson and russet heath cushion studded with indigo berries.'
  },
  {
    id: 'savanna-tussock-grass',
    name: 'Savanna Tussock Grass',
    latin: 'Themeda',
    category: 'small-plant',
    biomeIds: [2, 7, 8],
    substrate: 'grassland',
    realHeightM: 0.90,
    footprintRadiusM: 0.48,
    paletteHex: ['#c89b3c', '#dfb958', '#8f843a', '#a86932'],
    notes: 'Fountain-like crown of golden-ochre and dry-wheat arching blades with amber plumes.'
  },
  {
    id: 'coastal-sea-oats',
    name: 'Coastal Sea Oats',
    latin: 'Uniola paniculata',
    category: 'small-plant',
    biomeIds: [7, 12, 14],
    substrate: 'coastal-dune',
    realHeightM: 1.20,
    footprintRadiusM: 0.45,
    paletteHex: ['#8fa468', '#b8b878', '#e6ca78', '#c8a654'],
    notes: 'Wind-bent dune grass blades with arching stalks tipped by drooping golden spikelets.'
  },
  {
    id: 'mediterranean-lavender',
    name: 'Mediterranean Lavender Bush',
    latin: 'Lavandula',
    category: 'small-plant',
    biomeIds: [12],
    substrate: 'grassland',
    realHeightM: 0.65,
    footprintRadiusM: 0.42,
    paletteHex: ['#7d967a', '#647d64', '#6d45b5', '#9268db'],
    notes: 'Compact silvery-green mound bristling with upright stalks of deep violet flower spikes.'
  },
  {
    id: 'water-lily-lotus',
    name: 'Water Lily Pad & Lotus',
    latin: 'Nymphaea',
    category: 'small-plant',
    biomeIds: [1, 4, 7, 8, 9],
    substrate: 'water-surface',
    realHeightM: 0.16,
    footprintRadiusM: 0.32,
    paletteHex: ['#2e7a3b', '#48964c', '#f28cb6', '#ffd24d'],
    notes: 'Flat circular notched lily pads flush on water with a crisp pink-and-gold lotus blossom.'
  }
];

const CATALOG_MAP = new Map(FLORA_CATALOG.map(m => [m.id, m]));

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

function shadeRgb(rgb, factor) {
  return [
    Math.min(1, Math.max(0, rgb[0] * factor)),
    Math.min(1, Math.max(0, rgb[1] * factor)),
    Math.min(1, Math.max(0, rgb[2] * factor)),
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

function rotY(p, ang) {
  const c = Math.cos(ang), s = Math.sin(ang);
  return [p[0] * c + p[2] * s, p[1], -p[0] * s + p[2] * c];
}

function rotZ(p, ang) {
  const c = Math.cos(ang), s = Math.sin(ang);
  return [p[0] * c - p[1] * s, p[0] * s + p[1] * c, p[2]];
}

function rotX(p, ang) {
  const c = Math.cos(ang), s = Math.sin(ang);
  return [p[0], p[1] * c - p[2] * s, p[1] * s + p[2] * c];
}

// ==================== MESH BUILDER CONTEXT ====================
class MeshBuilder {
  constructor(rng) {
    this.rng = rng;
    this.pos = [];
    this.nor = [];
    this.col = [];
  }

  tri(a, b, c, rgb, doubleSided = false) {
    const ab = sub(b, a);
    const ac = sub(c, a);
    const n = cross(ab, ac);
    const d = len(n);
    if (d < 1e-10) return;
    const nx = n[0] / d, ny = n[1] / d, nz = n[2] / d;
    const r = rgb[0], g = rgb[1], bl = rgb[2];
    this.pos.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]);
    this.nor.push(nx, ny, nz, nx, ny, nz, nx, ny, nz);
    this.col.push(r, g, bl, r, g, bl, r, g, bl);
    if (doubleSided) {
      const dark = 0.92;
      this.pos.push(a[0], a[1], a[2], c[0], c[1], c[2], b[0], b[1], b[2]);
      this.nor.push(-nx, -ny, -nz, -nx, -ny, -nz, -nx, -ny, -nz);
      this.col.push(r * dark, g * dark, bl * dark, r * dark, g * dark, bl * dark, r * dark, g * dark, bl * dark);
    }
  }

  quad(a, b, c, d, rgb, doubleSided = false) {
    this.tri(a, b, c, rgb, doubleSided);
    this.tri(a, c, d, rgb, doubleSided);
  }

  // Tapered stem/tube from a to b with N sides
  tube(a, b, r0, r1, rgb, N = 5, capTop = false) {
    const dir = unit(sub(b, a));
    const ref = Math.abs(dir[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0];
    const u = unit(cross(dir, ref));
    const v = cross(dir, u);
    const ring0 = [];
    const ring1 = [];
    for (let i = 0; i < N; i++) {
      const ang = (TAU * i) / N;
      const ca = Math.cos(ang), sa = Math.sin(ang);
      const radial = add(mul(u, ca), mul(v, sa));
      ring0.push(add(a, mul(radial, r0)));
      ring1.push(add(b, mul(radial, r1)));
    }
    for (let i = 0; i < N; i++) {
      const j = (i + 1) % N;
      const c = shadeRgb(rgb, 0.94 + 0.12 * ((i % 2) ? 1 : 0));
      if (r1 > 1e-5) {
        this.tri(ring0[i], ring0[j], ring1[j], c);
        this.tri(ring0[i], ring1[j], ring1[i], c);
      } else {
        this.tri(ring0[i], ring0[j], b, c);
      }
      if (capTop && r1 > 1e-5) {
        this.tri(ring1[i], ring1[j], b, shadeRgb(rgb, 1.05));
      }
    }
  }

  // Polyline tapered stalk
  polyline(pts, radii, rgb, N = 5, capTop = false) {
    for (let i = 0; i < pts.length - 1; i++) {
      this.tube(pts[i], pts[i + 1], radii[i], radii[i + 1], rgb, N, capTop && i === pts.length - 2);
    }
  }

  // Surface of revolution (lathe) around local Y axis with optional transform
  // profile: [[r, y, rgb], ...], bottom-to-top
  lathe(profile, N, xf, opts = {}) {
    const wobble = opts.wobble || 0;
    const rippleAmp = opts.rippleAmp || 0;
    const rippleFreq = opts.rippleFreq || 0;
    const pitJitter = opts.pitJitter || 0;
    const rings = [];
    for (let k = 0; k < profile.length; k++) {
      const [r, y] = profile[k];
      const ring = [];
      for (let i = 0; i < N; i++) {
        const ang = (TAU * i) / N;
        let rr = r;
        let yy = y;
        if (rippleAmp && r > 1e-4) {
          yy += Math.sin(ang * rippleFreq + k) * rippleAmp * (k / (profile.length - 1));
          rr *= 1 + Math.cos(ang * rippleFreq) * (rippleAmp * 1.4);
        }
        if (wobble && r > 1e-4) {
          rr *= 1 + (this.rng() * 2 - 1) * wobble;
        }
        if (pitJitter && r > 1e-4 && k > 0 && k < profile.length - 1) {
          rr *= ((i + k) % 2 === 0) ? (1 + pitJitter) : (1 - pitJitter * 0.85);
        }
        const p = [Math.cos(ang) * rr, yy, Math.sin(ang) * rr];
        ring.push(xf ? xf(p) : p);
      }
      rings.push(ring);
    }
    for (let k = 0; k < profile.length - 1; k++) {
      const r0 = profile[k][0];
      const r1 = profile[k + 1][0];
      const baseRgb = profile[k + 1][2] || profile[k][2];
      for (let i = 0; i < N; i++) {
        const j = (i + 1) % N;
        let col = baseRgb;
        if (opts.checkerRgb && ((i + k) % 2 === 1)) {
          col = opts.checkerRgb;
        } else if (opts.ribShade) {
          col = shadeRgb(baseRgb, i % 2 === 0 ? 1.06 : 0.88);
        }
        if (r0 < 1e-5 && r1 > 1e-5) {
          this.tri(rings[k][0], rings[k + 1][j], rings[k + 1][i], col);
        } else if (r1 < 1e-5 && r0 > 1e-5) {
          this.tri(rings[k][i], rings[k][j], rings[k + 1][0], col);
        } else if (r0 > 1e-5 && r1 > 1e-5) {
          this.tri(rings[k][i], rings[k][j], rings[k + 1][j], col);
          this.tri(rings[k][i], rings[k + 1][j], rings[k + 1][i], col);
        }
      }
    }
  }

  // Faceted Landbox-style tuft / lobe (matching plants.js tuft aesthetic, Y-up)
  tuft(center, rx, ry, rz, rgb, N = 6, yaw = 0, jitter = 0.16) {
    const top = add(center, [rx * 0.12 * (this.rng() * 2 - 1), ry, rz * 0.12 * (this.rng() * 2 - 1)]);
    const bot = add(center, [0, -ry * 0.72, 0]);
    const ring = [];
    for (let i = 0; i < N; i++) {
      const a = (TAU * i) / N + (this.rng() * 2 - 1) * 0.12;
      const s = 1 + (this.rng() * 2 - 1) * jitter;
      const lx = Math.cos(a) * rx * s;
      const lz = Math.sin(a) * rz * s;
      const ly = ry * ((this.rng() * 2 - 1) * 0.18);
      const p = rotY([lx, ly, lz], yaw);
      ring.push(add(center, p));
    }
    for (let i = 0; i < N; i++) {
      const j = (i + 1) % N;
      const topCol = shadeRgb(rgb, 0.96 + 0.08 * (i % 2));
      const botCol = shadeRgb(rgb, 0.80);
      this.tri(ring[j], ring[i], top, topCol);
      this.tri(ring[i], ring[j], bot, botCol);
    }
  }

  // Low-poly octahedron/bipyramid gem/berry/wart/pom-pom
  gem(center, rx, ry, rz, rgb, N = 5) {
    const top = add(center, [0, ry, 0]);
    const bot = add(center, [0, -ry, 0]);
    const ring = [];
    for (let i = 0; i < N; i++) {
      const a = (TAU * i) / N;
      ring.push(add(center, [Math.cos(a) * rx, 0, Math.sin(a) * rz]));
    }
    for (let i = 0; i < N; i++) {
      const j = (i + 1) % N;
      this.tri(ring[j], ring[i], top, shadeRgb(rgb, 1.04));
      this.tri(ring[i], ring[j], bot, shadeRgb(rgb, 0.86));
    }
  }

  // Curved tapered blade (grass, reed, strap leaf, agave)
  blade(base, yaw, length, baseW, archOut, archHeight, tipDrop, rgb, segs = 2, doubleSided = true) {
    const c = Math.cos(yaw), s = Math.sin(yaw);
    const fwd = [c, 0, s];
    const side = [-s, 0, c];
    const pts = [];
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const out = archOut * Math.pow(t, 1.15);
      const up = archHeight * Math.sin(t * Math.PI * 0.65) - tipDrop * Math.pow(t, 2.2) + length * t * 0.35;
      const w = baseW * (1 - t * 0.95);
      const mid = add(base, [fwd[0] * out, Math.max(0.002, up), fwd[2] * out]);
      pts.push({ mid, w });
    }
    for (let i = 0; i < segs; i++) {
      const p0 = pts[i], p1 = pts[i + 1];
      const l0 = add(p0.mid, mul(side, p0.w));
      const r0 = add(p0.mid, mul(side, -p0.w));
      const shade = shadeRgb(rgb, 0.92 + 0.14 * (i / segs));
      if (i === segs - 1) {
        this.tri(l0, r0, p1.mid, shade, doubleSided);
      } else {
        const l1 = add(p1.mid, mul(side, p1.w));
        const r1 = add(p1.mid, mul(side, -p1.w));
        this.quad(l0, r0, r1, l1, shade, doubleSided);
      }
    }
  }

  // Build final output typed arrays & ground-clamp/bounds
  finalize() {
    const positions = new Float32Array(this.pos);
    const normals = new Float32Array(this.nor);
    const colors = new Float32Array(this.col);
    const vertexCount = positions.length / 3;
    const triangleCount = vertexCount / 3;
    let minX = Infinity, minY = Infinity, minZ = Infinity;
    let maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;
    for (let i = 0; i < positions.length; i += 3) {
      const x = positions[i], y = positions[i + 1], z = positions[i + 2];
      if (x < minX) minX = x; if (x > maxX) maxX = x;
      if (y < minY) minY = y; if (y > maxY) maxY = y;
      if (z < minZ) minZ = z; if (z > maxZ) maxZ = z;
    }
    // Ground cleanly if slightly below or floating above 0
    if (vertexCount > 0 && Math.abs(minY) > 1e-4) {
      const dy = -minY;
      for (let i = 1; i < positions.length; i += 3) positions[i] += dy;
      minY = 0;
      maxY += dy;
    }
    return {
      positions,
      normals,
      colors,
      triangleCount,
      vertexCount,
      bounds: {
        min: [minX, minY, minZ],
        max: [maxX, maxY, maxZ],
        size: [maxX - minX, maxY - minY, maxZ - minZ],
        center: [(minX + maxX) * 0.5, (minY + maxY) * 0.5, (minZ + maxZ) * 0.5],
      },
    };
  }
}

// Helper transform: scale, tiltX/Z, yaw, translate
function makeXf(pos, scale = 1, yaw = 0, tiltX = 0, tiltZ = 0) {
  return p => {
    let q = [p[0] * scale, p[1] * scale, p[2] * scale];
    if (tiltX) q = rotX(q, tiltX);
    if (tiltZ) q = rotZ(q, tiltZ);
    if (yaw) q = rotY(q, yaw);
    return [q[0] + pos[0], q[1] + pos[1], q[2] + pos[2]];
  };
}

// ==================== MUSHROOM BUILDERS (12) ====================

function buildFlyAgaric(mb, variant) {
  const red = hexToRgb('#d8261c');
  const darkRed = hexToRgb('#b81d15');
  const cream = hexToRgb('#f5efe0');
  const gill = hexToRgb('#e9dec3');
  const spot = hexToRgb('#fbf8f0');

  const specs = variant === 'cluster'
    ? [
        { p: [0, 0, 0], s: 1.0, yaw: 0.2, tx: 0.04, tz: -0.03, seg: 6, spots: 4 },
        { p: [0.095, 0, 0.05], s: 0.68, yaw: 1.7, tx: -0.10, tz: 0.08, seg: 5, spots: 3 },
        { p: [-0.085, 0, 0.06], s: 0.55, yaw: 3.1, tx: 0.12, tz: 0.09, seg: 5, spots: 2 },
        { p: [-0.03, 0, -0.09], s: 0.42, yaw: 4.4, tx: -0.08, tz: -0.09, seg: 5, spots: 2 },
      ]
    : [{ p: [0, 0, 0], s: 1.0, yaw: 0.3, tx: 0.04, tz: -0.02, seg: 8, spots: 7 }];

  for (const sp of specs) {
    const xf = makeXf(sp.p, sp.s, sp.yaw, sp.tx, sp.tz);
    // Stalk with bulbous base + skirt ring
    mb.lathe([
      [0.015, 0.00, cream],
      [0.026, 0.018, cream],
      [0.016, 0.045, cream],
      [0.013, 0.105, cream],
      [0.028, 0.100, gill], // flared skirt
      [0.012, 0.115, cream],
      [0.013, 0.145, cream],
    ], Math.max(5, sp.seg - 2), xf);

    // Convex crimson cap
    mb.lathe([
      [0.012, 0.135, gill],
      [0.082, 0.138, gill],
      [0.086, 0.150, darkRed],
      [0.068, 0.180, red],
      [0.034, 0.197, red],
      [0.000, 0.202, red],
    ], sp.seg, xf);

    // Raised white wart spots
    for (let i = 0; i < sp.spots; i++) {
      const ring = i === 0 ? 0.016 : (i < 4 ? 0.048 : 0.072);
      const y = i === 0 ? 0.199 : (i < 4 ? 0.185 : 0.160);
      const a = i * 2.39996 + sp.yaw;
      const c = xf([Math.cos(a) * ring, y, Math.sin(a) * ring]);
      mb.gem(c, 0.009 * sp.s, 0.005 * sp.s, 0.009 * sp.s, spot, 4);
    }
  }
}

function buildGoldenChanterelle(mb, variant) {
  const gold = hexToRgb('#f0a830');
  const bright = hexToRgb('#f7ca5c');
  const deep = hexToRgb('#d8841c');

  const specs = variant === 'cluster'
    ? [
        { p: [0, 0, 0], s: 1.0, yaw: 0.1, tx: 0.05, tz: 0.02, seg: 7 },
        { p: [0.052, 0, 0.03], s: 0.82, yaw: 1.4, tx: -0.14, tz: 0.18, seg: 6 },
        { p: [-0.048, 0, 0.035], s: 0.74, yaw: 2.8, tx: 0.16, tz: -0.15, seg: 6 },
        { p: [0.018, 0, -0.052], s: 0.68, yaw: 4.1, tx: -0.18, tz: -0.12, seg: 6 },
        { p: [-0.035, 0, -0.038], s: 0.56, yaw: 5.3, tx: 0.12, tz: 0.16, seg: 5 },
      ]
    : [{ p: [0, 0, 0], s: 1.0, yaw: 0.4, tx: 0.06, tz: -0.04, seg: 8 }];

  for (const sp of specs) {
    const xf = makeXf(sp.p, sp.s, sp.yaw, sp.tx, sp.tz);
    mb.lathe([
      [0.009, 0.000, deep],
      [0.014, 0.030, deep],
      [0.022, 0.060, gold],
      [0.052, 0.092, gold],
      [0.058, 0.100, bright],
      [0.036, 0.095, bright],
      [0.000, 0.078, deep],
    ], sp.seg, xf, { rippleAmp: 0.008, rippleFreq: 3, ribShade: true });
  }
}

function buildYellowMorel(mb, variant) {
  const ridge = hexToRgb('#d0a256');
  const pit = hexToRgb('#6c4820');
  const stalk = hexToRgb('#e9dfc7');

  const specs = variant === 'cluster'
    ? [
        { p: [0, 0, 0], s: 1.0, yaw: 0.2, tx: 0.03, tz: 0.02, seg: 6 },
        { p: [0.058, 0, 0.032], s: 0.80, yaw: 1.9, tx: -0.08, tz: 0.10, seg: 6 },
        { p: [-0.052, 0, 0.04], s: 0.68, yaw: 3.4, tx: 0.10, tz: -0.08, seg: 6 },
        { p: [-0.015, 0, -0.055], s: 0.56, yaw: 5.0, tx: -0.09, tz: -0.06, seg: 5 },
      ]
    : [{ p: [0, 0, 0], s: 1.0, yaw: 0.3, tx: 0.04, tz: -0.02, seg: 8 }];

  for (const sp of specs) {
    const xf = makeXf(sp.p, sp.s, sp.yaw, sp.tx, sp.tz);
    // Stalk
    mb.lathe([
      [0.018, 0.000, stalk],
      [0.015, 0.026, stalk],
      [0.014, 0.048, stalk],
    ], Math.max(5, sp.seg - 1), xf);
    // Honeycomb conical head (alternating protruding ridges & recessed dark pits)
    mb.lathe([
      [0.016, 0.044, pit],
      [0.035, 0.058, ridge],
      [0.036, 0.076, ridge],
      [0.031, 0.094, ridge],
      [0.022, 0.112, ridge],
      [0.010, 0.125, ridge],
      [0.000, 0.132, ridge],
    ], sp.seg, xf, { pitJitter: 0.18, checkerRgb: pit });
  }
}

function buildPorciniBolete(mb, variant) {
  const cap = hexToRgb('#7c4b26');
  const capLight = hexToRgb('#9c6838');
  const pore = hexToRgb('#d8ca9e');
  const stalk = hexToRgb('#efe3c6');

  const specs = variant === 'cluster'
    ? [
        { p: [0, 0, 0], s: 1.0, yaw: 0.3, tx: 0.03, tz: -0.02, seg: 7 },
        { p: [0.11, 0, 0.05], s: 0.68, yaw: 2.1, tx: -0.06, tz: 0.09, seg: 6 },
        { p: [-0.09, 0, 0.065], s: 0.56, yaw: 4.0, tx: 0.08, tz: -0.06, seg: 6 },
      ]
    : [{ p: [0, 0, 0], s: 1.0, yaw: 0.2, tx: 0.02, tz: 0.02, seg: 8 }];

  for (const sp of specs) {
    const xf = makeXf(sp.p, sp.s, sp.yaw, sp.tx, sp.tz);
    // Stout bulbous stalk
    mb.lathe([
      [0.028, 0.000, stalk],
      [0.046, 0.036, stalk],
      [0.038, 0.082, stalk],
      [0.028, 0.122, stalk],
    ], Math.max(6, sp.seg - 1), xf);
    // Thick bun cap + pale pore cushion
    mb.lathe([
      [0.026, 0.116, pore],
      [0.096, 0.122, pore],
      [0.106, 0.145, cap],
      [0.088, 0.178, capLight],
      [0.046, 0.197, capLight],
      [0.000, 0.203, cap],
    ], sp.seg, xf);
  }
}

function addShelfFan(mb, origin, yaw, radius, thickness, topCol, rimCol, underCol, arc = 2.0, segs = 5) {
  const half = arc * 0.5;
  const topMid = add(origin, [0, thickness * 0.45, 0]);
  const botMid = add(origin, [0, -thickness * 0.55, 0]);
  const midRingT = [], midRingB = [], outRingT = [], outRingB = [];
  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const a = yaw - half + t * arc;
    const rScale = 0.72 + 0.28 * Math.sin(t * Math.PI);
    const wave = Math.sin(t * Math.PI * 3) * thickness * 0.55;
    const rMid = radius * 0.58 * rScale;
    const rOut = radius * rScale;
    midRingT.push(add(origin, [Math.cos(a) * rMid, thickness * 0.5 + wave * 0.4, Math.sin(a) * rMid]));
    midRingB.push(add(origin, [Math.cos(a) * rMid, -thickness * 0.25 + wave * 0.4, Math.sin(a) * rMid]));
    outRingT.push(add(origin, [Math.cos(a) * rOut, thickness * 0.18 + wave, Math.sin(a) * rOut]));
    outRingB.push(add(origin, [Math.cos(a) * rOut, -thickness * 0.18 + wave, Math.sin(a) * rOut]));
  }
  for (let i = 0; i < segs; i++) {
    mb.tri(topMid, midRingT[i + 1], midRingT[i], topCol);
    mb.quad(midRingT[i], midRingT[i + 1], outRingT[i + 1], outRingT[i], rimCol);
    mb.tri(botMid, midRingB[i], midRingB[i + 1], underCol);
    mb.quad(midRingB[i + 1], midRingB[i], outRingB[i], outRingB[i + 1], underCol);
    // Rim face
    mb.quad(outRingT[i], outRingT[i + 1], outRingB[i + 1], outRingB[i], rimCol);
  }
}

function buildChickenOfTheWoods(mb, variant) {
  const orange = hexToRgb('#ef6c1c');
  const gold = hexToRgb('#f9aa26');
  const rim = hexToRgb('#f7df5e');
  const under = hexToRgb('#e6be3a');

  const tiers = variant === 'cluster'
    ? [
        { y: 0.03, yaw: -0.4, r: 0.16, t: 0.024 },
        { y: 0.05, yaw: 0.5, r: 0.17, t: 0.024 },
        { y: 0.08, yaw: -0.9, r: 0.14, t: 0.022 },
        { y: 0.10, yaw: 0.0, r: 0.16, t: 0.022 },
        { y: 0.12, yaw: 0.9, r: 0.14, t: 0.020 },
        { y: 0.15, yaw: -0.45, r: 0.13, t: 0.020 },
        { y: 0.17, yaw: 0.4, r: 0.12, t: 0.018 },
        { y: 0.20, yaw: 0.0, r: 0.10, t: 0.018 },
      ]
    : [
        { y: 0.04, yaw: -0.35, r: 0.15, t: 0.024 },
        { y: 0.08, yaw: 0.35, r: 0.16, t: 0.024 },
        { y: 0.13, yaw: -0.1, r: 0.13, t: 0.022 },
        { y: 0.18, yaw: 0.2, r: 0.10, t: 0.020 },
      ];

  for (let i = 0; i < tiers.length; i++) {
    const f = tiers[i];
    const orig = [-0.04, f.y, (i % 2 ? 0.015 : -0.015)];
    addShelfFan(mb, orig, f.yaw, f.r, f.t, i % 2 ? orange : gold, rim, under, 1.85, variant === 'cluster' ? 4 : 5);
  }
}

function buildTurkeyTail(mb, variant) {
  const umber = hexToRgb('#593b2c');
  const slate = hexToRgb('#6c7a89');
  const ochre = hexToRgb('#b88b52');
  const cream = hexToRgb('#eee7d6');
  const under = hexToRgb('#d7ceb8');

  const count = variant === 'cluster' ? 10 : 5;
  for (let i = 0; i < count; i++) {
    const row = Math.floor(i / 3);
    const yaw = ((i % 3) - 1) * 0.72 + (row % 2 ? 0.25 : -0.15);
    const y = 0.014 + row * 0.026 + (i % 3) * 0.012;
    const r = 0.075 + (1 - row * 0.14) * 0.032;
    const orig = [-0.02 + (mb.rng() - 0.5) * 0.02, y, (i % 3 - 1) * 0.022];
    const topC = i % 3 === 0 ? umber : (i % 3 === 1 ? slate : ochre);
    addShelfFan(mb, orig, yaw, r, 0.007, topC, cream, under, 1.75, 4);
  }
}

function buildBioluminescentCanopyCap(mb, variant) {
  const glow = hexToRgb('#7cf59b');
  const jade = hexToRgb('#3ad678');
  const bright = hexToRgb('#b9ffcb');
  const stemC = hexToRgb('#c8f0d8');

  const specs = variant === 'cluster'
    ? [
        { p: [0, 0, 0], s: 1.0, yaw: 0.2, lean: 0.012, h: 0.080, seg: 6 },
        { p: [0.018, 0, 0.014], s: 0.85, yaw: 1.1, lean: 0.022, h: 0.072, seg: 6 },
        { p: [-0.018, 0, 0.016], s: 0.78, yaw: 2.4, lean: 0.024, h: 0.066, seg: 6 },
        { p: [0.014, 0, -0.020], s: 0.72, yaw: 3.9, lean: 0.020, h: 0.060, seg: 5 },
        { p: [-0.020, 0, -0.012], s: 0.62, yaw: 5.1, lean: 0.022, h: 0.052, seg: 5 },
        { p: [0.004, 0, 0.024], s: 0.52, yaw: 0.6, lean: 0.026, h: 0.044, seg: 5 },
      ]
    : [{ p: [0, 0, 0], s: 1.0, yaw: 0.5, lean: 0.014, h: 0.080, seg: 8 }];

  for (const sp of specs) {
    const dx = Math.cos(sp.yaw) * sp.lean;
    const dz = Math.sin(sp.yaw) * sp.lean;
    const p0 = [sp.p[0] * 0.4, 0, sp.p[2] * 0.4];
    const p1 = [sp.p[0] + dx * 0.5, sp.h * 0.48, sp.p[2] + dz * 0.5];
    const p2 = [sp.p[0] + dx, sp.h * 0.88, sp.p[2] + dz];
    mb.polyline([p0, p1, p2], [0.0032 * sp.s, 0.0024 * sp.s, 0.0018 * sp.s], stemC, 4);

    const xf = makeXf(p2, sp.s, sp.yaw, 0.12, 0.08);
    mb.lathe([
      [0.003, -0.002, bright],
      [0.026, -0.003, bright],
      [0.028, 0.004, glow],
      [0.020, 0.013, jade],
      [0.000, 0.018, glow],
    ], sp.seg, xf, { rippleAmp: 0.002, rippleFreq: 4, ribShade: true });
  }
}

function buildGiantPuffball(mb, variant) {
  const white = hexToRgb('#f3eee1');
  const cream = hexToRgb('#e2dac6');
  const base = hexToRgb('#c8bba0');

  const specs = variant === 'cluster'
    ? [
        { p: [0, 0, 0], s: 1.0, seg: 8 },
        { p: [0.22, 0, 0.11], s: 0.65, seg: 7 },
        { p: [-0.18, 0, 0.13], s: 0.50, seg: 6 },
      ]
    : [{ p: [0, 0, 0], s: 1.0, seg: 10 }];

  for (const sp of specs) {
    const xf = makeXf(sp.p, sp.s, mb.rng() * TAU, 0.03, -0.02);
    mb.lathe([
      [0.000, 0.000, base],
      [0.095, 0.014, base],
      [0.155, 0.068, cream],
      [0.175, 0.145, white],
      [0.155, 0.225, white],
      [0.098, 0.282, white],
      [0.000, 0.300, cream],
    ], sp.seg, xf, { wobble: 0.06 });
  }
}

function buildFairyRingMushroom(mb, variant) {
  const tan = hexToRgb('#d8b27c');
  const umbo = hexToRgb('#b8894c');
  const gill = hexToRgb('#efe0bf');
  const stem = hexToRgb('#e6d4b0');

  const specs = [];
  if (variant === 'cluster') {
    // Classic fairy-ring arc of 7 small mushrooms
    const N = 7;
    const R = 0.14;
    for (let i = 0; i < N; i++) {
      const a = -0.3 + (i / (N - 1)) * 4.2;
      const r = R * (0.9 + mb.rng() * 0.22);
      const s = 0.72 + mb.rng() * 0.42;
      specs.push({
        p: [Math.cos(a) * r, 0, Math.sin(a) * r],
        s,
        yaw: a,
        tx: (mb.rng() - 0.5) * 0.14,
        tz: (mb.rng() - 0.5) * 0.14,
        seg: 6,
      });
    }
  } else {
    specs.push({ p: [0, 0, 0], s: 1.0, yaw: 0.3, tx: 0.05, tz: -0.03, seg: 8 });
  }

  for (const sp of specs) {
    const xf = makeXf(sp.p, sp.s, sp.yaw, sp.tx, sp.tz);
    mb.lathe([
      [0.004, 0.000, stem],
      [0.0035, 0.042, stem],
      [0.003, 0.072, stem],
    ], 4, xf);
    mb.lathe([
      [0.003, 0.069, gill],
      [0.028, 0.071, gill],
      [0.030, 0.076, tan],
      [0.015, 0.083, tan],
      [0.007, 0.089, umbo],
      [0.000, 0.092, umbo],
    ], sp.seg, xf);
  }
}

function buildShaggyInkCap(mb, variant) {
  const white = hexToRgb('#f4f1e9');
  const scale = hexToRgb('#c8a878');
  const ink = hexToRgb('#2a272a');
  const stem = hexToRgb('#ebe6da');

  const specs = variant === 'cluster'
    ? [
        { p: [0, 0, 0], s: 1.0, yaw: 0.1, tx: 0.03, tz: 0.02, seg: 7 },
        { p: [0.068, 0, 0.03], s: 0.80, yaw: 1.7, tx: -0.06, tz: 0.08, seg: 6 },
        { p: [-0.058, 0, 0.045], s: 0.66, yaw: 3.3, tx: 0.08, tz: -0.05, seg: 6 },
        { p: [-0.015, 0, -0.065], s: 0.52, yaw: 4.9, tx: -0.05, tz: -0.08, seg: 5 },
      ]
    : [{ p: [0, 0, 0], s: 1.0, yaw: 0.4, tx: 0.02, tz: -0.02, seg: 8 }];

  for (const sp of specs) {
    const xf = makeXf(sp.p, sp.s, sp.yaw, sp.tx, sp.tz);
    // Slender white stalk
    mb.lathe([
      [0.011, 0.000, stem],
      [0.009, 0.090, stem],
      [0.008, 0.130, stem],
    ], 5, xf);
    // Tall bullet cap with inky black rim & shaggy tan scales
    mb.lathe([
      [0.009, 0.082, ink],
      [0.036, 0.086, ink],
      [0.040, 0.104, ink],
      [0.038, 0.145, white],
      [0.034, 0.195, white],
      [0.022, 0.228, scale],
      [0.000, 0.242, scale],
    ], sp.seg, xf, { pitJitter: 0.08, checkerRgb: scale });
  }
}

function buildVeiledLady(mb, variant) {
  const gleba = hexToRgb('#544e2e');
  const skirt = hexToRgb('#f5f0e2');
  const stem = hexToRgb('#eae3d2');
  const volva = hexToRgb('#d0c6b0');

  const specs = variant === 'cluster'
    ? [
        { p: [0, 0, 0], s: 1.0, yaw: 0.2, struts: 8, full: true },
        { p: [0.11, 0, 0.06], s: 0.78, yaw: 2.1, struts: 6, full: true },
        { p: [-0.08, 0, 0.07], s: 0.65, yaw: 4.0, struts: 0, full: false }, // unhatched egg
      ]
    : [{ p: [0, 0, 0], s: 1.0, yaw: 0.3, struts: 10, full: true }];

  for (const sp of specs) {
    const xf = makeXf(sp.p, sp.s, sp.yaw, 0.02, -0.02);
    if (!sp.full) {
      mb.lathe([
        [0.000, 0.000, volva],
        [0.028, 0.015, volva],
        [0.032, 0.042, stem],
        [0.020, 0.066, stem],
        [0.000, 0.074, stem],
      ], 6, xf);
      continue;
    }
    // Volva cup + stalk
    mb.lathe([
      [0.016, 0.000, volva],
      [0.026, 0.024, volva],
      [0.014, 0.040, stem],
      [0.012, 0.145, stem],
    ], 5, xf);
    // Olive conical cap
    mb.lathe([
      [0.012, 0.135, gleba],
      [0.028, 0.140, gleba],
      [0.024, 0.165, gleba],
      [0.010, 0.180, stem],
      [0.000, 0.182, stem],
    ], 6, xf);
    // Open lacy indusium skirt (criss-cross diagonal struts)
    const M = sp.struts;
    for (let i = 0; i < M; i++) {
      const a0 = (TAU * i) / M;
      const a1 = (TAU * (i + 1.5)) / M;
      const a2 = (TAU * (i - 1.5)) / M;
      const top = xf([Math.cos(a0) * 0.024, 0.136, Math.sin(a0) * 0.024]);
      const bot1 = xf([Math.cos(a1) * 0.072, 0.032, Math.sin(a1) * 0.072]);
      const bot2 = xf([Math.cos(a2) * 0.072, 0.032, Math.sin(a2) * 0.072]);
      mb.tube(top, bot1, 0.0032 * sp.s, 0.0026 * sp.s, skirt, 3);
      mb.tube(top, bot2, 0.0032 * sp.s, 0.0026 * sp.s, skirt, 3);
    }
  }
}

function buildRedCageFungus(mb, variant) {
  const red = hexToRgb('#e23b2c');
  const coral = hexToRgb('#f1664a');
  const volva = hexToRgb('#e6ddca');
  const gleba = hexToRgb('#3c3822');

  const specs = variant === 'cluster'
    ? [
        { p: [0, 0, 0], s: 1.0, yaw: 0.2, open: true },
        { p: [0.095, 0, 0.055], s: 0.74, yaw: 1.8, open: true },
        { p: [-0.075, 0, 0.06], s: 0.65, yaw: 3.7, open: false },
      ]
    : [{ p: [0, 0, 0], s: 1.0, yaw: 0.4, open: true }];

  for (const sp of specs) {
    const xf = makeXf(sp.p, sp.s, sp.yaw, 0.03, 0.02);
    if (!sp.open) {
      mb.lathe([
        [0.000, 0.000, volva],
        [0.026, 0.012, volva],
        [0.032, 0.035, volva],
        [0.022, 0.056, coral],
        [0.000, 0.062, coral],
      ], 6, xf);
      continue;
    }
    // Basal volva cup
    mb.lathe([
      [0.018, 0.000, volva],
      [0.036, 0.018, volva],
      [0.032, 0.032, volva],
      [0.018, 0.024, gleba],
    ], 6, xf);
    // Geodesic lattice cage: bottom pentagon, upper pentagon, apex
    const N = 5;
    const bot = [], mid = [], top = xf([0, 0.122, 0]);
    for (let i = 0; i < N; i++) {
      const a0 = (TAU * i) / N;
      const a1 = a0 + TAU / (2 * N);
      bot.push(xf([Math.cos(a0) * 0.038, 0.032, Math.sin(a0) * 0.038]));
      mid.push(xf([Math.cos(a1) * 0.054, 0.082, Math.sin(a1) * 0.054]));
    }
    const r = 0.0065 * sp.s;
    for (let i = 0; i < N; i++) {
      const j = (i + 1) % N;
      const prev = (i + N - 1) % N;
      mb.tube(bot[i], mid[i], r, r * 0.9, red, 3);
      mb.tube(bot[i], mid[prev], r, r * 0.9, coral, 3);
      mb.tube(mid[i], mid[j], r * 0.85, r * 0.85, red, 3);
      mb.tube(mid[i], top, r * 0.85, r * 0.7, coral, 3);
    }
    // Dark gleba core hint inside cage
    mb.gem(xf([0, 0.056, 0]), 0.018 * sp.s, 0.016 * sp.s, 0.018 * sp.s, gleba, 4);
  }
}

// ==================== SMALL PLANT BUILDERS (18) ====================

function addFernFrond(mb, base, yaw, length, archH, leafCount, rgb) {
  const c = Math.cos(yaw), s = Math.sin(yaw);
  const fwd = [c, 0, s];
  const side = [-s, 0, c];
  const pts = [];
  for (let i = 0; i <= leafCount; i++) {
    const t = i / leafCount;
    const out = length * Math.pow(t, 0.95);
    const up = archH * Math.sin(t * Math.PI * 0.72) + length * 0.18 * t * (1 - t);
    pts.push(add(base, [fwd[0] * out, Math.max(0.02, up), fwd[2] * out]));
  }
  // Rachis spine + opposite leaflet triangles
  for (let i = 0; i < leafCount; i++) {
    const p0 = pts[i], p1 = pts[i + 1];
    const t = (i + 0.5) / leafCount;
    const pinnaW = length * 0.21 * Math.sin(t * Math.PI * 0.92 + 0.18);
    const col = shadeRgb(rgb, 0.88 + 0.22 * t);
    for (const sign of [-1, 1]) {
      const tip = add(mul(add(p0, p1), 0.5), add(mul(side, sign * pinnaW), [fwd[0] * length * 0.05, 0.015, fwd[2] * length * 0.05]));
      mb.tri(p0, p1, tip, col, true);
    }
  }
}

function buildSwordFern(mb, variant) {
  const greens = [hexToRgb('#2e6e36'), hexToRgb('#468a3e'), hexToRgb('#65a646')];
  const rosettes = variant === 'cluster'
    ? [
        { p: [0, 0, 0], s: 1.0, fronds: 7, leaves: 5 },
        { p: [0.36, 0, 0.22], s: 0.78, fronds: 6, leaves: 4 },
        { p: [-0.32, 0, 0.26], s: 0.70, fronds: 5, leaves: 4 },
      ]
    : [{ p: [0, 0, 0], s: 1.0, fronds: 8, leaves: 6 }];

  for (const r of rosettes) {
    for (let i = 0; i < r.fronds; i++) {
      const a = (TAU * i) / r.fronds + (mb.rng() - 0.5) * 0.25;
      const lenF = (0.58 + mb.rng() * 0.16) * r.s;
      const archH = (0.68 + mb.rng() * 0.18) * r.s;
      addFernFrond(mb, [r.p[0], 0.02, r.p[2]], a, lenF, archH, r.leaves, greens[i % 3]);
    }
  }
}

function buildCattailsReeds(mb, variant) {
  const reedG = [hexToRgb('#4b7a38'), hexToRgb('#659142'), hexToRgb('#7ba34a')];
  const headC = hexToRgb('#5a321e');
  const tipC = hexToRgb('#c9b078');

  const clumps = variant === 'cluster'
    ? [
        { p: [0, 0, 0], s: 1.0, heads: 3, blades: 7 },
        { p: [0.28, 0, 0.16], s: 0.86, heads: 2, blades: 5 },
        { p: [-0.26, 0, 0.18], s: 0.78, heads: 2, blades: 5 },
      ]
    : [{ p: [0, 0, 0], s: 1.0, heads: 2, blades: 9 }];

  for (const cl of clumps) {
    for (let i = 0; i < cl.blades; i++) {
      const a = (TAU * i) / cl.blades + mb.rng() * 0.4;
      const r0 = 0.05 * cl.s;
      const base = [cl.p[0] + Math.cos(a) * r0, 0, cl.p[2] + Math.sin(a) * r0];
      mb.blade(base, a, (1.25 + mb.rng() * 0.45) * cl.s, 0.026 * cl.s, (0.18 + mb.rng() * 0.18) * cl.s, (0.95 + mb.rng() * 0.3) * cl.s, 0.12 * cl.s, reedG[i % 3], 2, true);
    }
    for (let i = 0; i < cl.heads; i++) {
      const a = i * 2.3 + mb.rng() * 0.5;
      const r0 = 0.04 * cl.s;
      const h = (1.55 + mb.rng() * 0.30) * cl.s;
      const lean = 0.08 * cl.s;
      const b0 = [cl.p[0] + Math.cos(a) * r0, 0, cl.p[2] + Math.sin(a) * r0];
      const b1 = [b0[0] + Math.cos(a) * lean, h * 0.76, b0[2] + Math.sin(a) * lean];
      const b2 = [b1[0] + Math.cos(a) * lean * 0.3, h * 0.92, b1[2] + Math.sin(a) * lean * 0.3];
      const b3 = [b2[0], h, b2[2]];
      mb.tube(b0, b1, 0.011 * cl.s, 0.009 * cl.s, reedG[0], 4);
      mb.tube(b1, b2, 0.024 * cl.s, 0.022 * cl.s, headC, 5, true);
      mb.tube(b2, b3, 0.006 * cl.s, 0.002 * cl.s, tipC, 3);
    }
  }
}

function buildArcticCottongrass(mb, variant) {
  const greens = [hexToRgb('#5b7d3c'), hexToRgb('#789846'), hexToRgb('#485e32')];
  const cotton = hexToRgb('#fff9ea');
  const bract = hexToRgb('#4a3c2c');

  const clumps = variant === 'cluster'
    ? [
        { p: [0, 0, 0], s: 1.0, heads: 4, blades: 7 },
        { p: [0.20, 0, 0.12], s: 0.85, heads: 3, blades: 5 },
        { p: [-0.18, 0, 0.14], s: 0.78, heads: 3, blades: 5 },
      ]
    : [{ p: [0, 0, 0], s: 1.0, heads: 4, blades: 9 }];

  for (const cl of clumps) {
    for (let i = 0; i < cl.blades; i++) {
      const a = (TAU * i) / cl.blades + mb.rng() * 0.4;
      mb.blade(cl.p, a, (0.24 + mb.rng() * 0.08) * cl.s, 0.012 * cl.s, (0.14 + mb.rng() * 0.08) * cl.s, 0.18 * cl.s, 0.06 * cl.s, greens[i % 3], 2, true);
    }
    for (let i = 0; i < cl.heads; i++) {
      const a = (TAU * i) / cl.heads + mb.rng() * 0.6;
      const h = (0.30 + mb.rng() * 0.11) * cl.s;
      const out = (0.04 + mb.rng() * 0.05) * cl.s;
      const top = [cl.p[0] + Math.cos(a) * out, h, cl.p[2] + Math.sin(a) * out];
      mb.tube(cl.p, top, 0.005 * cl.s, 0.0035 * cl.s, greens[2], 3);
      mb.gem(add(top, [0, -0.008 * cl.s, 0]), 0.013 * cl.s, 0.010 * cl.s, 0.013 * cl.s, bract, 4);
      mb.gem(add(top, [0, 0.014 * cl.s, 0]), 0.028 * cl.s, 0.024 * cl.s, 0.028 * cl.s, cotton, 5);
    }
  }
}

function buildFireweed(mb, variant) {
  const stemC = hexToRgb('#7a3b45');
  const leafC = hexToRgb('#487638');
  const mag = hexToRgb('#d83c8a');
  const pink = hexToRgb('#f068ad');

  const stalks = variant === 'cluster'
    ? [
        { p: [0, 0, 0], h: 1.30, lean: 0.06, yaw: 0.3, blooms: 6 },
        { p: [0.16, 0, 0.10], h: 1.12, lean: 0.10, yaw: 1.2, blooms: 5 },
        { p: [-0.15, 0, 0.12], h: 1.05, lean: 0.09, yaw: 2.6, blooms: 5 },
        { p: [0.08, 0, -0.16], h: 0.92, lean: 0.08, yaw: 4.1, blooms: 4 },
        { p: [-0.12, 0, -0.12], h: 0.85, lean: 0.09, yaw: 5.2, blooms: 4 },
      ]
    : [{ p: [0, 0, 0], h: 1.30, lean: 0.05, yaw: 0.4, blooms: 8 }];

  for (const st of stalks) {
    const dx = Math.cos(st.yaw) * st.lean;
    const dz = Math.sin(st.yaw) * st.lean;
    const b0 = [st.p[0], 0, st.p[2]];
    const b1 = [st.p[0] + dx * 0.5, st.h * 0.55, st.p[2] + dz * 0.5];
    const b2 = [st.p[0] + dx, st.h, st.p[2] + dz];
    mb.polyline([b0, b1, b2], [0.016, 0.011, 0.004], stemC, 4);

    // Narrow whorled leaves on lower half
    const leafCount = variant === 'cluster' ? 4 : 6;
    for (let i = 0; i < leafCount; i++) {
      const t = 0.14 + (i / leafCount) * 0.40;
      const a = i * 2.4 + st.yaw;
      const pt = [st.p[0] + dx * t, st.h * t, st.p[2] + dz * t];
      mb.blade(pt, a, 0.15, 0.022, 0.12, 0.03, 0.04, leafC, 1, true);
    }
    // Tapered magenta-pink bloom spire on upper half
    for (let i = 0; i < st.blooms; i++) {
      const t = 0.55 + (i / st.blooms) * 0.42;
      const frac = 1 - (i / st.blooms) * 0.72;
      const a = i * 2.39996 + st.yaw;
      const rOut = 0.055 * frac;
      const pt = [
        st.p[0] + dx * t + Math.cos(a) * rOut,
        st.h * t,
        st.p[2] + dz * t + Math.sin(a) * rOut,
      ];
      mb.gem(pt, 0.036 * frac, 0.028 * frac, 0.036 * frac, i % 2 ? pink : mag, 4);
    }
  }
}

function buildWildLupine(mb, variant) {
  const leafC = hexToRgb('#3f783b');
  const leafLight = hexToRgb('#59944c');
  const indigo = hexToRgb('#5346b8');
  const violet = hexToRgb('#7c6ee0');
  const tip = hexToRgb('#c8c2f8');

  const spikes = variant === 'cluster'
    ? [
        { p: [0, 0, 0], h: 0.85, s: 1.0, tiers: 5 },
        { p: [0.16, 0, 0.10], h: 0.74, s: 0.88, tiers: 4 },
        { p: [-0.15, 0, 0.11], h: 0.70, s: 0.84, tiers: 4 },
        { p: [0.06, 0, -0.15], h: 0.64, s: 0.78, tiers: 4 },
        { p: [-0.11, 0, -0.12], h: 0.58, s: 0.72, tiers: 3 },
      ]
    : [
        { p: [0, 0, 0], h: 0.85, s: 1.0, tiers: 6 },
        { p: [0.07, 0, 0.04], h: 0.66, s: 0.82, tiers: 5 },
      ];

  // Basal palmate leaf fans
  const leafRings = variant === 'cluster' ? 10 : 7;
  for (let i = 0; i < leafRings; i++) {
    const a = (TAU * i) / leafRings + mb.rng() * 0.25;
    const rad = variant === 'cluster' ? 0.14 : 0.06;
    const base = [Math.cos(a) * rad, 0.02, Math.sin(a) * rad];
    mb.blade(base, a, 0.24, 0.048, 0.20, 0.12, 0.05, i % 2 ? leafC : leafLight, 1, true);
  }

  for (const sp of spikes) {
    const top = [sp.p[0], sp.h, sp.p[2]];
    mb.tube(sp.p, [sp.p[0], sp.h * 0.45, sp.p[2]], 0.012 * sp.s, 0.009 * sp.s, leafC, 4);
    for (let i = 0; i < sp.tiers; i++) {
      const f = i / sp.tiers;
      const y = sp.h * (0.44 + f * 0.52);
      const r = (0.058 * (1 - f * 0.68)) * sp.s;
      const col = i === sp.tiers - 1 ? tip : (i % 2 ? violet : indigo);
      mb.gem([sp.p[0], y, sp.p[2]], r, 0.052 * sp.s, r, col, 5);
    }
    mb.gem(top, 0.018 * sp.s, 0.032 * sp.s, 0.018 * sp.s, tip, 4);
  }
}

function buildMossLichenMat(mb, variant) {
  const moss1 = hexToRgb('#4f7d32');
  const moss2 = hexToRgb('#739e3e');
  const moss3 = hexToRgb('#3a5e24');
  const lichen = hexToRgb('#cfd8c5');
  const lichenLight = hexToRgb('#e2e8d8');

  const cushions = variant === 'cluster'
    ? [
        { p: [0, 0.03, 0], rx: 0.24, ry: 0.055, rz: 0.20, c: moss1 },
        { p: [0.22, 0.025, 0.10], rx: 0.20, ry: 0.045, rz: 0.18, c: moss2 },
        { p: [-0.20, 0.028, 0.12], rx: 0.19, ry: 0.048, rz: 0.16, c: moss3 },
        { p: [0.06, 0.022, -0.20], rx: 0.18, ry: 0.040, rz: 0.16, c: moss2 },
        { p: [-0.18, 0.022, -0.14], rx: 0.17, ry: 0.038, rz: 0.15, c: moss1 },
        { p: [0.26, 0.018, -0.12], rx: 0.15, ry: 0.032, rz: 0.14, c: moss3 },
      ]
    : [
        { p: [0, 0.03, 0], rx: 0.22, ry: 0.052, rz: 0.19, c: moss1 },
        { p: [0.14, 0.022, 0.09], rx: 0.15, ry: 0.038, rz: 0.13, c: moss2 },
        { p: [-0.13, 0.024, -0.08], rx: 0.14, ry: 0.040, rz: 0.13, c: moss3 },
      ];

  for (const cu of cushions) {
    mb.tuft(cu.p, cu.rx, cu.ry, cu.rz, cu.c, 6, mb.rng() * TAU, 0.18);
  }

  // Reindeer lichen coral-like pale tufts perched on cushions
  const lichenCount = variant === 'cluster' ? 7 : 4;
  for (let i = 0; i < lichenCount; i++) {
    const a = (TAU * i) / lichenCount + 0.4;
    const rad = (variant === 'cluster' ? 0.18 : 0.10) * (0.4 + mb.rng() * 0.8);
    const p = [Math.cos(a) * rad, 0.062, Math.sin(a) * rad];
    mb.tuft(p, 0.055, 0.038, 0.050, i % 2 ? lichen : lichenLight, 5, a, 0.22);
  }
}

function addCactusPad(mb, center, rx, ry, rz, yaw, tiltZ, rgb) {
  const xf = makeXf(center, 1, yaw, 0, tiltZ);
  // Flattened hexagonal pad prism
  const N = 6;
  const ring = [];
  for (let i = 0; i < N; i++) {
    const a = (TAU * i) / N;
    ring.push([Math.cos(a) * rx, Math.sin(a) * ry, 0]);
  }
  const front = xf([0, 0, rz]);
  const back = xf([0, 0, -rz]);
  const xRing = ring.map(p => xf(p));
  for (let i = 0; i < N; i++) {
    const j = (i + 1) % N;
    mb.tri(xRing[i], xRing[j], front, shadeRgb(rgb, 1.04));
    mb.tri(xRing[j], xRing[i], back, shadeRgb(rgb, 0.88));
  }
}

function buildPricklyPear(mb, variant) {
  const pad1 = hexToRgb('#568452');
  const pad2 = hexToRgb('#6ea062');
  const fruit = hexToRgb('#d44268');

  const pads = [
    { c: [0, 0.15, 0], rx: 0.14, ry: 0.18, rz: 0.038, yaw: 0.2, tz: 0.04, col: pad1 },
    { c: [0.14, 0.36, 0.03], rx: 0.12, ry: 0.16, rz: 0.032, yaw: 0.55, tz: -0.25, col: pad2 },
    { c: [-0.13, 0.34, -0.02], rx: 0.11, ry: 0.15, rz: 0.030, yaw: -0.4, tz: 0.28, col: pad2 },
    { c: [0.02, 0.53, 0.04], rx: 0.10, ry: 0.13, rz: 0.028, yaw: 0.15, tz: -0.10, col: pad1 },
  ];
  const fruits = [
    [0.02, 0.68, 0.04],
    [0.20, 0.52, 0.06],
    [-0.19, 0.49, -0.03],
  ];

  if (variant === 'cluster') {
    pads.push(
      { c: [0.30, 0.14, 0.18], rx: 0.12, ry: 0.15, rz: 0.034, yaw: 1.3, tz: -0.18, col: pad1 },
      { c: [0.36, 0.33, 0.24], rx: 0.10, ry: 0.13, rz: 0.028, yaw: 1.6, tz: -0.32, col: pad2 },
      { c: [-0.28, 0.14, 0.20], rx: 0.13, ry: 0.16, rz: 0.034, yaw: -1.1, tz: 0.22, col: pad1 },
      { c: [-0.34, 0.34, 0.26], rx: 0.10, ry: 0.14, rz: 0.028, yaw: -0.8, tz: 0.30, col: pad2 },
      { c: [0.04, 0.14, -0.24], rx: 0.11, ry: 0.14, rz: 0.030, yaw: 2.8, tz: 0.15, col: pad2 },
    );
    fruits.push([0.39, 0.47, 0.26], [-0.37, 0.49, 0.28]);
  }

  for (const p of pads) {
    addCactusPad(mb, p.c, p.rx, p.ry, p.rz, p.yaw, p.tz, p.col);
  }
  for (const f of fruits) {
    mb.gem(f, 0.026, 0.036, 0.026, fruit, 5);
  }
}

function addBarrelGlobe(mb, center, r, h, ribs, green, ribCol, crownCol) {
  const N = ribs * 2;
  const xf = makeXf(center, 1, 0, 0, 0);
  mb.lathe([
    [0.000, 0.00, green],
    [r * 0.72, h * 0.12, green],
    [r * 1.00, h * 0.46, green],
    [r * 0.92, h * 0.78, green],
    [r * 0.42, h * 0.96, crownCol],
    [0.000, h * 1.00, crownCol],
  ], N, xf, { pitJitter: 0.12, checkerRgb: ribCol });
}

function buildGoldenBarrelCactus(mb, variant) {
  const green = hexToRgb('#4b8248');
  const rib = hexToRgb('#70a65c');
  const crown = hexToRgb('#e8ca5e');

  if (variant === 'cluster') {
    addBarrelGlobe(mb, [0, 0, 0], 0.26, 0.52, 7, green, rib, crown);
    addBarrelGlobe(mb, [0.30, 0, 0.14], 0.16, 0.31, 6, green, rib, crown);
    addBarrelGlobe(mb, [-0.26, 0, 0.18], 0.14, 0.27, 6, green, rib, crown);
    addBarrelGlobe(mb, [0.05, 0, -0.28], 0.13, 0.25, 5, green, rib, crown);
  } else {
    addBarrelGlobe(mb, [0, 0, 0], 0.28, 0.55, 8, green, rib, crown);
  }
}

function addAgaveRosette(mb, center, s, leafCount) {
  const teal = hexToRgb('#5a8b8c');
  const light = hexToRgb('#78aaa8');
  const dark = hexToRgb('#416c70');
  const spine = hexToRgb('#5e3d28');

  for (let i = 0; i < leafCount; i++) {
    const tier = i < leafCount * 0.4 ? 0 : (i < leafCount * 0.75 ? 1 : 2);
    const a = i * 2.39996 + mb.rng() * 0.12;
    const lenL = (tier === 0 ? 0.85 : tier === 1 ? 0.78 : 0.62) * s;
    const out = (tier === 0 ? 0.74 : tier === 1 ? 0.52 : 0.26) * s;
    const up = (tier === 0 ? 0.48 : tier === 1 ? 0.82 : 1.05) * s;
    const col = tier === 0 ? dark : (tier === 1 ? teal : light);
    const c = Math.cos(a), sn = Math.sin(a);
    const side = [-sn, 0, c];
    const b0 = add(center, [c * 0.05 * s, 0.04 * s, sn * 0.05 * s]);
    const mid = add(center, [c * out * 0.55, up * 0.55, sn * out * 0.55]);
    const tip = add(center, [c * out, up, sn * out]);
    const w0 = 0.085 * s;
    const w1 = 0.068 * s;
    const thick = 0.032 * s;
    const l0 = add(b0, mul(side, w0)), r0 = add(b0, mul(side, -w0));
    const l1 = add(mid, mul(side, w1)), r1 = add(mid, mul(side, -w1));
    const midBack = add(mid, [0, -thick, 0]);
    // Thick succulent V-section leaf
    mb.quad(l0, r0, r1, l1, col);
    mb.tri(l1, r1, tip, shadeRgb(col, 1.06));
    mb.tri(r0, l0, midBack, shadeRgb(col, 0.78));
    mb.tri(l0, l1, midBack, shadeRgb(col, 0.82));
    mb.tri(r1, r0, midBack, shadeRgb(col, 0.82));
    mb.tri(r1, l1, midBack, shadeRgb(col, 0.78));
    mb.tri(l1, midBack, tip, shadeRgb(col, 0.84));
    mb.tri(midBack, r1, tip, shadeRgb(col, 0.84));
    // Dark terminal spine tip
    const spTip = add(tip, mul(unit(sub(tip, mid)), 0.06 * s));
    mb.tube(tip, spTip, 0.011 * s, 0.001, spine, 3);
  }
}

function buildBlueAgave(mb, variant) {
  if (variant === 'cluster') {
    addAgaveRosette(mb, [0, 0, 0], 1.0, 12);
    addAgaveRosette(mb, [0.58, 0, 0.34], 0.56, 8);
    addAgaveRosette(mb, [-0.52, 0, 0.38], 0.48, 8);
  } else {
    addAgaveRosette(mb, [0, 0, 0], 1.0, 14);
  }
}

function addSageBush(mb, center, s, branches) {
  const bark = hexToRgb('#6c5a4b');
  const sage = [hexToRgb('#879c84'), hexToRgb('#a4b89e'), hexToRgb('#6f856e')];
  for (let i = 0; i < branches; i++) {
    const a = (TAU * i) / branches + mb.rng() * 0.45;
    const r = (0.34 + mb.rng() * 0.24) * s;
    const h = (0.58 + mb.rng() * 0.38) * s;
    const p0 = [center[0], 0, center[2]];
    const p1 = [center[0] + Math.cos(a + 0.25) * r * 0.5, h * 0.46, center[2] + Math.sin(a + 0.25) * r * 0.5];
    const p2 = [center[0] + Math.cos(a) * r, h, center[2] + Math.sin(a) * r];
    mb.polyline([p0, p1, p2], [0.036 * s, 0.022 * s, 0.010 * s], bark, 4);
    mb.tuft(p2, (0.20 + mb.rng() * 0.08) * s, (0.14 + mb.rng() * 0.05) * s, (0.19 + mb.rng() * 0.07) * s, sage[i % 3], 5, a, 0.22);
  }
}

function buildBigSagebrush(mb, variant) {
  if (variant === 'cluster') {
    addSageBush(mb, [0, 0, 0], 1.0, 6);
    addSageBush(mb, [0.58, 0, 0.26], 0.78, 5);
    addSageBush(mb, [-0.52, 0, 0.30], 0.72, 4);
  } else {
    addSageBush(mb, [0, 0, 0], 1.0, 7);
  }
}

function addMonsteraLeaf(mb, base, yaw, stalkH, stalkOut, leafR, rgb) {
  const c = Math.cos(yaw), s = Math.sin(yaw);
  const fwd = [c, 0, s];
  const side = [-s, 0, c];
  const midStalk = add(base, [c * stalkOut * 0.45, stalkH * 0.62, s * stalkOut * 0.45]);
  const hub = add(base, [c * stalkOut, stalkH, s * stalkOut]);
  mb.polyline([base, midStalk, hub], [0.016, 0.012, 0.009], shadeRgb(rgb, 0.8), 4);

  // Split-lobe heart leaf: 5 radiating finger lobes (giving unmistakable Monstera fenestration silhouette)
  const lobes = [
    { ang: -1.15, r: leafR * 0.72, w: 0.26 },
    { ang: -0.58, r: leafR * 0.94, w: 0.24 },
    { ang:  0.00, r: leafR * 1.15, w: 0.26 },
    { ang:  0.58, r: leafR * 0.94, w: 0.24 },
    { ang:  1.15, r: leafR * 0.72, w: 0.26 },
  ];
  const pitch = -0.35; // gentle outward droop
  for (let i = 0; i < lobes.length; i++) {
    const lb = lobes[i];
    const dirA = yaw + lb.ang;
    const lc = Math.cos(dirA), ls = Math.sin(dirA);
    const lSide = [-ls, 0, lc];
    const tip = add(hub, [lc * lb.r, Math.sin(pitch) * lb.r, ls * lb.r]);
    const left = add(hub, [lc * lb.r * 0.52 + lSide[0] * leafR * lb.w, Math.sin(pitch) * lb.r * 0.45 + 0.02, ls * lb.r * 0.52 + lSide[2] * leafR * lb.w]);
    const right = add(hub, [lc * lb.r * 0.52 - lSide[0] * leafR * lb.w, Math.sin(pitch) * lb.r * 0.45 + 0.02, ls * lb.r * 0.52 - lSide[2] * leafR * lb.w]);
    const col = shadeRgb(rgb, 0.94 + 0.06 * (i === 2 ? 1 : 0));
    mb.tri(hub, left, tip, col, true);
    mb.tri(hub, tip, right, shadeRgb(col, 0.95), true);
  }
}

function buildRainforestMonstera(mb, variant) {
  const greens = [hexToRgb('#1d6938'), hexToRgb('#2d8848'), hexToRgb('#46a456')];
  const count = variant === 'cluster' ? 10 : 6;
  for (let i = 0; i < count; i++) {
    const a = (TAU * i) / count + mb.rng() * 0.3;
    const spread = variant === 'cluster' ? 0.24 : 0.06;
    const base = [Math.cos(a) * spread * mb.rng(), 0, Math.sin(a) * spread * mb.rng()];
    const h = 0.65 + mb.rng() * 0.58;
    const out = 0.32 + mb.rng() * 0.28;
    const r = 0.28 + mb.rng() * 0.14;
    addMonsteraLeaf(mb, base, a, h, out, r, greens[i % 3]);
  }
}

function addElephantEarLeaf(mb, base, yaw, stalkH, stalkOut, leafL, leafW, rgb, veinCol) {
  const c = Math.cos(yaw), s = Math.sin(yaw);
  const side = [-s, 0, c];
  const hub = add(base, [c * stalkOut, stalkH, s * stalkOut]);
  mb.tube(base, hub, 0.026, 0.016, shadeRgb(rgb, 0.78), 4);

  // Sagittate / arrowhead heart leaf
  const tip = add(hub, [c * leafL, -leafL * 0.38, s * leafL]);
  const midL = add(hub, [c * leafL * 0.35 + side[0] * leafW, leafL * 0.05, s * leafL * 0.35 + side[2] * leafW]);
  const midR = add(hub, [c * leafL * 0.35 - side[0] * leafW, leafL * 0.05, s * leafL * 0.35 - side[2] * leafW]);
  const earL = add(hub, [-c * leafL * 0.26 + side[0] * leafW * 0.65, leafL * 0.24, -s * leafL * 0.26 + side[2] * leafW * 0.65]);
  const earR = add(hub, [-c * leafL * 0.26 - side[0] * leafW * 0.65, leafL * 0.24, -s * leafL * 0.26 - side[2] * leafW * 0.65]);

  mb.tri(hub, earL, midL, shadeRgb(rgb, 1.05), true);
  mb.tri(hub, midL, tip, rgb, true);
  mb.tri(hub, midR, earR, shadeRgb(rgb, 0.96), true);
  mb.tri(hub, tip, midR, shadeRgb(rgb, 0.92), true);
  // Chartreuse central midrib highlight
  const vL = add(hub, [side[0] * 0.022, 0.012, side[2] * 0.022]);
  const vR = add(hub, [-side[0] * 0.022, 0.012, -side[2] * 0.022]);
  mb.tri(vL, vR, add(tip, [0, 0.01, 0]), veinCol, false);
}

function buildGiantElephantEar(mb, variant) {
  const greens = [hexToRgb('#246e34'), hexToRgb('#398f42'), hexToRgb('#1e5d2c')];
  const vein = hexToRgb('#86c858');
  const count = variant === 'cluster' ? 8 : 5;
  for (let i = 0; i < count; i++) {
    const a = (TAU * i) / count + mb.rng() * 0.3;
    const spread = variant === 'cluster' ? 0.28 : 0.08;
    const base = [Math.cos(a) * spread * mb.rng(), 0, Math.sin(a) * spread * mb.rng()];
    const h = 0.85 + mb.rng() * 0.72;
    const out = 0.24 + mb.rng() * 0.24;
    const leafL = 0.44 + mb.rng() * 0.18;
    const leafW = 0.24 + mb.rng() * 0.09;
    addElephantEarLeaf(mb, base, a, h, out, leafL, leafW, greens[i % 3], vein);
  }
}

function addBromeliadRosette(mb, center, s, leaves, bracts) {
  const greens = [hexToRgb('#2f7d38'), hexToRgb('#4e9c44')];
  const scarlet = hexToRgb('#e02826');
  const flame = hexToRgb('#f78824');

  for (let i = 0; i < leaves; i++) {
    const a = (TAU * i) / leaves + mb.rng() * 0.15;
    mb.blade(center, a, 0.30 * s, 0.044 * s, 0.26 * s, 0.22 * s, 0.10 * s, greens[i % 2], 2, true);
  }
  for (let i = 0; i < bracts; i++) {
    const a = (TAU * i) / bracts + 0.3;
    const h = (0.34 + (i % 2) * 0.08) * s;
    mb.blade(add(center, [0, 0.06 * s, 0]), a, h * 0.8, 0.036 * s, 0.13 * s, h * 0.85, 0.02 * s, i % 2 ? scarlet : flame, 1, true);
  }
  mb.gem(add(center, [0, 0.34 * s, 0]), 0.042 * s, 0.075 * s, 0.042 * s, flame, 5);
}

function buildScarletBromeliad(mb, variant) {
  if (variant === 'cluster') {
    addBromeliadRosette(mb, [0, 0, 0], 1.0, 8, 6);
    addBromeliadRosette(mb, [0.22, 0, 0.14], 0.78, 6, 5);
    addBromeliadRosette(mb, [-0.20, 0, 0.16], 0.72, 6, 5);
  } else {
    addBromeliadRosette(mb, [0, 0, 0], 1.0, 10, 7);
  }
}

function buildTundraBerryShrub(mb, variant) {
  const crim = hexToRgb('#9e3a2e');
  const rust = hexToRgb('#c4642c');
  const olive = hexToRgb('#587034');
  const berry = hexToRgb('#28346e');
  const cols = [crim, rust, olive];

  const mounds = variant === 'cluster'
    ? [
        { p: [0, 0.10, 0], rx: 0.24, ry: 0.13, rz: 0.22, berries: 5 },
        { p: [0.26, 0.08, 0.12], rx: 0.20, ry: 0.11, rz: 0.18, berries: 4 },
        { p: [-0.24, 0.09, 0.14], rx: 0.19, ry: 0.11, rz: 0.18, berries: 4 },
        { p: [0.04, 0.08, -0.22], rx: 0.18, ry: 0.10, rz: 0.16, berries: 3 },
      ]
    : [
        { p: [0, 0.11, 0], rx: 0.24, ry: 0.14, rz: 0.22, berries: 6 },
        { p: [0.14, 0.09, 0.08], rx: 0.16, ry: 0.10, rz: 0.15, berries: 3 },
        { p: [-0.13, 0.09, -0.07], rx: 0.15, ry: 0.10, rz: 0.14, berries: 3 },
      ];

  for (let i = 0; i < mounds.length; i++) {
    const m = mounds[i];
    mb.tuft(m.p, m.rx, m.ry, m.rz, cols[i % 3], 6, mb.rng() * TAU, 0.22);
    for (let b = 0; b < m.berries; b++) {
      const a = b * 2.39996 + i;
      const rr = (0.35 + mb.rng() * 0.45);
      const bp = [m.p[0] + Math.cos(a) * m.rx * rr, m.p[1] + m.ry * (0.65 + mb.rng() * 0.3), m.p[2] + Math.sin(a) * m.rz * rr];
      mb.gem(bp, 0.020, 0.020, 0.020, berry, 4);
    }
  }
}

function buildSavannaTussockGrass(mb, variant) {
  const golds = [hexToRgb('#c89b3c'), hexToRgb('#dfb958'), hexToRgb('#94863a')];
  const plume = hexToRgb('#a86932');

  const tufts = variant === 'cluster'
    ? [
        { p: [0, 0, 0], s: 1.0, blades: 11, plumes: 4 },
        { p: [0.34, 0, 0.20], s: 0.84, blades: 8, plumes: 3 },
        { p: [-0.30, 0, 0.22], s: 0.78, blades: 8, plumes: 3 },
      ]
    : [{ p: [0, 0, 0], s: 1.0, blades: 14, plumes: 5 }];

  for (const tf of tufts) {
    for (let i = 0; i < tf.blades; i++) {
      const a = (TAU * i) / tf.blades + mb.rng() * 0.35;
      mb.blade(tf.p, a, (0.58 + mb.rng() * 0.25) * tf.s, 0.026 * tf.s, (0.36 + mb.rng() * 0.18) * tf.s, (0.58 + mb.rng() * 0.22) * tf.s, 0.22 * tf.s, golds[i % 3], 2, true);
    }
    for (let i = 0; i < tf.plumes; i++) {
      const a = (TAU * i) / tf.plumes + 0.5;
      const out = (0.18 + mb.rng() * 0.14) * tf.s;
      const h = (0.76 + mb.rng() * 0.16) * tf.s;
      const top = [tf.p[0] + Math.cos(a) * out, h, tf.p[2] + Math.sin(a) * out];
      mb.tube(tf.p, top, 0.007 * tf.s, 0.004 * tf.s, golds[0], 3);
      mb.gem(top, 0.022 * tf.s, 0.065 * tf.s, 0.022 * tf.s, plume, 4);
    }
  }
}

function buildCoastalSeaOats(mb, variant) {
  const bladesC = [hexToRgb('#8fa468'), hexToRgb('#b6b876'), hexToRgb('#788e56')];
  const oat = hexToRgb('#e6ca78');
  const oatDark = hexToRgb('#c8a452');

  const tufts = variant === 'cluster'
    ? [
        { p: [0, 0, 0], s: 1.0, blades: 9, culms: 4 },
        { p: [0.32, 0, 0.18], s: 0.85, blades: 7, culms: 3 },
        { p: [-0.28, 0, 0.20], s: 0.78, blades: 7, culms: 3 },
      ]
    : [{ p: [0, 0, 0], s: 1.0, blades: 12, culms: 5 }];

  // Wind direction bias along +X
  for (const tf of tufts) {
    for (let i = 0; i < tf.blades; i++) {
      const a = (mb.rng() - 0.5) * 2.2; // wind-swept fan toward +X
      mb.blade(tf.p, a, (0.65 + mb.rng() * 0.28) * tf.s, 0.020 * tf.s, (0.40 + mb.rng() * 0.20) * tf.s, (0.62 + mb.rng() * 0.22) * tf.s, 0.26 * tf.s, bladesC[i % 3], 2, true);
    }
    for (let i = 0; i < tf.culms; i++) {
      const a = (i / tf.culms - 0.5) * 1.4;
      const h = (0.95 + mb.rng() * 0.26) * tf.s;
      const p0 = tf.p;
      const p1 = [tf.p[0] + Math.cos(a) * 0.22 * tf.s, h * 0.85, tf.p[2] + Math.sin(a) * 0.16 * tf.s];
      const p2 = [p1[0] + Math.cos(a) * 0.24 * tf.s, h * 0.72, p1[2] + Math.sin(a) * 0.14 * tf.s];
      mb.polyline([p0, p1, p2], [0.008 * tf.s, 0.006 * tf.s, 0.004 * tf.s], bladesC[1], 3);
      // Drooping diamond oat spikelets
      for (let k = 0; k < 3; k++) {
        const t = 0.45 + k * 0.27;
        const sp = add(mul(p1, 1 - t), mul(p2, t));
        mb.gem(add(sp, [0, -0.025 * tf.s, 0]), 0.020 * tf.s, 0.036 * tf.s, 0.014 * tf.s, k % 2 ? oat : oatDark, 4);
      }
    }
  }
}

function addLavenderBush(mb, center, s, spikes) {
  const leaf1 = hexToRgb('#7d967a');
  const leaf2 = hexToRgb('#647d64');
  const lav1 = hexToRgb('#6d45b5');
  const lav2 = hexToRgb('#9268db');

  mb.tuft(add(center, [0, 0.18 * s, 0]), 0.30 * s, 0.20 * s, 0.28 * s, leaf1, 7, 0.2, 0.16);
  mb.tuft(add(center, [0.12 * s, 0.16 * s, 0.08 * s]), 0.22 * s, 0.16 * s, 0.20 * s, leaf2, 6, 1.3, 0.16);

  for (let i = 0; i < spikes; i++) {
    const a = (TAU * i) / spikes + mb.rng() * 0.3;
    const r = (0.06 + mb.rng() * 0.20) * s;
    const h = (0.48 + mb.rng() * 0.18) * s;
    const b0 = add(center, [Math.cos(a) * r * 0.7, 0.18 * s, Math.sin(a) * r * 0.7]);
    const top = add(center, [Math.cos(a) * r * 1.15, h, Math.sin(a) * r * 1.15]);
    mb.tube(b0, top, 0.006 * s, 0.004 * s, leaf2, 3);
    mb.gem(top, 0.022 * s, 0.068 * s, 0.022 * s, i % 2 ? lav1 : lav2, 4);
  }
}

function buildMediterraneanLavender(mb, variant) {
  if (variant === 'cluster') {
    addLavenderBush(mb, [0, 0, 0], 1.0, 9);
    addLavenderBush(mb, [0.42, 0, 0.18], 0.80, 6);
    addLavenderBush(mb, [-0.38, 0, 0.20], 0.75, 6);
  } else {
    addLavenderBush(mb, [0, 0, 0], 1.0, 11);
  }
}

function addLilyPad(mb, center, r, notchYaw, rgb) {
  const N = 9;
  const gap = 0.42;
  const y = 0.012;
  const cPt = [center[0], y, center[2]];
  const ring = [];
  for (let i = 0; i <= N; i++) {
    const a = notchYaw + gap * 0.5 + (i / N) * (TAU - gap);
    ring.push([center[0] + Math.cos(a) * r, y + (i === 0 || i === N ? 0.003 : 0), center[2] + Math.sin(a) * r]);
  }
  for (let i = 0; i < N; i++) {
    mb.tri(cPt, ring[i + 1], ring[i], shadeRgb(rgb, 0.94 + 0.08 * (i % 2)), true);
  }
}

function addLotusFlower(mb, center, s, petals = 7) {
  const pink = hexToRgb('#f28cb6');
  const pale = hexToRgb('#fbd0e2');
  const gold = hexToRgb('#ffd24d');
  // Outer petal ring
  for (let i = 0; i < petals; i++) {
    const a = (TAU * i) / petals;
    mb.blade(add(center, [0, 0.018, 0]), a, 0.11 * s, 0.036 * s, 0.095 * s, 0.08 * s, 0.01 * s, pink, 1, true);
  }
  // Inner upright petal ring
  for (let i = 0; i < petals - 1; i++) {
    const a = (TAU * i) / (petals - 1) + 0.45;
    mb.blade(add(center, [0, 0.025, 0]), a, 0.12 * s, 0.028 * s, 0.055 * s, 0.11 * s, 0.0, pale, 1, true);
  }
  // Golden stamen core
  mb.gem(add(center, [0, 0.075 * s, 0]), 0.032 * s, 0.028 * s, 0.032 * s, gold, 5);
}

function buildWaterLilyLotus(mb, variant) {
  const pad1 = hexToRgb('#2e7a3b');
  const pad2 = hexToRgb('#48964c');
  if (variant === 'cluster') {
    addLilyPad(mb, [0, 0, 0], 0.22, 0.4, pad1);
    addLilyPad(mb, [0.34, 0, 0.16], 0.19, 2.2, pad2);
    addLilyPad(mb, [-0.30, 0, 0.22], 0.18, 4.1, pad1);
    addLilyPad(mb, [0.16, 0, -0.32], 0.16, 1.3, pad2);
    addLilyPad(mb, [-0.26, 0, -0.22], 0.15, 5.2, pad1);
    addLotusFlower(mb, [0.06, 0, 0.04], 1.0, 6);
    addLotusFlower(mb, [0.30, 0, 0.14], 0.78, 5);
    // Bud
    mb.gem([-0.24, 0.06, 0.18], 0.032, 0.052, 0.032, hexToRgb('#f28cb6'), 5);
  } else {
    addLilyPad(mb, [0, 0, 0], 0.26, 0.5, pad1);
    addLilyPad(mb, [-0.22, 0, 0.16], 0.15, 3.3, pad2);
    addLotusFlower(mb, [0.04, 0, -0.02], 1.0, 7);
  }
}

// ==================== BUILDER REGISTRY ====================
const BUILDERS = {
  'fly-agaric': buildFlyAgaric,
  'golden-chanterelle': buildGoldenChanterelle,
  'yellow-morel': buildYellowMorel,
  'porcini-bolete': buildPorciniBolete,
  'chicken-of-the-woods': buildChickenOfTheWoods,
  'turkey-tail': buildTurkeyTail,
  'bioluminescent-canopy-cap': buildBioluminescentCanopyCap,
  'giant-puffball': buildGiantPuffball,
  'fairy-ring-mushroom': buildFairyRingMushroom,
  'shaggy-ink-cap': buildShaggyInkCap,
  'veiled-lady': buildVeiledLady,
  'red-cage-fungus': buildRedCageFungus,
  'sword-fern': buildSwordFern,
  'cattails-reeds': buildCattailsReeds,
  'arctic-cottongrass': buildArcticCottongrass,
  'fireweed': buildFireweed,
  'wild-lupine': buildWildLupine,
  'moss-lichen-mat': buildMossLichenMat,
  'prickly-pear': buildPricklyPear,
  'golden-barrel-cactus': buildGoldenBarrelCactus,
  'blue-agave': buildBlueAgave,
  'big-sagebrush': buildBigSagebrush,
  'rainforest-monstera': buildRainforestMonstera,
  'giant-elephant-ear': buildGiantElephantEar,
  'scarlet-bromeliad': buildScarletBromeliad,
  'tundra-berry-shrub': buildTundraBerryShrub,
  'savanna-tussock-grass': buildSavannaTussockGrass,
  'coastal-sea-oats': buildCoastalSeaOats,
  'mediterranean-lavender': buildMediterraneanLavender,
  'water-lily-lotus': buildWaterLilyLotus,
};

/**
 * Build flat-shaded geometry data for a flora species.
 * @param {string} id - Species id from FLORA_CATALOG
 * @param {{ variant?: 'single' | 'cluster', seed?: number }} [opts]
 * @returns {{ positions: Float32Array, normals: Float32Array, colors: Float32Array, triangleCount: number, vertexCount: number, bounds: object, meta: object }}
 */
export function buildFloraGeometryData(id, opts = {}) {
  const meta = CATALOG_MAP.get(id);
  const fn = BUILDERS[id];
  if (!meta || !fn) {
    throw new Error(`Unknown flora model id: "${id}"`);
  }
  const variant = opts.variant === 'cluster' ? 'cluster' : 'single';
  const seed = opts.seed !== undefined
    ? (opts.seed >>> 0)
    : hashString(`${id}:${variant}`);
  const mb = new MeshBuilder(makeRng(seed));
  fn(mb, variant);
  const data = mb.finalize();
  return { ...data, meta, variant, seed };
}

/**
 * Drop-in Three.js BufferGeometry helper (ready for Mesh / InstancedMesh with vertexColors: true, flatShading: true).
 * @param {object} THREE - Three.js namespace
 * @param {string} id - Species id from FLORA_CATALOG
 * @param {{ variant?: 'single' | 'cluster', seed?: number }} [opts]
 */
export function buildThreeBufferGeometry(THREE, id, opts = {}) {
  const data = buildFloraGeometryData(id, opts);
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
    biomeIds: data.meta.biomeIds,
    substrate: data.meta.substrate,
    realHeightM: data.meta.realHeightM,
  };
  return geo;
}

/**
 * Optional adapter for Landbox v2.0's native WebGL2 groves.js / plants.js shader:
 * Converts Y-up meter geometry into Z-up height-normalized 10-float interleaved layout
 * [x, y, z, r, g, b, nx, ny, nz, tissue].
 * @param {ReturnType<typeof buildFloraGeometryData>} geomData
 * @param {number} [tissue=3] - Landbox tissue code (0=bark/fungus, 1=evergreen, 2=deciduous, 3=groundcover/herb, 4=blossom)
 * @returns {Float32Array}
 */
export function toLandboxGrovesInterleaved(geomData, tissue = 3) {
  const { positions, normals, colors, vertexCount, bounds } = geomData;
  const h = Math.max(1e-4, bounds.size[1]);
  const out = new Float32Array(vertexCount * 10);
  for (let i = 0; i < vertexCount; i++) {
    const o3 = i * 3;
    const o10 = i * 10;
    // Y-up (x, y, z) -> Z-up (x, -z, y) normalized by height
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
