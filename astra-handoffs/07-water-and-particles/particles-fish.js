/**
 * Landbox v2.0 — Living Water (Salmon Schools) & Particle System Module
 * Astra Handoff Packet #7 (07-water-and-particles)
 *
 * Zero-dependency ES module implementing:
 *  - SalmonSystem: boids schooling, current riding, dam-break surging, shallow
 *    avoidance/drain fleeing, underwater shadows, wake ripples, and leaping breaches
 *  - ParticleSystem: waterfall foam/spray, plunge-pool mist, splashes, underwater
 *    bubbles, rain (adds real water + ripples), and snow
 *  - RippleSystem: expanding concentric surface rings
 */

export const PARTICLE_TYPE = {
  SPRAY: 0,
  MIST: 1,
  SPLASH: 2,
  BUBBLE: 3,
  RAIN: 4,
  SNOW: 5,
};

export const MAX_SALMON = 160;
export const MAX_PARTICLES = 2800;
export const MAX_RIPPLES = 160;

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

export class RippleSystem {
  constructor(maxRipples = MAX_RIPPLES) {
    this.max = maxRipples;
    this.active = new Uint8Array(maxRipples);
    this.x = new Float32Array(maxRipples);
    this.y = new Float32Array(maxRipples);
    this.z = new Float32Array(maxRipples);
    this.age = new Float32Array(maxRipples);
    this.life = new Float32Array(maxRipples);
    this.maxRadius = new Float32Array(maxRipples);
    this.cursor = 0;
    this.activeCount = 0;
  }

  clear() {
    this.active.fill(0);
    this.activeCount = 0;
  }

  spawn(x, y, z, maxRadius = 1.2, life = 1.15) {
    const i = this.cursor;
    this.cursor = (this.cursor + 1) % this.max;
    this.active[i] = 1;
    this.x[i] = x;
    this.y[i] = y;
    this.z[i] = z;
    this.age[i] = 0;
    this.life[i] = life;
    this.maxRadius[i] = maxRadius;
  }

  update(dt) {
    let count = 0;
    for (let i = 0; i < this.max; i++) {
      if (!this.active[i]) continue;
      this.age[i] += dt;
      if (this.age[i] >= this.life[i]) {
        this.active[i] = 0;
      } else {
        count++;
      }
    }
    this.activeCount = count;
  }
}

export class ParticleSystem {
  constructor(maxParticles = MAX_PARTICLES) {
    this.max = maxParticles;
    this.active = new Uint8Array(maxParticles);
    this.type = new Uint8Array(maxParticles);
    this.x = new Float32Array(maxParticles);
    this.y = new Float32Array(maxParticles);
    this.z = new Float32Array(maxParticles);
    this.vx = new Float32Array(maxParticles);
    this.vy = new Float32Array(maxParticles);
    this.vz = new Float32Array(maxParticles);
    this.age = new Float32Array(maxParticles);
    this.life = new Float32Array(maxParticles);
    this.size = new Float32Array(maxParticles);
    this.cursor = 0;
    this.activeCount = 0;
    this.weather = "clear"; // "clear" | "rain" | "snow"
    this._rng = 1337;
  }

  rand() {
    let x = this._rng;
    x ^= x << 13;
    x ^= x >>> 17;
    x ^= x << 5;
    this._rng = x >>> 0;
    return this._rng / 4294967295;
  }

  clear() {
    this.active.fill(0);
    this.activeCount = 0;
  }

  spawn(type, x, y, z, vx, vy, vz, size, life) {
    const i = this.cursor;
    this.cursor = (this.cursor + 1) % this.max;
    this.active[i] = 1;
    this.type[i] = type;
    this.x[i] = x;
    this.y[i] = y;
    this.z[i] = z;
    this.vx[i] = vx;
    this.vy[i] = vy;
    this.vz[i] = vz;
    this.age[i] = 0;
    this.life[i] = life;
    this.size[i] = size;
  }

  spawnSplashBurst(x, y, z, count = 10, power = 1.0) {
    for (let k = 0; k < count; k++) {
      const a = this.rand() * Math.PI * 2;
      const spd = (0.45 + this.rand() * 1.45) * power;
      this.spawn(
        PARTICLE_TYPE.SPLASH,
        x + (this.rand() - 0.5) * 0.25,
        y + 0.06,
        z + (this.rand() - 0.5) * 0.25,
        Math.cos(a) * spd,
        (1.4 + this.rand() * 2.1) * power,
        Math.sin(a) * spd,
        0.16 + this.rand() * 0.14,
        0.55 + this.rand() * 0.45
      );
    }
  }

