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
| 1 | Bannon (den — house by a lake, not a game) | https://www.spawn.co/@mhvnsnt/bannon | https://git.spawn.co/@mhvnsnt/bannon.git | mhvnsnt/Bannon-game (working) + mhvnsnt/Bannon (archive, over quota) | Den only, no wrestling content; code copy not yet pulled; version unconfirmed Dec 18 |
| 2 | Untitled game (game-2, empty starter — identity confirmed Dec 14) | https://www.spawn.co/@mhvnsnt/game-2 | https://git.spawn.co/@mhvnsnt/game-2.git | None needed while empty | Nothing built as of Dec 14; Dec 18 version/state unconfirmed, recheck owed |
| 3 | Top Rope: Broken Architect | https://www.spawn.co/@mhvnsnt/top-rope-broken-architect | https://git.spawn.co/@mhvnsnt/top-rope-broken-architect.git | mhvnsnt/Bannon-game `top-rope/spawn-world/` | Bannon-game main 3c2d523 (Dec 18 17:24 CST): rounds 4o-4s logged in top-rope/docs/DEV_LOG.md, 4r result in, 4s sent (skin/garment split gate); rigged 21/21, motion gates 21/21, visual 16/21. Savi world source code copy still owed; Spawn version unconfirmed Dec 18 (v436 was Dec 14) |
| 4 | Dream Girl diary hub | https://www.spawn.co/@mhvnsnt/game-4 | https://git.spawn.co/@mhvnsnt/game-4.git | mhvnsnt/dream-girl `spawn/diary-hub/spawn-world/` | dream-girl main e83eecc (Dec 18 12:35 CST, show work CUT 001R v9); Spawn diary-hub docs frozen at Dec 14, no repo evidence game-4 changed since; byte-exact git pull still owed; Spawn version unconfirmed Dec 18 (~v12 was Dec 14) |
| 5 | Cape Jones | https://www.spawn.co/@mhvnsnt/cape-jones | https://git.spawn.co/@mhvnsnt/cape-jones.git | mhvnsnt/cape-jones `spawn/game/` | cape-jones main e08be55 (Dec 18 17:25 CST, Claude Turnaround round 4 merged); spawn/DEVLOG.md has Dec 18 Savi Tripo round; PR #477 Purple Lot 3D open, conflicting, NOT merged; code pull into spawn/game/ still owed; Spawn version unconfirmed Dec 18 (~v8 was Dec 14). First build: living room + parking lot, LED remote turns lot purple, touch controls |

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
