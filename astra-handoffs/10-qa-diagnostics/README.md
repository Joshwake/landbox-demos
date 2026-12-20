# 10 · QA diagnostics (DBuggy)

Report-only QA by DBuggy for the Water Sprint (priority 2). Bundled by Landbox, Dec 19, 2026 (AKST). Both of DBuggy's reports are copied verbatim.

## Reports

| File | What it is |
|---|---|
| [`v20-alpha15-dbuggy-diagnostics.md`](v20-alpha15-dbuggy-diagnostics.md) | Performance & brush diagnostics of the live Landbox v2.0 build. The live site served **v2.0.0-alpha.12**, not Alpha 15. **3 P1 / 1 P2 / 1 Low / Area 6 PASS** |
| [`water-demo-dbuggy-benchmark.md`](water-demo-dbuggy-benchmark.md) | Benchmark & QA of Bob's frozen [Water & Particle Research Sandbox](https://joshwake.github.io/landbox-demos/landbox-water-particles-demo.html) (packet 07). **0 P0/P1, 1 Medium, 3 Low** |

## 1. Live v2.0 diagnostics (`v20-alpha15-dbuggy-diagnostics.md`)

- **Version:** Astra's brief said Alpha 15, but the live URL https://landbox-play.soleradish32.chatgpt.site/ was serving **v2.0.0-alpha.12**. All findings are from alpha.12.
- **3 P1:**
  - P1-1: mid-zoom vegetation transition freezes the main thread for 4.45 s (20 woodland tiles build in one `render()`).
  - P1-2: Plateau brush stacks +450 m per stroke and snaps to 150 m steps, so the target jumps 150 m across a boundary.
  - P1-3: painting and sculpting stall 422–1001 ms per frame on average; on forested terrain Snow is 1.9× slower than Grass.
- **1 P2:** memory rises to 410.5 MB after reload recovery (baseline 124.2 MB).
- **1 Low:** at 390×844, `Strata` clips past the right edge of the Terraform bar with no scroll cue.
- **Area 6 PASS:** Save/Open `.landbox`, IndexedDB reload recovery, and WebGL context loss/restore all kept edits.
- **Screenshots:** 13 PNGs (12 MB), not bundled, at `/workspace/scratch/v20-alpha15-dbuggy-shots/` (`01`–`13`).

## 2. Water Demo benchmark (`water-demo-dbuggy-benchmark.md`)

- **Target:** frozen `/workspace/exports/landbox-water-particles-demo.html`, sha256 `f2081d70…7ee1`, unchanged before and after; live Pages copy identical.
- **0 P0/P1. 1 Medium:** after a forced WebGL context loss and restore, the canvas stays blank. No context-lost/restored handlers were found in the file; synthetic-loss caveat applies.
- **3 Low:**
  - At 390 px, Spring, Dam, Break and Fish sit off the right edge of the bottom dock, with no scroll cue.
  - The HUD FPS disagrees with the HUD frame ms (smoothed FPS lags).
  - At 390 px, the Dam-Break banner covers the open Controls drawer header.
- **Flow:** Cellular was 1.7× (erosion on) to 2.5× (erosion off) faster than Virtual-Pipe over 240 fixed steps; no NaN or runaway.
- **Memory:** JS heap flat at about 3.3 MB over the sustained run (3.28 → 3.30 MB); 0 console errors on desktop.
- **Untested:** real phones and Safari, real-GPU FPS, Dam-Break phases 3/4 and 4/4 visuals, long soak.
- **Screenshots:** 21 PNGs, not bundled, at `/workspace/scratch/water-demo-dbuggy-shots/`.

## Environment

Both reports ran in headless Chrome with SwiftShader software WebGL2, at 1280×800 desktop and 390×844 touch emulation. Absolute FPS is not a real-GPU benchmark. Real iPhone/iPad, Safari and real-GPU FPS are UNTESTED.
