# DBuggy review: Landbox v2.0.0-alpha.11 (report-only)

- **Live URL:** https://landbox-play.soleradish32.chatgpt.site/ (title "Landbox · Alaska · v2.0.0-alpha.11")
- **When:** Fri Dec 18, 2026, 11:40–11:56 AM AKST
- **Evidence scope:** headless Chrome (SwiftShader software GPU). Desktop 1280×800. Phone sizes 390×844 portrait and 844×390 landscape, plus 360 and 320 wide, with touch emulation and an iPhone user agent.
- **Not real-device testing:** headless touch emulation is NOT real iPhone testing. Real iPhone behaviour and real-GPU performance are UNTESTED.
- **Code reference:** /workspace/scratch/landbox-play-audit/ (read-only). The live studio.js, tools.js, brushes.js, controls.css, water.js, layout.js, gestures.js and objects.js match it byte for byte. index.html differs only in the Cloudflare ray id.
- **Screenshots:** /workspace/scratch/v20-alpha11-dbuggy-shots/

## Load & health
- The page loads and the terrain renders on desktop, 390×844 and 844×390.
- There were no console errors or warnings, no page errors, no failed requests and no HTTP 4xx/5xx. The habitat worker started normally.
- Shots: 01-desktop-1280-initial.png, 20-390x844-initial.png, 20-844x390-initial.png

## What worked (verified)
- **Terrain brushes:** Heave, Ridge, Plateau, Carve, Gully, Smooth and Strata each changed the map. Undo restored it exactly, and Redo worked.
- **Extra Terraform brushes (Tweak dropdown):** Erode, Match and Mold each changed the map, and undo restored it.
- **Water brushes:** River, Lake (hold), Marsh, Dam and Spring each changed the map, and undo/redo worked.
- **Paint and Forest:** Sand, Snow, White spruce and Native each changed the map, and undo/redo worked.
- **Build:** Cabin and Hamlet placed, and undo/redo worked.
- **Keyboard and buttons:** Ctrl+Z and Ctrl+Y undo and redo. Undo/redo buttons work on desktop. Undo by tap works on 390.
- **Save and open:** Save world and Ctrl+S download a .landbox file. Open world brought the edit back.
- **Camera:** right-drag pan, +/− zoom, Ctrl-drag orbit/tilt, T tilt toggle, N/compass reset, F clear view and D map details all work.
- **Navigation:** Places (30 places), Globe, home, and Coordinates with decimal degrees all work.
- **Panels:** the More menu, Settings (World hexes draws the grid) and World light open correctly.
- **Touch emulation (390):** a one-finger Heave stroke changed the map and undo tap restored it. Pinch zoom changed the view span from 196 to 40.

## Confirmed bugs (prioritized)

### P0
- None found.

### P1: unsaved edits are lost on reload, and there is no autosave or recovery
- **Repro:**
  1. Open Kenai grove.
  2. Draw a Heave stroke.
  3. Reload the page without saving.
- **Expected:** either the edit comes back (autosave/draft) or the user is warned before losing it.
- **Actual:** the edit is gone and the map is back to the start state (hash equals the unedited base). Open world can restore it only if the user saved a file first.
- **Suspected cause:** worlds live only in memory and are saved only by manual download. `window.onbeforeunload` (studio.js:859) asks for confirmation only on real navigations, and browsers don't reliably show it on mobile reload or tab close.
- **Minimal repair pointer:** autosave the current world (historyLog, prefs, skin, tuning) to IndexedDB/localStorage on each stroke, and offer "Restore last session?" on load. Keep the manual Save/Open.
- **Shot:** 41-desktop-after-reload.png (shows the unedited grove)

### P2: the Tweak button is cut off on the phone Terraform brush bar (390 and narrower)
- **Repro:**
  1. At 390×844 (also 360 and 320 wide), tap Terraform.
  2. Look at the brush bar above the dock.
