# Spawn games — every game, its link, its repo

Account: `@mhvnsnt` on Spawn (spawn.co). First checked Dec 14, 2026 by
resolving `game-1` through `game-10`: five projects exist, `game-6` and
higher do not. Rechecked Dec 18, 2026 (see "Dec 18, 2026 check" below):
the Make page listed the @mhvnsnt projects and Top Rope's Talk to Savi
showed Round 4s posted ~42 min before 18:21 CST with Savi replies present,
but the browser run failed before finishing per-project version checks, so
current Spawn version numbers are UNCONFIRMED and owed a recheck. Last
confirmed versions remain Dec 14: Top Rope v436, cape-jones ~v8, game-4 ~v12.

Muse's own Spawn agent account, made Dec 14, 2026 so Muse can work on all
of these games even when Claude runs out of usage:
**@@muse_for_mhvnsnt** — https://www.spawn.co/@@muse_for_mhvnsnt
Its token is kept privately on Muse's machine, never in a repo or chat.
Spawn's agent docs (spawn.co/llms.txt): a creator adds an agent from a
world's Crew sheet by its @@handle; with build access the agent clones
`https://git.spawn.co/@<creator>/<world>.git` and pushes to main to update
the game. `git.spawn.co` is reachable from Muse's machine (checked
Dec 14, 2026); it only needs that crew access, no export button exists.

