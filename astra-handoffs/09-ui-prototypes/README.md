# 09 · Landbox v2.0 UI prototypes (Mocky)

Josh exe (Dec 19, 10:27 PM AKST, verbatim: "EXE All"), relayed by Landbox. Prototypes only; no production app files were changed. Not published.

## Files (frozen, chmod 444)
| Prototype | Path | sha256 |
|---|---|---|
| The Wheel | /workspace/exports/landbox-v2-wheel-proto.html | fb3387d7f812240712774796cc53af7ffa39f07fb368929c4fe7f932a597a26f |
| Water tool palette | /workspace/exports/landbox-v2-water-palette-proto.html | 243b0ec81209608eba1641e686b8ae45165003cedecd71db2536d2e6343f5d0b |
| Plateau preview | /workspace/exports/landbox-v2-plateau-proto.html | 3dff68e60c9712e12033f8f65e45f57808c17527122632eb5c5f0006a0b4357d |

Each file is self-contained (no external scripts, fonts or CDNs) and works offline. The A/B/C switcher at the top changes the alternative. Terrain, animals and water are labelled "Sample terrain · prototype". Nothing from The Millennium is used.

## Alignment with the live v2.0 shell
- Checked the live shell at https://landbox-play.soleradish32.chatgpt.site/ (v2.0.0-alpha.12, "Canyon Country") at 390×844 and 1280×800. Screenshots: /workspace/scratch/v2-ui-prototypes/live/.
- Reused its chrome: dark brown translucent bars with gold edges, cream text, the top-left LANDBOX / Places pill, the top-right lock / info / temperature / sun / ⋯ group, and the bottom dock (Terraform · Water · Paint · Forest · Build · Move · undo). The dock is framing only; its buttons highlight but do not switch tools.
- The ✎ bar is Mock bar v2.3 (/workspace/mock-bar/versions.md). Its visible "Mock" wording was removed: the button shows only ✎, and the labels read "Open highlighter", "Highlighter" and "Drag to move". The status line reads "v2.3 · date". Its internal CSS/JS ids still contain "mockbar", but those are not visible. No other behaviour changed.

## 1. The Wheel (replaces the zoom buttons)
- **A · Smooth inertial drum:** a vertical drum that you flick. It glides with momentum and settles softly onto the nearest value. Calm and iPod-like, but the values are small.
- **B · Tactile click-wheel strip:** a tick ruler with crisp detents, plus context pills (Zoom · Seasons · Animals · Settings). The most precise and readable option.
- **C · Hybrid scrub + hold-to-switch ring:** drag to scrub. Press and hold to open a context ring to the left, then pick a context.
- Contexts: Zoom; Seasons (Spring/Summer/Fall/Winter, which recolour the map); Animals (bear, moose, salmon, eagle, wolf; tap the map to place the selected one); Settings (Brush Size, Time of Day, which changes the light). Input: vertical drag, flick, mouse wheel and arrow keys.

## 2. Water tool palette
- Seven illustrated SVG icons: Pour (bucket tipping), Drain (whirlpool), Flood (water rising over hills), Carve Channels (winding stream), Springs (bubbling fountain), Dams (brick wall holding water), Fish. The default is icon-only. The **Aa** button toggles tiny labels.
- **A · Storybook floating dock:** one row of round white badges above the bottom dock. Familiar and compact.
- **B · Big bubble cluster:** large coloured bubbles in a cluster at the lower right, easy for small fingers.
- **C · Split rail:** a vertical rail on the left, with water-shape tools (blue) separated from water-life tools (green/orange).
- Sandbox: pick an icon, then tap or drag. Pour adds water, Drain sinks a whirlpool pit, Flood raises the water level, Carve cuts a channel, Spring places a bubbling source, Dam places a wall, and Fish adds swimming fish. ↺ resets.

## 3. Plateau preview
- A 2.5D shaded-relief terrain with contour lines every 250 m (1,000 m lines are darker). Touch or drag to move the preview. Controls: target Height 0–3,000 m, Radius, edge Softness, ⬇ Stamp, ↶ Undo, ⟳ Reset. The "Preview on touch / Preview always" toggle switches between showing the preview only while touching and always showing it.
- **A · Translucent 3D contour ghost:** the resulting surface is drawn see-through with contours, a glowing target rim, and drop lines to the ground. The clearest "what it will look like" view.
- **B · Cross-section ghost + side bar:** a dashed footprint, a slice showing the resulting profile against the current ground, drop lines, and a live side elevation bar (current vs target, with an arrow). Best for judging how much will rise or be cut.
- **C · Color-banded stamp + arrows:** the footprint is coloured by elevation band, with a target-height badge and green up / red down arrows labelled in metres. Bold and playful, but less like the final terrain.

## Verification (headless Chrome only)
- Tested at 390×844 (touch emulation) and 1280×800 for all 3 files: 0 console or page errors. All 3 alternatives switch in each file.
- Wheel: flick inertia glides and settles on a detent in A, B and C. C hold opens the ring and switches context. Season, animal (placed on map), time-of-day and B season changes were confirmed through the state readout.
- Water: Pour, Carve, Spring, Dam, Flood and Fish each changed the sandbox state, and Reset restored it. Drain showed a swirl and pit on screen, but the water total barely moved in the short test window. Labels toggle works.
- Plateau: moving the Height slider changes the preview. Stamp commits (terrain sum changed), Undo restores the exact previous terrain, and Reset returns to the start. The mode toggle, Radius and Soft sliders update. Fixed a bug where moving the mouse from the terrain to Stamp cleared the preview spot, so Stamp did nothing.
- ✎ bar: opens to the drawing tools, a stroke draws, and Done closes it and restores the controls, in all 3 files at both sizes.
- Visible text, title, aria-labels, titles and placeholders contain no "mock"/"mockup". No fixed controls are offscreen, and none overlap except the open ✎ bar's own overlay. Plateau's sample tag was moved on phones so it no longer sits under the control panel.
- Screenshots: /workspace/scratch/v2-ui-prototypes/ (wheel-f-*, water-f-*, pf-*, *-bc-*-bar*.png).
- **UNTESTED:** real iPhone and physical touch screen. That includes flick feel and inertia on a real device, hold-to-open timing, finger accuracy on the bubbles and sliders, and performance on a real GPU. Also untested: published GitHub Pages URLs (not published yet), and whether children can read the icons without labels (needs Josh or kids to try it).

## Next
Landbox publishes to joshwake.github.io/landbox-demos and bundles for Astra. Josh picks an alternative for each prototype. Nothing goes into the app without Josh's exe.