- **Expected:** the Tweak button is fully visible.
- **Actual:** the label shows as "Twea". The button runs from x=342 to x=386, past the bar's right edge at x=381. It can still be tapped on its visible part, and the bar scrolls sideways by about 10 px, but the scrollbar is hidden, so nothing shows there is more to see. At 320 wide, Strata is also clipped. Water, Paint and Build bars fit at 390.
- **Suspected cause:** the 8 buttons are slightly wider than the 390 bar. `main .bar` uses `overflow-x:auto; scrollbar-width:none` (skin.css:23).
- **Minimal repair pointer:** at ≤400 px, reduce `#shelf button` padding or font slightly (skin.css:48 already sets padding 0 8px) so all 8 buttons fit. Or add a visible fade/scroll hint at the bar edge.
- **Shots:** 21-390x844-Terraform.png, 34-390x844-terraform-shelf.png, 34-360x844-terraform-shelf.png, 34-320x844-terraform-shelf.png

### Low: phone tap targets are under 44 px
- **390×844:**
  - Undo and Redo are 36×32.
  - The top-right buttons (lock, compass, tilt, light, more) are 31–35 wide × 44 tall.
  - Tweak panel tabs and Close are 37–40 tall.
  - Settings checkboxes are 19×19 (their label rows are 41 tall).
- **844×390:** Undo and Redo are 42×25.
- **Where in code:**
  - controls.css:4 sets `#history button` min 42×32.
  - controls.css:50 sets min-width 36 at ≤620.
  - controls.css:57 sets min-height 25 at max-height 580.
  - skin.css:63 sets nav min-width rules at ≤400.
- **Repair pointer:** give these a 44×44 minimum hit area on touch screens (padding or a pseudo-element is fine).

### Low: Coordinates rejects degrees-minutes and swapped lon/lat
- **Repro:** More → Coordinates → enter `61°02.3'N, 149°07.3'W`.
- **Expected:** GPS-style input like this is accepted, or the message explains the format.
- **Actual:** an alert says "Enter latitude between −85 and 85 and longitude between −180 and 180." That message is misleading, because the values are in range and only the format differs.
- **Where in code:** studio.js:821 parses with `split(/[, ]+/)` and `Number()`.
- **Note:** the dialog does say "decimal degrees", so this is a usability gap, not a broken feature.

## Suggestions for ChatGPT Astra (not bugs)
1. **Autosave/draft recovery** (see P1). This is the highest-value guardrail.
2. **Landscape panels (844×390):**
   - The Tweak panel shows only about 200 px of its 554 px content, so most sliders need scrolling (22-844x390-Terraform-tweak.png).
   - Settings and the More menu also scroll.
   - They do scroll and stay usable. Consider a two-column layout or a bottom sheet in short landscape.
3. **Phone top bar:** the Landbox/home button is hidden at ≤620 (skin.css:62), so "Return to Turnagain Arm" isn't reachable from the header. Check that another path exists, or keep a small home icon.
4. **Hidden scrollbars:** the Forest plant bar and phone brush bars scroll sideways with no scrollbar or edge fade. Add a fade or chevron so users know more items are there.
5. **Coordinates:** accept DMS (`61°02.3'N`), hemisphere letters and lon,lat order, with a swap hint. Josh used this format in earlier GPS pin work.
6. **Undo/redo discoverability:** on phones, make Undo/Redo larger (see Low) and consider a long-press history.
7. **Units and temperature:** readouts are metric (m/km), which fits Josh's preference. No temperature readouts appear, so the °F-first rule doesn't apply yet. Keep it in mind if weather or temperature is added.
8. **Restore:** after Paint Snow then Restore, the view looked restored, but a pixel hash didn't exactly match the start. This is likely the cursor ring or animation. Worth a quick check, not confirmed.

## Untested / blocked
- Real iPhone/Android touch, Safari, and real-GPU performance/smoothness: no device available; headless SwiftShader only.
- Move (select/drag objects with the gold handle, arrow keys): not exercised.
- Forest extras: Sample, plant library picking, favorites/pin, hold/right-click options, save brush: opened the library only.
- Layout unlock/drag-to-rearrange and Reset layout: the prompt appeared, but dragging wasn't tested.
- Two-finger pan/twist, Alt-reverse, [ ] radius keys: not tested.
- Opening invalid or older save files: not tested.
- Zoom-level forest blend ("3D tree distance") and globe double-click to land: not tested.
