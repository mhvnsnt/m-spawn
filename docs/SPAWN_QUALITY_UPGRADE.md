# Spawn Games Quality Upgrade — audit, ranked waves, wave 1

Marq's order Dec 18, 2026: all Spawn games improved — worlds, models,
lighting, interactivity — to GTA VI + WWE 2K26 retail industry-standard
quality, high-level interactive games. Audited Dec 18/19 from the repo
copies landed that day (Spawn heads in each SPAWN_PULL.md). Top Rope:
Savi builds on Spawn, Muse messenger only there unless lifted; this plan
works/audits the repo copy and converges into Bannon. Nothing here is
published; all five stay unpublished until Marq says.

Standing laws applied: pull real systems/material from held repos wired
in by use; no procedural substitutes or prototype proof (prove on real
rigs/models, clean alphas); no hand-tooling; finish-first (one finished
playable/watchable thing first, draft proof, polish after); Duet pace
(small rapid waves, gate per piece, proof + dev log, land main); video
for movement, pictures for visuals, eye-checked, defects named; exact
states/percentages on proof only; free routes only; lawful held material
only.

## How scoring works (denominator stated, honest)

Each game scored /100 against retail GTA VI / WWE 2K26 standard:
10 categories × 10 — World scale/content, Models/rigs,
Materials/PBR, Lighting/post, Animation, Physics/collision,
NPC/crowd/AI, Interactivity/systems, UI/HUD, Audio.
A small intentional game (Dream Girl diary) scores low against a retail
open-world denominator by design; that is the gap to the named standard,
not a judgement of its brief. Scores move only on proof (video/picture
eye-checked), never on code volume.

## Audit (repo copies, Dec 18 2026)

### 1. Cape Jones — mhvnsnt/cape-jones `spawn/game/` (25 files)
Two night sets in one space (lounge + outdoor lot, doorway at x≈5),
lighting-hunt with remote: pick of four colours, apply, lamps correct,
sit on couch, spoken line, pictogram HUD (no text). Jones is Marq's real
rigged/textured Tripo GLB (140-joint update Dec 18, NormalGL+ORM maps,
custom rim/silhouette shader, six mocap loops, blink, remote on
RightHand). Set is procedural boxes/cylinders (`decor.js`) with only
4 PBR surfaces (walnut, asphalt, plaster, velvet); skyline is flat boxes.
Lighting: lib/light + lib/sky, sun intensity 0.12, custom rim — no
post chain, no contact-shadow quality, no reflections. Physics:
effectively none (1 collision reference in tree). No NPCs.
**Score 34/100** (World 3, Models 7, Materials 5, Lighting 4,
Animation 5, Physics 1, NPC 0, Interactivity 5, UI 5, Audio 4 — sum 39
raw, capped to 34 because set/world is procedural-box grade, the exact
thing retail standard replaces first).
Biggest gaps: set/world quality, lighting/post, physics/collision,
living world (NPCs, street life), material depth.

### 2. Top Rope: Broken Architect — mhvnsnt/Bannon-game `top-rope/spawn-world/` (350 files)
Largest by far: 247 JS, ~6.9 MB code. 2–4 player wrestling: clinch
chain (collar→rear→side→carry), light/heavy/strike+/grab/reverse/
finish, ropes rebound, corner climb/dive, pin/submission/rope-break,
momentum/stamina/injury/crowd-bonus systems, fitted GLB roster with
guarded retargeting, arena + crowd + island (x≈130) + remote brawl
sets (x=240/280/320), broadcast HUD, booth/setup screens, sun + 3
coloured lamps. Arena/world geometry still largely procedural boxes
(`arena.js`); known Dec 14 play defects (walking = missed running
grapple, HUD/labels) partly addressed since, not yet play-verified by
Marq. Converges INTO Bannon (Dec 18 order); Bannon-game already holds
the real 2K26 arena GLB (`assets/models/2k26/arena/arena2k26.glb`,
landed Dec 15 ca4c48f) and the M-Endorphin source-exact animation bank
(2,471/2,480 source-exact, landed 77a565c) — Top Rope does not yet run
on either.
**Score 48/100** (World 5, Models 6, Materials 4, Lighting 5,
Animation 6, Physics 5, NPC/crowd 5, Interactivity 7, UI 5, Audio 4,
minus unverified-play defects).
Biggest gaps: real 2K26 arena/models/animation bank not wired in,
procedural arena, play-verification, crowd depth, post/lighting.