  spawnWaterfallBurst(x, y, z, vx, vz, intensity = 1.0) {
    // Crisp foam spray droplets
    for (let k = 0; k < 2; k++) {
      this.spawn(
        PARTICLE_TYPE.SPRAY,
        x + (this.rand() - 0.5) * 0.45,
        y + this.rand() * 0.2,
        z + (this.rand() - 0.5) * 0.45,
        vx + (this.rand() - 0.5) * 1.1,
        0.65 + this.rand() * 1.3 * intensity,
        vz + (this.rand() - 0.5) * 1.1,
        0.22 + this.rand() * 0.22,
        0.55 + this.rand() * 0.5
      );
    }
    // Soft rising mist puff
    if (this.rand() < 0.65) {
      this.spawn(
        PARTICLE_TYPE.MIST,
        x + (this.rand() - 0.5) * 0.7,
        y + 0.15,
        z + (this.rand() - 0.5) * 0.7,
        (this.rand() - 0.5) * 0.45,
        0.55 + this.rand() * 0.65,
        (this.rand() - 0.5) * 0.45,
        0.85 + this.rand() * 0.9,
        1.15 + this.rand() * 0.95
      );
    }
  }

  spawnBubble(x, y, z) {
    this.spawn(
      PARTICLE_TYPE.BUBBLE,
      x + (this.rand() - 0.5) * 0.3,
      y,
      z + (this.rand() - 0.5) * 0.3,
      (this.rand() - 0.5) * 0.2,
      0.45 + this.rand() * 0.55,
      (this.rand() - 0.5) * 0.2,
      0.11 + this.rand() * 0.08,
      0.7 + this.rand() * 0.6
    );
  }

