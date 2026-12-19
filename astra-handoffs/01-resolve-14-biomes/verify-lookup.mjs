// Verifies biome-lookup.js against biome-grid-025deg.bin and real-world test points.
// Run: node verify-lookup.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
const dir = path.dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);
const L = require(path.join(dir, 'biome-lookup.js'));
const bin = fs.readFileSync(path.join(dir, 'biome-grid-025deg.bin'));
const grid = L.decodeGrid();
let decodeOk = grid.length === bin.length;
for (let i = 0; decodeOk && i < bin.length; i++) if (grid[i] !== bin[i]) decodeOk = false;
console.log('decode matches biome-grid-025deg.bin: ' + (decodeOk ? 'YES' : 'NO') + ' (' + bin.length + ' cells)');

// exact = RESOLVE value at the exact coordinate (point-in-polygon, checked with shapely in Python).
// listed = value named in the task brief, where one was given.
const pts = [
  ['Anchorage / Turnagain Arm', 61.04, -149.79, null, 0, 'point sits in Turnagain Arm water; nearest polygon 11, 0.37 km'],
  ['Kenai', 60.55, -151.26, 6, 6, 'Cook Inlet taiga'],
  ['Utqiagvik (Barrow)', 71.29, -156.79, 11, 11, 'Arctic coastal tundra'],
  ['Moab, Southern Utah', 38.57, -109.55, 13, 13, 'Colorado Plateau shrublands'],
  ['Manaus, Amazon', -3.12, -60.02, 1, 1, 'moist forest'],
  ['Kinshasa, Congo', -4.32, 15.31, 7, 1, 'Western Congolian forest-savanna'],
  ['Timbuktu, Sahara', 16.77, -3.01, 7, 13, 'Sahelian Acacia savanna'],
  ['Serengeti', -2.33, 34.83, 7, 7, 'Southern Acacia-Commiphora bushlands and thickets'],
  ['Rome', 41.90, 12.50, 12, 12, 'Italian sclerophyllous and semi-deciduous forests'],
  ['London', 51.51, -0.13, 4, 4, 'English Lowlands beech forests'],
  ['Yakutsk, Siberia', 62.03, 129.73, 6, 6, 'East Siberian taiga'],
  ['Denver, Great Plains', 39.74, -104.99, 8, 8, 'Western shortgrass prairie'],
  ['Central Greenland', 72.0, -40.0, 15, 15, 'Rock and Ice'],
  ['Mid-Pacific', 0.0, -150.0, 0, 0, 'open ocean'],
];
let dataOk = 0, listedOk = 0, listedN = 0;
for (const [name, lat, lon, exact, listed, note] of pts) {
  const a = L.biomeAt(lat, lon);
  const n = L.nearestLandBiome(lat, lon);
  const got = a.id !== 0 ? a.id : n.id;
  const dataMatch = got === exact;
  if (dataMatch || exact === null) dataOk++;
  let listedTxt = '-';
  if (listed !== null) { listedN++; if (got === listed) { listedOk++; listedTxt = listed + ' match'; } else listedTxt = listed + ' DIFFERS'; }
  console.log((exact === null ? "INFO" : dataMatch ? "OK  " : "FAIL") + ' | ' + name.padEnd(26) + ' ' + (lat + ',' + lon).padEnd(15) +
    ' biomeAt=' + String(a.id).padStart(2) + ' nearestLand=' + String(n.id).padStart(2) + (n.fallback ? ' (' + n.distanceKm + ' km)' : '        ') +
    ' | RESOLVE exact=' + String(exact).padStart(2) + ' | brief listed: ' + listedTxt.padEnd(11) + ' | ' + a.shortName + ' | ' + note);
}
console.log('Matches RESOLVE source data: ' + dataOk + ' of ' + pts.length);
console.log('Matches brief listed expectation: ' + listedOk + ' of ' + listedN);
const w1 = L.biomeAt(-3.12, -60.02).id, w2 = L.biomeAt(-3.12, 299.98).id, w3 = L.biomeAt(-3.12, -420.02).id;
console.log('longitude wrap (+360 / -360): ' + (w1 === w2 && w1 === w3 ? 'OK' : 'FAIL'));
process.exit(decodeOk && dataOk === pts.length ? 0 : 1);