### 3. Dream Girl diary hub — mhvnsnt/dream-girl `spawn/diary-hub/spawn-world/` (13 files)
Per-viewer illustrated diary: pink lockup opens to contents, cast-order
tabs/rows, swipe/arrow leafing both ways, curling page, paper-crackle
sound, sunny-bedroom backdrop texture, exact supplied figures (no
redrawing/slimming/skin-lightening), Valerie locked preview, no HUD/
score. Book/bedroom are textured quads (CDN page art), no 3D models,
no physics, lighting is baked into art.
**Score 18/100 vs retail denominator** (World 1, Models 1, Materials 3,
Lighting 2, Animation 2, Physics 0, NPC 0, Interactivity 4, UI 3,
Audio 2). Against its own diary brief it is the most finished of the
five; upgrade path is depth/presence, not turning it into an open world
unless Marq orders that.
Biggest gaps: 3D presence (real room, real light), page/paper physics,
cast presence beyond flat spreads.

### 4. Bannon den (house by a lake) — mhvnsnt/Bannon-game `spawn/bannon-den/` (109 files)
House/lake/island/dock/boat world: authored house (walls, roof,
shingles, hearth, lamps/lanterns/sconces, couch, bistro, radio with
tuner/sets/library), lib/physics + lib/water + lib/sdf + indirect
light + sky/tone/sound, Savi NPC with beat-scripted first-night
behaviour (dances at window, answers door, douses wisp fires, then
free-roam + ask/talk), wisps/fire, day hours/dusk clock, floor game,
basket/ball play. Geometry is authored procedural mesh (boxes/plan
system, LODs declared) with worn-material PBR; no real character GLBs
for cast, no crowd, interiors sparse vs retail.
**Score 38/100** (World 5, Models 3, Materials 4, Lighting 5,
Animation 3, Physics 5, NPC 4, Interactivity 6, UI 2, Audio 5,
minus procedural-geometry ceiling).
Biggest gaps: real models/furniture material, character rigs/animation
for Savi/cast, water/sky/lighting post, interior density.

### 5. game-2 (untitled starter) — mhvnsnt/m-spawn `spawn/game-2/` (13 files)
Empty Spawn starter: land/light/sky/geometry/follow/walk, avatar
capsule physics body, morning sun. No game, no models, no systems.
**Score 8/100** (engine defaults only). It is a blank slot: highest
leverage is choosing what it becomes, then building on a complete base
(mod-base law), never hand-building from the starter.

## Ranked upgrade waves (highest impact first, per game)

Held material named by home: Bannon-game 2K26 arena/audience GLBs
(`assets/models/2k26/arena/`), M-Endorphin source-exact animation bank
+ quality gate (mhvnsnt/M-Endorphin, 77a565c), Bannon referee-clean
175-joint hierarchy fix (d9ed3de), cape-jones Pantera/Tekken 7 King
skeleton + attires + Chowder moving-texture work (cape-jones main,
rounds 3–7), so-real Leonida world/layout data (mhvnsnt/so-real;
layout data only, no RAGE meshes — honest limit), XXXSL fitted-clothing
/ creator parts taxonomy (mhvnsnt/XXXSL docs/PARTS_TAXONOMY.md).

### Cape Jones
1. **Lighting/post on the real Jones** (wave 1, started — see below):
   retail 3-point + rim, AgX-grade tone, contact shadow; then port the
   values into Spawn lib/light + rim.js so the game itself carries it.
