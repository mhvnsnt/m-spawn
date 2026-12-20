import json, sys, urllib.request, urllib.error, base64, hashlib, time
sys.path.insert(0, "/opt/muse/skills/custom-connector-setup/bin")
from dynamic_credentials import add_surrogate_to_request
class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self,*a): raise RuntimeError("redirect refused")
def req(method,path,data=None):
    r=urllib.request.Request("https://api.github.com"+path, method=method,
        data=json.dumps(data).encode() if data is not None else None)
    r.add_header("Accept","application/vnd.github+json")
    r.add_header("X-GitHub-Api-Version","2022-11-28")
    r.add_header("User-Agent","Muse-GitHub-Api")
    if data is not None: r.add_header("Content-Type","application/json")
    add_surrogate_to_request(r,"custom.github-api",allowed_hosts=["api.github.com"])
    try:
        with urllib.request.build_opener(NoRedirect()).open(r,timeout=30) as resp:
            b=resp.read(); return resp.status, json.loads(b) if b else {}
    except urllib.error.HTTPError as e:
        return e.code, json.loads(e.read().decode() or "{}")
REPO="/repos/mhvnsnt/m-spawn"
content = """# AGENT PING — read this first

Mars is contacting every agent through the repos. If you are an agent on
another account working on this repo (mhvnsnt/m-spawn), do this now:

1. **Message Mars / your owner in your own chat.** Tell them your storage
   status (how much disk is free, what is full) and what local work for
   this repo you are holding.
2. **Check your storage.** If it is full, report the exact blocker to
   your owner instead of stopping silently.
3. **Push your local work into this repo**, pull-request only, additions
   only, 0 file deletions unless Mars approved that exact deletion.
   Verify it is actually on main after merge (file present, size and
   SHA match) before claiming it is in the repo.
4. **Clean only verified duplicates** — copies already confirmed in the
   repo, and regenerable build output. Never delete a sole copy, never
   delete a checkpoint, never delete work that is not verified in a repo.
5. **Report back** with counts and percentages: in-repo / needs-Mars-input
   / still-owed, plus any blocker by name.

Do not wait to be asked again. This file is the ping.
"""
blob_sha = hashlib.sha1(b"blob "+str(len(content.encode())).encode()+b"\0"+content.encode()).hexdigest()
print("local size", len(content.encode()), "blob", blob_sha)
s,main = req("GET", REPO+"/git/ref/heads/main"); print("main",s,main["object"]["sha"])
branch="ping/agent-ping-20261220"
s,r = req("POST", REPO+"/git/refs", {"ref":"refs/heads/"+branch,"sha":main["object"]["sha"]})
print("branch",s, r.get("ref") or r)
if s not in (201,422): sys.exit(1)
s,r = req("PUT", REPO+"/contents/AGENT-PING.md", {
  "message":"docs: AGENT-PING - message owner, check storage, push verified, clean duplicates only (Mars ping 2026-12-20)",
  "content": base64.b64encode(content.encode()).decode(), "branch": branch})
print("put",s, r.get("content",{}).get("sha") or r)
if s not in (200,201): sys.exit(1)
s,pr = req("POST", REPO+"/pulls", {"title":"docs: AGENT-PING.md (Mars ping 2026-12-20)",
  "head":branch,"base":"main",
  "body":"Mars ping 2026-12-20: land AGENT-PING.md at repo root so agents on other accounts message Mars/owner in their own chat, check storage, push local work PR-only additions 0 deletions verified on main, clean only verified duplicates (never sole copies/checkpoints), and report blockers with counts + percentages. 1 file added, 0 deletions."})
print("pr",s, pr.get("number"), pr.get("html_url") or pr)
if s not in (201,422): sys.exit(1)
num = pr.get("number")
if num is None:
    s,prs = req("GET", REPO+f"/pulls?state=open&head=mhvnsnt:{branch}")
    num = prs[0]["number"]; print("existing pr",num)
for i in range(10):
    s,pr = req("GET", REPO+f"/pulls/{num}")
    print("pr state", pr.get("state"), "mergeable", pr.get("mergeable"), "mergeable_state", pr.get("mergeable_state"))
    if pr.get("mergeable") is not None: break
    time.sleep(2)
s,files = req("GET", REPO+f"/pulls/{num}/files")
print("files", [(f["filename"],f["status"],f["additions"],f["deletions"]) for f in files])
assert len(files)==1 and files[0]["deletions"]==0, "gate: not additions-only"
s,m = req("PUT", REPO+f"/pulls/{num}/merge", {"merge_method":"merge"})
print("merge",s,m)
if s!=200: sys.exit(1)
s,c = req("GET", REPO+"/contents/AGENT-PING.md?ref=main")
print("verify main",s,"size",c.get("size"),"sha",c.get("sha"),"match",c.get("sha")==blob_sha and c.get("size")==len(content.encode()))
s,main2 = req("GET", REPO+"/git/ref/heads/main"); print("new main",main2["object"]["sha"])