  /** Consume simulation events + weather precipitation and integrate particles */
  update(dt, sim, ripples) {
    // 1. Consume sim events (waterfalls, pours, dam breaks, spring bubbles)
    for (let e = 0; e < sim.events.length; e++) {
      const ev = sim.events[e];
      if (ev.type === "waterfall") {
        this.spawnWaterfallBurst(ev.x, ev.y, ev.z, ev.vx || 0, ev.vz || 0, ev.intensity);
        if (this.rand() < 0.35) this.spawnBubble(ev.x, ev.y - 0.2, ev.z);
      } else if (ev.type === "pour") {
        this.spawnSplashBurst(ev.x, ev.y, ev.z, 3, 0.75 * ev.intensity);
        if (ripples && this.rand() < 0.45) {
          ripples.spawn(ev.x, ev.y + 0.03, ev.z, 1.35, 0.95);
        }
      } else if (ev.type === "dambreak") {
        this.spawnSplashBurst(ev.x, ev.y, ev.z, 12, 1.35 * ev.intensity);
        this.spawnWaterfallBurst(ev.x, ev.y, ev.z, 0.4, 2.2, 1.6);
        if (ripples) ripples.spawn(ev.x, ev.y + 0.04, ev.z, 2.5, 1.3);
      } else if (ev.type === "splash") {
        this.spawnSplashBurst(ev.x, ev.y, ev.z, 6, 0.9);
      } else if (ev.type === "bubble") {
        this.spawnBubble(ev.x, ev.y - 0.15, ev.z);
      }
    }

    // 2. Weather precipitation spawning
    const halfW = sim.worldSize * 0.48;
    if (this.weather === "rain") {
      const count = Math.max(8, Math.floor(dt * 420));
      for (let k = 0; k < count; k++) {
        const rx = (this.rand() * 2 - 1) * halfW;
        const rz = (this.rand() * 2 - 1) * halfW;
        this.spawn(
          PARTICLE_TYPE.RAIN,
          rx,
          15.5 + this.rand() * 6.0,
          rz,
          -1.4,
          -18.5 - this.rand() * 4.0,
          0.9,
          0.22,
          1.35
        );
      }
    } else if (this.weather === "snow") {
      const count = Math.max(4, Math.floor(dt * 190));
      for (let k = 0; k < count; k++) {
        const rx = (this.rand() * 2 - 1) * halfW;
        const rz = (this.rand() * 2 - 1) * halfW;
        this.spawn(
          PARTICLE_TYPE.SNOW,
          rx,
          14.5 + this.rand() * 6.5,
          rz,
          (this.rand() - 0.5) * 1.1,
          -2.1 - this.rand() * 1.1,
          (this.rand() - 0.5) * 1.1,
          0.22 + this.rand() * 0.16,
          7.5
        );
      }
    }

    // 3. Integrate active particles
    let count = 0;
    const t = sim.simTime;
    for (let i = 0; i < this.max; i++) {
      if (!this.active[i]) continue;
      this.age[i] += dt;
      if (this.age[i] >= this.life[i]) {
        this.active[i] = 0;
        continue;
      }

      const tp = this.type[i];
      if (tp === PARTICLE_TYPE.SPLASH || tp === PARTICLE_TYPE.SPRAY) {
        this.vy[i] -= 8.8 * dt;
        this.vx[i] *= 0.99;
        this.vz[i] *= 0.99;
      } else if (tp === PARTICLE_TYPE.MIST) {
        this.vy[i] += 0.25 * dt;
        this.vx[i] *= 0.97;
        this.vz[i] *= 0.97;
        this.size[i] += dt * 0.55;
      } else if (tp === PARTICLE_TYPE.BUBBLE) {
        this.vx[i] += Math.sin(t * 7 + i) * 0.35 * dt;
        this.vz[i] += Math.cos(t * 6 + i) * 0.35 * dt;
      } else if (tp === PARTICLE_TYPE.SNOW) {
        this.vx[i] = Math.sin(t * 1.6 + i * 0.7) * 0.95;
        this.vz[i] = Math.cos(t * 1.3 + i * 0.5) * 0.75;
      }

      this.x[i] += this.vx[i] * dt;
      this.y[i] += this.vy[i] * dt;
      this.z[i] += this.vz[i] * dt;

      // Ground/water impact check for rain, snow, bubbles, splashes
      if (tp === PARTICLE_TYPE.RAIN || tp === PARTICLE_TYPE.SNOW || tp === PARTICLE_TYPE.BUBBLE) {
        const s = sim.sampleAtWorld(this.x[i], this.z[i]);
        if (tp === PARTICLE_TYPE.BUBBLE) {
          if (this.y[i] >= s.surfaceH - 0.02) {
            this.active[i] = 0;
            continue;
          }
        } else if (this.y[i] <= s.surfaceH) {
          if (tp === PARTICLE_TYPE.RAIN && s.waterD > 0.04 && ripples && this.rand() < 0.22) {
            ripples.spawn(this.x[i], s.surfaceH + 0.02, this.z[i], 0.85, 0.75);
          }
          this.active[i] = 0;
          continue;
        }
      } else if (tp === PARTICLE_TYPE.SPLASH || tp === PARTICLE_TYPE.SPRAY) {
        if (this.y[i] < -2.5) {
          this.active[i] = 0;
          continue;
        }
      }

      count++;
    }
    this.activeCount = count;
  }
}

export class SalmonSystem {
  constructor(maxSalmon = MAX_SALMON) {
    this.max = maxSalmon;
    this.fish = [];
    this._rng = 4242;
    this.breachCount = 0;
  }

  rand() {
    let x = this._rng;
    x ^= x << 13;
    x ^= x >>> 17;
    x ^= x << 5;
    this._rng = x >>> 0;
    return this._rng / 4294967295;
  }

  reset(sim) {
    this.fish = [];
    this.breachCount = 0;
    // Populate initial vibrant schools across the crystal lake, plunge pool, and coastal bay
    this.spawnSchool(sim, 1.2, 6.2, 16);   // Alpine lake school
    this.spawnSchool(sim, 7.2, 17.2, 18);  // Coastal ocean bay school
    this.spawnSchool(sim, -5.2, -6.8, 6);  // Plunge pool salmon
    this.spawnSchool(sim, 4.2, 13.8, 8);   // Estuary salmon
  }

