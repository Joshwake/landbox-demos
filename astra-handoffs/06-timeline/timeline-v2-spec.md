# Timeline & TimeKeeper spec for Landbox v2.0 (draft)

- Draft by Landbox, Dec 19, 2026 (AKST). For Josh's review. Not approved for build.
- Every fact below was read from the files named. Items marked **proposal** are new design for v2.0, not something v1.x had.
- Source shorthand:
  - **v1.5.4** = `/workspace/exports/landbox-world-v1.5.4.html` (last build with the full 1.5.x Timeline dock and dialog)
  - **v1.6.2a** = `/workspace/exports/landbox-world-v1.6.2a.html` (former UI baseline; Timeline is a stub)
  - **v1.7.3.2** = `/workspace/exports/landbox-world-v1.7.3.2.html`
  - **v1.8** = `/workspace/exports/landbox-world-v1.8.html` (last v1.x build, frozen and parked)
  - **ice v2** = `/workspace/exports/landbox-icecap-controls-v2-mockup.html` (throwaway mockup, Dec 13)
  - **alpha.12** = `/workspace/scratch/mmi34-sliders/` (v2.0.0-alpha.12 local copy)

## 0. Timeline history in one table

| Versions | Timeline state | Evidence |
|---|---|---|
| v1.0 to v1.5.4 | Full Timeline: dock (`dkRun`, `dkBar`, Flood, Cindering, graph) + big dialog `#pop-tl` with speed, prev/next event, day steppers, era/year/day entry, ±30 days, Full range, parameter editor, readings, + Event, Edit, Events list, Scenario, Bounds | ids `tlSpeed`, `tlPrev`, `tlNext`, `tlEra`, `tlYear`, `tlDay`, `tlZ30`, `tlZF`, `tlPP`, `tlAdd`, `tlEdit`, `tlList`, `tlScen`, `tlBounds` present in all of v1.0–v1.5.4 |
| v1.5.5 to v1.7.2 (incl. v1.6.2a) | Rebuild. Speed toggle and most Timeline controls gone. Mini timeline: `miniPlay`, heat strip `miniHeat`, `miniAdd` (toasts "＋ Event: soon"), `miniOpen`. Popout has play, parameter chips, canvas, span chips | `miniAdd` handler `toast('＋ Event: soon')` v1.6.2a line 4580; no `SPEEDS` in these builds |
| v1.7.3 to v1.7.3.2 | Timeline bar `#tlRow` rebuilt in the bottom strip, with speed cycle, steppers, scrub, events, date, Detail | ids `spdCyc`, `tPlay`, `dPrev`, `evAdd`, `detB`, `scrubW` first appear in v1.7.3 |
| v1.7.3.2 | Adds scrub preview rate and marker drag-to-scrub | `scrubRate` present only in v1.7.3.2 and v1.8 |
| v1.8 | v1.7.3.2 bar + revegetation rate in Detail | `revegRate` present only in v1.8 |

The Dec 13 lost-features audit (`/workspace/projects/landbox-ideas/lost-features-audit-2026-12-13.md`) says the v1.3c mockup speed was "1x/4x/5x/10x". The mockup files confirm `SPEEDS = [1, 4, 5, 10]` only in `landbox-ui-audit-v1.3d-mockup.html`; v1.3e to v1.3h use `[1, 5, 10, 50]`. The shipped builds never used 4×.

## 1. Feature parity checklist (recovered from v1.x)

Keep every row. "v1.8" is the reference unless noted.

### 1.1 Timeline bar (`#tlRow`, bottom strip, v1.7.3 to v1.8)

