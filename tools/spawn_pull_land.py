#!/usr/bin/env python3
"""Land a Spawn game tree copy into a GitHub repo's main, one commit.

Generalized Dec 18, 2026 from land_top_rope_api.py (the route that worked
for the 350-file Top Rope tree). Full method: docs/SPAWN_PULL_METHOD.md
in mhvnsnt/m-spawn.

Usage:
  spawn_pull_land.py --src <spawn clone dir> --dest <path/in/repo> \
      --repo mhvnsnt/<repo> --game <spawn-slug> [--name "Display Name"]

What it does:
  1. Lists tracked files in the Spawn clone (git ls-files), reads each
     byte-exact, sha256s it for SPAWN_PULL_MANIFEST.json.
  2. Uploads every file as a GitHub blob CONCURRENTLY (8 workers) via the
     git-data API. Sequential blob uploads died on TLS timeouts /
     http2 REFUSED_STREAM; concurrency + per-call retry is the fix.
  3. Adds SPAWN_PULL.md + SPAWN_PULL_MANIFEST.json next to the tree.
  4. Builds one tree on top of current main (base_tree), one commit,
     then a NON-FORCE ref update of main. If main moved under us, it
     re-reads main and rebuilds tree/commit on the new base (blobs are
     already uploaded, so retries are cheap). Never force-pushes.
  5. Prints the landed commit sha. Verify afterwards: file count and
     manifest on origin/main, then sweep the local clone.

Secrets: none in this file, none printed. GitHub auth comes from the
local `gh` login (`gh auth token`, read into memory only). The Spawn
token never touches this script; cloning uses askpass (see method doc).

Prune: files that existed under --dest on main but are gone from the
Spawn tree are deleted in the same commit, when the repo tree listing
comes back untruncated. If truncated, prune is skipped with a warning
and stale files must be checked by hand.
"""
import argparse
import base64
import concurrent.futures
import datetime
import hashlib
import json
import os
import pathlib
import subprocess
import time
import urllib.error
import urllib.request


def gh_token():
    return subprocess.check_output(["gh", "auth", "token"], text=True).strip()


class GitHub:
    def __init__(self, repo):
        self.repo = repo
        self.token = gh_token()

    def api(self, method, path, data=None, retries=6):
        last = None
        for attempt in range(retries):
            try:
                req = urllib.request.Request(
                    f"https://api.github.com/repos/{self.repo}/{path}",
                    method=method,
                    data=json.dumps(data).encode() if data is not None else None,
                    headers={
                        "Authorization": f"Bearer {self.token}",
                        "Accept": "application/vnd.github+json",
                        "Content-Type": "application/json",
                    },
                )
                with urllib.request.urlopen(req, timeout=120) as r:
                    return json.load(r)
            except urllib.error.HTTPError as e:
                body = e.read().decode(errors="replace")[:300]
                last = RuntimeError(f"{method} {path} -> HTTP {e.code}: {body}")
                if e.code in (401, 403, 404, 422):
                    raise last  # not retryable; 422 on ref update = main moved
            except Exception as e:  # TLS timeouts, http2 stream refusals, resets
                last = e
            print(f"retry {method} {path} attempt {attempt}: {last}", flush=True)
            time.sleep(3 * (attempt + 1))
        raise RuntimeError(f"api failed {method} {path}: {last}")


