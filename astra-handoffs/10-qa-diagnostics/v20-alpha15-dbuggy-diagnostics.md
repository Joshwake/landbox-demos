# DBuggy Diagnostics: Landbox v2.0 Performance & Brush Audit (Report-Only)

> **VERSION MISMATCH NOTICE:** ChatGPT Astra referenced **Alpha 15**, but the live URL `https://landbox-play.soleradish32.chatgpt.site/` is currently serving **`Landbox · Canyon Country · v2.0.0-alpha.12`** (`document.title`, `snapshotWorld().revision: 12`). All measurements and source references below are from live **v2.0.0-alpha.12**.

- **Live URL:** `https://landbox-play.soleradish32.chatgpt.site/`
- **Detected Version:** `v2.0.0-alpha.12` (`Landbox · Canyon Country · v2.0.0-alpha.12`)
- **Timestamp:** Saturday, Dec 19, 2026, 10:28–10:50 PM AKST (UTC-9)
- **Test Environment:** Headless Google Chrome (`/usr/bin/google-chrome`) via `playwright-core` with `--enable-precise-memory-info` and **SwiftShader software WebGL2** (`--use-angle=swiftshader`), 1280×800 desktop + 390×844 touch-emulated mobile.
- **Headless Caveat:** SwiftShader software WebGL has much lower absolute FPS than a real GPU; absolute FPS numbers are NOT real-GPU benchmarks. Relative frame-time ratios, main-thread JS `render()` / `apply()` blocking times, elevation math, JS heap growth, DOM/listener counts, and recovery/WebGL context-loss behavior are valid diagnostic evidence. **Physical iPhone/tablet, Safari, and real-GPU sign-off remain UNTESTED.**
- **Console / Page Errors:** `0` console errors, `0` uncaught page errors across all desktop and mobile runs.
- **Screenshots:** `/workspace/scratch/v20-alpha15-dbuggy-shots/` (13 PNGs: `01`–`13`)
- **Source Snapshot (read-only reference):** `/workspace/scratch/v20-alpha15-src/`

---

## Executive Summary

| # | Priority Area | Status | Key Measured Numbers | Top Severity |
|---|---|---|---|---|
| 1 | **Snow paint brush slowdown** | **Confirmed (conditional)** | Bare terrain: Snow `502.6ms` single / `935.1ms` sustained (on par with Grass/Rock/Sand/Autumn). Forested large brush (`size=80`, Turnagain Arm): Snow **`1696.3ms` avg** vs Grass `883.3ms` (**1.9× slower**; `apply=124ms` vs `70.8ms`, `render=28.7ms` vs `4.6ms`). | **P1** |
| 2 | **Plateau elevation inconsistency** | **Confirmed** | Single stroke is flat (`spread=0m`), **but** target formula snaps to `Math.round(h/150)*150 + 450m`: lowland `-23.5m → 450m`, repeat strokes stack `450 → 900 → 1350m`, and 1px slope offset across a `75m` boundary jumps target by `150m`. | **P1** |
| 3 | **Sustained painting & sculpting (30s)** | **Confirmed (high per-stroke stalls)** | Idle `16.7ms` (60 fps) → active sculpting `422–1001ms` avg (`1.0–2.4 fps`) with `2.5–4.5s` max spikes. No monotonic leak over 30s (713 dabs, heap `281–301 MB`); heaviest tools: `Erode` (`1001ms` avg), `Ridge` (`476ms` apply), `Forest` (`4483ms` max). | **P1** |
| 4 | **Mid-zoom vegetation transitions** | **Confirmed (severe hitch)** | Zooming Turnagain Arm `1600m → 800m` (`z15`) triggers synchronous `woodsTiles: 0 → 20` build inside a single `render()` call: **`4446.8ms` (4.45s) main-thread freeze** + sudden pop-in. | **P1** |
| 5 | **Memory usage (extended session)** | **Confirmed (elevated footprint)** | Baseline `124.2 MB` (43 tiles) → 8 strokes `297.0 MB` (145 tiles, `filterCache=28`) → 6 undos `311.8 MB` → **reload + recovery replay `410.5 MB`** (36 tiles). Risky for iOS Safari tab memory limits. | **P2** |
| 6 | **Save, recovery & WebGL context loss** | **PASS (all 3)** | Save/Open `.landbox` (`172.9 KB`, 8 strokes) round-trips cleanly. IndexedDB autosave (`recovery.js`) restores all 8 strokes on reload (fixed since alpha.11). `WEBGL_lose_context` pause/restore preserves edits & renders cleanly. | **Pass** |
| + | **Mobile 390×844 sanity check** | **Improved / 1 minor clip** | Alpha.11 `Twea` clipping is **FIXED** (`Tweak` fits at `x: 294–376px`). `Strata` extends past right edge (`359–412px`) in horizontal scroll bar with no scroll cue. 0 errors. | **Low** |