| # | Control | id | Behavior | Source |
|---|---|---|---|---|
| 1 | Play / speed cycle | `tPlay` | Paused: tap plays at 1×. Playing: each tap goes to the next speed; after 50× the next tap pauses. While playing the button shows the speed and ⏸ | v1.8 lines 6253–6254; `syncPlayBtn` line 6248 |
| 2 | **Speed toggle** | `spdCyc` | One cycling button: 1× → 5× → 10× → 50× → 1×. Toast "Speed N× · d days per tick". Hidden on phone, where the play button does the cycle | v1.8 `SPEEDS = [1, 5, 10, 50]` line 6158; click handler line 6252; CSS `body.phone #spd … display:none` line 397 |
| 3 | Back / forward one day | `dPrev`, `dNext` | `setTime(time ∓ 1/365)`. Hidden on phone portrait | v1.8 line 6256; CSS line 588 |
| 4 | Scrub strip with heat behind | `scrubW`, `heat`, `mkL`, `curL` | Drag sets time across the visible span (12 px inset). Arrow keys step one day | v1.8 lines 6257–6262 |
| 5 | Event markers on the strip | `mkL .mk` | Tap opens the event in Detail › Events. A drag that starts on a marker scrubs (6 px slop) | v1.8 lines 6215–6222 (1.7.3.2 item 10) |
| 6 | Previous / next event | `evPrev`, `evNext` | Jump to the nearest event before/after; toast if none. Hidden on phone | v1.8 line 6272; CSS line 397 |
| 7 | + Event | `evAdd` | New event at the current date. Label hidden on phone; button hidden on phone portrait | v1.8 line 963; CSS lines 398, 588 |
| 8 | Undo / redo | `fUndo`, `fRedo` | Edit history, sits in the bar | v1.8 line 964 |
| 9 | Date readout | `dateR` | Shows the date (e.g. "AD 2026"). Tap opens Detail › Date and focuses the year | v1.8 line 6292 |
| 10 | Detail open | `detB` | ▲ Detail opens the Detail sheet | v1.8 line 966 |
| 11 | Lock / Snap | `lockB`, `snapB` | Layout lock and snap, at the left of the bar | v1.8 line 956 |

### 1.2 Detail sheet (`#pop-tl`, "Timeline detail", v1.8)

The Detail sheet grows the bar upward. Tabs: Lanes 📈, Date 📅, Events ⭐, Scenario 🌍 (v1.8 line 930). Height: 166 px if window height < 500; 292 px if width < 700; else clamp(21% of height + 60, 236, 262) (v1.8 line 6312).

| # | Control | id | Behavior | Source |
|---|---|---|---|---|
| 12 | Detail play | `tlPlay` | Plain play/pause toggle | v1.8 line 6254 |
| 13 | Parameter chips + lane colour | `tlPar` | temp, sea, ice, dust. Tap expands one lane. Colour picker per parameter | v1.6.2a `buildPar` line 4212; v1.8 line 930 |
| 14 | Lanes canvas | `tlCv` | Heat/graph lanes with event markers; drag to move through time | v1.8 line 931 |
| 15 | Span chips | `tlZoom` | 540 Ma, 1 Ma, 100 ka, 26 ka (v1.8 opened with this chip on; the locked v2.0 opening span is 6969 BC–4200 AD, see section 3), 5 ka, 100 yr, 2 yr, ±30d, Full | v1.8 line 932; `setSpan` lines 6264–6266 |
| 16 | Date entry | `dEra`, `dYear`, `dDay`, `dGo` | Era AD/BC, year, day of year 1–365, Go | v1.8 line 935; `dGo` line 6291 |
| 17 | Prev / next event (Date tab) | `dPrevE`, `dNextE` | Same as bar prev/next | v1.8 line 6272 |
| 18 | Readings | `tlRead` | date · °F `<small>`°C`</small>` · sea m · ice % · dust | v1.8 line 6242 |
| 19 | **Scrub preview rate** | `scrubRate` | 0–200 ms, step 10, default 60. While dragging, the map updates at most this often; full update on release. 0 = every move | v1.8 lines 937, 6227–6235 |
| 20 | **Revegetation rate** | `revegRate` | 0–100%, step 5, default 40. Sets engine `creep`. Label: bare ground greens up over timeline time after sea drop, ice retreat, terraform scars | v1.8 lines 938, 6692–6700 |
| 21 | Events list + form | `evNew`, `evType`, `evEra`, `evYear`, `evDay`, `evName`, `evSave`, `evCancel`, `evDel` | Add, edit, delete events; saved per scenario in the browser | v1.8 lines 939–945, 6269 |
| 22 | Scenario menu | `scB`, `scMenu` | Realistic Earth, Fun Earth ⚡, Timeline from 1.5.4, saved scenarios | v1.8 line 6295 |
| 23 | Planet | `plSeg` | Earth; Mars greyed "pending (no Mars data yet)" | v1.8 line 947 |
| 24 | Value editor | `veK`, `veV`, `veEv`, `veBase` | Pick parameter, type value at playhead. "Save as event" = a step from this date on. "Save as baseline" = shifts the whole lane | v1.8 lines 948–949, 6304–6310 |
| 25 | Settings row in Detail | `xpSet` | Sea − slider +, Today; sea readout; Seasons (hidden); temp readout °F + muted °C; fps | v1.8 line 953 |

