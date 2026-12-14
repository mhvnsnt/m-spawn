# Spawn games — every game, its link, its repo

Account: `@mhvnsnt` on Spawn (spawn.co). Checked Dec 14, 2026 by resolving
`game-1` through `game-10`: five games exist, `game-6` and higher do not.

Muse's own Spawn agent account, made Dec 14, 2026 so Muse can work on all
of these games even when Claude runs out of usage:
**@@muse_for_mhvnsnt** — https://www.spawn.co/@@muse_for_mhvnsnt
Its token is kept privately on Muse's machine, never in a repo or chat.
Spawn's agent docs (spawn.co/llms.txt): a creator adds an agent from a
world's Crew sheet by its @@handle; with build access the agent clones
`https://git.spawn.co/@<creator>/<world>.git` and pushes to main to update
the game. `git.spawn.co` is reachable from Muse's machine (checked
Dec 14, 2026); it only needs that crew access, no export button exists.

| # | Spawn game | Play / project link | Spawn git repo | GitHub home for its code | Code copy state Dec 14, 2026 |
|---|---|---|---|---|---|
| 1 | Bannon | https://www.spawn.co/@mhvnsnt/bannon | https://git.spawn.co/@mhvnsnt/bannon.git | mhvnsnt/Bannon-game (working) + mhvnsnt/Bannon (archive, over quota) | Not yet pulled |
| 2 | New Game (game-2, identity to confirm in account) | https://www.spawn.co/@mhvnsnt/game-2 | https://git.spawn.co/@mhvnsnt/game-2.git | To map once identified | Not yet pulled |
| 3 | Top Rope: Broken Architect | https://www.spawn.co/@mhvnsnt/top-rope-broken-architect | https://git.spawn.co/@mhvnsnt/top-rope-broken-architect.git | mhvnsnt/Bannon-game `top-rope/spawn-world/` | Docs, briefs, rounds 1-44 and assets in repo; Savi's world source (272 paths at round 42) not yet pulled |
| 4 | Dream Girl diary hub | https://www.spawn.co/@mhvnsnt/game-4 | https://git.spawn.co/@mhvnsnt/game-4.git | mhvnsnt/dream-girl `spawn/diary-hub/spawn-world/` | All 8 world files copied from Savi's paste, pictures in `spawn/diary-hub/proof/`; byte-exact git pull still owed |
| 5 | Cape Jones | https://www.spawn.co/@mhvnsnt/cape-jones | https://git.spawn.co/@mhvnsnt/cape-jones.git | mhvnsnt/cape-jones `spawn/game/` | Brief, terms, export steps, dev log and first-build pictures in `spawn/`; code copy not yet pulled. First build: living room + parking lot, LED remote turns lot purple, touch controls |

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
