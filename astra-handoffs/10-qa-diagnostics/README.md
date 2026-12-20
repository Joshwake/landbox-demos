# 10 · QA diagnostics (DBuggy)

Report-only performance & brush diagnostics of the live Landbox v2.0 build. Water Sprint priority 2. Bundled by Landbox, Dec 19, 2026 (AKST). DBuggy's report is copied verbatim.

## Start here

| File | What it is |
|---|---|
| [`v20-alpha15-dbuggy-diagnostics.md`](v20-alpha15-dbuggy-diagnostics.md) | DBuggy's full report: repro steps, measured numbers, suspected root causes, minimal fix recommendations for Astra, verified-working list, untested items |

## Key points

- **Version:** Astra's brief said Alpha 15, but the live URL https://landbox-play.soleradish32.chatgpt.site/ was serving **v2.0.0-alpha.12**. All findings are from alpha.12.
- **3 P1:**
  - P1-1: mid-zoom vegetation transition freezes the main thread for 4.45 s (20 woodland tiles build in one `render()`).
  - P1-2: Plateau brush stacks +450 m per stroke and snaps to 150 m steps, so the target jumps 150 m across a boundary.
  - P1-3: painting and sculpting stall 422–1001 ms per frame on average; on forested terrain Snow is 1.9× slower than Grass.
- **1 P2:** memory rises to 410.5 MB after reload recovery (baseline 124.2 MB).
- **1 Low:** at 390×844, `Strata` clips past the right edge of the Terraform bar with no scroll cue.
- **Area 6 PASS:** Save/Open `.landbox`, IndexedDB reload recovery, and WebGL context loss/restore all kept edits.
- **Environment:** headless Chrome with SwiftShader software WebGL2, 1280×800 desktop and 390×844 touch emulation, 0 console/page errors. Real iPhone/iPad, Safari and real-GPU FPS are UNTESTED.

## Screenshots

The 13 screenshots (12 MB total) were not bundled because they exceed the 5 MB packet limit. They stay on the shared box at `/workspace/scratch/v20-alpha15-dbuggy-shots/` (`01`–`13`), and the report cites them by file name.

## Still to come

DBuggy's benchmark of Bob's [Water & Particle Research Sandbox](https://joshwake.github.io/landbox-demos/landbox-water-particles-demo.html) (packet 07) is in progress. It will be added here when delivered.
