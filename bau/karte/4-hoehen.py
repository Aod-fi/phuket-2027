import urllib.request,io,math,numpy as np
from PIL import Image
from concurrent.futures import ThreadPoolExecutor as T
z=12;n=2**z
fx=lambda lo:(lo+180)/360*n
fy=lambda la:(1-math.asinh(math.tan(math.radians(la)))/math.pi)/2*n
W,S,E,N=98.15,7.55,98.65,8.35
x0,x1,y0,y1=int(fx(W)),int(fx(E)),int(fy(N)),int(fy(S))
def g(q):
  x,y=q;return q,np.array(Image.open(io.BytesIO(urllib.request.urlopen(f"https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png",timeout=60).read())).convert("RGB")).astype(float)
A=np.zeros(((y1-y0+1)*256,(x1-x0+1)*256))
with T(12) as ex:
  for(x,y),a in ex.map(g,[(x,y) for x in range(x0,x1+1) for y in range(y0,y1+1)]):A[(y-y0)*256:(y-y0+1)*256,(x-x0)*256:(x-x0+1)*256]=a[...,0]*256+a[...,1]+a[...,2]/256-32768
# auf Gradraster mit 2.5e-4 Grad
r=2.5e-4;w,h=round((E-W)/r),round((N-S)/r)
xs=[(fx(W+(i+.5)*r)-x0)*256-.5 for i in range(w)];ys=[(fy(N-(i+.5)*r)-y0)*256-.5 for i in range(h)]
yi=np.clip(np.floor(ys).astype(int),0,A.shape[0]-2);xi=np.clip(np.floor(xs).astype(int),0,A.shape[1]-2);fyy=(np.array(ys)-yi)[:,None];fxx=(np.array(xs)-xi)[None]
D=(A[yi][:,xi]*(1-fxx)+A[yi][:,xi+1]*fxx)*(1-fyy)+(A[yi+1][:,xi]*(1-fxx)+A[yi+1][:,xi+1]*fxx)*fyy
np.save("hoch.npy",D.astype('float32'));print(D.shape,D.min(),D.max())
