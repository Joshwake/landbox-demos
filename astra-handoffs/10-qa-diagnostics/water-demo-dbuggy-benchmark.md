# Landbox Water & Particle Sandbox Demo — DBuggy Benchmark & QA (report-only)

- **Date:** Sat Dec 19, 2026, 22:54–23:10 AKST
- **Frozen local file:** `/workspace/exports/landbox-water-particles-demo.html` (mode 444)
  - sha256 before: `f2081d703407fc2ae8364af3f54ff42a693cce7a2dc4c824d9284825694d7ee1` ✅ matches expected
  - sha256 after: `f2081d703407fc2ae8364af3f54ff42a693cce7a2dc4c824d9284825694d7ee1` ✅ unchanged
- **Live URL:** `https://joshwake.github.io/landbox-demos/landbox-water-particles-demo.html` — HTTP 200, sha256 identical to frozen file ✅ (checked at start and at 23:08 AKST)
- **Environment:** headless Google Chrome via Puppeteer, `--enable-precise-memory-info`, 1280×800 desktop and 390×844 touch emulation (iPhone UA, DPR 2).
- ⚠️ **SwiftShader caveat:** headless Chrome rendered with SwiftShader software WebGL2. The box was also heavily loaded during the run (load average ≈ 82, other Chrome GPU processes and a python3 process each near 70–96% CPU). **Absolute FPS and frame ms are NOT a real-GPU benchmark.** Sim ms, render-submit ms, relative comparisons, memory, functional checks and layout checks are valid diagnostic evidence.
- **Bench hook:** `window.__LANDBOX_WATER_BENCH__` exposes getMetrics, setRenderMode, setSimMode, setWeather, setBrush, applyBrushAt, startDamBreakDemo, resetMap, setCamera — all used. Note: hook `fps`/`frameMs` are smoothed and `fps` starts at 60 and decays slowly, so the HUD FPS often disagrees with FRAME ms (e.g. HUD "FPS 95" next to "FRAME 378 ms"). Measured FPS below is counted from actual requestAnimationFrame intervals.
- Screenshots: `/workspace/scratch/water-demo-dbuggy-shots/`

## 1. Water render modes (desktop 1280×800, ~5–6 s each)

| Mode | Measured FPS | Avg frame ms | Sim ms (hook) | Render-submit ms (hook) | Visual |
|---|---|---|---|---|---|
| A · Stylized RPG | 0.6–1.6 | 618–1578 | 1.1–2.0 | 3.9–5.2 | ✅ renders, `mode-A_RPG.png` |
| B · Fast Mobile | 1.4–2.4 | 421–706 | 0.9 | 1.6–2.1 | ✅ renders, `mode-B_Mobile.png` |
| C · Optical Refract | 1.6–1.9 | 536–638 | 0.9 | 1.5–1.8 | ✅ renders, `mode-C_Optical.png` |
| Split compare (A \| B) | 1.0–1.4 | 733–989 | 0.9 | 2.6–4.1 | ✅ divider + handle work, `split-compare.png` |

- All 3 modes switch correctly via hook and render distinct looks; no NaN metrics; 0 console errors.
- Sim (~1 ms) and render-submit (~2–5 ms) are cheap; the 400–1500 ms frame time is SwiftShader raster + box CPU contention, not sim cost.
- Mode ranking by FPS is **not reliable** here (too few frames, heavy contention). B was fastest in run 2, but not conclusive.

## 2. Flow & erosion: Virtual-Pipe vs Cellular

Method: reset, pour at the peak and lake with `applyBrushAt` for 240 fixed 0.032 s sim steps (deterministic), erosion on and off.

| Sim | Erosion | Wall ms for 240 steps | Wet cells end | Total eroded end | NaN / runaway |
|---|---|---|---|---|---|
| Virtual-Pipe | on | 456 | 3476 | 182.1 (smooth rise 3.0 → 181.0) | none |
| Virtual-Pipe | off | 387 | 3559 | 0 | none |
| Cellular | on | 263 | 3851 | 197.5 (smooth rise 1.5 → 197.5) | none |
| Cellular | off | 153 | 4001 | 0 | none |

Live afterwards: sim ms ≈ 0.8–1.1 for both; no non-finite metric values in any sample.