2. Set rebuild on real material: lounge/lot dressed from held
   Tekken 7 arena/set material + Chowder moving textures (curtains,
   suit, dancers' patterns — Dec 18 order), clean alphas, no boxes.
3. Physics/collision: lib/physics body, doorway/couch/lamp collision,
   cape cloth collision (round-5/6 cape work), foot IK planting.
4. Living street: NPC passers-by on real rigs (Brotherman/dancers
   Velvet/Roxie/Sable concept→rig route), nightlife lighting/vibes,
   GTA VI 2D-translation street dressing (held Leonida layout data).
5. Animation depth: full mocap set + visemes/brow (round 5–7 owed),
   sit/stand transitions, remote-hand IK.

### Top Rope → Bannon convergence
1. Wire real 2K26 arena + audience GLBs as default (procedural arena
   only when chosen; permanent no-fallback gate, Dec 18 law).
2. Animation bank swap: M-Endorphin source-exact paired animations +
   quality gate in, tired/velocity variants, exact pairing law.
3. Roster on referee-clean hierarchy, universal (whole roster, retail
   files), arms-fold/X-chest defect gate at 60 Hz audit.
4. Crowd/NPC depth + broadcast presentation (entrances, replays,
   commentary audio), lighting/post to 2K26 broadcast grade.
5. Play-verification wave: Marq play-test, HUD/labels/controls gate.
   (Savi builds on Spawn; Muse sends these as messenger briefs unless
   Marq lifts it — repo copy is the audit/convergence home.)

### Dream Girl
1. Real 3D bedroom presence: diary on a real desk/room, real window
   light/shade patch, paper PBR — supplied figures unchanged.
2. Page physics: curl/flip with paper stiffness, tab interaction,
   crackle audio synced to bend.
3. Cast presence: locked Valerie silhouette treatment, spread depth
   (parallax layers from supplied art, clean alphas, no redraw).

### Bannon den
1. Character upgrade: Savi/cast on real rigs (Bannon models stay in
   Bannon; referee-clean hierarchy), walk/talk/dance animation bank.
2. Interior/material pass: furniture/props PBR depth, hearth/fire
   light quality, radio/audio spatialisation.
3. Lake/water/sky post: reflections, dusk grade, weather; boat/dock
   physics interactions.
4. Systems depth: ask/talk outcomes, floor-game/basket scoring,
   day-cycle events — interactivity breadth to retail life-sim grade.

### game-2
1. Marq picks what it becomes. Recommendation: the hub-world slot
   (2K island free-roam to every sport/game, Dec 11 hub law) built on
   Bannon-game arena/island material — one base, every game reachable.
2. Until picked: no hand-built filler; starter stays clean.

## Wave 1 — started Dec 18/19, 2026

Pick: Cape Jones lighting on the real model (fastest real proof: the
140-joint Tripo Jones GLB + walk_clean clip already held, no credits,
no procedural substitute). Proof route executed: real round-7 Jones GLB, walk_clean clip, toon/ink
grade, amber (lounge) -> purple (lot) lighting crossfade — the game's
own two complaint colours — over the existing lot plate
(plate_nojones, existing material first). Stills eye-checked:
wave1_still.jpg (amber), wave1_still_purple.jpg (purple) in cape-jones
`spawn/quality/`. Defects named: side-profile walk only, white suit
washes pale under amber, cape reads near-black slab, contact shadow is
a soft ellipse not a cast shadow, plate is 2D board not the 3D set.
Video: DONE Dec 19 — `wave1-cape-jones-lighting-proof.mp4` landed
cape-jones main 3540eb2204 (spawn/quality/, blob 35ec0dd0 verified on
origin/main), 6 s / 24 fps / 144 frames / 1280x720, amber -> purple
crossfade + slow yaw arc, frames eye-checked at 0.2/2/3/4/5.8 s.
Route: incremental PNG frames from 4 workers then ffmpeg (survives
VM kills; two frames re-rendered after a restart truncated them).
Fixes in this pass: plate ghost smudge + baked contact shadow
clone-stamped out of plate_nojones from clean areas of the same
plate; tint multipliers capped <=1.0 + figure exposure 0.94 so the
white suit highlights stop blowing out. Updated stills
(wave1_still.png / wave1_still_purple.png) + wave1_render.py landed
in the same commit. Blender Eevee version (wave1_cape_lighting.py,
AgX 3-point) stays landed for a quiet machine.
Defects named after eye-check: hunched walk pose (known, round 7
fixing), cape reads near-black stiff slab, contact shadow is a soft
ellipse not foot-locked/cast, side profile only, plate is a 2D
board not the 3D set, faint tonal patch left of Jones where the
ghost was stamped out, white boots read near-barefoot.
Honest scope: lighting grade proven in stills on the real model; not
yet inside the Spawn game (port values to lib/light + rim.js = wave
1b), set still procedural boxes until wave 2.

## Dev log
- Dec 18/19: audit + plan landed m-spawn e52480426e; pointers cape-jones
  9a48021f93, dream-girl 4e9f12840d, Bannon-game 364b1dc7ab. Wave 1
  stills eye-checked + scripts landed cape-jones spawn/quality/;
  video render starved under VM load, rerun command above.
- Dec 19: wave 1 video finished + landed cape-jones main 3540eb2204
  (mp4 + PNG stills + render script, hashes verified); ghost/highlight
  fixes in, defects named above. Next: wave 1b port grade values into
  Spawn lib/light + rim.js.