---

## Confirmed Reproduced Bugs (Prioritized)

### P1-1 — 4.45-Second Single-Frame Freeze on Mid-to-Close Zoom Vegetation Transition (Area 4)
- **Repro steps:**
  1. Load live v2.0.0-alpha.12 at 1280×800 and navigate to forested Turnagain Arm (`60.96, -149.45`).
  2. Step zoom from `span = 18000m` → `8000m` → `4500m` → `2800m` → `1600m` → `800m`.
- **Expected:** Smooth, progressive vegetation transition from canopy texture to 3D trees with bounded per-frame build cost (<16ms/frame budget).
- **Actual:** Crossing from `1600m` to `800m` (`z=15`) causes a **`4446.8ms` synchronous `render()` freeze** while 20 woodland tiles build all at once (`woodsTiles: 0 → 20`), causing visible pop-in and total UI lockup.
- **Measured Evidence:**
  - `18000m (z12)`: `renderMs = 1.1ms`, `woodsTiles = 0` (`07-zoom-far-18km.png`)
  - `8000m (z13)`: `renderMs = 4.1ms`, `woodsTiles = 0`
  - `4500m (z14)`: `renderMs = 35.7ms`, `woodsTiles = 0` (`08-zoom-mid-4.5km.png`)
  - `2800m (z15)`: `renderMs = 20.1ms`, `woodsTiles = 0` (`09-zoom-mid-2.8km.png`)
  - `1600m (z15)`: `renderMs = 6.4ms`, `woodsTiles = 0`
  - **`800m (z15)`: `renderMs = 4446.8ms`, `woodsTiles = 20`** (`10-zoom-close-800m.png`)
- **Suspected Root Cause:** `groves.js` / `woodland.js` builds all visible tiles' 3D instance buffers synchronously on the main thread during `render()` as soon as `span` crosses the 3D-tree threshold.
- **Minimal Fix Recommendation for Astra:** Time-slice woodland tile generation (e.g., max 1–2 tiles or ≤4ms per rAF frame) or offload per-tile placement math to a Web Worker, and fade newly built tiles in over ~200ms.

---

### P1-2 — Plateau Brush Stacks +450m Per Stroke & Snaps Unpredictably Across 150m Quantization Boundaries (Area 2)
- **Repro steps:**
  1. Select `Terraform → Plateau` (default `Terraces: off`, `Level`, `Strength: default`, `stepHeight = 150m`, `count = 3`).
  2. Drag a stroke across a lowland (`-23.5m`), then repeat two more strokes over the exact same spot.
  3. Drag a stroke on a hillside (`459.9m`) and a peak (`1118.9m`).