- ✅ Erosion toggle works: eroded total stays exactly 0 when off, rises steadily when on.
- Cellular is faster per step in this run (~1.7× with erosion, ~2.5× without), consistent with "Fast Cellular".
- Visual: both flooded the valley heavily after the pour; Cellular spread water more widely up the slopes (`flow-pipe-erosion.png`, `flow-cellular-erosion.png`). No visible NaN holes or spikes.
- ⚠️ Screenshot caveat: `flow-pipe-erosion.png` shows "MODE C" in the panel although the left mode was set to A; mode state may not have been what was intended for that shot. Doesn't affect the sim numbers.

## 3. 1-click Dam-Break Demo

- ✅ UI button `#btnDamDemo` starts the sequence; banner shows phases. Desktop reached **1/4 Pouring** and **2/4 Building Stone Dam** (`dambreak-1_4.png`, `dambreak-2_4.png`); lake visibly filled.
- Desktop sim/frame during demo: sim 0.9–2.35 ms, render-submit 1.2–1.9 ms, frame 417–975 ms (SwiftShader/load).
- Peak particles during demo ≈ 1517; breaches counter rose to 6.
- **3/4 and 4/4 were not captured on desktop within 46 s.** Cause: sim dt is clamped to 0.04 s per frame (`const dt = clamp(rawDt, 0.004, 0.04)`), so at ~1–2 fps the demo runs ~15–25× slower than real time. A later screenshot (after the context-loss test) showed the banner at "4/4 Floodwave Reaching Ocean Bay!", so the sequence does progress to the end, but the break/floodwave visuals were not captured → **phases 3–4 visual check UNTESTED**.
- Mobile: Dam-Break tap worked; reached 1/4 and then 2/4 by the end of the ~75 s window (`mobile-dambreak-1_4.png`, `mobile-dambreak-2_4.png`). Phases 3-4 not reached.

## 4. Salmon & particles

| State | Salmon | Breaches | Particles | Sim ms | Render-submit ms |
|---|---|---|---|---|---|
| Default scene | 48 | 0 | ~130–240 | ~1.0 | 1.4 |
| After Fish brush spawns | 64 | 0 | 346 → 729 | 0.9–0.95 | 1.3–4.9 |
| Rain | 64 | 0 | 1071 | 2.06 | 4.5 |
| Snow | 64 | 6 | 1166 | 1.48 | 5.0 |
| Clear (after) | 64 | 13 | 1019 | 1.24 | 4.8 |
| Flow tests / sustained | 48 | up to 66 | up to ~2600 | — | — |

- ✅ School visible in the river mouth (`salmon-school.png`, default shots); Fish brush raises count 48 → 64.
- ✅ Breaching happens: breach counter climbs over time (desktop and mobile). Individual leap frames not captured.
- ✅ Rain/snow toggles raise particle counts (`weather-rain.png`, `weather-snow.png`). Rain adds ~1 ms sim.
- Rain screenshot shows contour-like line patterns on the slopes; not judged (could be intended rain/wet shading).

## 5. Memory & stability (JS heap after GC, performance.memory)

| Point | JS heap MB |
|---|---|
| Baseline | 2.83 |
| Mode A / B / C | 2.96 / 2.98 / 3.05 |
| Before Dam-Break | 3.14 |
| After Dam-Break | 3.29 |
| Sustained start | 3.28 |
| Sustained end (~32 s, incl. 2nd Dam-Break, mode C, Cellular, rain) | 3.30 |

- ✅ No meaningful heap growth over the sustained run (3.28 → 3.30 MB). Session length was short (~3 min total per page), not a long soak.
- ✅ Console errors/warnings and page errors: **0** on desktop runs.
- Live URL (mobile run): 1 console error, 404 Failed to load resource. The file has no favicon link, and both /favicon.ico and /landbox-demos/favicon.ico return 404, so this is almost certainly the browser's automatic favicon request, not the demo. Cosmetic at most.

### WebGL context loss
- Forced loss via `WEBGL_lose_context`: context lost = true; after `restoreContext()`, `isContextLost()` was **still true** 3 s later, and the canvas stayed blank (`after-context-restore.png`). HUD and sim kept updating (FPS counter running, phase 4 banner).
- No `webglcontextlost` / `webglcontextrestored` handler found in the file (grep: 0 matches).
- Caveat: synthetic loss through the extension may not restore the same way a real browser/GPU context loss does. Needs a check on real hardware.

