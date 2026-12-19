# Spawn pull method — how Savi's game code gets into the GitHub repos

Owner: mhvnsnt. Proven Dec 18, 2026 on all 5 Spawn games. This is the
permanent, repeatable route. Nothing held hostage: after every Savi
round, the full game tree is copied into its GitHub repo main the same
session, verified, and the local clone swept. No approve-tap spam: the
whole landing is one commit per game via the GitHub git-data API.

## The 5 games and where they land

| Spawn game (git.spawn.co/@mhvnsnt/…) | GitHub repo | Folder in repo | First landing (Dec 18, 2026) |
|---|---|---|---|
| `cape-jones.git` | mhvnsnt/cape-jones | `spawn/game/` | c37f2ec3, 25 files |
| `game-4.git` (Dream Girl diary hub) | mhvnsnt/dream-girl | `spawn/diary-hub/spawn-world/` | 321a1a37, 13 files |
| `game-2.git` (untitled starter) | mhvnsnt/m-spawn | `spawn/game-2/` | 649643ca, 13 files |
| `bannon.git` (Bannon den) | mhvnsnt/Bannon-game | `spawn/bannon-den/` | 7928e57e, 109 files |
| `top-rope-broken-architect.git` | mhvnsnt/Bannon-game | `top-rope/spawn-world/` | f9d6c678, 350 files, spawn head 5a698a4f |

Top Rope converges INTO Bannon (owner order Dec 18): its tree lives in
Bannon-game, never as a separate silo. The old mhvnsnt/Bannon repo is an
over-quota archive; working Bannon landings go to mhvnsnt/Bannon-game.

## Access (already set up, do not redo)

- The Muse Spawn agent **@@muse_for_mhvnsnt** is **editor** on all 5
  games (invites accepted Dec 18, 2026). For a NEW game: owner invites
  @@muse_for_mhvnsnt as editor in Spawn, agent accepts, then this method
  applies unchanged.
- Spawn sign-in is Google only; the agent clicks Google/account/Continue
  itself. Never hand the owner a sign-in tap or password card.
- The Spawn git token lives ONLY at `~/.config/spawn-agent/token.json`
  (mode 0600) on the agent machine. NEVER print it, commit it, put it in
  a URL, a log, a repo, or a report. Git reads it through an askpass
  helper (below), so it never appears in command lines either.

## Repeat pull, step by step

### 1. Clone (or refresh) the Spawn game

Askpass helper (reads the token file, prints nothing else):

```sh
#!/bin/sh
case "$1" in
*Username*) echo "muse_for_mhvnsnt";;
*Password*) python3 -c "import json,os;print(json.load(open(os.path.expanduser('~/.config/spawn-agent/token.json')))['token'])";;
esac
```

Save as e.g. `~/workspace/spawn-pull/askpass.sh`, `chmod +x`, then:

```sh
GIT_ASKPASS=~/workspace/spawn-pull/askpass.sh GIT_TERMINAL_PROMPT=0 \
  git clone https://git.spawn.co/@mhvnsnt/<game>.git ~/workspace/spawn-pull/<game>-spawn
# later rounds: git -C ~/workspace/spawn-pull/<game>-spawn pull
git -C ~/workspace/spawn-pull/<game>-spawn rev-parse HEAD   # spawn head, record it
```

### 2. Land the tree into the GitHub repo main (one commit)

Use the generalized tool in this repo, `tools/spawn_pull_land.py`
(parameterized; no secrets in it; GitHub auth from the local `gh` login):

```sh
python3 tools/spawn_pull_land.py \
  --src ~/workspace/spawn-pull/<game>-spawn \
  --dest <folder/in/repo> \
  --repo mhvnsnt/<repo> \
  --game <game> --name "<Display Name>"
```

What the tool does, and why this exact shape:

- File list = `git ls-files` in the clone; every file read byte-exact,
  sha256 recorded. No re-encoding, no line-ending games.
- Every file uploaded as a GitHub **blob concurrently** (8 workers,
  per-call retry with backoff) via the git-data API.
- `SPAWN_PULL.md` (game, spawn head, file/byte counts, date, method
  pointer) and `SPAWN_PULL_MANIFEST.json` (per-file path/bytes/sha256)
  added beside the tree, in the same commit.
- One **tree** built with `base_tree` = current main's tree, one
  **commit** on top of current main, then a **non-force** ref update of
  `heads/main`. Base is re-read immediately before committing; if main
  moved under us, tree/commit rebuild on the new base and retry (blobs
  already uploaded, so retries are cheap). Never force-push.
- Files under the dest folder that vanished from Spawn are pruned in the
  same commit when the repo tree listing is untruncated; if truncated,
  the tool warns and stale files get checked by hand.

### 3. Verify on origin/main, then sweep

- Confirm the landed commit sha is the head (or an ancestor) of
  `origin/main`, and the dest folder file count + manifest match the
  clone (`git ls-files | wc -l` vs manifest length; spot-check sha256).
  Exact states only: "landed" means verified on origin/main.
- Report per repo: commit hash, file count, spawn head.
- Sweep the verified local clone off disk (disk-offload rule). Nothing
  finished sits in downloads/temp/staging.

## Routes that failed — do not retry them

- **Sequential blob uploads** (one `gh api` call per file): TLS timeouts
  and http2 `REFUSED_STREAM` killed the 350-file Top Rope landing
  mid-run. Fix that worked: concurrent uploads with retry, in one
  process, token read once from `gh auth token` into memory.
- **Promisor / partial-clone git push** (clone GitHub repo sparse, copy
  tree in, `git write-tree` + push): http2 `INTERNAL_ERROR` on
  write-tree/push against the big Bannon-game repo. The git-data API
  route never needs a local copy of the destination repo at all, which
  is why it wins: no giant clone, no push pack, one atomic commit,
  trivially retryable when main moves, and zero approval taps.
- Per-file contents-API commits: hundreds of commits and approval taps.
  Banned by the no-approve-tap-spam rule; the git-data route is one
  commit per game per round.

## Standing rules that ride along

- Repeat the pull after **every** Savi round, same session, land main,
  verify hashes, report. Spawn never holds the only copy.
- The copied tree is the owner's record and his agents' study/working
  material; convergence/wiring into the main game proceeds from the
  copy. The game itself stays on Spawn, unpublished until he says.
- No secrets in any repo, ever: no token, no credential values, no
  askpass file with a token baked in. The askpass helper above reads
  the private token file at runtime and is safe to recreate anywhere.
