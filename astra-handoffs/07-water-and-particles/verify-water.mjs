/**
 * Node verification script for Astra Handoff Packet #7 (07-water-and-particles)
 * Tests:
 *  - ES module syntax & exports across water-sim.js, particles-fish.js, water-renderer.js
 *  - Sim A (Virtual-Pipe) vs Sim B (Fast Cellular) stability (0 NaN/Inf) & step timing
 *  - Hydraulic erosion carving under mountain pouring
 *  - Dam build -> reservoir fill -> dam break floodwave surge
 *  - Salmon schooling, current response, leaping surface breaches
 *  - Particles (waterfall spray/mist, splashes, bubbles, rain water addition, snow) & ripples
 */

import assert from "node:assert/strict";
import { WaterSimulation, GRID_SIZE, OCEAN_LEVEL } from "./water-sim.js";
import { SalmonSystem, ParticleSystem, RippleSystem, PARTICLE_TYPE } from "./particles-fish.js";
import { WaterRenderer, RENDER_MODE } from "./water-renderer.js";

function assertFiniteArray(arr, name) {
  for (let i = 0; i < arr.length; i++) {
    if (!Number.isFinite(arr[i])) {
      throw new Error(`Non-finite value in ${name} at index ${i}: ${arr[i]}`);
    }
  }
}

console.log("=== Landbox v2.0 Water & Particle Verification ===");
assert.equal(typeof WaterRenderer, "function", "WaterRenderer export");
assert.equal(RENDER_MODE.STYLIZED_RPG, 0);
assert.equal(RENDER_MODE.FAST_MOBILE, 1);
assert.equal(RENDER_MODE.OPTICAL_REFRACTIVE, 2);

const sim = new WaterSimulation(GRID_SIZE);
const salmon = new SalmonSystem();
const particles = new ParticleSystem();
const ripples = new RippleSystem();
salmon.reset(sim);

assertFiniteArray(sim.terrain, "initial terrain");
assertFiniteArray(sim.water, "initial water");
assert(sim.wetCellCount > 1200, `Expected >1200 wet cells on initial diorama, got ${sim.wetCellCount}`);
assert(sim.springs.length >= 2, "Expected default alpine springs");
assert(salmon.fish.length >= 40, `Expected >=40 initial salmon, got ${salmon.fish.length}`);

// 1. Benchmark Sim A (Virtual-Pipe)
sim.simMode = "pipe";
const pipeSteps = 60;
const tPipe0 = performance.now();
for (let i = 0; i < pipeSteps; i++) {
  sim.step(0.032);
  particles.update(0.032, sim, ripples);
  salmon.update(0.032, sim, particles, ripples);
  ripples.update(0.032);
}
const pipeAvgMs = (performance.now() - tPipe0) / pipeSteps;
assertFiniteArray(sim.water, "pipe water");
assertFiniteArray(sim.velX, "pipe velX");
assertFiniteArray(sim.velZ, "pipe velZ");

// 2. Test Pour + Hydraulic Erosion on Mountain
const erodedBefore = sim.totalEroded;
for (let i = 0; i < 40; i++) {
  sim.applyBrush("pour", -9.5, -10.5, 2.8, 1.5, 0.032);
  sim.step(0.032);
  particles.update(0.032, sim, ripples);
}
assert(sim.totalEroded > erodedBefore, `Expected hydraulic erosion > ${erodedBefore}, got ${sim.totalEroded}`);

// 3. Test Dam Build -> Pool -> Break Dam Surge
const chokepoint = { x: 2.0, z: 10.6 };
for (let i = 0; i < 25; i++) {
  sim.applyBrush("dam", chokepoint.x, chokepoint.z, 2.6, 1.8, 0.032);
  sim.applyBrush("pour", 1.0, 6.0, 3.4, 1.6, 0.032);
  sim.step(0.032);
}
const damSample = sim.sampleAtWorld(chokepoint.x, chokepoint.z);
assert(damSample.damH > 0.8, `Expected dam height > 0.8, got ${damSample.damH.toFixed(2)}`);