### 1.3 Earlier features only in v1.5.4 (lost at v1.5.5)

| # | Control | id | Behavior | Source |
|---|---|---|---|---|
| 26 | Speed button (dialog) | `tlSpeed` | Cycle 1× → 5× → 10× → 100×; saved in prefs | v1.5.4 `SPEEDS = [1, 5, 10, 100]` line 5174 |
| 27 | Dock: Run, bar, expand | `dkRun`, `dkBar`, `dkExp` | "Run: time steps toward now" | v1.5.4 line 886 |
| 28 | Dock: place Flood / Cindering | `dkFlood`, `dkCind` | Tap, then tap the bar (or tap again to drop at current time) | v1.5.4 dock HTML |
| 29 | Dock graph + key + list + sources | `dkGraph`, `dkKey`, `dkList`, `dkSrc` | Temperature, CO2, sea level, extinctions, 540 Ma to now | v1.5.4 dock HTML |
| 30 | Parameter value editor | `tlPP`: `ppSl`, `ppNum`, `ppDn`, `ppUp`, `ppCol` | Slider, number, −/+, lane colour | v1.5.4 dialog HTML |
| 31 | Save prompt on edit | save box | "Unsaved edit": Cancel / Save as event / Save as baseline | v1.5.4 `openSaveBox` line 5243 |
| 32 | Edit, Events list | `tlEdit`, `tlList` | Edit the event at the playhead; list all events | v1.5.4 lines 5187–5188 |
| 33 | Scenario chip | `tlChip`, `tlScen` | Loaded scenario; opens Scenario menu | v1.5.4 dialog HTML |
| 34 | Bounds (gear) | `tlBounds` | Start/end dates, era labels (BC/AD names), centre on event, baseline values, Defaults | v1.5.4 `openBounds` line 5350 |
| 35 | ±30 days / Full range buttons | `tlZ30`, `tlZF` | Replaced in v1.8 by the ±30d and Full span chips (row 15) | v1.5.4 dialog HTML |
| 36 | Day steppers in dialog | `tlDm`, `tlDp` | Back/forward one day | v1.5.4 dialog HTML |

Rows 30–32 and 33 are covered in v1.8 by the value editor (24), Events tab (21) and Scenario tab (22). Rows 29, 31 and 34 have **no v1.8 equivalent found**. Row 28 is partial: v1.8 can still add Flood and Cindering through the Events form type list (row 21, event types in `timeline-schema.json`), but the dock's tap-to-place on the bar is gone. Treat them as recover-or-ask items (see section 6).

### 1.4 Related items

