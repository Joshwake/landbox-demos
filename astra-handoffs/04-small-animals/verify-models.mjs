import fs from 'node:fs';
import {
  SMALL_ANIMAL_CATALOG,
  RESOLVE_BIOMES,
  VALID_REALMS,
  VALID_HABITATS,
  buildSmallAnimalGeometryData,
  buildThreeBufferGeometry,
  toLandboxGrovesInterleaved,
} from './models.js';

const resolveJson = JSON.parse(
  fs.readFileSync('/workspace/projects/astra-handoffs/01-resolve-14-biomes/resolve-14-biomes.json', 'utf8')
);
const validBiomeIds = new Set(resolveJson.biomes.filter(b => b.id >= 1 && b.id <= 14).map(b => b.id));
const validRealms = new Set(VALID_REALMS);
const validHabitats = new Set(VALID_HABITATS);

let failures = 0;
const stats = [];

if (SMALL_ANIMAL_CATALOG.length !== 30) {
  console.error(`Expected 30 models, found ${SMALL_ANIMAL_CATALOG.length}`);
  failures++;
}

const catCounts = {};
for (const m of SMALL_ANIMAL_CATALOG) catCounts[m.category] = (catCounts[m.category] || 0) + 1;
console.log('Catalog:', SMALL_ANIMAL_CATALOG.length, 'models', catCounts);

const MockTHREE = {
  BufferAttribute: class { constructor(arr, itemSize) { this.array = arr; this.itemSize = itemSize; } },
  BufferGeometry: class {
    constructor() { this.attributes = {}; this.userData = {}; }
    setAttribute(k, v) { this.attributes[k] = v; }
    computeBoundingBox() { this.boundingBox = true; }
    computeBoundingSphere() { this.boundingSphere = true; }
  }
};

const biomeCoverage = new Set();
const realmCoverage = new Set();
const habitatCoverage = new Set();

for (const item of SMALL_ANIMAL_CATALOG) {
  if (item.size_class !== 'small') {
    console.error(`Invalid size_class on ${item.id}: ${item.size_class}`);
    failures++;
  }
  if (!Array.isArray(item.resolve_biome_ids) || item.resolve_biome_ids.length === 0) {
    console.error(`Missing resolve_biome_ids on ${item.id}`);
    failures++;
  }
  for (const bid of item.resolve_biome_ids) {
    if (!validBiomeIds.has(bid) || !RESOLVE_BIOMES[bid]) {
      console.error(`Invalid biomeId ${bid} on ${item.id}`);
      failures++;
    }
    biomeCoverage.add(bid);
  }
  for (const r of item.resolve_realms) {
    if (!validRealms.has(r)) {
      console.error(`Invalid realm ${r} on ${item.id}`);
      failures++;
    }
    realmCoverage.add(r);
  }
  if (!validHabitats.has(item.habitat)) {
    console.error(`Invalid habitat ${item.habitat} on ${item.id}`);
    failures++;
  }
  habitatCoverage.add(item.habitat);

  const row = { id: item.id, name: item.name, category: item.category, habitat: item.habitat };
  for (const variant of ['single', 'group']) {
    const g = buildSmallAnimalGeometryData(item.id, { variant });
    for (const arrName of ['positions', 'normals', 'colors']) {
      const arr = g[arrName];
      for (let i = 0; i < arr.length; i++) {
        if (!Number.isFinite(arr[i])) {
          console.error(`Non-finite value in ${item.id} (${variant}) ${arrName}[${i}]`);
          failures++;
          break;
        }
      }
    }
    if (g.triangleCount <= 0) {
      console.error(`Zero triangles in ${item.id} (${variant})`);
      failures++;
    }
    if (Math.abs(g.bounds.min[1]) > 1e-4) {
      console.error(`Not grounded at y=0: ${item.id} (${variant}) minY=${g.bounds.min[1]}`);
      failures++;
    }
    const threeGeo = buildThreeBufferGeometry(MockTHREE, item.id, { variant });
    if (!threeGeo.attributes.position || !threeGeo.attributes.normal || !threeGeo.attributes.color) {
      console.error(`Three geometry missing attributes for ${item.id} (${variant})`);
      failures++;
    }
    if (threeGeo.userData.size_class !== 'small') {
      console.error(`Three userData missing size_class for ${item.id}`);
      failures++;
    }
    const interleaved = toLandboxGrovesInterleaved(g, 0);
    if (interleaved.length !== g.vertexCount * 10) {
      console.error(`Interleaved length mismatch for ${item.id}`);
      failures++;
    }
    row[variant] = {
      tris: g.triangleCount,
      verts: g.vertexCount,
      h: +g.bounds.size[1].toFixed(3),
    };
  }
  stats.push(row);
}

if (biomeCoverage.size !== 14) {
  console.error(`Expected 14/14 RESOLVE biomes, got ${biomeCoverage.size}/14`);
  failures++;
}

console.log(`RESOLVE biomes: ${biomeCoverage.size}/14 (${[...biomeCoverage].sort((a,b)=>a-b).join(', ')})`);
console.log(`Realms: ${realmCoverage.size}/7 (${[...realmCoverage].join(', ')})`);
console.log(`Habitats: ${habitatCoverage.size}/5 (${[...habitatCoverage].join(', ')})`);
console.log('\nID                          | Cat              | Single | Group | Height(m) | Budget');
console.log('----------------------------+------------------+--------+-------+-----------+-------');
let outOfBudget = 0;
let minS = Infinity, maxS = 0, minG = Infinity, maxG = 0, sumS = 0, sumG = 0;
for (const s of stats) {
  const sOk = s.single.tris >= 60 && s.single.tris <= 320;
  const gOk = s.group.tris >= 160 && s.group.tris <= 720;
  if (!sOk || !gOk) outOfBudget++;
  minS = Math.min(minS, s.single.tris); maxS = Math.max(maxS, s.single.tris); sumS += s.single.tris;
  minG = Math.min(minG, s.group.tris);  maxG = Math.max(maxG, s.group.tris);  sumG += s.group.tris;
  console.log(
    `${s.id.padEnd(27)} | ${s.category.padEnd(16)} | ${String(s.single.tris).padStart(6)} | ${String(s.group.tris).padStart(5)} | ${String(s.single.h).padStart(9)} | ${sOk && gOk ? 'OK' : 'TUNE'}`
  );
}
console.log(`\nSingle: ${minS}..${maxS} tris (avg ${Math.round(sumS / stats.length)}) | Group: ${minG}..${maxG} tris (avg ${Math.round(sumG / stats.length)}) | Out of range: ${outOfBudget}`);
if (failures > 0 || outOfBudget > 0) {
  console.error(`FAILED: failures=${failures}, outOfBudget=${outOfBudget}`);
  process.exit(1);
}
console.log('ALL 60 MESHES + SCHEMA + BIOME + BUDGET CHECKS PASSED!');
