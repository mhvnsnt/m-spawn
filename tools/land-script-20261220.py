import json,sys,urllib.request,urllib.error,base64,hashlib,time,pathlib
sys.path.insert(0,"/opt/muse/skills/custom-connector-setup/bin")
from dynamic_credentials import add_surrogate_to_request
class NR(urllib.request.HTTPRedirectHandler):
    def redirect_request(self,*a): raise RuntimeError("redirect")
def req(m,p,data=None):
    r=urllib.request.Request("https://api.github.com"+p,method=m,data=json.dumps(data).encode() if data else None)
    r.add_header("Accept","application/vnd.github+json"); r.add_header("User-Agent","Muse-GitHub-Api")
    if data: r.add_header("Content-Type","application/json")
    add_surrogate_to_request(r,"custom.github-api",allowed_hosts=["api.github.com"])
    try:
        with urllib.request.build_opener(NR()).open(r,timeout=30) as x:
            b=x.read(); return x.status,json.loads(b) if b else {}
    except urllib.error.HTTPError as e: return e.code,json.loads(e.read() or b"{}")
R="/repos/mhvnsnt/m-spawn"
raw=pathlib.Path.home().joinpath("workspace/m-spawn-ping/land_ping.py").read_bytes()
sha=hashlib.sha1(b"blob "+str(len(raw)).encode()+b"\0"+raw).hexdigest()
print("size",len(raw),"blob",sha)
s,main=req("GET",R+"/git/ref/heads/main"); print("main",main["object"]["sha"])
br="ping/land-script-20261220"
print("branch",req("POST",R+"/git/refs",{"ref":"refs/heads/"+br,"sha":main["object"]["sha"]})[0])
s,r=req("PUT",R+"/contents/tools/land-agent-ping.py",{"message":"tools: script that landed AGENT-PING.md (Mars ping 2026-12-20)","content":base64.b64encode(raw).decode(),"branch":br})
print("put",s,r.get("content",{}).get("sha"))
s,pr=req("POST",R+"/pulls",{"title":"tools: land-agent-ping script (Mars ping 2026-12-20)","head":br,"base":"main","body":"Checkpoint of the script that landed AGENT-PING.md, so no m-spawn work sits only on local disc. 1 file added, 0 deletions."})
print("pr",s,pr.get("number"),pr.get("html_url")); num=pr["number"]
for i in range(10):
    s,pr=req("GET",R+f"/pulls/{num}"); print(pr.get("mergeable"),pr.get("mergeable_state"))
    if pr.get("mergeable") is not None: break
    time.sleep(2)
s,f=req("GET",R+f"/pulls/{num}/files"); print([(x["filename"],x["status"],x["deletions"]) for x in f])
assert len(f)==1 and f[0]["deletions"]==0
s,m=req("PUT",R+f"/pulls/{num}/merge",{"merge_method":"merge"}); print("merge",s,m)
s,c=req("GET",R+"/contents/tools/land-agent-ping.py?ref=main")
print("verify",s,c.get("size"),c.get("sha"),"match",c.get("sha")==sha and c.get("size")==len(raw))