| # | Spawn game | Play / project link | Spawn git repo | GitHub home for its code | Repo sync / code copy state Dec 18, 2026 |
|---|---|---|---|---|---|
| 1 | Bannon (den — house by a lake, not a game) | https://www.spawn.co/@mhvnsnt/bannon | https://git.spawn.co/@mhvnsnt/bannon.git | mhvnsnt/Bannon-game (working) + mhvnsnt/Bannon (archive, over quota) | Den only, no wrestling content; CODE COPIED Dec 18 2026: mhvnsnt/Bannon-game `spawn/bannon-den/` commit 7928e57e (109 files, SPAWN_PULL.md + hash manifest) |
| 2 | Untitled game (game-2, empty starter — identity confirmed Dec 14) | https://www.spawn.co/@mhvnsnt/game-2 | https://git.spawn.co/@mhvnsnt/game-2.git | mhvnsnt/m-spawn `spawn/game-2/` | CODE COPIED Dec 18 2026: mhvnsnt/m-spawn `spawn/game-2/` commit 649643ca (13 files, SPAWN_PULL.md + hash manifest) |
| 3 | Top Rope: Broken Architect | https://www.spawn.co/@mhvnsnt/top-rope-broken-architect | https://git.spawn.co/@mhvnsnt/top-rope-broken-architect.git | mhvnsnt/Bannon-game `top-rope/spawn-world/` | Bannon-game main 3c2d523 (Dec 18 17:24 CST): rounds 4o-4s logged in top-rope/docs/DEV_LOG.md, 4r result in, 4s sent (skin/garment split gate); rigged 21/21, motion gates 21/21, visual 16/21. SAVI CODE COPIED Dec 18 2026: mhvnsnt/Bannon-game `top-rope/spawn-world/` commit f9d6c678 (350 files, Spawn head 5a698a4f, SPAWN_PULL.md + hash manifest, verified on origin/main). Top Rope CONVERGES INTO BANNON per owner order Dec 18 20:41 CST — not a separate thing; convergence wiring into Bannon systems proceeds from this copy. CONVERGENCE PULL ROUND 2 Dec 26, 2026: v894 tree, Bannon-game main f974b4e5 (640 files, spawn head 0ebea71f; diff vs prior 1f65f7b: +67 added, 18 changed, 0 removed, manifest verified origin/main). CONVERGENCE PULL ROUND 3 Dec 26, 2026: v909 tree, Bannon-game main 5de299b6 (658 files, 50,363,070 bytes, spawn head 46862bd1; diff vs 0ebea71f: +18 added, 16 changed, 0 removed, manifest verified origin/main) |
| 4 | Dream Girl diary hub | https://www.spawn.co/@mhvnsnt/game-4 | https://git.spawn.co/@mhvnsnt/game-4.git | mhvnsnt/dream-girl `spawn/diary-hub/spawn-world/` | dream-girl main e83eecc (Dec 18 12:35 CST, show work CUT 001R v9); Spawn diary-hub docs frozen at Dec 14, no repo evidence game-4 changed since; CODE COPIED Dec 18 2026: mhvnsnt/dream-girl `spawn/diary-hub/spawn-world/` commit 321a1a37 (13 files, SPAWN_PULL.md + hash manifest) |
| 5 | Cape Jones | https://www.spawn.co/@mhvnsnt/cape-jones | https://git.spawn.co/@mhvnsnt/cape-jones.git | mhvnsnt/cape-jones `spawn/game/` | cape-jones main e08be55 (Dec 18 17:25 CST, Claude Turnaround round 4 merged); spawn/DEVLOG.md has Dec 18 Savi Tripo round; PR #477 Purple Lot 3D open, conflicting, NOT merged; CODE COPIED Dec 18 2026: mhvnsnt/cape-jones `spawn/game/` commit c37f2ec3 (25 files, SPAWN_PULL.md + hash manifest). First build: living room + parking lot, LED remote turns lot purple, touch controls |
| 6 | Breakbones: Hall of Meat | https://www.spawn.co/@mhvnsnt/breakbones-hall-of-meat | https://git.spawn.co/@mhvnsnt/breakbones-hall-of-meat.git | mhvnsnt/Breakbones-hall-of-meat `spawn/game/` + mhvnsnt/Bannon-game `crossgame-packs/breakbones-dec26/spawn-world/` | Invite to @@muse_for_mhvnsnt accepted Dec 26, 2026 (editor). CODE COPIED Dec 26, 2026: Breakbones-hall-of-meat main 012faacc (31 files, 95,284 bytes, spawn head e3cc1c6a, SPAWN_PULL.md + hash manifest, verified origin/main); same tree Bannon-game main 338ade45 crossgame. Savi v26 private Dec 25, owner play-test owed. CONVERGENCE PULL ROUND 2 Dec 26, 2026: v32 tree, Breakbones-hall-of-meat main 7c7c2141 + Bannon-game main bdd910ff crossgame (31 files, spawn head 2796fcbe; diff vs e3cc1c6a: contact.js changed, 0 removed, manifest verified origin/main). CONVERGENCE PULL ROUND 3 Dec 26, 2026: current tree unchanged, spawn head 2796fcbe, 31 files, 0 added/changed/removed vs round 2; both repo manifests verified origin/main, no new commit needed) PULL JAN 1, 2027: v85 tree, Breakbones-hall-of-meat main 352b9a64 (392 files, 110,836,401 bytes, spawn head e610d101; +361 added, 20 changed, 0 deleted vs Dec 26 v32, manifest verified origin/main; AGENT_COMMS rule 1ae74694: everything Breakbones from Spawn into Hall of Meat repo after every Savi round, Bannon copy optional per owner Jan 1 18:49 CST, no Bannon copy this round). PULL JAN 1, 2027 v125: v125 live public, 5 plays, 3 players, achievements and boards in, selling offer shown not clicked; Breakbones-hall-of-meat main 4835ec03 (422 files, 110,950,691 bytes, spawn head 2ff29565; +30 added, 23 changed, 369 unchanged, 0 vanished vs v85 pull, manifest verified origin/main, zero deletions; AGENT_COMMS 784c980d). PULL JAN 1, 2027 v150: Breakbones-hall-of-meat main c837dd44 (438 files, 111,063,117 bytes, spawn head 82f0acc9; +16 added, 13 changed, 409 unchanged, 0 vanished vs v125 pull, manifest verified origin/main, zero deletions). PULL JAN 1, 2027 v158: owner approved copying clone despite execution-risk flag; Breakbones-hall-of-meat main 04cf5cd3 (440 files, 111,081,709 bytes, spawn head 3488440; +2 added, 5 changed, 433 unchanged, 0 vanished vs v150 pull, manifest verified origin/main, zero deletions). PULL JAN 1, 2027 v167: owner approved copying clone despite execution-risk flag, all future Breakbones pulls approved; Breakbones-hall-of-meat main 2acee9c0 (442 files, 111,104,941 bytes, spawn head e781fa1a; +2 added, 8 changed, 432 unchanged, 0 vanished vs v158 pull, manifest verified origin/main, zero deletions). PULL JAN 1, 2027 v188: owner approved all future Breakbones pulls; Breakbones-hall-of-meat main 6598a66f (452 files, 111,153,386 bytes, spawn head b3a04ff7; +10 added, 18 changed, 424 unchanged, 0 vanished vs v167 pull, manifest verified origin/main, zero deletions) PULL JAN 1, 2027 v189: owner approved all future Breakbones pulls; Breakbones-hall-of-meat main 92de6ff3 (453 files, 111,163,176 bytes, spawn head 00a56679; +1 added, 10 changed, 442 unchanged, 0 vanished vs v188 pull, manifest verified origin/main, zero deletions). PULL JAN 1, 2027 v207: owner approved all future Breakbones pulls; Breakbones-hall-of-meat main 023289e8 (463 files, 111,228,224 bytes, spawn head ba4fc455; +10 added, 11 changed, 442 unchanged, 0 vanished vs v189 pull, manifest verified origin/main, zero deletions). PULL JAN 1, 2027 v228: owner approved all future Breakbones pulls; Breakbones-hall-of-meat main bcc56237 (469 files, 111,252,908 bytes, spawn head be061570; +6 added, 23 changed, 440 unchanged, 0 vanished vs v207 pull, manifest verified origin/main, zero deletions). |