| Item | Finding | Source |
|---|---|---|
| Seasons toggle | Present v1.6.1 to v1.8 (2 days/s). Josh scrapped Seasons for now, Dec 13 8:09 PM; v1.8 hides it with CSS, code kept | v1.8 CSS lines 690–691 |
| Capture | Capture tab exists in v1.x top tabs; lost-features audit says it was never functional in World builds. No timelapse or `MediaRecorder` code in v1.5.4, v1.6.2a or v1.8 | grep counts; audit line 22 |
| Snapshots / keyframes / bookmarks / branches | No Timeline snapshots in any World build. v1.8 "snapshot" hits are brush presets and undo copies. Keyframes exist only in the ice cap mockups (ice keyframes, section 4.3) | grep of v1.8 |
| Ancient-Earth markers | LGM (~21 ka), Last Interglacial (~125 ka), Early Eocene Climatic Optimum (53–49 Ma). Labelled reference markers only, never automatic events; they sit outside 6969 BC–4200 AD | `/workspace/refs/goldilocks-research/mocky-parameter-recommendations-2026-11-08.md` lines 47–53 |

## 2. v2.0 UI and HUD placement (proposal)

v2.0 alpha.12 has **no Timeline code** (grep "timeline": 0 hits in all alpha.12 JS). Current chrome:

| Area | v2.0 element | Source |
|---|---|---|
| Top left | `header`: home, Globe, Places | alpha.12 `index.html`; `skin.css:14` |
| Top right | `nav`: layout lock, compass, tilt, Light (sun), More | alpha.12 `index.html` |
| Bottom centre | `main`: `#shelf` (brush shelf) over `#actions` (tools + undo/redo `#history`) | `skin.css:22`; `controls.css:1` |
| Sides | left/right rails (radius, strength) | `skin.css:34-39` |
| Panels | `#shelf` also hosts Tweak and the Light panel (`light`, `tweak`) | `studio.js:511` |

Proposal:
- Add one Timeline bar as a new row. Do not move or restyle existing v2.0 chrome. Exact slot (above `main`, or a thin strip) is a Mocky layout job and needs Josh's pick.
- Phone: row shows play/speed cycle button, scrub strip with heat and markers, date readout, Detail ▲. Keep v1.8's phone rule that the separate speed button is hidden and play cycles speed, **but** the speed must stay visible and reachable (the play button shows the speed while playing).
- Desktop: full v1.8 bar order: lock/snap · play · speed · ‹ › · scrub · ‹event› · + Event · undo/redo · date · Detail.
- Detail sheet: v1.8 tabs Lanes / Date / Events / Scenario, growing upward.
- Tap targets: v2.0 sets `button,select{min-width:44px;min-height:44px}` (`skin.css:4`). v1.8 phone shrank Timeline buttons to 38 px (`body.phone #tlRow>button{min-width:38px}`). Prefer 44 px in v2.0.
- Temperature readout: `Math.round(f) + '°F<small>' + Math.round(c) + '°C</small>'` (v1.8 `syncTemp`, line 6225). Note: the v1.8 value editor labels temperature in °C (`VEU.temp = '°C'`, line 6303). In v2.0 show °F first there too, or ask Josh.
- Sea, snowline, elevation in m.

## 3. Time model and speed controls

| Item | v1.8 value | Source |
|---|---|---|
| Time unit | Years as a real number; 1 year = 365 days (`DPY = 365`) | v1.8 line 6155 |
| Full span | −540,000,000 to 2030 (`FULL`) | v1.8 line 5381 |
| Default visible span | −26,000 to 2030 (`RANGE`), chip "26 ka" | v1.8 lines 5381, 932 |
| **Locked default span on open (Josh, Dec 19)** | **6969 BC to 4200 AD** (−6969 to 4200). Deeper geological and Ice Age ranges stay available through scenario/era switching and the span chips | Josh lock, Dec 19, 2026; bounds from v1.5.4 line 4987 |
| v1.5.4 default bounds | −6969 to 4200 for scenarios without curves; full range back to −540,000,000 | v1.5.4 line 4987 |
| Date text | `fmtY(t, abs(t) < 1e6)`: day shown only within 1 million years | v1.8 line 6192 |
| Era labels | AD / BC (renameable in v1.5.4 Bounds) | v1.8 line 935; v1.5.4 line 5350 |

