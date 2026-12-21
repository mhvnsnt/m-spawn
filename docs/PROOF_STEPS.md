# M Spawn Slice 1 — browser proof sequence

Build under test: `index_mspawn.html` (BANNON_v150.html + mspawn_builder.js
injected inline at end of file, marker `<!-- M SPAWN Slice 1 builder -->`).
Verified before proof: `node --check` passes on source and on the script
extracted back out of the injected HTML; BUILD button code present
(`btn.id = 'mspawn-build'`, label `BUILD`); file size 11,988,644 bytes.

## Setup (assets must resolve)

Asset paths in the game and builder are relative (`assets/...`), so the
test file must be served from a root that has the packed `assets/` tree
beside it — i.e. as `index.html` at the Bannon-play root, or a local
server rooted at a folder containing both this file (renamed index.html)
and `assets/`. Opening it from the `mspawn/` folder alone will load the
game shell but models will fall back to placeholders.

## Proof sequence (exact)

1. Open the served page once. Wait for the game menu
   (PLAY / QUICK FIGHT / CREATION SUITE / UNIVERSE / ROSTER / OPTIONS).
   Screenshot: menu + BUILD button visible bottom-right.
2. QUICK FIGHT → default fighters (BANNON vs VIPER) → FIGHT → START MATCH.
   Wait until the match renders (real models, ropes, posts). Screenshot.
3. Tap **BUILD**. Picture-card tray opens (20 cards). Screenshot.
4. Tap **TABLE** card → tap floor ring-side. Table appears, grid-snapped.
5. Repeat: **BARRICADE** card ring-side, **VIPER** card ring-side.
   Screenshot: all three standing in the live match.
6. Drag the table to a new spot. Select it, press **X** (turn),
   **Y** (copy), select the copy, press **B** (delete).
   Screenshot after turn/copy; copy gone after delete.
7. Tap **SHARE LINK**. URL now ends with `#build=<state>`. Copy it.
8. Open that link fresh (new tab, ideally phone). Start QUICK FIGHT →
   START MATCH. Same layout standing in the match without touching BUILD.
   Screenshot/video — this is the gate shot, side by side with step 5.
9. Reload the page with the hash removed. Saved layout returns
   (localStorage `bannon_builder_layout`). Screenshot.
10. Tap **CLEAR**. Built pieces gone, match continues. Screenshot.

## Pass / fail

- PASS: steps 3–9 all seen on screen, step 8 layout matches step 5.
- FAIL named plainly if: no BUILD button, tray doesn't open, tap-to-place
  does nothing, pieces are placeholder boxes when packed assets are
  present, share link opens empty, or saved layout doesn't return.
- Console check during proof: `window.MSPAWN` exists,
  `MSPAWN.layout()` returns the placed pieces, no red errors from the
  builder brick.

Not uploaded anywhere — local test file only, boss order 2026-12-14.
