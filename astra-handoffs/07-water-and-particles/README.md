# Astra Handoff Packet #7 — Water & Particles Research Sandbox

**Target:** Landbox v2.0 (Next Development Sprint — Water Rendering, Living Water, Hydrology/Erosion, Water Brushes, Particles)
**Live Demo:** https://joshwake.github.io/landbox-demos/landbox-water-particles-demo.html
**Frozen Export:** `/workspace/exports/landbox-water-particles-demo.html`

---

## 1. Packet Contents

| File | Role | Dependencies |
|---|---|---|
| `water-sim.js` | 96×96 heightfield hydrology (Sim A: Virtual-Pipe Shallow Water + Sim B: Fast Cellular Gradient Flow), real-time hydraulic erosion/deposition, 8 water brushes, persistent springs, automated Dam-Break demo | Zero |
| `particles-fish.js` | `SalmonSystem` (boids schooling, current riding, drain fleeing, underwater shadows, leaping breaches), `ParticleSystem` (spray, mist, splash, bubbles, rain, snow), `RippleSystem` | Zero |
| `water-renderer.js` | Pure WebGL2 stylized fantasy RPG diorama renderer with 3 selectable water shaders + real-time draggable Split-Screen Wipe | Zero (WebGL2) |
| `verify-water.mjs` | Automated Node test suite checking NaN/Inf stability, erosion carving, dam build/break surge, salmon breaches, rain water volume, and step timings | Node 20+ |

---

## 2. Side-by-Side Recommendations for ChatGPT Astra

### A. Water Rendering (Compare Live via Split-Screen Wipe)
| Approach | Visual Features | GPU Cost | Recommendation for Landbox v2.0 |
|---|---|---|---|
| **Mode A — Stylized RPG (Recommended)** | Beer-Lambert depth absorption (turquoise shallows -> deep sapphire), animated dual-wave underwater caustics on riverbed, balanced Fresnel sky reflection, flow-advected shoreline & waterfall foam, crisp underwater salmon/riverbed visibility | Medium (1 water pass + terrain caustics) | **Default for desktop & modern mobile.** Matches Landbox's stylized fantasy RPG aesthetic while keeping salmon and riverbed rocks clearly readable. |
| **Mode B — Fast Mobile** | Depth-based alpha tint, single cheap wave normal, simple directional specular, basic shoreline rim | Lowest | **Automatic low-power / battery-saver fallback** when FPS dips below 30 on older phones. |
| **Mode C — Optical Refractive** | Dual-wave normal refraction offset, strong Schlick Fresnel mirror reflection, deep indigo Beer-Lambert curve, bright dual-lobe sun glints | High | **Optional High / Cinematic preset** for desktop GPUs; more mirror-like at grazing angles. |

### B. Moving Water & Erosion Solver
| Solver | Strengths | Tradeoffs | Recommendation |
|---|---|---|---|
| **Sim A — Virtual-Pipe Shallow Water (Recommended)** | Preserves momentum, traveling waves, realistic dam-break floodwaves, waterfall cascades, velocity field drives both erosion and salmon currents | ~1–3 ms/step on 96×96 in JS (~0.2–0.5 ms if moved to WebGL2 ping-pong float textures for 256×256+) | **Default for Landbox v2.0.** Essential for the pour -> carve -> build dam -> break dam child-play loop. |
| **Sim B — Fast Cellular Gradient Flow** | Simple 4-neighbor height diffusion, zero flux buffers, minimal memory | No momentum or traveling floodwaves; softer dam breaks | **Low-end fallback** or coarse regional background drainage. |

### C. Living Water (Salmon) & Particles
- **Salmon:** Render underwater dark oval shadows onto the riverbed (`groundY + 0.04`) **before** the translucent water pass, and render instanced 3D low-poly salmon opaque (depth-tested) so they are visible through Beer-Lambert shallows and gleam above the surface during parabolic breaches.
- **Particles:** Pool typed arrays (`Float32Array`) up to 2,800 particles rendered as a single `gl.POINTS` draw call with procedural radial/streak fragment shading (no texture atlas needed). Couple Rain weather directly into `sim.rainIntensity` so rain visibly fills basins and spawns surface ripple rings.

---

## 3. Drop-In Integration Notes for Astra

```js
import { WaterSimulation } from "./water-sim.js";
import { SalmonSystem, ParticleSystem, RippleSystem } from "./particles-fish.js";
import { WaterRenderer, RENDER_MODE } from "./water-renderer.js";

const sim = new WaterSimulation(96);
const salmon = new SalmonSystem();
const particles = new ParticleSystem();
const ripples = new RippleSystem();
salmon.reset(sim);

const renderer = new WaterRenderer(canvas, sim);
renderer.renderModeLeft = RENDER_MODE.STYLIZED_RPG;

// Per-frame loop:
sim.step(dt);
particles.update(dt, sim, ripples);
salmon.update(dt, sim, particles, ripples);
ripples.update(dt);
renderer.render(salmon, particles, ripples);
```

### DBuggy Benchmark Hook (Live Demo)
The frozen HTML exposes `window.__LANDBOX_WATER_BENCH__`:
- `getMetrics()` — returns live `fps, frameMs, simMs, renderMs, wetCells, waterfallCells, totalEroded, salmonCount, salmonBreaches, activeParticles, activeRipples, renderModeLeft, renderModeRight, splitEnabled, simMode, weather`
- `setRenderMode(left, right, splitEnabled, splitX)`, `setSimMode("pipe"|"cellular")`, `setWeather("clear"|"rain"|"snow")`
- `applyBrushAt(tool, wx, wz, steps)`, `startDamBreakDemo()`, `resetMap()`, `setCamera(yaw, pitch, dist, target)`

---

## 4. Verification
Run the Node physics/fish/particle verification suite:
```bash
node /workspace/projects/astra-handoffs/07-water-and-particles/verify-water.mjs
```