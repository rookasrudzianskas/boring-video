import os
os.environ['OPENBLAS_NUM_THREADS']='1'
os.environ['VECLIB_MAXIMUM_THREADS']='1'
import numpy as np, cv2 as cv, ctypes as ct, subprocess as sp,sys
from concurrent.futures import ThreadPoolExecutor
cv.setNumThreads(1)
W,H=1920,1080
lib=ct.CDLL('./loopsilk.dylib')
lib.drawSilk.argtypes=[ct.c_void_p,ct.c_double];lib.drawSilk.restype=None
aa=np.arange(65536,dtype=np.float32)/1720
color=np.stack([8+247*(1-np.exp(-3.66*aa**.832)),3+252*(1-np.exp(-.81*aa**.975)),4+251*(1-np.exp(-.238*aa**1.25))],axis=1).clip(0,255).astype('uint8')
def frame(f):
 img=np.zeros((H,W),np.float32)
 lib.drawSilk(img.ctypes.data,f)
 d=cv.GaussianBlur(img,(3,3),.52)*.90
 b=img
 for j,boost in [(0,.33),(1,.19),(2,.13),(3,.087),(4,.076),(5,.060),(6,.052)]:
  b=cv.pyrDown(b)
  halo=cv.GaussianBlur(b,(9,9),2.2)
  d+=cv.resize(halo,(W,H),interpolation=cv.INTER_LINEAR)*boost
 pix=(d*5820).clip(0,65535).astype('uint16')
 return color[pix[:,420:1500]]
if __name__=='__main__':
  proc=sp.Popen(['ffmpeg','-hide_banner','-loglevel','error','-y','-f','rawvideo','-s','1080x1080','-framerate','30','-pix_fmt','rgb24','-i','-','-filter_threads','2','-vf','scale=iw:ih:out_color_matrix=bt709:out_range=tv:flags=accurate_rnd+full_chroma_int,format=yuv420p,setsar=1','-color_primaries','bt709','-colorspace','bt709','-color_trc','bt709','-c:v','libx264','-preset','medium','-crf','18','-maxrate','6700k','-bufsize','5400k','-threads','4','-g','60','-video_track_timescale','60000','-movflags','+faststart','loop.mp4'],stdin=sp.PIPE)
  with ThreadPoolExecutor(5) as pool:
   for i,arr in enumerate(pool.map(frame,range(180))):
    if i==0:cv.imwrite('loop.jpg',arr[:,:,::-1],[cv.IMWRITE_JPEG_QUALITY,96])
    proc.stdin.write(arr)
  proc.stdin.close();proc.wait()
