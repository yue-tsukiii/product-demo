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
def mark(d,x,y,w,c):
    for i in range(3):
        u=x+i*w*.23
        d.polygon([(u,y+w*.74),(u+w*.31,y),(u+w*.50,y),(u+w*.19,y+w*.74)],fill=c)
def sculpture(i,size=1340):
    t=np.linspace(0,2*pi,1800,endpoint=False)
    S,C=np.sin,np.cos
    if i==0:
        x,y,z=S(t)+2*S(2*t),C(t)-2*C(2*t),-1.38*S(3*t)
        r=.80+.13*C(3*t+.5)
    if i==1:
        x,y,z=2.45*C(t),2.2*S(2*t),1.3*S(t)
        r=.9+.31*C(3*t-.2)
    if i==2:
        x,y,z=(2+.48*C(5*t))*C(t),(2+.48*C(5*t))*S(t),.76*S(5*t)
        r=.76+.17*S(5*t)
    def rot(x,y,a):return x*cos(a)-y*sin(a),x*sin(a)+y*cos(a)
    y,z=rot(y,z,[.44,.56,.72][i]);x,z=rot(x,z,[.12,.23,-.22][i]);x,y=rot(x,y,[.52,-.69,.4][i])
    scale=size*.965/max((x+r).max()-(x-r).min(),(y+r).max()-(y-r).min())
    def center(x):return (x-((x+r).max()+(x-r).min())*.5)*scale+size/2
    x,y,z,r=center(x),center(y),z*scale,r*scale
    Z=np.full((size,size),-size,dtype=np.float32)
    for a,b,c,h in zip(x,y,z,r):
        l,j=int(a-h),int(b-h);u,v=int(a+h)+1,int(b+h)+1
        X=np.arange(l,u,dtype=np.float32)-a;Y=np.arange(j,v,dtype=np.float32)-b
        q=h*h-Y[:,None]**2-X**2
        patch=Z[j:v,l:u];np.maximum(patch,np.where(q>0,c+np.sqrt(q.clip(0)), -size),out=patch)
    mask=Z>-size
    z=Z.copy()
    for _ in range(9):
        z=(4*z+sum(np.roll(z,a,b) for a,b in [(1,0),(-1,0),(1,1),(-1,1)]))*.125
    y,x=np.gradient(-z);norm=np.sqrt(x*x+y*y+1)
    x/=norm;y/=norm;h=1/norm
    a,b,c=2*x*h,2*y*h,2*h*h-1
    def sigmoid(x):return .5+.5*np.tanh(x)
    def band(a,l,u,s):return sigmoid((a-l)/s)*sigmoid((u-a)/s)
    p=b+.27*a-.13*c
    lum= .05+.6*band(p,-1.3,-.18,.24)+.85*band(p,-.66,-.27,.035)+.6*band(p,.16,.65,.21)+.52*band(p,.48,.53,.02)
    lum+=.84*band(a,-.77,-.53,.024)*band(b,-.6,.15,.03)+.85*band(a,.69,.8,.03)+.4*band(p,.72,.86,.06)
    lum*=1-.82*band(a,.1,.42,.035)*band(b,-.99,-.08,.032)
    lum+=.27*(1-h)**3
    ao=np.zeros_like(Z)
    for m in [20,85,160]:
        for axis in [0,1]:
            for sign in [-1,1]:
                diff=np.roll(Z,m*sign,axis)-Z
                ao+=sigmoid((diff-m*.9)/(m*.4))/12
    lum*=np.exp(-2.1*ao)
    rgb=lum[:,:,None]*np.array([.95,.978,1.04])
    tint=np.array([[.08,.14,1.0],[.61,.65,.74],[1,.21,.05]])[i]
    rgb+=((.5*band(p,.56,1.4,.24)+.26*(1-h)**2)[:,:,None])*tint
    rgb+=np.random.default_rng(87).normal(0,.012,Z.shape)[:,:,None]
    img=Image.fromarray((np.clip(rgb,0,1)*255).astype('uint8'))
    img.putalpha(Image.fromarray(mask.astype('uint8')*255))
    return img.crop(img.getbbox())
def poster(i):
    im=Image.new('RGB',(1200,1500),colors[i]);d=ImageDraw.Draw(im)
    fg=white if i==0 else black
    txt(d,46,198,['Knot','Loop','Pulse'][i],211,fg,0,-.085)
    txt(d,1148,192,'0'+str(i+1),155,fg,2,-.09,1)
    d.line((54,246,1146,246),fg,4)
    im3=sculpture(i);im3.thumbnail((1128,1020),Image.Resampling.LANCZOS)
    im.paste(im3,((1200-im3.width)//2,795-im3.height//2),im3)
    d.line((54,1343,1146,1343),fg,4)
    mark(d,54,1388,85,fg)
    txt(d,158,1442,'Form Studies',60,fg)
    txt(d,1145,1436,'VOL. 01   /   2026',35,fg,1,0,1)
    return im
if __name__=='__main__':
    sheet=Image.new('RGB',(1140,510),black)
    for i in range(3):
        a=poster(i);a.save(root/f'{i}.png');sheet.paste(a.resize((360,450)),(10+380*i,30))
    sheet.save(root/'sheet.jpg',quality=95)