Play rate:

| Build | Formula | Source |
|---|---|---|
| v1.5.4 | per second: visible span / 200 × speed | v1.5.4 line 5752 |
| v1.6.2a | per second: visible span / 20 (no speed) | v1.6.2a line 4256 |
| **v1.8** | tick = 100 ms; days per tick = `max(0.2, visible span in days / 3000) × speed` | v1.8 lines 6243–6246 |

Use the v1.8 formula. At 1× a visible span takes about 300 s to cross, unless the span is short and the 0.2 day floor applies. Play stops at the end of the full span; pressing play at the end restarts at the visible start (v1.8 line 6251).

Speed steps by version:

| Versions | Steps |
|---|---|
| v1.0 to v1.4 | 1×, 10×, 100× |
| v1.4.1 to v1.5.4 | 1×, 5×, 10×, 100× |
| v1.5.5 to v1.7.2 | none |
| v1.7.3 to v1.8 | **1×, 5×, 10×, 50×** |

Other behavior to keep:
- Play/pause, step ±1 day, prev/next event, scrub, keyboard arrows on the scrub strip.
- Light scrub preview with Scrub preview rate (row 19).
- Painting is blocked while the Timeline plays (v1.5.4 line 4877).
- Season day follows the timeline day only when the visible span is ≤ 2.5 years and Seasons is on (v1.8 `tlLink`, line 5797). Keeps coarse scrub from flashing seasons.

## 4. World simulation hooks in v2.0

### 4.1 What v1.x time actually drove

| System | v1.x behavior | Source |
|---|---|---|
| Sea level | Year sets sea: `evSea = round(valuesAt(time).sea)`; map sea = base + timeline sea, clamped −1000..1000 m | v1.8 lines 5793–5797 |
| Season | Day sets season (see above) | v1.6.2a `tlNote`; v1.8 line 5797 |
| Temperature | Readout only at the playhead | v1.8 line 6225 |
| Revegetation | Rate setting drives shader `uCreep`; creep paints cover by height above sea | v1.8 lines 3525, 1284–1285, 6696 |
| Erosion, rivers, lakes | No timeline-driven erosion or river change found in v1.x Timeline code | not found |

### 4.2 v2.0 state the Timeline can drive (real names in alpha.12)

| v2.0 item | Name | Source | Timeline use (proposal) |
|---|---|---|---|
| View/world state | `v` = {x, y, span, angle, pitch, **sea**, az, el, **snow**, haze, contours, gain} | `studio.js:4` | Sea level and snowline at the playhead |
| Sea slider | Light panel "Sea level" −500..1500 m, step 5 | `studio.js:565` | Timeline sea writes `v.sea`; decide whether manual edits override |
| Snowline | Light panel "Snowline" 0..4500 m | `studio.js:565` | TimeKeeper snowline |
| Seasons | `skin.time` 0 Summer, 1 Winter, 2 Spring, 3 Autumn; `setTimeOfYear(i)`; tabs in Light panel and palette | `looks.js:16-18`, `studio.js:562` | Day of year picks the season |
| Ice line | `d.iceLine = v.snow*(1-.73*skin.season)` | `studio.js:700` | Ice caps read snow + season today |
| Edit history | `historyLog` (array of strokes), `future` | `studio.js:4` | Timeline must not add strokes per tick |
| Replay | `replay(t)` replays strokes per page; `bakes` keeps up to 6 page checkpoints | `studio.js:202-225` | Keep checkpoints valid |
| Forest | `t.woods` per page; regenerated when set to null | `woodland.js:84`, `coast.js:57` | Do not null forest on every time tick |
| Forest cache | cache used only when page has cover and `!t.edited` | `woodland.js:83` | Keep edited flag semantics |
| Forest creep | Forest Stroke tabs Stamp / Creep; `creep` 0/1, `spread` 1.2–4 | `brushes.js:17`, `358-359` | Local touch-up; global revegetation is the Timeline rate |
| Succession | `bed.stage` 0–100 "Succession" (Young / Mixed / Old growth) | `brushes.js:352`, `ecology.js:29` | Candidate for growth over time (proposal) |
| Save | `snapshotWorld()` → `{format:'LandboxStudio1', revision:12, v, historyLog, prefs, skin, tuning, brush}` | `studio.js:966` | Add Timeline state as a new optional key; bump revision only if loaders need it |
| Autosave | `recovery` IndexedDB session, saves on stroke end and undo/redo | `recovery.js:1-3`, `studio.js:857, 905` | Save Timeline state the same way, throttled |
| Render | on demand: `wake()` schedules one `requestAnimationFrame` → `render()` + `hud()` | `studio.js:378` | Playback calls `wake()` per tick; idle stays at 0 renders |

