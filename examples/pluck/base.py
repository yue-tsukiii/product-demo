from PIL import Image,ImageDraw,ImageFont,ImageFilter
import numpy as np,math,os
from pathlib import Path
from functools import lru_cache
from math import sin,cos,pi
root=Path(__file__).resolve().parent
blue='#233cff';red='#ff4e21';white='#f1f1eb';black='#101012'
colors=[blue,white,red]
@lru_cache(None)
def font(n,k=0):
    return ImageFont.truetype(str(Path(os.getenv('DEMO_FONTS','C:/Windows/Fonts'))/['arialbd.ttf','consola.ttf','arial.ttf','ariblk.ttf'][k]),int(n))
def txt(d,x,y,s,n,c,k=0,tracking=-.06,align=0):
    f=font(n,k)
    x-=align*(sum(f.getlength(a) for a in s)+tracking*n*(len(s)-1))
    for a in s:
        d.text((round(x),round(y)),a,fill=c,font=f,anchor='ls')
        x+=f.getlength(a)+n*tracking
    return x
W,H=1600,900
def e(t,a,b):
    u=min(max((t-a)/(b-a),0),1)
    return u**3*(10+u*(-15+u*6))
def movie(fn,sec,out):
    import imageio_ffmpeg as ff
    if Path(out).exists():raise FileExistsError(out)
    enc=ff.write_frames(out,(W,H),fps=30,codec='libx264',quality=9,macro_block_size=4,output_params=['-movflags','+faststart'])
    enc.send(None)
    try:
        for i in range(sec*30):enc.send(fn(i/30).convert('RGB').tobytes())
    finally:enc.close()
def montage(fn,times,name):
    s=Image.new('RGB',(1200,225*((len(times)+2)//3)))
    for i,t in enumerate(times):s.paste(fn(t).resize((400,225)),(400*(i%3),225*(i//3)))
    s.save(root/name,quality=95)