## 6. Mobile 390×844 touch-emulated layout (live URL)

- ✅ Page width fits: scrollWidth 390 = viewport 390; canvas 390×844; no horizontal page overflow.
- ✅ Controls drawer opens via ⚙ tap; render-mode taps A/B/C and flow taps Cellular/Pipe all registered (hook confirmed mode/sim changes). Dam-Break tap worked.
- 🔴 Bottom tool dock: Spring, Dam, Break, Fish sit off-screen to the right (Spring starts at x=363, Fish ends at x=626). The dock is `overflow-x: auto` with the scrollbar hidden, so they are reachable only by swiping the dock, with a small clipped "Spring" sliver as the only hint. Swipe itself not tested.
- 🟡 Tap targets under 44 px: top buttons 27–28 px tall (Demo 60×27, Reset 27×27, Controls 28×27); dock tools 29 px tall; sim/weather segment buttons 27 px tall; checkboxes 15×15; HUD toggle 10×14; sliders 4 px track height.
- Hook FPS on mobile at load: 50 (smoothed); during Dam-Break HUD frame 780–960 ms.
- With the Controls drawer open, the Dam-Break banner sits on top of the drawer header and hides the section title and mode label (`mobile-dambreak-2_4.png`).
- Screenshots: `mobile-390-default.png`, `mobile-390-controls.png`, `mobile-390-after-taps.png`, `mobile-dambreak-1_4.png`.

## Confirmed bugs

| # | Severity | Issue | Repro | Expected | Actual | Evidence |
|---|---|---|---|---|---|---|
| B1 | Medium | Scene stays blank after WebGL context loss + restore | Load demo → lose context via WEBGL_lose_context → restoreContext() → wait 3 s | Scene redraws after restore | Canvas stays blank/dark; `isContextLost()` still true; HUD keeps updating. No context-lost/restored handlers in source. Synthetic-loss caveat applies. | `after-context-restore.png` |
| B2 | Low (mobile) | Dam, Break, Fish (and most of Spring) hidden off the right edge of the bottom dock at 390 px | Open live URL at 390×844 | All tools visible or an obvious scroll cue | Tools off-screen; dock scrolls horizontally but scrollbar hidden, only a sliver of Spring hints at more | `mobile-390-default.png` |
| B3 | Low | HUD FPS disagrees with HUD FRAME ms | Load and watch HUD while frames are slow | FPS ≈ 1000 / frame ms | e.g. "FPS 95 / FRAME 378.5 ms", "FPS 50 / FRAME 353 ms"; smoothed FPS starts at 60 and lags | `desktop-default.png`, `mobile-390-default.png` |

| B4 | Low (mobile) | Dam-Break banner overlaps the open Controls drawer header | 390x844, open Controls, tap Demo | Banner placed where it doesn't cover controls | Banner covers drawer title and mode label | `mobile-dambreak-2_4.png` |

Counts: P0 0 · P1 0 · Medium 1 · Low 3.

## UX / perf suggestions (not bugs)
- Sim dt clamp of 0.04 s means the simulation (and Dam-Break timing) runs in slow motion whenever FPS drops below 25. Fine on fast GPUs; on slow devices the demo takes much longer. Consider whether slow-motion on low FPS is intended.
- Tap targets on mobile are mostly 27–29 px tall, below the 44 px guideline.
- Bench hook could expose raw (unsmoothed) frame ms / FPS and a terrain/water checksum so erosion and NaN checks don't rely on screenshots.
- One earlier run saw `getMetrics()` throw "Cannot read properties of undefined (reading 'toFixed')" (totalEroded) right after a reset; **not reproduced** in later runs, so unconfirmed.

## UNTESTED / BLOCKED
- **UNTESTED:** physical iPhone / Android, Safari / iOS WebKit, real-GPU FPS.
- **UNTESTED:** Dam-Break phases 3/4 and 4/4 visuals (break, floodwave surge, salmon surge) — not reached in time under software GL slow-motion.
- **UNTESTED:** horizontal swipe of the mobile dock to reach hidden tools; slider dragging on touch; split-handle drag on touch.
- **UNTESTED:** long soak (tens of minutes) memory; save/load (demo has no save feature observed).
- **UNTESTED:** real (non-synthetic) GPU context loss recovery.
- No BLOCKED items; sha256 and live URL checks passed.