### 4.3 TimeKeeper ice caps (ice v2 mockup, SAMPLE data)

| Item | Value | Source |
|---|---|---|
| Defaults | mode auto, sensitivity 2.5, affects sea on, affects biomes on, lock frozen hexes on, no keyframes selected | ice v2 line 1723 |
| Modes | "Auto (temp drives)" or "Keyframes override" | ice v2 Tweak ❄ Ice tab |
| Auto ice | `clamp(22 − anomaly°F × sens × 1.38, 0, 100)`: 22% today, about 60% at LGM (−11 °F) | ice v2 line 1866 |
| Keyframes | ◆ on the Ice lane; tap lane to add or select; linear blend between keyframes; flat outside ends; a keyframe within 1.2% of the span "wins" and sets temperature | ice v2 `iceAt` line 1727; `kfNear` |
| Keyframe controls | Keyframe ice % 0–100, Delete keyframe, Add at current time | ice v2 Tweak |
| Sensitivity | 0–6, step 0.1, "% per °F" | ice v2 Tweak |
| Sea from temperature | interpolate knots; equilibrium default, 2,000-yr commitment option | ice v2 `KN`; Booky `/workspace/refs/landbox-scale-ice-research-2026-12-13.md` §2B |
| Snowline | +154 m per °C | ice v2; Booky §2D |
| Tundra band | by temperature anomaly | ice v2 `iceDraw` |
| Map readout | ❄ Ice % · °F `<small>`°C`</small>` · Sea m · Snowline m | ice v2 `iceReadouts` |
| Sample keyframes | 2 keyframes at 60% and 45% | ice v2 line 1724 |

Sea-level knots (Booky §2B), ΔT °C vs preindustrial:

| ΔT °C | −6.1 | −3 | 0 | 1.5 | 2 | 3 | 4 | 5 | 10 | 14 |
|---|---|---|---|---|---|---|---|---|---|---|
| Equilibrium, m | −130 | −65 | 0 | 6 | 9 | 15 | 20 | 28 | 55 | 65 |
| 2,000-yr commitment, m | −130 | −65 | 0 | ~3 | 4 | 7 | 14 | 20.5 | n/a | n/a |

Booky left open whether the slider uses commitment or equilibrium. The mockup defaults to equilibrium (`ICE.curve = 'eq'`).

### 4.4 Biomes, flora and animals

| Packet | Hook |
|---|---|
| 01 RESOLVE | `biomeAt(lat, lon)` gives the modern biome. Time does not change biome ids in the data. Any biome shift over time is new logic (proposal) |
| 02 flora | `lat_min`, `lat_max`, `resolve_realms` per species |
| 05 animals | Layer 0 spawn gate (biome, realm, lat, elevation). Layer 1 "Circadian & Seasonal Clock": `activity_cycle` drives day/night active vs rest; `seasonality_migration` drives hibernation, rut, molt, migration as "annual TimeKeeper overrides". Layer 2 uses season for altitudinal and long-distance migrants |