- **Expected:** Plateau locks cleanly to the clicked starting elevation (or an explicit, user-visible target elevation) so repeated strokes refine/extend the same flat bench without unexpectedly jumping hundreds of meters.
- **Actual:** Within a single stroke, the plateau is mathematically flat (`spread = 0.0m, maxErr = 0.0m`), **but** every stroke snaps `samples.h` to the nearest `150m` multiple and forces `+sign * 3 * 150m` (`+450m`):
  - `lowland-stroke1` (`startH = -23.5m`) → **`450m`** (`+473.5m` jump; `03-plateau-lowland.png`)
  - `lowland-repeat-stroke2` (`startH = 450m`) → **`900m`** (`+450m` stack)
  - `lowland-repeat-stroke3` (`startH = 900m`) → **`1350m`** (`+450m` stack; `05-plateau-repeat.png`)
  - `hillside-stroke1` (`startH = 459.9m`) → **`900m`** (`04-plateau-slope.png`)
  - `peak-stroke1` (`startH = 1118.9m`) → **`1500m`**
  - Starting 1px uphill across a `75m` half-step boundary (e.g. `524m` vs `526m`) flips `Math.round(h/150)` from `3` to `4`, causing a **150m target jump**.
- **Confirmed Code Root Cause (`studio.js:683-686`):**
  ```js
  if (tool === 'Plateau') {
    d.stair = power; d.count = stepCount(b.gain);
    d.target = stroke[0]?.target ?? (Math.round(samples.h / power) + sign * d.count) * power;
  }
  ```
  `power` comes from `stepHeight()` (tied to the separate `Strata` brush's `power = 150m`, unchanged by zoom).
- **Minimal Fix Recommendation for Astra:**
  1. Default Plateau (when `Terraces` is off) to lock directly to `samples.h` (or `samples.h + offset` with `0m` default / explicit "Match clicked height" mode) so repeated strokes extend the same plateau instead of stacking `+450m`.
  2. Only apply quantized `Math.round(h / step) * step` snapping when `Terraces` (or an explicit "Snap to Strata") toggle is enabled, and display the locked target elevation in the HUD/cursor tooltip.

---

### P1-3 — Severe Frame-Time Stalls During Painting & Sculpting, With 1.9× Snow Penalty on Forested Terrain (Areas 1 & 3)
- **Repro steps:**
  1. Measure idle rAF frame times at 1280×800 (`16.7ms` avg, 60 fps, 0 long tasks).
  2. Paint single and 3s sustained strokes across the same terrain patch with `Grass`, `Rock`, `Sand`, `Snow`, and `Autumn` (undoing between swatches).
  3. Navigate to forested Turnagain Arm, set `Paint.size = 80`, and run 3s sustained `Grass` vs `Snow` strokes.
  4. Run 30s continuous sculpting across `Heave`, `Ridge`, `Erode`, `River`, `Paint (Snow)`, and `Forest` (5s each).
- **Expected:** Interactive frame pacing during painting/sculpting without multi-second frame freezes, and consistent cost across paint swatches.
- **Actual:**
  - **Bare Canyon Country (1280×800):** All 5 paint swatches stall heavily under SwiftShader (`428–655ms` avg single stroke, `708–1850ms` avg sustained, `1.7–3.6s` max). Snow (`502.6ms` single / `935.1ms` sustained; `02-paint-snow.png`) is **not** uniquely slower on bare terrain because all swatches share `case 'Paint'` (`studio.js:343-353`).
  - **Forested Turnagain Arm (`size=80`):** **Snow was 1.9× slower than Grass** (`1696.3ms` avg / `2999.9ms` max vs `883.3ms` avg / `2799.9ms` max; `apply = 124.0ms` vs `70.8ms`, `render = 28.7ms` vs `4.6ms`).
  - **30s Sustained Sculpting (`06-sustained-sculpt.png`):** No progressive degradation over time (heap stayed `281–301 MB` across 713 dabs), but every tool caused multi-second stalls:
    - `[0–5s] Heave`: `780.9ms` avg (`1.3 fps`), `max = 2566.5ms`, `apply = 136ms`
    - `[5–10s] Ridge`: `651.3ms` avg (`1.5 fps`), `max = 2683.3ms`, `apply = 476ms` (heaviest CPU `apply`)
    - `[10–15s] Erode`: `1001.1ms` avg (`1.0 fps`), `max = 3616.4ms`, `apply = 288ms` (worst avg)
    - `[15–20s] River`: `710.4ms` avg (`1.4 fps`), `max = 3583.2ms`, `apply = 82ms`
    - `[20–25s] Paint (Snow)`: `755.6ms` avg (`1.3 fps`), `max = 2599.9ms`, `apply = 184ms`
    - `[25–30s] Forest`: `422.2ms` avg (`2.4 fps`), `max = 4483.1ms` (worst single spike), `apply = 124ms`
- **Suspected Root Cause:**
  1. `stageDab()` processes brush dabs and marks entire 256×256 tile textures dirty on every pointer move without dirty-rect sub-uploads (`gl.texSubImage2D` full-tile uploads + synchronous `apply()` across overlapping LOD tiles).
  2. In `case 'Paint'` (`studio.js:350`), painting sets `t.trees[p] = 1` and invalidates woodland/habitat layers; on forested tiles, this triggers expensive tree/scenery updates.
  3. `Erode` runs multi-ring hex-lattice diffusion in `surface.js` synchronously per dab.
- **Minimal Fix Recommendation for Astra:**
  1. Coalesce `pointermove` dabs to once per `requestAnimationFrame` and upload only the dirty bounding sub-rect of modified tiles (`texSubImage2D` on `[minX..maxX, minY..maxY]`).
  2. Defer woodland/grove rebuilds until `pointerup` (or throttle to 150–250ms) during Paint and Forest strokes instead of rebuilding mid-drag.
  3. Lower `Ridge` octave cost during live drag (preview octaves, refine on `pointerup`) or apply only to active display LOD during drag and propagate to coarse LODs on stroke end.

---

### P2-1 — Elevated JS/Typed-Array Memory Footprint & 410 MB Spike on Reload Recovery (Area 5)
- **Repro steps:**
  1. Load fresh page and sample `performance.memory` + CDP `Performance.getMetrics`.
  2. Perform 8 strokes (Heave, Erode, Smooth, Paint Snow), then 6 undos, then 6 redos.
  3. Reload page to trigger `recovery.js` IndexedDB session replay.
- **Expected:** Bounded memory growth that stabilizes after undo/reload, with `filterCache` and temporary DOM elements cleaned up.
- **Actual:**
  - Baseline (`43 tiles`): `usedJSHeapSize = 124.23 MB`, `989 DOM nodes`, `117 listeners`, `filterCache = 0`.
  - After 8 strokes (`145 tiles, hist = 8`): **`296.97 MB`**, `2286 nodes`, `628 listeners`, `filterCache = 28`.
  - After 6 undos (`hist = 2, future = 6`): **`311.79 MB`**, `2287 nodes`, `634 listeners`, `filterCache = 28`.
  - After 6 redos (`hist = 8`): `295.75 MB`, `1034 nodes`, `136 listeners`, `filterCache = 28`.
  - **After reload + recovery replay (`36 tiles, hist = 8`): `410.51 MB`** (`+286 MB` over baseline despite fewer loaded tiles!).
- **Suspected Root Cause:**
  1. `surface.js` `filterCache` retains entries across undo/redo/reload without aggressive LRU eviction.
  2. Replaying `historyLog` on load allocates temporary per-tile working arrays (`t.h`, `t.steps`, `t.painted`, `t.woods`, filter fields) before GC can reclaim them, pushing total heap past `400 MB`—a high risk for iOS Safari's ~350–500 MB tab crash threshold.
  3. Temporary burst of `+1300 DOM nodes` / `+510 listeners` during rapid strokes/undos (likely animated `.mote`/`.wave` DOM elements or full UI panel rebuilds on `selectTool`/`panel()`).
- **Minimal Fix Recommendation for Astra:** Cap `filterCache` with a strict LRU limit (e.g. 16 entries) and clear it on `openWorld()` / `newWorld()`; pool or reuse tile typed arrays during replay; cap/reuse burst mote DOM nodes instead of creating per-dab `<span>` elements.

---

### Low-1 — Mobile 390×844 Terraform Bar: `Strata` Clips Past Right Edge Without Scroll Cue
- **Repro steps:** Load live page at 390×844 with touch emulation and open `Terraform`.
- **Expected:** Either all visible buttons fit or an edge fade/chevron signals horizontal scroll.
- **Actual:** Alpha.11's clipped `Twea` button is **FIXED** (`Tweak` fits cleanly at `left: 294, right: 376`), but `Strata` clips off the right edge (`left: 359, right: 412`) with no visible scrollbar or fade cue (`13-mobile-390x844.png`).
- **Minimal Fix Recommendation:** Add a subtle right-edge gradient fade or scroll chevron on horizontally scrollable mobile tool strips.

---

## Verified Working (Area 6 Pass)
- **Save & Open `.landbox` Round-Trip:** Clicking Save downloaded `World-1797752993387.landbox` (`172,945 bytes`, `8` strokes). Clicking "Start fresh" cleared `historyLog` to `0` and exposed "Previous world" in the menu. Opening the saved file restored all `8` strokes cleanly with `0` errors.
- **Autosave / Reload Recovery (`recovery.js`):** **FIXED since alpha.11.** Reloading the page without manual save automatically recovered all `8` strokes from IndexedDB (`landbox.studio.recovery` v2) with `0` errors.
- **WebGL Context Loss & Restore (`render.js:514-525`):** Calling `WEBGL_lose_context.loseContext()` triggered `webglcontextlost`, showed toast `"Graphics paused. Keeping your world in memory…"`, and kept `historyLog.length = 8` (`11-webgl-lost.png`). Calling `restoreContext()` rebuilt shaders, textures, and scenery, showed `"Graphics restored"`, preserved all `8` edits, and rendered non-black terrain (`centerPixel: [225, 233, 243, 255]`, `12-webgl-restored.png`) with `0` console errors.

---

## UX & Architecture Suggestions (Non-Bugs)
1. **Version badge / build stamp:** Show the exact version string (e.g. `v2.0.0-alpha.12`) subtly in the More menu or About modal so testers and Josh immediately know whether a deploy actually landed (currently live is still `alpha.12` while Astra referenced `alpha.15`).
2. **Plateau HUD readout:** Display the locked target elevation (e.g. `Plateau: 450 m`) near the cursor or HUD when holding/dragging Plateau so elevation jumps are transparent.
3. **3D tree distance blend:** Add a smooth cross-fade band between `1600m` and `800m` once woodland tile generation is time-sliced, so canopies don't pop in all at once.

---

## UNTESTED / BLOCKED
- **Alpha 15 build itself:** **BLOCKED / UNTESTED** — live URL is still serving `v2.0.0-alpha.12`; once Alpha 15 deploys, re-run this suite against Alpha 15.
- **Physical iPhone / iPad / Android & Safari:** **UNTESTED** — no physical device available; headless Chromium touch emulation is not real iOS Safari testing (especially for iOS ~400 MB tab memory limits and touch gesture feel).
- **Real-GPU absolute FPS:** **UNTESTED** — headless Chromium uses SwiftShader software WebGL2.
- **Long-session 30+ stroke memory loop with Erode/Smooth:** **PARTIALLY TESTED** — the 32-stroke mixed loop timed out under SwiftShader; memory was verified across 8 mixed strokes + 6 undo/redo cycles + reload replay, and sustained sculpting was verified across 30s / 713 dabs.
- **Corrupted / legacy `.landbox` file error handling & multi-tab IndexedDB contention:** **UNTESTED** (out of time budget).
