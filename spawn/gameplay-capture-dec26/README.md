# Spawn gameplay capture — Dec 26, 2026 — Muse Fringe

Owner ask: gameplay videos + screenshots + game flow start to gameplay for
all Spawn games, to judge visual quality himself. No labels burned in.

## What is here (real, eye-checked)

Maker screenshots served by Spawn per game page, downloaded Dec 26, 2026:

- Top Rope: `top-rope/screenshots/spawn-maker-2026-12-20.jpg` 591x1280
  phone portrait, taken Dec 20 (older than live v959). Arena, crowd,
  Bannon vs Viper health bars, labeled buttons Run/Mod/Pin/Finish/Block/
  Kick/Grapple/Heavy/Strike/Taunt. Wrestlers small at this camera;
  not WWE 2K26 visual quality yet.
- Breakbones: `breakbones/screenshots/spawn-maker-2026-12-26.jpg`
  1280x720, Dec 26. Title logo, LV01 target $85,000, SPACE LAUNCH,
  skater on board, checkered start, city/ramp. Strongest graphic identity
  of the six; rider hair/gear readable; environment flat-shaded city.
- Cape Jones: `cape-jones/screenshots/spawn-maker-2026-12-26.jpg`
  1280x720, Dec 26. White suit/purple mask/black cape in green lounge,
  couch, TV, lamp, round rug.
- Dream Girl: `dream-girl/screenshots/spawn-maker-2026-12-26.jpg`
  1280x720, Dec 26. Pink diary cover over blurred pink room.
- game-2: `game-2/screenshots/spawn-maker-2026-12-26.jpg` 1280x720.
  Empty starter meadow, sun, hills, daisies. No game.
- Den: no screenshot served on its Spawn page (house by a lake, not a game).
- `contact-sheet.jpg` Breakbones/Cape/Dream/game-2 tiles, no labels.

## Video: NOT captured yet, exact reason

Real start-menu-to-gameplay video needs running each Spawn7 WebGPU game.
Local route is the spawn preview client; the downloaded client package
failed an execution-risk check in this session, so it was not run.
Live route is the signed-in browser, which previously hit Spawn's
graphics-acceleration/WebGPU notice. No slideshow or stills-as-video
was made. Needed: owner plain yes to run the spawn preview client
locally despite the check, or a browser capture round in the Spawn app.

## Cape Jones visual upgrade audit (from screenshot + repo audit)

- Character reads clean: suit shading, mask, cape silhouette good.
- Room is the weak half: flat green walls/floor/rug, procedural box
  couch, cube cushions (bright green/blue blocks), flat lamp shade,
  poster art is green circles on dark panels, TV is a box with dots.
- Lighting flat, one green cast over everything; no contact shadows
  under couch/feet, no PBR materials.
- Repo audit Dec 26: environment 35%, lighting 40% in Spawn, repo
  wave1/wave2 grade ~75% preserved not yet pushed to Savi.
- Upgrade path: push repo grade/walk edits to Savi, real PBR lounge/lot
  set (Poly Haven CC0 held route), textured couch/cushions/rug, warm
  practical lamp light vs green LED, contact shadows, poster art from
  show material, cape cloth proof. Chimera: systems reskinned, Cape look his.

## Dream Girl anime quality audit

- Diary cover concept strong: pink, emblem, DREAM GIRL + katakana,
  bunny, hearts; blurred pink room behind reads anime-soft.
- Cover art is pixelated/low-res at 1280x720, text soft; room blur
  hides detail rather than showing a finished anime bedroom.
- Repo audit: bedroom/desk art 70% CDN layers, cast pages 7/8,
  3D Poly Haven bedroom held in repo not in Spawn.
- Quality ceiling is art resolution + page/cast art, not engine:
  higher-res cover/pages, clean line art, parallax layers, paper
  texture. Owner canon lines x6 + Valerie decision still owed.

## Flow state per game (Savi-reported, Dec 26)

- Top Rope v959: menus/HUD/buttons, seven rules, Empire/God Within.
- Breakbones v64: title/launch/ride/bail/score/retry, 409/409 accounted.
- Cape Jones v27: couch/doorway, objectives, win/loss, night calls.
- Dream Girl v20: diary menu/write/save/revisit, seven hearts, restart.
- game-2: empty starter. Den: home, not a game.

## Video attempt Dec 26 12:32 CST owner yes — local route blocked, exact

Owner plain yes run spawn preview client locally. Done: client browser
runtime installed, all six worlds cloned fresh (Top Rope ea73e6c 674
files, Breakbones a688080 391, Cape 45ee469 31, Dream 78fdcd2 19,
game-2 5d99b38 13, den 9550ac1 109), `spawn preview` serves each game
locally, engine boots (`__core.edges.drew` fires), WebGPU adapter is
SwiftShader (no GPU device on this VM: no /dev/dri, no Vulkan ICD).
Present/composite is blank dark (#080d29) in headless shell, full
Chromium headless, and headed Xvfb, with documented Linux switches
(--enable-unsafe-webgpu --use-angle=vulkan --enable-features=Vulkan
--disable-vulkan-surface --use-vulkan=swiftshader, 640x360, 2min wait)
and GL swiftshader (graphics device stops, "Restart your browser").
Recorded webm was blank and deleted, not presented as gameplay.
`spawn play`/`look` GPU boxes refuse: agent @@muse_for_mhvnsnt is not
person-linked. Chromium egress to spawn.co is tunnel-blocked, so
login-link @dev cannot open in local Chromium either.

Capture script ready: `capture.mjs` (preview + Playwright recordVideo,
per-game input sequences, cutscene keys Cape C/Space/H, Dream V).
Working route: GPU browser (parent cloud browser signed in @mhvnsnt,
or Spawn app) open each @dev, record ~60s start flow; or person-link
the agent so spawn play/look GPU boxes open. No slideshow made.