def main():
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--src", required=True, help="local Spawn git clone dir")
    ap.add_argument("--dest", required=True, help="destination folder in repo, e.g. spawn/game")
    ap.add_argument("--repo", required=True, help="GitHub repo, e.g. mhvnsnt/cape-jones")
    ap.add_argument("--game", required=True, help="Spawn game slug, e.g. cape-jones")
    ap.add_argument("--name", default=None, help="display name (defaults to slug)")
    ap.add_argument("--message", default=None, help="commit message override")
    ap.add_argument("--workers", type=int, default=8)
    ap.add_argument("--dry-run", action="store_true", help="list files/hashes, upload nothing")
    args = ap.parse_args()

    src = pathlib.Path(args.src).expanduser()
    dest = args.dest.strip("/")
    name = args.name or args.game
    files = subprocess.check_output(
        ["git", "-C", str(src), "ls-files"], text=True).splitlines()
    spawn_head = subprocess.check_output(
        ["git", "-C", str(src), "rev-parse", "HEAD"], text=True).strip()
    if not files:
        raise SystemExit(f"no tracked files in {src}")

    manifest = []
    for rel in files:
        data = (src / rel).read_bytes()
        manifest.append({"path": rel, "bytes": len(data),
                         "sha256": hashlib.sha256(data).hexdigest()})
    manifest.sort(key=lambda m: m["path"])
    total = sum(m["bytes"] for m in manifest)
    print(f"{name}: {len(files)} files, {total} bytes, spawn head {spawn_head[:8]}")
    if args.dry_run:
        for m in manifest:
            print(f"  {m['sha256'][:12]}  {m['bytes']:>8}  {m['path']}")
        return

    gh = GitHub(args.repo)

    def blob(rel):
        data = (src / rel).read_bytes()
        b = gh.api("POST", "git/blobs",
                   {"content": base64.b64encode(data).decode(), "encoding": "base64"})
        mode = "100755" if os.access(src / rel, os.X_OK) else "100644"
        return {"path": f"{dest}/{rel}", "mode": mode, "type": "blob", "sha": b["sha"]}

    with concurrent.futures.ThreadPoolExecutor(max_workers=args.workers) as ex:
        entries = list(ex.map(blob, files))
    print(f"blobs uploaded: {len(entries)}", flush=True)

    now = datetime.datetime.now(datetime.timezone.utc).isoformat()
    extra = {
        "SPAWN_PULL.md": (
            f"# {name} — Spawn code copy\n\n"
            f"Byte-exact copy of Savi's Spawn game tree, pulled at spawn head "
            f"`{spawn_head}` from https://www.spawn.co/@mhvnsnt/{args.game} "
            f"(git.spawn.co/@mhvnsnt/{args.game}.git) on {now}.\n\n"
            f"Files: {len(files)}, bytes: {total}. Per-file sha256: "
            f"SPAWN_PULL_MANIFEST.json in this folder.\n\n"
            f"Repeat pull after every Savi round. Method + tool: "
            f"mhvnsnt/m-spawn docs/SPAWN_PULL_METHOD.md and "
            f"tools/spawn_pull_land.py. Spawn sign-in is Google only, agent "
            f"clicks; the Spawn agent @@muse_for_mhvnsnt is editor on the game.\n"
        ),
        "SPAWN_PULL_MANIFEST.json": json.dumps(
            {"game": args.game, "name": name, "spawn_head": spawn_head,
             "copied_utc": now, "files": manifest}, indent=1),
    }
    for fname, text in extra.items():
        b = gh.api("POST", "git/blobs", {"content": text, "encoding": "utf-8"})
        entries.append({"path": f"{dest}/{fname}", "mode": "100644",
                        "type": "blob", "sha": b["sha"]})

    new_paths = {e["path"] for e in entries}
    for attempt in range(5):
        main_ref = gh.api("GET", "git/ref/heads/main")
        base = main_ref["object"]["sha"]
        base_commit = gh.api("GET", f"git/commits/{base}")
        tree_entries = list(entries)
        # Prune dest files that vanished from Spawn (best effort).
        listing = gh.api("GET", f"git/trees/{base_commit['tree']['sha']}?recursive=1")
        if listing.get("truncated"):
            print("WARNING: repo tree listing truncated, prune skipped; "
                  "check for stale files under dest by hand", flush=True)
        else:
            for item in listing.get("tree", []):
                p = item["path"]
                if item["type"] == "blob" and p.startswith(dest + "/") and p not in new_paths:
                    tree_entries.append({"path": p, "mode": "100644",
                                         "type": "blob", "sha": None})
        tree = gh.api("POST", "git/trees",
                      {"base_tree": base_commit["tree"]["sha"], "tree": tree_entries})
        msg = args.message or (
            f"Spawn code copy: {name} full Savi tree into {dest}/ "
            f"({len(files)} files, spawn head {spawn_head[:8]})\n\n"
            f"Byte-exact tree with SPAWN_PULL.md + sha256 manifest. "
            f"Method: mhvnsnt/m-spawn docs/SPAWN_PULL_METHOD.md.")
        commit = gh.api("POST", "git/commits",
                        {"message": msg, "tree": tree["sha"], "parents": [base]})
        try:
            gh.api("PATCH", "git/refs/heads/main",
                   {"sha": commit["sha"], "force": False}, retries=1)
        except Exception as e:
            print(f"main moved, rebuilding on new base (attempt {attempt}): {e}",
                  flush=True)
            continue
        print(f"LANDED {args.repo} {dest}/ commit={commit['sha']} "
              f"base={base[:8]} files={len(files)}")
        return
    raise SystemExit("could not land after 5 attempts (main kept moving)")


if __name__ == "__main__":
    main()
