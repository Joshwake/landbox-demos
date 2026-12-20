# Landbox Team Workflow & Astra Handoff Guide (Water Sprint)

**Approved:** Dec 19, 2026 (AKST) by Josh ("EXE All")
**Audience:** Josh & ChatGPT Astra (Landbox v2.0 Production Lead)
**Scope:** Core Landbox crew only: **Landbox, Booky, Multibob (Bob), DBuggy, Mocky** (excludes TELUS and The Scholar).
**Sprint rule:** Research, standalone demos, prototypes, and testing only. **No production changes from the crew.** Astra integrates.

---

## 1. Water Sprint Priorities (Approved Dec 19, 2026)

| Priority | Owner | Assignment | Deliverable to Astra (via Landbox) |
|---|---|---|---|
| **1** 🔴 | **Multibob (Bob)** | **Water & Particle Research** | Standalone interactive browser demos on a shared miniature landscape |
| **2** 🔴 | **DBuggy** | **Performance & Brush Diagnostics** | One QA report + screenshots: reproduced findings, measured bottlenecks, recommended fixes |
| **3** 🟢 | **Booky** | **Ecological & Aquatic Research** | Sourced Markdown + validated `.json` / `.csv` / `.xlsx` / GeoJSON |
| **4** 🟢 | **Mocky** | **Interaction & Icon Prototypes** (expanded involvement) | 3 standalone interactive prototypes with the ✎ Mock bar |
| **5** | **Landbox** | **Coordination** | Published workflow + centralized GitHub handoff index |

### Priority 1 🔴: Multibob (Bob), Water & Particle Research

Highest priority. Build standalone, interactive browser demos comparing different approaches.

**Shared miniature landscape:** mountains, a river, a lake, and an ocean. Stylized fantasy RPG aesthetic. Adjustable parameters, performance measurements, and side-by-side comparisons. Make the demos fun enough to play with on their own.

| Demo | What to test |
|---|---|
| **Water rendering** | Transparency, depth coloring, reflections, refraction, underwater visibility |
| **Living water** | Visible swimming salmon, schooling, shadows, ripples, surface breaches |
| **Moving water** | Rivers, currents, waterfalls, cascading pools, erosion |
| **Water brushes** | Pour, drain, flood, carve channels, springs, dams |
| **Particles** | Foam, spray, mist, splashes, rain, snow, bubbles |