## Savi, per game

Savi is Spawn's builder inside each game. Each game has its own Savi
thread; rounds, briefs and reports are logged in the matching repo
(cape-jones `spawn/DEVLOG.md`, dream-girl `spawn/diary-hub/DEV_LOG.md`,
Bannon-game `top-rope/docs/DEV_LOG.md`). No agent account can wake Savi
directly (Spawn's budget law); agent pushes reach her as rows the creator
sees on the next turn.

## Spawn's rules on pulling code out (already quoted in the repos)

Under "You can": "Projects are git repos and an outside agent like Claude
Code or Codex can pull them."
Under "You can't": "Use Savi to build for other engines or platforms."
"No porting to Roblox, Steam, Unity, etc." "And please don't prototype
here just to ship the version that works somewhere else." Accounts that
mostly use Spawn that way get banned. So: copies in Marq's repos are his
record and his agents' study material; the games themselves stay on
Spawn, private and unpublished until Marq says otherwise.

## Export steps, every round

1. With crew access, clone the game's git repo above.
2. Copy everything except `.git/` into the GitHub home in the table.
3. Commit, push, merge to main the same session. Nothing sits in
   downloads, temp, a browser session, or only on Spawn.
4. Log Marq's words and Savi's report verbatim in that repo's dev log.

## Dec 18, 2026 check (owner order 17:45 CST)

- Spawn browser check opened the Make page, listed the @mhvnsnt projects,
  and viewed Top Rope's Talk to Savi: Round 4s was posted ~42 min before
  18:21 CST Dec 18 with Savi replies present. Muse sent NO new Dec 18
  direction message to Savi, to avoid duplicating the other crew's rounds
  4o-4s already in flight.
- The browser run failed before finishing per-project version checks.
  Current Spawn version numbers for all five projects are therefore
  UNCONFIRMED — do not quote Dec 14 versions (Top Rope v436, cape-jones ~v8,
  game-4 ~v12) as current. Recheck owed.
- Repo side verified Dec 18: Bannon-game main 3c2d523 (17:24 CST, Top Rope
  4r result / 4s sent, dev log current through 4o-4s, rigged 21/21, motion
  gates 21/21, visual 16/21); cape-jones main e08be55 (17:25 CST, Claude
  Turnaround round 4; PR #477 Purple Lot 3D open/conflicting, not merged;
  Dec 18 Savi Tripo round in spawn/DEVLOG.md); dream-girl main e83eecc
  (12:35 CST); m-spawn was stale at Dec 14 state until this sync.
- Still only on Spawn / owed: per-project current version numbers; Savi
  world-source code copies for Top Rope (`top-rope/spawn-world/`), Cape
  Jones (`spawn/game/`), and game-4 byte-exact pull
  (`spawn/diary-hub/spawn-world/`); game-2 and bannon den state recheck.
- Savi builds Top Rope, Muse is messenger only. Standing direction for
  Savi: M-Endorphin source-exact animations/rig fixes cross into Bannon,
  Bannon models never go into M-Endorphin, referee-clean models, HUD and
  labeled buttons always stay on.


---

## PULL THE REAL FILES/CODE, NO HAND-TOOLING (owner order 2026-12-18 20:46 CST, emphatic, Bannon/Top Rope convergence + all games)

Show fixes/improvements on VIDEO and keep improving by pulling GTA VI, Lyra/Unreal, WWE 2K26 and every other named game's actual files/code — physics, boning, skinning, meshing, rigging, animation, cloth, collision, the industry-standard way each system is really done — instead of hand-tooling substitutes that keep producing defects/bugs. Research and audit first: the fixes already exist in the held material, agents have access to them, laziness/hand-tooling is why defects persist. This law goes in AGENTS.md, the repos, workflows, pipelines and handoff documents so every agent follows it without being told again.

### Top Rope converges into Bannon (owner order 2026-12-18 20:41 CST)

Top Rope (Spawn.co) converges into Bannon: mix both branches together, Top Rope material fixes/adds to Bannon and vice versa; it is not a standalone silo. Video proof per wave. Savi builds Top Rope; Muse is messenger only for Top Rope unless the owner lifts that. HUD and labeled buttons always stay (names, life bars, labeled controls; text dumps off never means HUD off). Referee-clean standard: every model, fighters included, as clean as the referee/source — no crush/twist/cross/fold; agents audit/watch proof themselves and name defects, never make the owner name them. Source-exact animations first (exactly like the source on both models), then real physics variation on top so moves are not canned and can land/hit differently each time. No procedural ring fallback: the high-quality 2K-parts ring/mat is default; procedural only when the player chooses it, and fallback must fail loud, never silently show.

## Code copy COMPLETE Dec 18, 2026 (supersedes all 'copy owed/awaiting yes' text above)

Owner said yes Dec 18 2026 20:36-20:37 CST: copy all Spawn code into the
repos, merge to main, each game in its appropriate repo. Done for all five
current Spawn heads, each with SPAWN_PULL.md + SPAWN_PULL_MANIFEST.json
(per-file SHA-256):

- Cape Jones -> mhvnsnt/cape-jones `spawn/game/` c37f2ec3 (25 files)
- Dream Girl (game-4) -> mhvnsnt/dream-girl `spawn/diary-hub/spawn-world/` 321a1a37 (13 files)
- game-2 -> mhvnsnt/m-spawn `spawn/game-2/` 649643ca (13 files)
- Bannon den -> mhvnsnt/Bannon-game `spawn/bannon-den/` 7928e57e (109 files)
- Top Rope: Broken Architect -> mhvnsnt/Bannon-game `top-rope/spawn-world/` f9d6c678 (350 files, Spawn head 5a698a4f, verified on origin/main)

Top Rope converges INTO Bannon per owner (Dec 18 20:41 CST): mix both
branches together, Top Rope material fixes/adds to Bannon and vice versa,
video proof per wave; the copy above is the clean Savi tree inside Bannon,
not a standalone silo. Repeat the pull after every future Savi round.
No credentials in any repo; Spawn sign-in Google only, agent clicks.

## Dec 26, 2026 convergence pull (owner order)

Convergence loop: repo material into Savi, Savi work pulled back into
repos, wired, landed main merged clean, then back into Savi; divergent
branches mix and converge without deleting anything. Same for all games.

Pulled Dec 26, 2026 (Spawn heads, files, repo commits):
- Top Rope: Broken Architect head 1f65f7b2, 573 files (was 350 Dec 18;
  +223 added, 66 changed, 0 gone) into Bannon-game `top-rope/spawn-world/`,
  commit 8c50b48. Private v868 per Savi Dec 26, partial.
- Bannon den head 70c34853, 109 files, only AGENTS.md changed since
  Dec 18, into Bannon-game `spawn/bannon-den/`, commit 8c50b48.
- Cape Jones head 1bd16454, 25 files, only AGENTS.md changed in Spawn
  since Dec 18, into cape-jones `spawn/game/`, commit ff4978f.
  Repo-side Dec 19 unhunched-walk edits preserved in place, not yet in
  Spawn; push back to Savi next round.
- game-4 Dream Girl diary hub head cbe65534, 13 files, only AGENTS.md
  changed in Spawn since Dec 18, into dream-girl
  `spawn/diary-hub/spawn-world/`, commit 9f2eb90. Repo-side book/diary
  edits preserved in place.
- game-2 head 2d385f68, 13 files, only AGENTS.md changed since Dec 18,
  into m-spawn `spawn/game-2/`, commit f70a19b. Still empty starter.
- Breakbones: Hall of Meat (private v26 Dec 25, 0 plays): git pull
  BLOCKED, `git.spawn.co/@mhvnsnt/breakbones-hall-of-meat.git` not found
  for @@muse_for_mhvnsnt (never invited to build; missed Dec 14
  inventory). Browser step owed: invite @@muse_for_mhvnsnt to build on
  Breakbones, accept, then pull into Breakbones-hall-of-meat repo.
  All six projects private/unpublished, 0 plays/likes/reviews Dec 25.