const lakeBeforeBreak = sim.sampleAtWorld(1.2, 6.2).waterD;
for (let i = 0; i < 12; i++) {
  sim.applyBrush("breakDam", chokepoint.x, chokepoint.z, 3.0, 2.2, 0.032);
  sim.step(0.032);
  particles.update(0.032, sim, ripples);
}
const damAfterBreak = sim.sampleAtWorld(chokepoint.x, chokepoint.z).damH;
assert(damAfterBreak < damSample.damH * 0.5, `Expected dam breach reduction, before=${damSample.damH.toFixed(2)} after=${damAfterBreak.toFixed(2)}`);

let peakSurgeSpeed = 0;
for (let i = 0; i < 45; i++) {
  sim.step(0.032);
  salmon.update(0.032, sim, particles, ripples);
  particles.update(0.032, sim, ripples);
  ripples.update(0.032);
  const s = sim.sampleAtWorld(3.0, 12.2);
  const spd = Math.hypot(s.vx, s.vz);
  if (spd > peakSurgeSpeed) peakSurgeSpeed = spd;
}
assert(peakSurgeSpeed > 0.35, `Expected dam-break downstream surge speed > 0.35, got ${peakSurgeSpeed.toFixed(3)}`);

// 4. Test Salmon Leaping Breaches & Add Fish Brush
salmon.spawnSchool(sim, 1.2, 6.2, 12);
for (let i = 0; i < 180; i++) {
  sim.step(0.032);
  salmon.update(0.032, sim, particles, ripples);
  particles.update(0.032, sim, ripples);
  ripples.update(0.032);
}
assert(salmon.breachCount > 0, `Expected salmon surface breaches > 0, got ${salmon.breachCount}`);

// 5. Test Rain adds real water + particles
const volBeforeRain = sim.totalWaterVolume;
particles.weather = "rain";
sim.rainIntensity = 0.45;
for (let i = 0; i < 30; i++) {
  sim.step(0.032);
  particles.update(0.032, sim, ripples);
  ripples.update(0.032);
}
assert(sim.totalWaterVolume > volBeforeRain, "Expected rain to increase water volume");
assert(particles.activeCount > 50, `Expected active rain/spray particles > 50, got ${particles.activeCount}`);

// 6. Benchmark Sim B (Fast Cellular Gradient Flow)
sim.rainIntensity = 0;
particles.weather = "clear";
sim.simMode = "cellular";
const cellSteps = 60;
const tCell0 = performance.now();
for (let i = 0; i < cellSteps; i++) {
  sim.step(0.032);
}
const cellAvgMs = (performance.now() - tCell0) / cellSteps;
assertFiniteArray(sim.water, "cellular water");

const summary = {
  grid: `${GRID_SIZE}x${GRID_SIZE}`,
  oceanLevel: OCEAN_LEVEL,
  pipeAvgMs: Number(pipeAvgMs.toFixed(3)),
  cellularAvgMs: Number(cellAvgMs.toFixed(3)),
  wetCells: sim.wetCellCount,
  waterfallCells: sim.waterfallCellCount,
  totalEroded: Number(sim.totalEroded.toFixed(4)),
  damBuiltH: Number(damSample.damH.toFixed(2)),
  damAfterBreakH: Number(damAfterBreak.toFixed(2)),
  lakeDepthPreBreak: Number(lakeBeforeBreak.toFixed(2)),
  peakSurgeSpeed: Number(peakSurgeSpeed.toFixed(3)),
  salmonCount: salmon.fish.length,
  salmonBreaches: salmon.breachCount,
  activeParticles: particles.activeCount,
  activeRipples: ripples.activeCount,
};

console.log("ALL CHECKS PASSED:");
console.log(JSON.stringify(summary, null, 2));