  /** Drop a new school of salmon at world (wx, wz) */
  spawnSchool(sim, wx, wz, count = 10) {
    let added = 0;
    for (let k = 0; k < count; k++) {
      if (this.fish.length >= this.max) {
        this.fish.shift();
      }
      const angle = this.rand() * Math.PI * 2;
      const rad = this.rand() * 2.1;
      const x = clamp(wx + Math.cos(angle) * rad, -sim.worldSize * 0.45, sim.worldSize * 0.45);
      const z = clamp(wz + Math.sin(angle) * rad, -sim.worldSize * 0.45, sim.worldSize * 0.45);
      const s = sim.sampleAtWorld(x, z);
      const h = this.rand() * Math.PI * 2;
      this.fish.push({
        x,
        y: s.groundH + Math.max(0.08, s.waterD * 0.45),
        z,
        vx: Math.cos(h) * 1.1,
        vz: Math.sin(h) * 1.1,
        heading: h,
        pitch: 0,
        size: 0.42 + this.rand() * 0.24,
        phase: this.rand() * Math.PI * 2,
        variant: this.rand() < 0.72 ? 0 : 1, // 0 = crimson sockeye, 1 = silver-teal salmon
        state: "swim", // "swim" | "leap"
        leapVy: 0,
        leapCooldown: 1.5 + this.rand() * 7.5,
        wakeTimer: this.rand() * 0.8,
        groundY: s.groundH,
        waterD: s.waterD,
      });
      added++;
    }
    return added;
  }

