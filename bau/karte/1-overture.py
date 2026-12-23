import urllib.request,re,json,sys,io,os
import pyarrow.parquet as pq,pyarrow.compute as pc,shapely
from concurrent.futures import ThreadPoolExecutor as T
B="https://overturemaps-us-west-2.s3.amazonaws.com/";R="release/2026-12-16.0/"
W,S,E,N=98.15,7.55,98.65,8.35
class H(io.RawIOBase):
  def __init__(s,k,n):s.k,s.n,s.p=k,n,0
  def readable(s):return True
  def seekable(s):return True
  def tell(s):return s.p
  def seek(s,o,w=0):s.p=o if w==0 else s.p+o if w==1 else s.n+o;return s.p
  def readinto(s,b):
    d=s.hol(min(len(b),s.n-s.p));b[:len(d)]=d;return len(d)
  def hol(s,c):
    if c<=0:return b""
    q=urllib.request.Request(B+s.k,headers={"Range":f"bytes={s.p}-{s.p+c-1}"})
    for i in range(4):
      try:d=urllib.request.urlopen(q,timeout=40).read();break
      except Exception:
        if i==3:raise
    s.p+=len(d);return d
def ls(p):
  out=[];tok=""
  while 1:
    x=urllib.request.urlopen(B+"?list-type=2&prefix="+p+(("&continuation-token="+urllib.parse.quote(tok,safe="")) if tok else "")).read().decode()
    out+=[(a,int(b)) for a,b in re.findall(r"<Key>([^<]+parquet)</Key>.*?<Size>(\d+)</Size>",x)];m=re.search("<NextContinuationToken>([^<]+)",x)
    if not m:return out
    tok=m[1]
COL={"segment":["id","geometry","class","subtype","names","road_flags"],"land":["geometry","class","subtype","names"],"land_use":["geometry","class","subtype","names"],"land_cover":["geometry","subtype","cartography"],"water":["geometry","class","subtype","names"],"division":["geometry","subtype","names"]}
TH={"segment":"transportation","division":"divisions"}
def f(a):
  t,(k,n)=a
  r=pq.ParquetFile(io.BufferedReader(H(k,n),1<<18));md=r.metadata;ix={md.schema.column(i).path:i for i in range(md.num_columns)}
  gs=[]
  for g in range(md.num_row_groups):
    st={c:md.row_group(g).column(ix["bbox."+c]).statistics for c in("xmin","xmax","ymin","ymax")}
    if st["xmin"].min<E and st["xmax"].max>W and st["ymin"].min<N and st["ymax"].max>S:gs.append(g)
  o=[]
  if gs:
    tb=r.read_row_groups(gs,columns=[c for c in COL[t] if any(p.split(".")[0]==c for p in ix)]+["bbox"]);b=tb["bbox"].combine_chunks()
    q=lambda c:pc.struct_field(b,c)
    tb=tb.filter(pc.and_(pc.and_(pc.less(q("xmin"),E),pc.greater(q("xmax"),W)),pc.and_(pc.less(q("ymin"),N),pc.greater(q("ymax"),S)))).drop(["bbox"])
    for x in tb.to_pylist():
      g=shapely.from_wkb(x.pop("geometry"));nm=(x.pop("names",None) or {});x["name"]=nm.get("primary");x["en"]=dict(nm.get("common") or []).get("en")
      o.append({"type":"Feature","geometry":shapely.geometry.mapping(g),"properties":{k:v for k,v in x.items() if k in("class","subtype","name","en","cartography")}})
  return o
t=sys.argv[1];L=ls(R+f"theme={TH.get(t,'base')}/type={t}/")
with T(12) as ex:o=[x for l in ex.map(f,[(t,k) for k in L]) for x in l]
json.dump(o,open(t+".json","w"));from collections import Counter
print(t,len(L),"Dateien",len(o),Counter(((x["properties"].get("subtype"),x["properties"].get("class"))) for x in o).most_common(24),flush=True)
