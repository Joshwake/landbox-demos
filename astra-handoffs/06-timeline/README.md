# Astra Handoff Packet #6: Timeline & TimeKeeper (local draft)

- Status: **DRAFT for Josh's review.** Josh locked the 3 Timeline defaults on Dec 19, 2026 (see Locked decisions below). Not pushed to GitHub. No app files changed. Building needs Josh's own exe.
- Prepared by Landbox, Dec 19, 2026 (AKST).
- Target: Landbox v2.0, `v2.0.0-alpha.12` "Canyon Country" or later. Local copy of alpha.12: `/workspace/scratch/mmi34-sliders/`.
- Goal: build the Timeline back into v2.0 with every Timeline control, speed step and setting that existed in v1.x.

## Files

| File | What it is |
|---|---|
| `README.md` | This brief |
| `timeline-v2-spec.md` | Full spec: parity checklist with sources, v2.0 placement, time model, world hooks, state and performance, locked decisions |
| `timeline-schema.json` | Default config Astra can import: speeds, spans, epoch markers, event types, snapshot format, TimeKeeper ice parameters |
| `timeline-scenario-data.json` | Scenario curves and events copied verbatim from v1.8 `SC_DATA` (Realistic Earth: 48 events; Fun Earth: 35 events) |

## Read first

1. `timeline-v2-spec.md` section 1 (parity checklist). Nothing on that list may be dropped.
2. Source of truth for the UI: `/workspace/exports/landbox-world-v1.8.html` (frozen, sha256 prefix 58646c38). It is the last v1.x build and has the most complete Timeline.
3. v2.0 architecture: `/workspace/scratch/mmi34-sliders/` (alpha.12) and the alpha.11 reviews in `/workspace/landbox-demos/astra-handoffs/00-specs-and-reviews/`.

## What to build

| Phase | Scope | Why |
|---|---|---|
| **A. Timeline MVP** | Timeline bar + Detail sheet with the v1.8 controls: play/speed cycle 1×/5×/10×/50×, day steppers, scrub with heat strip, event markers, prev/next event, + Event, date readout and entry, span chips, Lanes / Date / Events / Scenario tabs, scrub preview rate, revegetation rate, value editor. The year sets sea level from the scenario curve. | Restores what v1.x had |
| **B. TimeKeeper expansion** | Ice caps driven by one temperature (Auto vs Keyframes override), sea-level curve, snowline, tundra band, frozen-hex lock, from the ice cap mockup v2. NPC circadian/seasonal clock from packet 05. **Required:** Ice Age species range overlays shift dynamically as ice grows (locked Dec 19). | TimeKeeper scenario controls; mockup only so far |

## Locked decisions (Josh, Dec 19, 2026)

| # | Decision | Locked value |
|---|---|---|
| 1 | Playback speed cycle | **1× / 5× / 10× / 50×** (v1.8 default) |
| 2 | Default time span on open | **6969 BC to 4200 AD** (`-6969` to `4200`). Deeper geological and Ice Age ranges stay available through scenario/era switching and the span chips (540 Ma, 1 Ma, 100 ka, 26 ka). |
| 3 | Ice Age species range overlays (TimeKeeper) | **Shift ranges dynamically as ice grows.** Shift each species' `lat_min`/`lat_max` from packet 02 (`02-flora-research/flora-fungi-14-biomes.csv`) and packet 05 (`05-animal-behavior-and-ranges/animals-behavior-ranges.csv`) with the ice state. The shift amount per ice level is not specified in any source yet. |

## Locked rules

- Speed toggle must come back and stay. Josh flagged on Dec 12 that the Timeline lost its speed toggle. Use the v1.8 cycle **1× → 5× → 10× → 50×**.
- UI outside Tweak stays as is unless Josh asks. Adding the Timeline is what Josh asked for; do not move or restyle v2.0's existing top bar, rails, shelf or tool bar to make room without his ok.
- Tweak sheet (especially Advanced) may be reorganized. The v1.8 speed toggle lives on the Timeline bar, not in Tweak (tweak audit, Dec 14).
- Temperatures: °F first, °C muted. Everything else metric.
- Mobile tap targets 44 px or more where space allows.
- Seasons toggle: Josh scrapped Seasons "for now" on Dec 13, 2026 (8:09 PM). v1.8 hides the button and keeps the code. Do not expose it again without Josh.
- No build without Josh's exe.

## Cross-references (published bundle: `/workspace/landbox-demos/astra-handoffs/`)

| Packet | Use for Timeline |
|---|---|
| `00-specs-and-reviews/v20-alpha11-bob-review.md` | P1 performance bugs the Timeline must not make worse |
| `01-resolve-14-biomes/BRIEF.md` | `biomeAt(lat, lon)` for biome readouts at a date |
| `02-flora-research/flora-fungi-14-biomes.csv` | `lat_min`, `lat_max`, `resolve_realms` for flora ranges |
| `05-animal-behavior-and-ranges/global-14-biome-animal-behavior.md` | 6-layer NPC state machine; layer 1 is the circadian and seasonal clock; `lat_min`/`lat_max` shift with ice (locked) |

Note: the local folder `/workspace/projects/astra-handoffs/` uses older numbering (03 = small animals, 04 = animal behavior). The published bundle numbering above is the one to cite.