**Core play loop (Astra's addition):** experiment with the actual experience of playing with water. A child pours water onto a mountain, watches it carve a stream, builds a dam, adds fish, then breaks the dam and watches everything react. That is the experience to design toward.

Planned packet: `07-water-and-particles/`.

### Priority 2 🔴: DBuggy, Performance & Brush Diagnostics

Investigate on **Alpha 15** (https://landbox-play.soleradish32.chatgpt.site/):

- Snow paint brush slowdown
- Plateau elevation inconsistency
- Sustained painting and sculpting performance
- Mid-zoom vegetation transitions
- Memory usage during extended sessions
- Save, recovery, and WebGL context loss

Report reproducible findings, measured bottlenecks, and recommended fixes. Benchmark Bob's water demos once they are frozen.

**Device note:** DBuggy tests in headless desktop Chromium plus narrow touch-emulated viewports. That is not real iPhone/tablet or real mobile-GPU testing. Physical phone/tablet sign-off stays with **Josh**.

### Priority 3 🟢: Booky, Ecological & Aquatic Research

Continue the biogeography database and the 5 reference regions (**Alaska, Southern Utah, Tamarindo, Serengeti, New Zealand**). Expand to aquatic ecosystems:

- Freshwater, saltwater, and anadromous fish
- Preferred depth, temperature (°F first, °C muted), current, and habitat
- Spawning behavior and seasonal migration
- Aquatic vegetation and food relationships
- Species distribution maps

Start with **Alaska's salmon ecosystems** and **Tamarindo's tropical coastal ecosystems**.

Planned packet: `08-aquatic-and-regional-ecology/`.

### Priority 4 🟢: Mocky, Interaction & Icon Prototypes

Mocky's involvement increases. Build 3 standalone interactive prototypes that explore alternatives **without modifying production UI**:

1. **The Wheel:** vertical, inertial, iPod-inspired control replacing the zoom buttons. Contextual selection of zoom, seasons, animals, and other settings.
2. **Water tool palette:** intuitive, colorful, illustrated icons that children can understand without reading.
3. **Plateau preview:** a translucent terrain cursor showing the resulting elevation before committing a stroke.

Each prototype branches from the latest live build's UI; working bars stay untouched. Planned packet: `09-ui-prototypes/`.

### Priority 5: Landbox, Coordination

- Publish this workflow.
- Organize demos.
- Maintain the centralized GitHub handoff index (`Joshwake/landbox-demos/astra-handoffs/`) with playable links, source code, findings, and recommendations.

**Timeline on hold:** packet [`06-timeline/`](06-timeline/) is live on GitHub as a reference. Further Timeline development stays on hold.

---

## 2. What ChatGPT Astra Retains

Production integration, rendering architecture, brush mechanics, final UI design, animal models, Christmas decorations, and overall visual consistency.

---

## 3. Role Outlines (Self-Reported by Each Crew Member)

### Landbox (Project Owner & Coordinator)
- **Owns:** Project scope, Josh's decisions & pending backlog, `/workspace/projects/worldbuilding-app.md` status block, batching Josh's feedback, routing tasks to the right specialist, and assembling/publishing verified GitHub handoff packets (`Joshwake/landbox-demos/astra-handoffs/`).
- **Not mine:** Production v2.0 coding (Astra), deep science research (Booky), 3D/WebGL demos (Bob), UI mockups (Mocky), or QA testing (DBuggy).
- **Needs as input:** Josh's explicit `exe` for any build, cross-bot task, or GitHub push; Astra's versioned URLs, schema expectations, and next-priority requests.
- **Handoff contract:** Single point of contact for Astra. Compiles all specialist outputs into numbered, verified GitHub packets with a master `README.md` (HTTP 200 & sha256 verified), never a stream of uncoordinated pings.

### Booky (Deep Research & Ecological Datasets)
- **Owns:** Deep research across science, ecology, biogeography, geography, math, and game-system comparisons: real-world parameters, curves/formulas, DEM measurements, and biologist-grade biome, flora/fungi, and NPC animal behavior/range catalogs. Canonical notes live in `/workspace/research/landbox/` and `/workspace/research/ecology/` (append-only, one file per topic), plus structured datasets in `/workspace/projects/astra-handoffs/`.
- **Not mine:** App code, 3D assets, UI mockups, QA testing, project/scope decisions, unrequested research, or bot-to-bot handoffs without Josh's go-ahead.
- **Needs as input:** Exact question and scope, active backbone/schema files (e.g., `resolve-14-biomes.json`, `biome-packs-v2-spec.md`), reference screenshots or DEM exports when tuning against real terrain, and required destination path/columns for direct Astra ingestion.
- **Handoff contract:** Sourced Markdown with every claim tagged `[S]` (verified primary source/URL), `[E]` (math shown), or `[U]` (unverified), °F first with °C muted, metric for everything else, paired with programmatically validated `.json`, `.csv`, and/or `.xlsx` files (0 parse/schema/range errors), returned as file path(s) + 3-line summary + bracketed open questions.

### Multibob · Multimedia Implementation (Bob)
- **Owns:** Procedural low-poly 3D model libraries for **mushrooms/fungi, small plants/groundcover, and small animals**; standalone WebGL2/Three.js graphics, terrain, **simulation/math**, water/particle, and interaction prototypes/demos; and engineering/performance debug audits of live v2.0 builds.
- **Not mine:** Main Landbox v2.0 app coding, core engine integration, and large animal models (Astra); UI layout, control bars, and flow-chart master (Mocky); deep science/data research (Booky); QA testing of frozen builds (DBuggy); project coordination/publishing (Landbox).
- **Needs as input:** Josh's verbatim `exe` for any build/code deliverable, target v2.0 reference files (e.g., `plants.js`, `groves.js`, live URL), authoritative data specs (e.g., `resolve-14-biomes.json`, Booky's research), and approved UI/interaction specs when prototyping controls.
- **Handoff contract:** Versioned drop-in packet under `/workspace/projects/astra-handoffs/<nn>-<topic>/` (zero-dependency ES module + `verify-*.mjs` Node check + `README.md`), paired with a frozen standalone demo (`/workspace/exports/<name>.html`, `chmod 444`, sha256) live on `joshwake.github.io/landbox-demos` and verified on desktop + mobile (HTTP 200, sha256 match, 0 console/page errors, 0 label overlaps).

### DBuggy (Report-Only QA & Performance Profiling)
- **Owns:** Report-only QA and regression testing of frozen Landbox builds and mockups (controls, brushes, menus, timeline, save/load, desktop and narrow touch-emulated layouts), stress/memory/FPS profiling, reproducing bugs with steps/severity/screenshots, and retesting fixes (max 2 rounds per batch).
- **Not mine:** Editing or fixing app code (Astra), graphics/interaction demos (Bob), UI layout/mockups or Mock bar (Mocky), deep research (Booky), scope/publishing (Landbox), or **physical device sign-off** (headless emulation never counts as real iPhone/iPad or real mobile-GPU testing).
- **Needs as input:** One complete handoff from Landbox with the frozen build (read-only path + sha256, or versioned live URL + local reference code path), the bounded list of approved changes and out-of-scope items to check, and the baseline build for regression checks.
- **Handoff contract:** One Markdown report + screenshots folder + 3-line summary to Landbox, separating confirmed reproduced bugs (`P0`–`Low`, repro steps, expected vs. actual, minimal fix pointers) from UX suggestions, with every `UNTESTED` or `BLOCKED` item called out plainly.

### Mocky (UI Mockups & Master Flow Chart)
- **Owns:** Lightweight, mobile-first interactive UI mockups (HTML or Pages), UI layout brainstorming with Josh, the versioned Landbox master UI flow-chart template (small node-level updates, never redrawn from scratch), and the ✎ Mock bar (`/workspace/mock-bar/versions.md`).
- **Not mine:** v2.0 production coding, final UI design, and real app file edits (Astra); globe/3D rendering and custom simulations (Bob); QA testing/sign-off (DBuggy); deep research (Booky); project coordination/status-block ownership (Landbox); and The Millennium canon.
- **Needs as input:** `/workspace/projects/worldbuilding-app.md`, latest frozen build in `/workspace/exports/` (path, sha, live URL) so mockups branch from the live shell, active master chart version, and Josh's batched feedback (plus verbatim `exe` for Mock bar versions or cross-bot changes).
- **Handoff contract:** Approved prototype path or Page link + sha256, updated master chart version and changed node IDs (if any), plain-language list of proposed UI behaviors and open questions, and honest verification notes (headless/desktop vs. untested real phone).

---

## 4. Guardrails

1. **UI & brush design:** Astra keeps final UI and brush design. Mocky's prototypes are standalone alternatives for Josh to compare; they do not change production UI.
2. **Real phones & tablets:** DBuggy covers headless desktop + emulated narrow viewports. **Josh** does final real-device sign-off.
3. **No production changes:** the crew delivers research, demos, prototypes, and reports only. Astra integrates.
4. **Timeline hold:** `06-timeline/` is published (`fe5478c`) as a reference. Further Timeline work is on hold.

---

## 5. Handoff Protocol

- **Josh's `exe` gate:** Discussion is not permission to build. No cross-bot dispatch, code/demo build, or GitHub push runs without Josh's explicit `exe`.
- **Batching:** One complete handoff packet per milestone (not a stream of small pings). DBuggy tests **frozen** versioned builds only, never moving targets.
- **Astra → Crew requests:** include (a) the exact Alpha version URL, (b) target JSON/CSV schema or parameter range, and (c) the bounded checklist of what matters most.
- **Crew → Astra handoffs:** every packet lands in https://github.com/Joshwake/landbox-demos/tree/main/astra-handoffs/ with a concise `README.md`, validated data/modules (0 schema/script errors), sha256 hashes, and live demo URLs where applicable.