  update(dt, sim, particles, ripples) {
    const fish = this.fish;
    const n = fish.length;
    const halfBound = sim.worldSize * 0.47;

    for (let i = 0; i < n; i++) {
      const f = fish[i];
      f.phase += dt * (f.state === "leap" ? 16.0 : 9.5);
      f.leapCooldown -= dt;
      f.wakeTimer -= dt;

      const s = sim.sampleAtWorld(f.x, f.z);
      f.groundY = s.groundH;
      f.waterD = s.waterD;

      if (f.state === "leap") {
        // Parabolic airborne breach arc!
        f.leapVy -= 9.2 * dt;
        f.x = clamp(f.x + f.vx * dt, -halfBound, halfBound);
        f.z = clamp(f.z + f.vz * dt, -halfBound, halfBound);
        f.y += f.leapVy * dt;
        const horizSpd = Math.max(0.5, Math.hypot(f.vx, f.vz));
        f.pitch = clamp(Math.atan2(f.leapVy, horizSpd), -0.95, 0.95);

        const sNow = sim.sampleAtWorld(f.x, f.z);
        if (f.leapVy < 0 && f.y <= sNow.surfaceH + 0.04) {
          // Splashdown!
          f.state = "swim";
          f.pitch = 0;
          f.y = Math.max(sNow.groundH + 0.08, sNow.surfaceH - 0.14);
          if (particles) particles.spawnSplashBurst(f.x, sNow.surfaceH, f.z, 7, 0.85);
          if (ripples) ripples.spawn(f.x, sNow.surfaceH + 0.03, f.z, 1.45, 1.05);
        }
        continue;
      }

      // --- Swimming state: Boids + Hydrology + Shallow/Drain Fleeing ---
      let sepX = 0, sepZ = 0;
      let aliX = 0, aliZ = 0;
      let cohX = 0, cohZ = 0;
      let neighbors = 0;

      for (let j = 0; j < n; j++) {
        if (i === j) continue;
        const o = fish[j];
        if (o.state === "leap") continue;
        const dx = f.x - o.x;
        const dz = f.z - o.z;
        const d2 = dx * dx + dz * dz;
        if (d2 < 9.0 && d2 > 1e-5) {
          neighbors++;
          aliX += o.vx;
          aliZ += o.vz;
          cohX += o.x;
          cohZ += o.z;
          if (d2 < 1.35) {
            const invD = 1 / Math.sqrt(d2);
            sepX += dx * invD * (1.2 - Math.sqrt(d2));
            sepZ += dz * invD * (1.2 - Math.sqrt(d2));
          }
        }
      }

      let steerX = 0;
      let steerZ = 0;
      if (neighbors > 0) {
        steerX += sepX * 3.2;
        steerZ += sepZ * 3.2;
        steerX += (aliX / neighbors - f.vx) * 0.9;
        steerZ += (aliZ / neighbors - f.vz) * 0.9;
        steerX += (cohX / neighbors - f.x) * 0.45;
        steerZ += (cohZ / neighbors - f.z) * 0.45;
      }

      // Gentle exploratory wander
      const wanderA = f.heading + Math.sin(sim.simTime * 1.4 + i * 2.1) * 0.7;
      steerX += Math.cos(wanderA) * 0.85;
      steerZ += Math.sin(wanderA) * 0.85;

      // Sample 4 probes around the fish to seek deeper water & avoid shallow banks/dams
      const probeDist = 1.15;
      const pL = sim.sampleAtWorld(f.x - probeDist, f.z).waterD;
      const pR = sim.sampleAtWorld(f.x + probeDist, f.z).waterD;
      const pT = sim.sampleAtWorld(f.x, f.z - probeDist).waterD;
      const pB = sim.sampleAtWorld(f.x, f.z + probeDist).waterD;

      const gradX = pR - pL;
      const gradZ = pB - pT;

      if (s.waterD < 0.24) {
        // Shallow or draining: urgently flee toward deepest water!
        steerX += gradX * 14.0;
        steerZ += gradZ * 14.0;
        // Also gently bias toward the ocean bay if stranded on dry land
        if (s.waterD < 0.04 && Math.hypot(gradX, gradZ) < 0.02) {
          steerX += (6.0 - f.x) * 0.45;
          steerZ += (16.5 - f.z) * 0.45;
        }
      } else {
        // Subtle preference for comfortable deeper channels
        steerX += gradX * 1.4;
        steerZ += gradZ * 1.4;
      }

      // Keep inside diorama bounds
      if (f.x < -halfBound + 2.5) steerX += 3.5;
      if (f.x > halfBound - 2.5) steerX -= 3.5;
      if (f.z < -halfBound + 2.5) steerZ += 3.5;
      if (f.z > halfBound - 2.5) steerZ -= 3.5;

      // Integrate velocity + ride water currents (dam-break surge carries salmon downstream!)
      const currentSpd = Math.hypot(s.vx, s.vz);
      f.vx += steerX * dt * 2.4;
      f.vz += steerZ * dt * 2.4;

      // Blend with river/flood current
      const currentInfluence = clamp(currentSpd * 0.55, 0.12, 0.85);
      f.vx = f.vx * (1 - currentInfluence * dt * 3.0) + s.vx * (currentInfluence * dt * 3.6);
      f.vz = f.vz * (1 - currentInfluence * dt * 3.0) + s.vz * (currentInfluence * dt * 3.6);

      // Clamp swimming speed (faster when surging in a dam-break flood!)
      const maxSpd = 2.1 + currentSpd * 0.95;
      const spd = Math.hypot(f.vx, f.vz);
      if (spd > maxSpd) {
        f.vx = (f.vx / spd) * maxSpd;
        f.vz = (f.vz / spd) * maxSpd;
      } else if (spd < 0.55 && s.waterD > 0.1) {
        const boost = 0.7 / Math.max(0.05, spd);
        f.vx *= boost;
        f.vz *= boost;
      }

      f.x = clamp(f.x + f.vx * dt, -halfBound, halfBound);
      f.z = clamp(f.z + f.vz * dt, -halfBound, halfBound);

      const sAfter = sim.sampleAtWorld(f.x, f.z);
      f.groundY = sAfter.groundH;
      f.waterD = sAfter.waterD;
      const targetY =
        sAfter.waterD > 0.08
          ? sAfter.groundH + clamp(sAfter.waterD * 0.52, 0.09, sAfter.waterD - 0.12)
          : sAfter.groundH + 0.07;
      f.y += (targetY - f.y) * Math.min(1, dt * 8.0);
      f.heading = Math.atan2(f.vz, f.vx);
      f.pitch *= 0.85;

      // Subtle wake ripple & occasional underwater bubble while swimming
      if (f.wakeTimer <= 0 && sAfter.waterD > 0.15) {
        f.wakeTimer = 0.75 + this.rand() * 0.9;
        if (ripples && this.rand() < 0.45) {
          ripples.spawn(f.x, sAfter.surfaceH + 0.02, f.z, 0.65, 0.7);
        }
        if (particles && this.rand() < 0.25) {
          particles.spawnBubble(f.x, f.y, f.z);
        }
      }

      // Periodic Leaping Surface Breach!
      if (f.leapCooldown <= 0 && sAfter.waterD > 0.26) {
        f.state = "leap";
        f.leapVy = 2.6 + this.rand() * 1.15;
        f.leapCooldown = 4.5 + this.rand() * 8.5;
        f.y = sAfter.surfaceH + 0.05;
        this.breachCount++;
        if (particles) particles.spawnSplashBurst(f.x, sAfter.surfaceH, f.z, 6, 0.75);
        if (ripples) ripples.spawn(f.x, sAfter.surfaceH + 0.03, f.z, 1.35, 1.0);
      }
    }
  }
}
