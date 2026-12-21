# M Spawn — Slice 1 builder brick

Boss order 2026-12-14: reverse-engineer Spawn, build ours better inside
Bannon. This is Slice 1 from `../SPAWN_REVERSE_ENGINEERED.md` /
`../SPAWN_STYLE_BUILDER_PLAN.md`: builder panel in a live match.
**Prototype brick only — shipped HTML not edited yet.**

## What it does

- **BUILD button** (bottom-right, above touch controls) opens a
  picture-card tray — no word lists. 20 cards from packed assets:
  table, announcer desk, barricade, LED wall, barrel, stairs, chair,
  torch, light rig, searchlight, titantron, entrance, crowd ×2,
  Bannon / Viper / Titan / Kage / Golem / Jager (portrait cards).
- **Tap card → tap floor** to place (raycast to floor plane, snapped to
  a 1 m grid), or press **A** to drop at the next free ring-side slot.
- **Drag** a placed piece to move it (grid-snapped). **X** turns,
  **Y** copies, **B** deletes (or cancels placement). Keyboard A/B/X/Y
  mirror the buttons.
- **Layout auto-saves**: `localStorage["bannon_builder_layout"]` and the
  URL hash (`#build=<base64url JSON>`), updated on every edit.
  **SHARE LINK** copies/shares the URL — opening it rebuilds the same
  arena. Hash state wins over saved layout on boot.
- **CLEAR** wipes the built layout.
- Real GLBs load via `THREE.GLTFLoader`, scaled to card height, grounded
  at y=0. Missing/unpacked asset → colored placeholder box stays, so the
  layout still works and proves on screen.

## Integration points (discovered in BANNON_v150.html)

- `scene`, `camera`, `renderer` are script-scope globals (not on
  `window`, except `window.renderer` sometimes) — brick reads them via
  bare-global lookup with `window.*` fallback.
- `window.arenaGroup` exists but `buildArena()` rebuilds it; brick keeps
  its own `MSPAWN_BUILDER` group on the scene and re-attaches on a 1.5 s
  check, so arena rebuilds don't eat built pieces.
- Internal `loadGLB(url, height, onOk)` and `_spawnProp(f, part)` are
  not exported; brick uses `THREE.GLTFLoader` directly with the same
  scale-to-height + ground-at-zero pattern as `loadGLB`.
- `window.toast(msg)` used when present; own toast otherwise.
- Asset paths are same-origin relative (`assets/...`), matching the
  packed Bannon-play tree. Override with `window.MSPAWN_ASSET_BASE`
  before loading the brick if assets live elsewhere.
- Degrades gracefully: no THREE/scene → panel still opens, cards place
  to ring-side grid slots in layout state, share link still works;
  pieces spawn when a scene appears.

## Load it (when boss says wire it in)

```html
<script src="mspawn_builder.js"></script>  <!-- after the game script -->
```

API: `window.MSPAWN.place(id,x,z)`, `.layout()`, `.load(layout)`,
`.shareHash()`, `.clear()`, `.toggle()`, `.catalog`, `.items()`.

## Proof steps (gate: seen on screen)

1. Serve Bannon-play locally / open the playable link with the brick
   injected; start QUICK FIGHT.
2. Tap BUILD → tap TABLE card → tap floor ring-side: table appears.
   Repeat barricade + Viper. Drag table, X-turn it, Y-copy, B-delete copy.
3. Tap SHARE LINK, open the link fresh (new tab/phone): same layout
   standing in the match. Screenshot/video both.
4. Reload without hash: saved layout returns from localStorage.
5. `node --check mspawn_builder.js` passes (done at build time).

Not done until step 3 is seen on screen — partial until then.
Next slices: talk-to-build, publish/My Arenas, 2-player rooms.
