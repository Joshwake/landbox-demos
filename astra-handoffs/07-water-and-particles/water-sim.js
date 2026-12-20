/**
 * Landbox v2.0 — Water & Hydraulic Erosion Simulation Module
 * Astra Handoff Packet #7 (07-water-and-particles)
 *
 * Zero-dependency ES module implementing:
 *  - Sim Mode A ("pipe"): Virtual-Pipe Shallow Water Equations (momentum, waves,
 *    waterfalls, dam-break surges, real-time hydraulic erosion & deposition)
 *  - Sim Mode B ("cellular"): Fast Cellular Gradient Flow (ultra-lightweight fallback)
 *  - Shared 96x96 stylized fantasy RPG miniature diorama (mountain peak, waterfall
 *    cliff, plunge pools, meandering valley river, lake basin, coastal estuary & ocean)
 *  - 8 interactive water brushes + automated Dam-Break demo sequence
 */

export const GRID_SIZE = 96;
export const WORLD_SIZE = 44; // world units (-22..+22)
export const CELL_SIZE = WORLD_SIZE / (GRID_SIZE - 1);
export const OCEAN_LEVEL = 1.45;
export const MAX_WATER_DEPTH = 9.0;
export const MIN_TERRAIN_HEIGHT = -2.8;

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function smoothstep(e0, e1, x) {
  const t = clamp((x - e0) / (e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
}

// Deterministic 2D value noise + fBm for natural rocky ridges without Math.random()
function hash2(ix, iz) {
  let n = Math.imul(ix, 374761393) + Math.imul(iz, 668265263);
  n = (n ^ (n >>> 13)) * 1274126177;
  return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
}

function noise2(x, z) {
  const ix = Math.floor(x);
  const iz = Math.floor(z);
  const fx = x - ix;
  const fz = z - iz;
  const ux = fx * fx * (3 - 2 * fx);
  const uz = fz * fz * (3 - 2 * fz);
  const a = hash2(ix, iz);
  const b = hash2(ix + 1, iz);
  const c = hash2(ix, iz + 1);
  const d = hash2(ix + 1, iz + 1);
  return a + (b - a) * ux + (c - a) * uz + (a - b - c + d) * ux * uz;
}

function fbm(x, z, octaves = 4) {
  let v = 0;
  let amp = 0.5;
  let freq = 1.0;
  for (let i = 0; i < octaves; i++) {
    v += amp * (noise2(x * freq, z * freq) * 2 - 1);
    freq *= 2.04;
    amp *= 0.5;
  }
  return v;
}

/** Distance from point (x,z) to segment (ax,az)-(bx,bz) */
function distToSeg(x, z, ax, az, bx, bz) {
  const vx = bx - ax;
  const vz = bz - az;
  const wx = x - ax;
  const wz = z - az;
  const len2 = vx * vx + vz * vz;
  const t = len2 > 1e-6 ? clamp((wx * vx + wz * vz) / len2, 0, 1) : 0;
  const dx = x - (ax + vx * t);
  const dz = z - (az + vz * t);
  return Math.hypot(dx, dz);
}

export class WaterSimulation {
  constructor(gridSize = GRID_SIZE) {
    this.N = gridSize;
    this.count = gridSize * gridSize;
    this.worldSize = WORLD_SIZE;
    this.cellSize = WORLD_SIZE / (gridSize - 1);
    this.oceanLevel = OCEAN_LEVEL;

    // Heightfield & hydrology buffers
    this.terrain = new Float32Array(this.count);
    this.initialTerrain = new Float32Array(this.count);
    this.dam = new Float32Array(this.count);
    this.water = new Float32Array(this.count);
    this.sediment = new Float32Array(this.count);
    this.sedimentTmp = new Float32Array(this.count);

    // Virtual-pipe outflow fluxes (Left, Right, Top/North, Bottom/South)
    this.fluxL = new Float32Array(this.count);
    this.fluxR = new Float32Array(this.count);
    this.fluxT = new Float32Array(this.count);
    this.fluxB = new Float32Array(this.count);

    // Derived velocity, foam, wetness
    this.velX = new Float32Array(this.count);
    this.velZ = new Float32Array(this.count);
    this.foam = new Float32Array(this.count);
    this.wetness = new Float32Array(this.count);
    this.waterTmp = new Float32Array(this.count);

    // Simulation parameters (all live-tunable)
    this.simMode = "pipe"; // "pipe" | "cellular"
    this.gravity = 9.8;
    this.damping = 0.992;
    this.evaporation = 0.00018;
    this.erosionEnabled = true;
    this.erosionRate = 0.45;
    this.rainIntensity = 0.0; // set by weather mode ("rain" -> ~0.35)
    this.simTime = 0;

    // Persistent mountain springs
    this.springs = [];

    // Events emitted during each step for particles & ripples
    this.events = [];

    // Dirty flag for terrain mesh upload
    this.terrainDirty = true;

    // Live telemetry
    this.wetCellCount = 0;
    this.totalWaterVolume = 0;
    this.totalEroded = 0;
    this.waterfallCellCount = 0;
    this.lastStepMs = 0;

    // Automated Dam-Break Demo sequence state
    this.demoSequence = null;

    // Static environment prop placements (pines & boulders) generated with landscape
    this.props = [];

    this.resetMap();
  }

  idx(gx, gz) {
    return gz * this.N + gx;
  }

  gridToWorldX(gx) {
    return (gx / (this.N - 1) - 0.5) * this.worldSize;
  }

  gridToWorldZ(gz) {
    return (gz / (this.N - 1) - 0.5) * this.worldSize;
  }

  worldToGridX(wx) {
    return ((wx / this.worldSize) + 0.5) * (this.N - 1);
  }

  worldToGridZ(wz) {
    return ((wz / this.worldSize) + 0.5) * (this.N - 1);
  }

  /**
   * Generate the shared stylized fantasy RPG miniature landscape:
   *  - Snow-capped alpine mountain peak & glacial cirque (NW)
   *  - Steep rocky waterfall cliff & cascading plunge pools
   *  - Meandering lush green valley river
   *  - Crystal alpine lake basin + natural dam chokepoint
   *  - Coastal estuary & turquoise-to-indigo ocean bay (SE/S)
   */
  resetMap() {
    const N = this.N;
    this.dam.fill(0);
    this.water.fill(0);
    this.sediment.fill(0);
    this.fluxL.fill(0);
    this.fluxR.fill(0);
    this.fluxT.fill(0);
    this.fluxB.fill(0);
    this.velX.fill(0);
    this.velZ.fill(0);
    this.foam.fill(0);
    this.wetness.fill(0);
    this.events.length = 0;
    this.totalEroded = 0;
    this.demoSequence = null;

    // River path control points (world coords)
    // Upper cirque -> waterfall lip -> plunge pool -> meandering valley -> lake -> gorge -> bay
    const riverPts = [
      [-12.5, -13.0, 7.6, 2.3], // 0: alpine cirque
      [-8.5, -9.8, 7.1, 1.8],   // 1: waterfall lip
      [-5.6, -7.2, 4.1, 2.6],   // 2: plunge pool 1
      [-2.2, -4.6, 3.6, 2.1],   // 3: cascade pool 2
      [2.0, -1.6, 3.05, 2.0],   // 4: upper meander
      [-1.0, 2.6, 2.55, 2.3],   // 5: valley bend
      [1.2, 6.2, 1.85, 3.9],    // 6: crystal alpine lake basin
      [2.0, 10.6, 1.95, 1.75],  // 7: natural DAM chokepoint gorge
      [4.5, 14.5, 0.85, 2.8],   // 8: coastal estuary
      [8.0, 19.0, -1.2, 5.5],   // 9: ocean bay
    ];

    for (let gz = 0; gz < N; gz++) {
      const wz = this.gridToWorldZ(gz);
      for (let gx = 0; gx < N; gx++) {
        const wx = this.gridToWorldX(gx);
        const i = gz * N + gx;

        // 1. Macro slope: high NW alpine range descending toward SE coastal ocean bay
        const nwFactor = clamp((-wx * 0.42 - wz * 0.65 + 10.0) / 28.0, 0, 1);
        let h = 1.65 + nwFactor * 5.2;

        // 2. Dramatic snow-capped Alpine Peak in NW corner
        const dPeak1 = Math.hypot((wx + 13.8) * 0.92, (wz + 14.0) * 0.95);
        const peak1 = Math.max(0, 1 - dPeak1 / 13.5);
        h += peak1 * peak1 * 8.6;

        // Secondary twin granite horn in NE-North
        const dPeak2 = Math.hypot((wx - 7.5) * 0.85, (wz + 14.2) * 0.95);
        const peak2 = Math.max(0, 1 - dPeak2 / 11.5);
        h += peak2 * peak2 * 6.4;

        // Western ridge framing the valley
        const dRidgeW = Math.hypot((wx + 15.5) * 1.1, (wz - 1.5) * 0.62);
        const ridgeW = Math.max(0, 1 - dRidgeW / 10.5);
        h += ridgeW * ridgeW * 3.8;

        // Eastern forested hillside framing the lake & dam chokepoint
        const dRidgeE = Math.hypot((wx - 13.5) * 0.95, (wz - 4.0) * 0.72);
        const ridgeE = Math.max(0, 1 - dRidgeE / 11.5);
        h += ridgeE * ridgeE * 3.9;

        // 3. Sculpted fantasy RPG ridges & subtle rocky terraces
        const detail = fbm(wx * 0.14 + 3.1, wz * 0.14 - 1.7, 4);
        const ridgeNoise = 1.0 - Math.abs(fbm(wx * 0.09 - 4.2, wz * 0.09 + 2.3, 3));
        h += detail * (0.45 + nwFactor * 0.85) + (ridgeNoise - 0.5) * nwFactor * 1.1;

        // 4. Carve the Ocean Bay in the South/Southeast
        const bayDist = Math.hypot((wx - 5.5) * 0.74, (wz - 19.5) * 1.02);
        const bayT = 1.0 - smoothstep(5.0, 14.8, bayDist);
        // Also gently drop the far-south edge so ocean feels expansive
        const southEdge = smoothstep(11.5, 20.5, wz + wx * 0.22);
        const oceanMask = Math.max(bayT, southEdge * 0.88);
        h = h * (1 - oceanMask) + (-1.75 + detail * 0.35) * oceanMask;

        // 5. Carve the upper cirque, waterfall cliff, plunge pools, meandering river & lake basin
        let minRiverD = 999;
        let riverTargetH = h;
        let riverWidth = 2.0;

        for (let s = 0; s < riverPts.length - 1; s++) {
          const a = riverPts[s];
          const b = riverPts[s + 1];
          const vx = b[0] - a[0];
          const vz = b[1] - a[1];
          const len2 = vx * vx + vz * vz;
          const t = clamp(((wx - a[0]) * vx + (wz - a[1]) * vz) / len2, 0, 1);
          const px = a[0] + vx * t;
          const pz = a[1] + vz * t;
          const d = Math.hypot(wx - px, wz - pz);
          // Smoothstep height along waterfall segment (s===1) to keep cliff crisp!
          const ht = s === 1 ? smoothstep(0.18, 0.78, t) : t;
          const segH = a[2] + (b[2] - a[2]) * ht;
          const segW = a[3] + (b[3] - a[3]) * t;
          const normD = d / segW;
          if (normD < minRiverD) {
            minRiverD = normD;
            riverTargetH = segH;
            riverWidth = segW;
          }
        }

        if (minRiverD < 2.2) {
          const bankT = 1.0 - smoothstep(0.45, 2.15, minRiverD);
          // Keep canyon walls dramatic around the waterfall & dam chokepoint
          const carveStrength = bankT * bankT;
          h = h * (1 - carveStrength) + Math.min(h, riverTargetH) * carveStrength;
        }

        // Extra crisp plunge pool bowl at base of waterfall (-5.6, -7.2)
        const dPlunge = Math.hypot(wx + 5.6, wz + 7.2);
        if (dPlunge < 3.6) {
          const pt = 1.0 - smoothstep(0.5, 3.6, dPlunge);
          h = Math.min(h, 4.45 - pt * 0.95);
        }

        // Extra crystal Alpine Lake Basin at (1.2, 6.2)
        const dLake = Math.hypot((wx - 1.2) * 0.85, (wz - 6.2) * 0.95);
        if (dLake < 5.2) {
          const lt = 1.0 - smoothstep(1.2, 5.2, dLake);
          h = Math.min(h, 2.75 - lt * 1.15);
        }

        // Gentle raised sill right at the dam chokepoint (2.0, 10.6) so lake holds water naturally
        const dSill = Math.hypot((wx - 2.0) * 0.95, (wz - 10.6) * 1.35);
        if (dSill < 2.8) {
          const st = 1.0 - smoothstep(0.4, 2.8, dSill);
          h = Math.max(h, 2.12 * st + h * (1 - st));
        }

        // Keep diorama perimeter rim clean (slight framing lip on non-ocean edges)
        const edgeDist = Math.min(gx, gz, N - 1 - gx, N - 1 - gz);
        if (edgeDist < 3 && h > this.oceanLevel + 0.2) {
          h += (3 - edgeDist) * 0.14;
        }

        this.terrain[i] = clamp(h, MIN_TERRAIN_HEIGHT, 16.5);
        this.initialTerrain[i] = this.terrain[i];

        // Fill ocean bay + initial alpine lake water
        if (this.terrain[i] < this.oceanLevel) {
          this.water[i] = this.oceanLevel - this.terrain[i];
          this.wetness[i] = 1.0;
        } else if (dLake < 4.1 && this.terrain[i] < 2.55) {
          this.water[i] = Math.max(0, 2.58 - this.terrain[i]);
          this.wetness[i] = 1.0;
        } else if (dPlunge < 2.4 && this.terrain[i] < 4.35) {
          this.water[i] = Math.max(0, 4.42 - this.terrain[i]);
          this.wetness[i] = 1.0;
        }
      }
    }

    // Default alpine springs feeding the upper cirque -> waterfall -> river -> lake -> bay
    this.springs = [
      { gx: Math.round(this.worldToGridX(-11.8)), gz: Math.round(this.worldToGridZ(-12.6)), rate: 1.65 },
      { gx: Math.round(this.worldToGridX(-10.2)), gz: Math.round(this.worldToGridZ(-11.2)), rate: 1.15 },
    ];

    // Generate deterministic stylized low-poly pine clusters & mossy boulders
    this._generateProps();

    // Pre-warm simulation so waterfall, river, lake, and ocean are lively immediately
    const prevErosion = this.erosionEnabled;
    this.erosionEnabled = false;
    for (let k = 0; k < 110; k++) {
      this.step(0.055);
    }
    this.erosionEnabled = prevErosion;
    this.events.length = 0;
    this.terrainDirty = true;
  }

  _generateProps() {
    this.props = [];
    const N = this.N;
    // Place pine clusters on grassy hillsides & boulders near cliffs/riverbanks
    for (let k = 0; k < 240; k++) {
      const rx = hash2(k * 17 + 5, 31);
      const rz = hash2(k * 29 + 11, 73);
      const gx = Math.floor(4 + rx * (N - 8));
      const gz = Math.floor(4 + rz * (N - 8));
      const i = gz * N + gx;
      const h = this.terrain[i];
      const w = this.water[i];
      if (w > 0.08 || h < this.oceanLevel + 0.35 || h > 8.2) continue;

      // Compute slope
      const hL = this.terrain[i - 1];
      const hR = this.terrain[i + 1];
      const hT = this.terrain[i - N];
      const hB = this.terrain[i + N];
      const slope = Math.hypot(hR - hL, hB - hT) / (2 * this.cellSize);

      const wx = this.gridToWorldX(gx) + (hash2(k, 97) - 0.5) * 0.35;
      const wz = this.gridToWorldZ(gz) + (hash2(k, 131) - 0.5) * 0.35;

      // Avoid blocking the dam chokepoint directly
      if (Math.hypot(wx - 2.0, wz - 10.6) < 2.2) continue;

      if (slope < 0.62 && h < 6.8) {
        // Stylized low-poly pine tree
        this.props.push({
          type: "pine",
          gx,
          gz,
          x: wx,
          z: wz,
          scale: 0.72 + hash2(k, 151) * 0.62,
          rot: hash2(k, 173) * Math.PI * 2,
          tint: hash2(k, 199),
        });
      } else if (slope < 1.35) {
        // Mossy granite boulder
        this.props.push({
          type: "rock",
          gx,
          gz,
          x: wx,
          z: wz,
          scale: 0.45 + hash2(k, 211) * 0.65,
          rot: hash2(k, 227) * Math.PI * 2,
          tint: hash2(k, 241),
        });
      }
    }
  }

  /** Bilinear sample of ground height, water depth, and velocity at world (wx, wz) */
  sampleAtWorld(wx, wz) {
    const N = this.N;
    const fgx = clamp(this.worldToGridX(wx), 0, N - 1.001);
    const fgz = clamp(this.worldToGridZ(wz), 0, N - 1.001);
    const gx0 = Math.floor(fgx);
    const gz0 = Math.floor(fgz);
    const gx1 = Math.min(gx0 + 1, N - 1);
    const gz1 = Math.min(gz0 + 1, N - 1);
    const tx = fgx - gx0;
    const tz = fgz - gz0;

    const i00 = gz0 * N + gx0;
    const i10 = gz0 * N + gx1;
    const i01 = gz1 * N + gx0;
    const i11 = gz1 * N + gx1;

    const bilerp = (arr) => {
      const a = arr[i00] + (arr[i10] - arr[i00]) * tx;
      const b = arr[i01] + (arr[i11] - arr[i01]) * tx;
      return a + (b - a) * tz;
    };

    const terrainH = bilerp(this.terrain);
    const damH = bilerp(this.dam);
    const waterD = bilerp(this.water);
    const vx = bilerp(this.velX);
    const vz = bilerp(this.velZ);
    const foam = bilerp(this.foam);
    return {
      groundH: terrainH + damH,
      terrainH,
      damH,
      waterD,
      surfaceH: terrainH + damH + waterD,
      vx,
      vz,
      foam,
    };
  }

  /** Apply one of the 8 interactive water/terrain brushes at world (wx, wz) */
  applyBrush(tool, wx, wz, radius = 2.6, strength = 1.0, dt = 0.016) {
    const N = this.N;
    const cgx = this.worldToGridX(wx);
    const cgz = this.worldToGridZ(wz);
    const rCells = Math.max(1.2, radius / this.cellSize);
    const minX = Math.max(1, Math.floor(cgx - rCells));
    const maxX = Math.min(N - 2, Math.ceil(cgx + rCells));
    const minZ = Math.max(1, Math.floor(cgz - rCells));
    const maxZ = Math.min(N - 2, Math.ceil(cgz + rCells));

    if (tool === "spring") {
      const gx = clamp(Math.round(cgx), 2, N - 3);
      const gz = clamp(Math.round(cgz), 2, N - 3);
      // Avoid duplicate springs stacked on the same spot
      const exists = this.springs.find((s) => Math.hypot(s.gx - gx, s.gz - gz) < 3.0);
      if (!exists) {
        if (this.springs.length >= 16) this.springs.shift();
        this.springs.push({ gx, gz, rate: 1.15 + strength * 0.85 });
        this.events.push({
          type: "splash",
          x: this.gridToWorldX(gx),
          y: this.terrain[gz * N + gx] + this.dam[gz * N + gx] + 0.2,
          z: this.gridToWorldZ(gz),
          intensity: 1.2,
        });
      }
      return;
    }

    let modifiedTerrain = false;
    let burstCount = 0;

    for (let gz = minZ; gz <= maxZ; gz++) {
      for (let gx = minX; gx <= maxX; gx++) {
        const d = Math.hypot(gx - cgx, gz - cgz) / rCells;
        if (d >= 1.0) continue;
        const w = (1 - d * d) * (1 - d * d);
        const i = gz * N + gx;

        if (tool === "pour") {
          const add = w * strength * 4.8 * dt;
          this.water[i] = Math.min(MAX_WATER_DEPTH, this.water[i] + add);
          this.foam[i] = Math.min(1.0, this.foam[i] + w * 0.22);
          this.wetness[i] = 1.0;
          if (d < 0.35 && burstCount < 2) {
            burstCount++;
            this.events.push({
              type: "pour",
              x: this.gridToWorldX(gx),
              y: this.terrain[i] + this.dam[i] + this.water[i],
              z: this.gridToWorldZ(gz),
              intensity: strength * 0.9,
            });
          }
        } else if (tool === "drain") {
          const sub = w * strength * 6.5 * dt;
          this.water[i] = Math.max(0, this.water[i] - sub);
          this.fluxL[i] *= 0.6;
          this.fluxR[i] *= 0.6;
          this.fluxT[i] *= 0.6;
          this.fluxB[i] *= 0.6;
        } else if (tool === "flood") {
          // Large water surge (also lifts nearby ocean/valley smoothly)
          const add = w * strength * 9.5 * dt;
          this.water[i] = Math.min(MAX_WATER_DEPTH, this.water[i] + add);
          this.foam[i] = Math.min(1.0, this.foam[i] + w * 0.32);
          this.wetness[i] = 1.0;
        } else if (tool === "carve") {
          const cut = w * strength * 3.4 * dt;
          if (this.dam[i] > 0) {
            const damCut = Math.min(this.dam[i], cut * 1.6);
            this.dam[i] -= damCut;
          }
          this.terrain[i] = Math.max(MIN_TERRAIN_HEIGHT, this.terrain[i] - cut);
          modifiedTerrain = true;
        } else if (tool === "dam") {
          // Raise a sturdy stone/earth dam wall
          const raise = w * strength * 4.2 * dt;
          this.dam[i] = Math.min(4.8, this.dam[i] + raise);
          // Displace water slightly outward from the dam wall
          if (this.water[i] > 0.05) {
            this.foam[i] = Math.min(1.0, this.foam[i] + w * 0.18);
          }
          modifiedTerrain = true;
        } else if (tool === "breakDam") {
          // Blast/breach dam & notch terrain with a dramatic foamy surge!
          const hadDam = this.dam[i] > 0.08;
          if (this.dam[i] > 0) {
            this.dam[i] = Math.max(0, this.dam[i] - w * strength * 12.0 * dt);
            modifiedTerrain = true;
          } else if (d < 0.7) {
            // Even if no user dam, carving a breach notch releases pooled lake water
            this.terrain[i] = Math.max(MIN_TERRAIN_HEIGHT, this.terrain[i] - w * strength * 2.2 * dt);
            modifiedTerrain = true;
          }
          this.foam[i] = Math.min(1.0, this.foam[i] + w * (hadDam ? 0.95 : 0.45));
          // Push surge flux downhill (+z toward coastal bay)
          this.fluxB[i] += w * this.water[i] * 2.5;
          if (d < 0.45 && burstCount < 3) {
            burstCount++;
            this.events.push({
              type: "dambreak",
              x: this.gridToWorldX(gx),
              y: this.terrain[i] + this.dam[i] + this.water[i] + 0.15,
              z: this.gridToWorldZ(gz),
              intensity: hadDam ? 1.8 : 1.1,
            });
          }
        }
      }
    }

    // Drain can also clear springs inside its core radius
    if (tool === "drain") {
      this.springs = this.springs.filter((s) => Math.hypot(s.gx - cgx, s.gz - cgz) > rCells * 0.65);
    }

    if (modifiedTerrain) {
      this.terrainDirty = true;
    }
  }

  /** Start the 1-click automated "Child-Play Dam-Break Demo" sequence */
  startDamBreakDemo(onSpawnFish) {
    this.demoSequence = {
      t: 0,
      phase: "pour",
      fishSpawned: false,
      damBroken: false,
      onSpawnFish,
    };
  }

  _updateDemoSequence(dt) {
    const seq = this.demoSequence;
    if (!seq) return;
    seq.t += dt;

    if (seq.t < 2.6) {
      // Phase 1: Pour water onto upper mountain peak & cirque -> cascades down waterfall!
      seq.phase = "1/4 Pouring onto Mountain Peak";
      const wobble = Math.sin(seq.t * 3.0) * 1.1;
      this.applyBrush("pour", -10.8 + wobble, -11.8, 3.0, 1.5, dt);
    } else if (seq.t < 5.8) {
      // Phase 2: Build a stone dam across the lake outlet chokepoint + keep pouring
      seq.phase = "2/4 Building Stone Dam & Filling Lake";
      const sweep = Math.sin((seq.t - 2.6) * 2.4) * 2.4;
      this.applyBrush("dam", 2.0 + sweep, 10.6, 2.2, 1.8, dt);
      this.applyBrush("pour", 0.6, 5.2, 3.6, 1.6, dt);
    } else if (seq.t < 7.8) {
      // Phase 3: Introduce a school of salmon into the rising lake reservoir
      seq.phase = "3/4 Adding Salmon to Dammed Reservoir";
      if (!seq.fishSpawned && seq.onSpawnFish) {
        seq.fishSpawned = true;
        seq.onSpawnFish(1.0, 6.0, 16);
      }
      this.applyBrush("pour", 0.4, 4.6, 3.4, 1.35, dt);
    } else if (seq.t < 9.6) {
      // Phase 4: BREAK THE DAM! Watch the floodwave, foam, and salmon surge downstream
      seq.phase = "4/4 BREAKING THE DAM! Floodwave Surge!";
      this.applyBrush("breakDam", 2.0, 10.6, 3.2, 2.2, dt);
      if (!seq.damBroken) {
        seq.damBroken = true;
        this.applyBrush("breakDam", 2.4, 11.4, 2.8, 2.0, 0.12);
      }
    } else if (seq.t < 13.0) {
      seq.phase = "4/4 Floodwave Reaching Ocean Bay!";
    } else {
      this.demoSequence = null;
    }
  }

  /**
   * Advance the water & erosion simulation by dt seconds.
   * Dispatches to Sim A ("pipe") or Sim B ("cellular").
   */
  step(dt = 0.032) {
    const t0 = performance.now();
    const clampedDt = clamp(dt, 0.004, 0.045);
    this.simTime += clampedDt;
    this.events.length = 0;

    // Automated Dam-Break Demo driver
    if (this.demoSequence) {
      this._updateDemoSequence(clampedDt);
    }

    // 1. Apply persistent mountain springs
    const N = this.N;
    for (let s = 0; s < this.springs.length; s++) {
      const sp = this.springs[s];
      const add = sp.rate * clampedDt * 1.45;
      for (let dz = -1; dz <= 1; dz++) {
        for (let dx = -1; dx <= 1; dx++) {
          const gx = sp.gx + dx;
          const gz = sp.gz + dz;
          if (gx < 1 || gx >= N - 1 || gz < 1 || gz >= N - 1) continue;
          const w = dx === 0 && dz === 0 ? 0.55 : 0.12;
          const i = gz * N + gx;
          this.water[i] = Math.min(MAX_WATER_DEPTH, this.water[i] + add * w);
          this.foam[i] = Math.min(1.0, this.foam[i] + 0.06 * w);
        }
      }
      // Periodic spring bubble event
      if (((Math.floor(this.simTime * 30) + s * 7) % 5) === 0) {
        const idx = sp.gz * N + sp.gx;
        this.events.push({
          type: "bubble",
          x: this.gridToWorldX(sp.gx),
          y: this.terrain[idx] + this.dam[idx] + this.water[idx],
          z: this.gridToWorldZ(sp.gz),
          intensity: 0.7,
        });
      }
    }

    // 2. Rain precipitation (adds real water across the diorama)
    if (this.rainIntensity > 0.001) {
      const rainAdd = this.rainIntensity * 0.12 * clampedDt;
      for (let i = 0; i < this.count; i++) {
        this.water[i] = Math.min(MAX_WATER_DEPTH, this.water[i] + rainAdd);
      }
    }

    // 3. Run selected hydrology solver
    if (this.simMode === "cellular") {
      this._stepCellular(clampedDt);
    } else {
      this._stepVirtualPipe(clampedDt);
    }

    // 4. Maintain ocean bay equilibrium & boundary outflow
    this._applyOceanBoundary(clampedDt);

    // 5. Optional real-time hydraulic erosion & sediment deposition
    if (this.erosionEnabled && this.erosionRate > 0.001) {
      this._stepErosion(clampedDt);
    }

    // 6. Telemetry + waterfall/turbulence particle events
    this._updateTelemetryAndEvents(clampedDt);

    this.lastStepMs = performance.now() - t0;
  }

  /**
   * Sim Mode A: Virtual-Pipe Shallow Water Equations (Mei et al. / O'Brien & Hodgins)
   * Preserves momentum, surface waves, cascading waterfalls, and realistic dam-break surges.
   */
  _stepVirtualPipe(dt) {
    const N = this.N;
    const terrain = this.terrain;
    const dam = this.dam;
    const water = this.water;
    const fluxL = this.fluxL;
    const fluxR = this.fluxR;
    const fluxT = this.fluxT;
    const fluxB = this.fluxB;
    const velX = this.velX;
    const velZ = this.velZ;
    const foam = this.foam;

    const l = this.cellSize;
    const pipeCoeff = dt * this.gravity * 1.15; // A * g / l tuned for stylized responsiveness
    const damp = this.damping;
    const l2 = l * l;

    // Pass 1: Update 4-neighbor outflow fluxes
    for (let gz = 1; gz < N - 1; gz++) {
      const row = gz * N;
      for (let gx = 1; gx < N - 1; gx++) {
        const i = row + gx;
        const w = water[i];
        if (w < 0.0005) {
          fluxL[i] = 0;
          fluxR[i] = 0;
          fluxT[i] = 0;
          fluxB[i] = 0;
          continue;
        }
        const hC = terrain[i] + dam[i] + w;
        const hL = terrain[i - 1] + dam[i - 1] + water[i - 1];
        const hR = terrain[i + 1] + dam[i + 1] + water[i + 1];
        const hT = terrain[i - N] + dam[i - N] + water[i - N];
        const hB = terrain[i + N] + dam[i + N] + water[i + N];

        let fL = Math.max(0, fluxL[i] * damp + pipeCoeff * (hC - hL));
        let fR = Math.max(0, fluxR[i] * damp + pipeCoeff * (hC - hR));
        let fT = Math.max(0, fluxT[i] * damp + pipeCoeff * (hC - hT));
        let fB = Math.max(0, fluxB[i] * damp + pipeCoeff * (hC - hB));

        const sumF = fL + fR + fT + fB;
        if (sumF > 1e-6) {
          const maxOut = (w * l2) / dt;
          if (sumF > maxOut) {
            const k = maxOut / sumF;
            fL *= k;
            fR *= k;
            fT *= k;
            fB *= k;
          }
        }
        fluxL[i] = fL;
        fluxR[i] = fR;
        fluxT[i] = fT;
        fluxB[i] = fB;
      }
    }

    // Pass 2: Integrate water depth & velocity field
    const invL2 = 1 / l2;
    const evap = this.evaporation;
    const foamDecay = Math.pow(0.45, dt);

    for (let gz = 1; gz < N - 1; gz++) {
      const row = gz * N;
      for (let gx = 1; gx < N - 1; gx++) {
        const i = row + gx;
        const inFlux = fluxR[i - 1] + fluxL[i + 1] + fluxB[i - N] + fluxT[i + N];
        const outFlux = fluxL[i] + fluxR[i] + fluxT[i] + fluxB[i];
        const wOld = water[i];
        let wNew = wOld + dt * (inFlux - outFlux) * invL2;
        if (wNew < 0.0004) {
          wNew = 0;
        } else {
          wNew = Math.min(MAX_WATER_DEPTH, wNew * (1 - evap));
        }
        water[i] = wNew;

        // Average velocity across cell
        const avgW = Math.max(0.08, 0.5 * (wOld + wNew));
        const qx = 0.5 * (fluxR[i - 1] - fluxL[i] + fluxR[i] - fluxL[i + 1]);
        const qz = 0.5 * (fluxB[i - N] - fluxT[i] + fluxB[i] - fluxT[i + N]);
        const vx = clamp(qx / (l * avgW), -8.0, 8.0);
        const vz = clamp(qz / (l * avgW), -8.0, 8.0);
        velX[i] = vx;
        velZ[i] = vz;

        // Dynamic foam from fast rapids & steep drops (keep calm rivers crystal clear!)
        const speed = Math.hypot(vx, vz);
        let f = foam[i] * Math.pow(0.28, dt);
        if (wNew > 0.02 && speed > 1.45) {
          f = Math.min(1.0, f + (speed - 1.45) * 0.22 * dt * 5.0);
        }
        foam[i] = f;
      }
    }
  }

  /**
   * Sim Mode B: Fast Cellular Gradient Flow
   * Ultra-lightweight 4-neighbor slope diffusion (no momentum buffers).
   */
  _stepCellular(dt) {
    const N = this.N;
    const terrain = this.terrain;
    const dam = this.dam;
    const water = this.water;
    const out = this.waterTmp;
    const velX = this.velX;
    const velZ = this.velZ;
    const foam = this.foam;

    out.set(water);
    const rate = clamp(dt * 7.2, 0.05, 0.23);
    const foamDecay = Math.pow(0.45, dt);

    for (let gz = 1; gz < N - 1; gz++) {
      const row = gz * N;
      for (let gx = 1; gx < N - 1; gx++) {
        const i = row + gx;
        const w = water[i];
        if (w < 0.001) {
          velX[i] = 0;
          velZ[i] = 0;
          foam[i] *= foamDecay;
          continue;
        }
        const hC = terrain[i] + dam[i] + w;
        const dL = Math.max(0, hC - (terrain[i - 1] + dam[i - 1] + water[i - 1]));
        const dR = Math.max(0, hC - (terrain[i + 1] + dam[i + 1] + water[i + 1]));
        const dT = Math.max(0, hC - (terrain[i - N] + dam[i - N] + water[i - N]));
        const dB = Math.max(0, hC - (terrain[i + N] + dam[i + N] + water[i + N]));

        const totalD = dL + dR + dT + dB;
        if (totalD > 1e-5) {
          const move = Math.min(w * 0.85, totalD * rate);
          const scale = move / totalD;
          const mL = dL * scale;
          const mR = dR * scale;
          const mT = dT * scale;
          const mB = dB * scale;
          out[i] -= move;
          out[i - 1] += mL;
          out[i + 1] += mR;
          out[i - N] += mT;
          out[i + N] += mB;
          velX[i] = clamp((mR - mL) / (dt * 0.45), -6, 6);
          velZ[i] = clamp((mB - mT) / (dt * 0.45), -6, 6);
        } else {
          velX[i] *= 0.85;
          velZ[i] *= 0.85;
        }
        const speed = Math.hypot(velX[i], velZ[i]);
        let f = foam[i] * foamDecay;
        if (speed > 0.9) f = Math.min(1.0, f + (speed - 0.9) * 0.18);
        foam[i] = f;
      }
    }

    for (let i = 0; i < this.count; i++) {
      water[i] = out[i] < 0.0005 ? 0 : Math.min(MAX_WATER_DEPTH, out[i] * (1 - this.evaporation));
    }
  }

  /** Keep the coastal ocean bay gently regulated at OCEAN_LEVEL and drain map edges */
  _applyOceanBoundary(dt) {
    const N = this.N;
    const relax = clamp(dt * 2.2, 0.02, 0.25);

    // Outer border: ocean edges relax toward oceanLevel, dry mountain edges drain softly
    for (let k = 0; k < N; k++) {
      const edges = [k, (N - 1) * N + k, k * N, k * N + (N - 1)];
      for (let e = 0; e < 4; e++) {
        const i = edges[e];
        const g = this.terrain[i] + this.dam[i];
        if (g < this.oceanLevel) {
          const target = this.oceanLevel - g;
          this.water[i] += (target - this.water[i]) * relax;
        } else {
          this.water[i] *= 0.82;
        }
      }
    }

    // Softly relax the deep SE ocean bay so continuous river inflow doesn't flood the whole map
    for (let gz = Math.floor(N * 0.72); gz < N - 1; gz++) {
      const row = gz * N;
      for (let gx = Math.floor(N * 0.45); gx < N - 1; gx++) {
        const i = row + gx;
        const g = this.terrain[i] + this.dam[i];
        if (g < this.oceanLevel - 0.35) {
          const target = this.oceanLevel - g;
          this.water[i] += (target - this.water[i]) * (relax * 0.22);
        }
      }
    }
  }

  /** Real-time hydraulic erosion & sediment transport (carves channels as water pours!) */
  _stepErosion(dt) {
    const N = this.N;
    const terrain = this.terrain;
    const dam = this.dam;
    const water = this.water;
    const velX = this.velX;
    const velZ = this.velZ;
    const sed = this.sediment;
    const sedTmp = this.sedimentTmp;

    const Kc = 0.28 * this.erosionRate; // sediment capacity constant
    const Ks = 0.16 * this.erosionRate; // dissolving rate
    const Kd = 0.22 * this.erosionRate; // deposition rate
    const inv2L = 1 / (2 * this.cellSize);

    let erodedThisStep = 0;

    for (let gz = 2; gz < N - 2; gz++) {
      const row = gz * N;
      for (let gx = 2; gx < N - 2; gx++) {
        const i = row + gx;
        const w = water[i];
        if (w < 0.02 || dam[i] > 0.1) continue; // dams resist gentle erosion until breached

        const speed = Math.hypot(velX[i], velZ[i]);
        if (speed < 0.22) continue;

        const dhx = (terrain[i + 1] - terrain[i - 1]) * inv2L;
        const dhz = (terrain[i + N] - terrain[i - N]) * inv2L;
        const slope = Math.max(0.06, Math.hypot(dhx, dhz));
        const capacity = Kc * slope * speed * Math.min(w, 0.9);
        const s = sed[i];

        if (capacity > s) {
          const erode = Math.min((capacity - s) * Ks * dt * 2.2, 0.015);
          const minAllowed = Math.max(MIN_TERRAIN_HEIGHT, this.initialTerrain[i] - 1.65);
          if (terrain[i] - erode > minAllowed) {
            terrain[i] -= erode;
            sed[i] = s + erode;
            erodedThisStep += erode;
          }
        } else {
          const deposit = Math.min((s - capacity) * Kd * dt * 2.2, s * 0.5);
          terrain[i] += deposit;
          sed[i] = s - deposit;
        }
      }
    }

    // Semi-Lagrangian sediment advection
    const invL = 1 / this.cellSize;
    for (let gz = 1; gz < N - 1; gz++) {
      const row = gz * N;
      for (let gx = 1; gx < N - 1; gx++) {
        const i = row + gx;
        const sx = clamp(gx - velX[i] * dt * invL, 1, N - 2.001);
        const sz = clamp(gz - velZ[i] * dt * invL, 1, N - 2.001);
        const x0 = Math.floor(sx);
        const z0 = Math.floor(sz);
        const tx = sx - x0;
        const tz = sz - z0;
        const a = sed[z0 * N + x0] * (1 - tx) + sed[z0 * N + x0 + 1] * tx;
        const b = sed[(z0 + 1) * N + x0] * (1 - tx) + sed[(z0 + 1) * N + x0 + 1] * tx;
        sedTmp[i] = a * (1 - tz) + b * tz;
      }
    }
    sed.set(sedTmp);

    if (erodedThisStep > 0.0005) {
      this.totalEroded += erodedThisStep;
      this.terrainDirty = true;
    }
  }

  _updateTelemetryAndEvents(dt) {
    const N = this.N;
    const terrain = this.terrain;
    const dam = this.dam;
    const water = this.water;
    const velX = this.velX;
    const velZ = this.velZ;
    const foam = this.foam;
    const wetness = this.wetness;

    let wetCells = 0;
    let vol = 0;
    let wfCells = 0;
    const wetDecay = Math.pow(0.88, dt);
    const inv2L = 1 / (2 * this.cellSize);
    const tick = Math.floor(this.simTime * 60);

    for (let gz = 1; gz < N - 1; gz++) {
      const row = gz * N;
      for (let gx = 1; gx < N - 1; gx++) {
        const i = row + gx;
        const w = water[i];
        if (w > 0.015) {
          wetCells++;
          vol += w;
          wetness[i] = 1.0;

          // Detect waterfall / steep cascade cells
          const gL = terrain[i - 1] + dam[i - 1];
          const gR = terrain[i + 1] + dam[i + 1];
          const gT = terrain[i - N] + dam[i - N];
          const gB = terrain[i + N] + dam[i + N];
          const slope = Math.hypot(gR - gL, gB - gT) * inv2L;
          const speed = Math.hypot(velX[i], velZ[i]);

          if (slope > 0.72 && (speed > 0.65 || w > 0.06)) {
            wfCells++;
            foam[i] = Math.min(1.0, foam[i] + 0.26 * dt * 5.0);
            // Emit waterfall spray & mist events sparsely
            if (((gx * 13 + gz * 29 + tick) % 19) === 0 && this.events.length < 48) {
              this.events.push({
                type: "waterfall",
                x: this.gridToWorldX(gx),
                y: terrain[i] + dam[i] + w,
                z: this.gridToWorldZ(gz),
                vx: velX[i] * 0.4,
                vz: velZ[i] * 0.4,
                intensity: clamp(slope * 0.8 + speed * 0.25, 0.5, 2.0),
              });
            }
          }
        } else {
          // Soil retains dark wetness near wet neighbors
          const nearWet =
            water[i - 1] > 0.02 ||
            water[i + 1] > 0.02 ||
            water[i - N] > 0.02 ||
            water[i + N] > 0.02;
          wetness[i] = nearWet ? Math.min(1.0, wetness[i] + dt * 2.5) : wetness[i] * wetDecay;
        }
      }
    }

    this.wetCellCount = wetCells;
    this.totalWaterVolume = vol * this.cellSize * this.cellSize;
    this.waterfallCellCount = wfCells;
  }
}
