import numpy as np,json,os
from PIL import Image,ImageDraw,ImageFilter
from scipy import ndimage as nd
s=[np.load(f"s{i}.npy") for i in range(4)];h,w=s[0].shape[:2]
M=json.load(open("karte.json"))
im=Image.new("L",(w,h));d=ImageDraw.Draw(im)
for a in M["land"]:
  p=np.cumsum(np.array(a).reshape(-1,2),0)/4+[0,500];d.polygon([tuple(q) for q in p],fill=255)
L=np.array(im)>0;kl=(slice(None,None,4),)*2
ok=[(x.max(2)>0) for x in s]
def gew(m,r=160):   # weicher Rand
  e=nd.distance_transform_edt(np.pad(m[kl],1,mode="edge"))[1:-1,1:-1]*4
  return np.asarray(Image.fromarray(np.clip(e/r,0,1).astype("float32")).resize((w,h),1))*m
def angl(q,z):      # Farben an Zielbild angleichen, Land und Meer getrennt
  o=s[q].astype("float32");m=ok[q][kl]&z[1][kl]
  A=[]
  for t in(L[kl],~L[kl]):
    k=m&t;A.append([(np.median(z[0][kl][k][:,c]),np.median(o[kl][k][:,c])) for c in range(3)] if k.sum()>500 else [(1,1)]*3)
  sm=np.asarray(Image.fromarray((L*255).astype("uint8")).filter(ImageFilter.GaussianBlur(6)))/255.
  for c in range(3):
    gl=A[0][c][0]/A[0][c][1];gs=A[1][c][0]-A[1][c][1];gl=np.clip(gl,.6,1.6)
    o[...,c]=o[...,c]*gl*sm+(o[...,c]+gs)*(1-sm)
  return o.clip(1,255)
acc=s[0].astype("float32");da=ok[0].copy()
for q in(2,1,3):
  o=angl(q,(acc,da));g=np.where(da,gew(da),0.) if q!=3 else da*1.
  g=np.where(ok[q],g,1.)[...,None];g=np.where(da[...,None],g,0.)
  acc=np.where((da|ok[q])[...,None],acc*g+o*(1-g),acc);da|=ok[q]
print("leer",(~da).mean())
# offenes Meer: weich in eine ruhige Farbe
e=nd.distance_transform_edt(~L[kl])*4
f=np.clip((e-90)/330,0,1);f=f*f*(3-2*f);f=np.asarray(Image.fromarray(f.astype("float32")).resize((w,h),1))[...,None]
x=acc/255
x=np.clip(x,0,1)**.72*1.12            # aufhellen
g=x.mean(2,keepdims=True);x=np.clip(g+(x-g)*1.18,0,1)*255
# dunkles Meer einheitlich einfärben, türkises Flachwasser behalten
F=np.array([22,62,82]);G=np.asarray(Image.fromarray(x[...,1].astype("float32")).resize((w//8,h//8),2));G=nd.gaussian_filter(G,1.5)
t=np.clip((G-78)/46,0,1);t=np.asarray(Image.fromarray(t.astype("float32")).resize((w,h),1))
kueste=np.asarray(Image.fromarray(np.clip(1-(e-3)/10,0,1).astype("float32")).resize((w,h),1))
boot=np.clip((x[...,1]-105)/40,0,1);t=np.maximum(np.maximum(t,kueste),boot)[...,None]
x=x*t+F*(1-t)
x=x*(1-f)+F*f
x[~da]=[22,62,82]
A=x.clip(0,255).astype("uint8");os.makedirs("karte",exist_ok=True)
I=Image.fromarray(A);I.resize((w//5,h//5),Image.LANCZOS).save("karte/sat.webp",quality=80,method=5)

T=600;n=[]
for ty in range(h//T):
  for tx in range(w//T):
    b=(tx*T,ty*T,tx*T+T,ty*T+T)
    if f[b[1]:b[3],b[0]:b[2]].min()>.97:continue
    I.crop(b).save(f"karte/s{tx}-{ty}.webp",quality=72,method=5);n.append((tx,ty))
print(len(n),"Kacheln",json.dumps([f"{a}-{b}" for a,b in n]))
# Schattierung
gl=np.clip(1-e/75,0,1)**1.7
o=np.zeros((h//4,w//4,4),"uint8");o[...,:3]=255;o[...,3]=gl*165
Image.fromarray(o).resize((720,1440),Image.LANCZOS).save("karte/ufer.webp",quality=40,alpha_quality=50,method=5)
I.crop((830,4560,1050,4780)).resize((132,132),Image.LANCZOS).save("karte/mini.webp",quality=80)
H=np.load("hoch.npy");r=2.5e-4;y0=round((8.35-8.30)/r);x0=round((98.20-98.15)/r);H=H[y0:y0+2880,x0:x0+1440]
H=nd.gaussian_filter(np.maximum(H,0),1.3);gy,gx=np.gradient(H,27.6);k=2.2
nx,ny,nz=-gx*k,-gy*k,1;l=np.sqrt(nx**2+ny**2+1);v=np.array([-.5,-.6,.62]);v/=np.linalg.norm(v)
sh=(nx*v[0]+ny*v[1]+v[2])/l-v[2]
Lk=np.asarray(im.resize((1440,2880),1))/255.
o=np.zeros((2880,1440,4),"uint8");dk=sh<0
o[...,:3]=np.where(dk[...,None],[20,50,50],[255,255,240]);o[...,3]=(np.where(dk,np.clip(-sh*.62,0,.5),np.clip(sh*1.0,0,.45))*Lk*255)
Image.fromarray(o).resize((960,1920),Image.LANCZOS).save("karte/relief.webp",quality=40,alpha_quality=45,method=5)
