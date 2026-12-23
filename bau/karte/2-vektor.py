# Vektordaten: Einheiten 1/4e-4 Grad ab (98.2, 8.25); y nach unten
import json,shapely,sys
from shapely.geometry import shape,box
from shapely.ops import unary_union,linemerge
from shapely.affinity import affine_transform
W,S,E,N=98.20,7.58,98.56,8.30;BX=box(W-.01,S-.01,E+.01,N+.01);K=4e4
lad=lambda t:[(f["properties"],shape(f["geometry"])) for f in json.load(open(t+".json"))]
pr=lambda g:affine_transform(g,[K,0,0,-K,-98.2*K,8.25*K])
def fl(L):return [g for x in L for g in (x.geoms if hasattr(x,"geoms") else [x]) if g.geom_type=="Polygon"]
land=lad("land");use=lad("land_use");cov=lad("land_cover");wat=lad("water")
def verein(L,buf=1.5):return pr(unary_union([shapely.make_valid(g).intersection(BX) for g in L])).buffer(buf).buffer(-buf)
LAND=verein([g for p,g in land if p["subtype"]=="land" and "Polygon" in g.geom_type],1)
poly=lambda L:[g for g in L if "Polygon" in g.geom_type]
def enc(ps,tol,amin):
  out=[]
  for p in fl([ps.simplify(tol)]):
    if p.area<amin:continue
    for r in [p.exterior]+[i for i in p.interiors if shapely.Polygon(i).area>amin]:out.append(delta(r.coords[:-1]))
  return out
def delta(c):
  o=[];x=y=0
  for a,b in c:
    a,b=round(a),round(b)
    if o and a==x and b==y:continue
    o+=[a-x,b-y];x,y=a,b
  return o
wood=verein(poly([g for p,g in land if p["class"] in("wood","forest")])+poly([g for p,g in cov if p["subtype"] in("forest","mangrove")]),3).intersection(LAND)
stadt=verein(poly([g for p,g in use if p["class"] in("residential","commercial","retail","industrial")])+poly([g for p,g in cov if p["subtype"]=="urban"]),4).intersection(LAND)
gruen=verein(poly([g for p,g in use if p["class"] in("park","golf_course","grass","garden")]+[g for p,g in use if p["subtype"]=="golf"])).intersection(LAND)
sand=verein(poly([g for p,g in land if p["class"] in("beach","sand")]),1)
see=verein(poly([g for p,g in wat if p["subtype"] in("reservoir","lake","pond","water","river","canal")]),1).intersection(LAND)
riff=verein(poly([g for p,g in land if p["class"]=="reef"]),1)
M=dict(land=enc(LAND,1.2,60),wood=enc(wood.difference(stadt.buffer(-2)).buffer(-3).buffer(3),4,2500),stadt=enc(stadt.buffer(-4).buffer(4),4,2500),gruen=enc(gruen,3,800),sand=enc(sand,1,40),see=enc(see,2.5,2500))
seg=lad("segment");KL={"trunk":"r1","primary":"r1","secondary":"r2","tertiary":"r3","residential":"r4","unclassified":"r4","living_street":"r4","pedestrian":"r4"}
R={k:[] for k in("r1","r2","r3","r4")}
for p,g in seg:
  k=KL.get(p["class"])
  if k and p["subtype"]=="road" and g.intersects(BX):R[k].append(g.intersection(BX))
def linien(L,tol,lmin):
  m=linemerge([x for g in L for x in (g.geoms if hasattr(g,"geoms") else [g]) if x.geom_type=="LineString"])
  return [delta(pr(x).simplify(tol).coords) for x in m.geoms if pr(x).length>lmin]
for k in("r1","r2","r3"):M[k]=linien(R[k],1.2,3)
NETZ=linien(R["r4"],2,18)
z=lambda o:json.dumps(o,separators=(",",":"))
json.dump(M,open("karte.json","w"),separators=(",",":"));open("netz.js","w").write("window.NETZ="+z(NETZ))
for k,v in M.items():print(k,len(v),len(z(v)))
print("netz",len(NETZ),len(z(NETZ)))