The Timeline supplies layer 1 with: day of year, season (skin.time), and year. Day/night needs an hour of day, which no v1.x Timeline stored; v2.0 has sun direction `v.az` and sun height `v.el` (Dawn/Noon/Dusk presets, `studio.js:563`). Mapping hour to those is a proposal.

Booky's open question (packet 05 §5) asked whether Ice Age states shift `lat_min`/`lat_max` dynamically or keep modern ranges only. **Locked (Josh, Dec 19, 2026): shift ranges dynamically as ice grows.** Applies to `lat_min`/`lat_max` in packet 02 (`02-flora-research/flora-fungi-14-biomes.csv`) and packet 05 (`05-animal-behavior-and-ranges/animals-behavior-ranges.csv`). How far a range moves per ice level is not specified in any source yet; that is a later design detail, not a reopening of the decision.

## 5. State schema and performance guardrails

Snapshot / keyframe format: see `timeline-schema.json`. Rule: a Timeline snapshot stores **parametric state** (time, span, sea, snow, season, scenario, events, ice keyframes), not terrain. Terrain stays in `historyLog`.

Guardrails, from Bob's alpha.11 review (`00-specs-and-reviews/v20-alpha11-bob-review.md`):

| Risk | Rule for Timeline |
|---|---|
| P1-2 heavy stroke uploads (~74 `texSubImage3D` per stroke frame) | A time tick must not replay strokes or re-upload pages unless sea or cover changed. Batch by tile |
| P1-3 forest cache | Do not clear `t.woods` on time ticks that do not change vegetation |
| P1-4 history only grows | Never push Timeline ticks into `historyLog`. Keep undo for edits only |
| P1-5 uploads clear forest | Same as forest cache |
| P1-7 edits in memory | alpha.12 added `recovery` autosave. Save Timeline state with it, throttled (v1.8 saved prefs 600 ms after change, line 5801) |
| Scrub cost | Keep v1.8 light scrub preview: UI every move, map at most every `scrubRate` ms (default 60), full update on release |
| Idle cost | Rendering is on demand (0 renders in 3 s idle). Pause stops the tick loop |

## 6. Locked decisions (Josh, Dec 19, 2026)

| # | Decision | Locked value | Note |
|---|---|---|---|
| 1 | Playback speed cycle | **1× / 5× / 10× / 50×** | v1.8 default (`SPEEDS`, line 6158) |
| 2 | Default time span on open | **6969 BC to 4200 AD** (−6969 to 4200) | v1.5.4 default bounds (`DEF_B`, line 4987). Deeper geological and Ice Age ranges stay available through scenario/era switching and the span chips (540 Ma, 1 Ma, 100 ka, 26 ka) |
| 3 | Ice Age species range overlays (TimeKeeper) | **Shift ranges dynamically as ice grows** | Uses `lat_min`/`lat_max` from packets 02 and 05. Shift amount per ice level not yet specified |

Implementation notes for decision 2 (not yet decided by Josh):
- v1.8's full span ends at 2030 (`FULL.hi`, line 5381), and the scenario curves in `timeline-scenario-data.json` end at 2025. Opening to 4200 AD needs an end bound of at least 4200, and a rule for values after the last curve point. Do not invent future curve values.

Still open, lower priority (not part of the 3 locked decisions):
- Recover v1.5.4 Bounds, dock Flood/Cindering tap-to-place, the dock graph, and the unsaved-edit prompt? None of these are in v1.8 (Flood and Cindering can still be added from the Events form).
- Snapshots: none existed in v1.x. Add parametric snapshots, or leave out?
- Sea-level curve for TimeKeeper: equilibrium or 2,000-yr commitment?
