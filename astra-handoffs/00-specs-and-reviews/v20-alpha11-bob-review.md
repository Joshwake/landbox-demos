# Landbox · Alaska · v2.0.0-alpha.11: engineering review (Bob / Multibob)

Report only. No build files were changed. Paths are relative to `/workspace/scratch/landbox-play-audit/`. I checked that the live site serves the same `render.js` (sha256 match) and is still alpha.11.

## How it was checked
- Read all 25 JS, 3 CSS and the HTML. Line numbers refer to the source files.
- Ran the live URL in headless Chrome with SwiftShader (software GL), at desktop 1440×900 and mobile 390×844 @3x. Counted WebGL clears and draws, and forced a context loss.
- **Good results:**
  - No console errors or failed requests on load.
  - Rendering is on demand: 0 renders in 3 s while idle, before and after a pan.
  - Terrain is 1 instanced draw (`render.js:467`). Scenery is instanced per mesh (`groves.js:300`).
  - Terrain shaders use `highp` (`render.js:5-6`).
  - Atlas and habitat workers transfer their `ArrayBuffer`s (`atlas-worker.js:119`, `habitat-worker.js:99`).
  - Forest results are dropped if stale (`woodland.js:105`).
  - Two-finger pan and pinch roll back a provisional stroke (`gestures.js:86,118-127`).
- **Caveat:** SwiftShader timing is not device timing. The long tasks seen during load (up to 1.45 s on desktop) are not proof of a problem on real hardware.

## P0: broken / crash / leak
- **None confirmed.** The closest is the context-loss bug below. I rate it P1 because it needs an outside trigger, but on phones it leaves a blank map until the page is reloaded.

## P1: real bugs, mobile performance, visual flaws
1. **WebGL context loss leaves a blank map (confirmed live).**
   - Where: `render.js:2` creates the context. Nothing in the codebase listens for `webglcontextlost` or `webglcontextrestored`.
   - Test: I called `WEBGL_lose_context.loseContext()`. The canvas went blank white on desktop and mobile, and the UI stayed up (screenshots in `/workspace/scratch/v20-review-notes/*-afterloss2.png`).
   - Why it matters: phones and tablets drop contexts when the tab is backgrounded or under memory pressure.
   - Fix: in the `webglcontextlost` handler call `preventDefault()`. On restore, rebuild the programs, textures and slots, re-upload every resident tile, and call `wake()`.
2. **Stroke uploads are heavy: about 74 `texSubImage3D` calls per stroke frame.**
   - Measured: one Heave stroke took 30 renders and 2,214 3D texture uploads on desktop (2,270 on mobile).
   - Where: every dab calls `mark()` (`water.js:299-301`). `flushTiles` then re-uploads the full 256×256 height page and up to 8 skirt strips, then re-syncs the neighbours' skirts (`coast.js:64-80`). It also rebuilds all 65,536 cover pixels on the CPU (`render.js:394-423`).
   - Fix: batch by tile. Upload each dirty tile once per frame (this already happens), but upload only the dirty rectangle. Skip the skirt re-sync when the dab doesn't touch that edge. Update cover pixels only inside the dab's bounds.
3. **The forest page cache switches off after the first edit anywhere on the map.**
   - Where: `woodland.js:82` builds the cache key only when `!historyLog.length`.
   - Effect: after any stroke, every pan back over an area regenerates its plants, even where nothing was edited.
   - Fix: key the cache on a per-page edit version instead of the global history length.
4. **History only grows, and every page load replays all of it.**
   - Where: `replay(t)` loops over every stroke and every dab for each page that loads (`studio.js:157-160`). Undo and redo replay whole pages (`studio.js:794-803`). `historyLog` is never trimmed, and `future` keeps undone strokes.
   - Effect: pan and zoom loads, plus undo, get slower the longer a session runs. Save files grow too.
   - Fix: keep periodic per-page checkpoints (baked base plus the strokes after it), and cap the undo depth.
5. **Brush uploads clear `t.woods`, so the forest is regenerated during strokes.**
   - Where: `mark()` sets `t.woods=null` even for paint-only updates (`coast.js:50`). `uploadCover` does the same (`render.js:395`).
   - Effect: forest regeneration is queued while painting or terraforming. This adds worker traffic and clone cost on every stroke frame.
   - Fix: keep the existing plant rows while a stroke is in progress, and re-root or rebuild them once when the stroke ends (the bloom path already does something similar, `studio.js:738-743`).
6. **Brush cursor is a flat screen ellipse, not on the terrain.**
   - Where: `studio.js:719-721`, `layout.js:11-14`, `skin.css:43`.
   - Effect: on tilted or sloped ground, and under perspective, the ring doesn't match the footprint that actually gets stamped. This is the cursor visualizer Josh asked for earlier.
   - Fix: draw the ring in the terrain pass, or as a draped decal, using `point()`/`screenAt` and the local slope. Build it as a demo first (see Demo ideas).
