import fs from 'node:fs';
import {
  FLORA_CATALOG,
  RESOLVE_BIOMES,
  buildFloraGeometryData,
  buildThreeBufferGeometry,
  toLandboxGrovesInterleaved,
} from './models.js';

const resolveJson = JSON.parse(
  fs.readFileSync('/workspace/projects/astra-handoffs/01-resolve-14-biomes/resolve-14-biomes.json', 'utf8')
);
const validBiomeIds = new Set(resolveJson.biomes.filter(b => b.id >= 1 && b.id <= 14).map(b => b.id));

let failures = 0;
const stats = [];

if (FLORA_CATALOG.length !== 30) {
  console.error(`Expected 30 models, found ${FLORA_CATALOG.length}`);
  failures++;
}

const mushrooms = FLORA_CATALOG.filter(m => m.category === 'mushroom').length;
const plants = FLORA_CATALOG.filter(m => m.category === 'small-plant').length;
console.log(`Catalog: ${FLORA_CATALOG.length} models (${mushrooms} mushrooms, ${plants} small-plants)`);

// Minimal Three.js mock to verify buildThreeBufferGeometry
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

for (const item of FLORA_CATALOG) {
  for (const bid of item.biomeIds) {
    if (!validBiomeIds.has(bid) || !RESOLVE_BIOMES[bid]) {
      console.error(`Invalid biomeId ${bid} on ${item.id}`);
      failures++;
    }
    biomeCoverage.add(bid);
  }

  const row = { id: item.id, name: item.name, category: item.category };
  for (const variant of ['single', 'cluster']) {
    const g = buildFloraGeometryData(item.id, { variant });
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
    if (Math.abs(g.bounds.min[1]) > 1e-3) {
      console.error(`Not grounded at y=0: ${item.id} (${variant}) minY=${g.bounds.min[1]}`);
      failures++;
    }
    const threeGeo = buildThreeBufferGeometry(MockTHREE, item.id, { variant });
    if (!threeGeo.attributes.position || !threeGeo.attributes.normal || !threeGeo.attributes.color) {
      console.error(`Three geometry missing attributes for ${item.id} (${variant})`);
      failures++;
    }
    const interleaved = toLandboxGrovesInterleaved(g, item.category === 'mushroom' ? 0 : 3);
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

console.log(`RESOLVE terrestrial biome coverage: ${biomeCoverage.size}/14 (${[...biomeCoverage].sort((a,b)=>a-b).join(', ')})`);
console.log('\nID                          | Single Tris | Cluster Tris | Height (m) | Budget');
console.log('----------------------------+-------------+--------------+------------+--------');
let overBudget = 0;
let minS = Infinity, maxS = 0, minC = Infinity, maxC = 0;
for (const s of stats) {
  const sOk = s.single.tris >= 30 && s.single.tris <= 280;
  const cOk = s.cluster.tris >= 100 && s.cluster.tris <= 550;
  if (!sOk || !cOk) overBudget++;
  minS = Math.min(minS, s.single.tris); maxS = Math.max(maxS, s.single.tris);
  minC = Math.min(minC, s.cluster.tris); maxC = Math.max(maxC, s.cluster.tris);
  console.log(
    `${s.id.padEnd(27)} | ${String(s.single.tris).padStart(11)} | ${String(s.cluster.tris).padStart(12)} | ${String(s.single.h).padStart(10)} | ${sOk && cOk ? 'OK' : 'TUNE'}`
  );
}
console.log(`\nSingle range: ${minS}..${maxS} tris | Cluster range: ${minC}..${maxC} tris | Out of target range: ${overBudget}`);
if (failures > 0) {
  console.error(`FAILED with ${failures} errors`);
  process.exit(1);
}
console.log('ALL FINITE / SCHEMA / BIOME CHECKS PASSED!');
