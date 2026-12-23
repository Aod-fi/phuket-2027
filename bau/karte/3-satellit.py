import rasterio,numpy as np,json
from rasterio.warp import reproject,Resampling,transform_bounds
from rasterio.windows import from_bounds as wb
from rasterio.transform import from_bounds
from concurrent.futures import ThreadPoolExecutor as T
W,S,E,N=98.20,7.58,98.56,8.30
w,h=round((E-W)*1e4),round((N-S)*1e4);tr=from_bounds(W,S,E,N,w,h)
def f(a):
  t,l,d,s=a;m=str(int(d[4:6]))
  with rasterio.open(f"/vsicurl/https://sentinel-cogs.s3.us-west-2.amazonaws.com/sentinel-s2-l2a-cogs/47/{t}/{d[:4]}/{m}/{s}_47{l}_{d}_0_L2A/TCI.tif") as r:
    b=transform_bounds(4326,r.crs,W,S,E,N);b=(max(b[0],r.bounds.left),max(b[1],r.bounds.bottom),min(b[2],r.bounds.right),min(b[3],r.bounds.top))
    win=wb(*b,r.transform).round_offsets().round_lengths();a=r.read(window=win);o=np.zeros((3,h,w),'uint8')
    reproject(a,o,src_transform=r.window_transform(win),src_crs=r.crs,dst_transform=tr,dst_crs=4326,resampling=Resampling.cubic,src_nodata=0,dst_nodata=0);return o.transpose(1,2,0)
L=[("N/MJ","NMJ","20260113","S2C"),("P/MK","PMK","20240203","S2A"),("N/MJ","NMJ","20230307","S2A"),("P/MK","PMK","20230307","S2A")]
with T(4) as ex:
  for i,o in enumerate(ex.map(f,L)):np.save(f"s{i}.npy",o);print(i,(o.sum(2)==0).mean())