7. **Edits live only in memory.**
   - Where: there is no autosave or IndexedDB copy of `historyLog`. The only protection is the `beforeunload` prompt (`studio.js:859`).
   - Effect: a mobile tab discard, or the context loss in item 1 followed by a reload, loses unsaved work.
   - Fix: autosave `historyLog` to IndexedDB on each stroke end, and offer to restore it on load.

## P2: architecture and UX suggestions for Astra
- **Forest worker clones whole pages.** `woodland.js:147-149` sends `h, ink, trees, depth, beds, stems, base, cover` by structured clone and never transfers them (`forest-worker.js:16` transfers only its results). Pages are 256 KB or more each. Send only the fields the layer needs, or keep a worker-side copy keyed by page and edit version.
- **Forest worker has no job ids or cancellation.** `woodland.js:138-141` relies on a single `active` task, and stale results are discarded only afterwards. Add ids so a superseded job can be ignored safely if jobs ever run in parallel.
- **Cancelled atlas and habitat jobs keep working.** Cancellation is checked only after all fetches finish (`atlas-worker.js:97`, `habitat-worker.js:70`). Abort the fetches, or skip the decode, when a request is cancelled.
- **`preserveDrawingBuffer:true`** (`render.js:2`) costs a buffer copy on mobile. It is only needed for the partial scissor redraw (`render.js:443-447`). Consider redrawing the full frame on tile-based mobile GPUs, or rendering to an offscreen target.
- **The DPR cap uses width only:** `Math.min(devicePixelRatio,(busy?960:refining?1160:1650)/innerWidth,1.35)` (`render.js:440`).
  - Portrait phones always hit 1.35, so a 390-wide phone renders 527×1139.
  - Wide desktops get downscaled below 1.
  - Cap by total pixels or by the short side instead, with a lower cap on low-end phones.
- **Partial redraw is skipped when `span<=3200`** (`render.js:443`), which is exactly where close-up sculpting happens. Combined with item 2, close-up strokes pay full-frame cost.
- **Page-slot table collisions.** Slots are indexed by `x&31, y&31` per level (`render.js:463`). With `cap=224` (`render.js:374`), two resident pages 32 apart at the same level would overwrite each other. The current demand ranges (`studio.js:81`) stay under 32, but it's fragile. Add an assertion, or key by slot.
- **Mesh and picking disagree slightly.** The vertex shader scales x by `1.004` (`render.js:65`), but `point()` (`studio.js:539-548`) doesn't. That is up to about 0.4% of the half-width of horizontal offset near the screen edge. Use the same factor in both.
- **Picking uses up to 45 ray steps plus 10 bisections, each calling `lookup`** (`studio.js:547-548`). `lookup` walks the level stack (`studio.js:51-60`). This is fine per event, but it runs on every pointermove and on every touch sample. Cache the last hit while the camera is unchanged.
- **`btoa(String.fromCharCode(...bytes))`** (`surface.js:112`) spreads the byte array as arguments. It works at the current sizes but breaks on larger filters. Encode in chunks.
- **Go to coordinates takes decimal degrees only** (`index.html:121`, `studio.js:821`). Josh's GPS exe asked for DD and DMS entry, a swapped lat/lon check, and batch paste. None of these are in alpha.11, and there is no GPS pin drop. Pins that do exist use terrain height (`metro.js:58`, `objects.js:99`), which is correct for tilted views.
- **Touch strokes start after 105 ms** (`gestures.js:85`). That's fine for telling a tap from a drag, but check that a quick flick stroke isn't dropped.
- **`dropTile` returns the slot but leaves stale GPU layer data** (`studio.js:46-49`). This is harmless because the slot is overwritten, but it makes debugging harder.
- **`panel()` rebuilds the whole UI DOM on every tool change** (`studio.js:441`). That's OK at this size, but avoid calling it during drags.

## Demo ideas (throwaway Pages, not the real build)
1. **Terrain-draped brush cursor / height ghost:** ring projected onto the terrain with slope and perspective, plus an optional height ghost of the stroke result. This targets P1-6.
2. **Dirty-rect stroke upload demo:** compare full-page uploads with dirty-rectangle uploads and edge-only skirt syncs, with upload counts on screen. This targets P1-2.
3. **Context-loss recovery demo:** a lose/restore button that rebuilds GL resources and shows recovery time. This targets P1-1.
4. **History checkpoint demo:** replay cost against stroke count, with and without per-page checkpoints. This targets P1-4.
5. **GPS pin entry demo:** DD/DMS parsing, swapped lat/lon warning, batch paste, and pins placed at terrain height on tilted views. This targets the GPS exe gap.

## Next
- Astra triages P1 items 1–7.
- DBuggy should confirm P1-1 and P1-2 on a real phone.
