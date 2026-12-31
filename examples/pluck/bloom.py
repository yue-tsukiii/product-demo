from base import *
import random as R
R.seed(81);np.random.seed(31)
N=1800;C=N//2
im=Image.new('RGBA',(N,N))
def layer(count,L,w,phase):
 global im
 for i in list(range(0,count,2))+list(range(1,count,2)):
  a=(360*i/count+phase+R.uniform(-3,3));l=int(L*R.uniform(.89,1.05));ww=int(w*R.uniform(.8,1.15))
  y,x=np.mgrid[0:l+55,-ww:ww].astype('float32')
  t=(l+40-y)/l
  x=x/ww+R.uniform(-.34,.34)*t**2+.063*np.sin(t*6+a)
  k=np.arctan2(x,t+.19)
  wid=.64*np.maximum(.001,np.sin(np.maximum(.001,t)**1.6*pi*.985))**.32+.05
  n=x/wid
  veins=np.sin(137*k+2*np.sin(t*8+a))+np.sin(283*k+3*np.sin(k*11+a))*.69+np.sin(680*k+t*7)*.4
  flap=np.sin(14*k+t*4+a)*.68+np.cos(k*26+a)*.35+veins*.12
  u=t+.045*np.abs(x)**1.5+.014*flap+.009*np.sin(x*35+a)+.005*np.cos(105*x)
  mask=(abs(n)<1)&(u<1)&(t>0)
  lit=np.clip(.95+.22*np.cos(a*pi/180)-.22*n**2+.16*flap+.05*veins+.08*np.cos(k*6+a)+np.random.randn(*x.shape)*.024,.23,1.6)
  v=np.clip((t-.08)*1.65+.085*flap,0,1)
  hi=np.maximum(lit-.95,0)**1.2
  rgb=np.stack([(60+222*v)*lit**.49,(4+69*v**2+66*hi+20*t)*lit,(8+11*v+53*hi+6*flap)*lit,mask*255],2)
  patch=Image.fromarray(rgb.clip(0,255).astype('uint8')).rotate(a,Image.Resampling.BICUBIC,expand=True)
  pos=(round(C-(l-55)/2*sin(a*pi/180)-patch.width/2),round(C-(l-55)/2*cos(a*pi/180)-patch.height/2))
  sh=patch.getchannel('A').filter(ImageFilter.GaussianBlur(17)).point(lambda p:p*.46)
  im.paste((64,4,1,255),(pos[0]+8,pos[1]+18,pos[0]+8+patch.width,pos[1]+18+patch.height),Image.composite(sh,Image.new('L',sh.size),im.getchannel('A').crop((pos[0]+8,pos[1]+18,pos[0]+8+patch.width,pos[1]+18+patch.height))))
  im.alpha_composite(patch,pos)
layer(22,822,254,17);layer(18,695,218,0);layer(18,543,159,12);layer(22,389,105,8)
d=ImageDraw.Draw(im)
for j in reversed(range(3350)):
 r=3.99*j**.5;a=j*2.39996+R.uniform(-.015,.015)
 x=C+r*cos(a);y=C+r*sin(a)*.94
 h=R.uniform(5,11);v=R.uniform(.47,1.2)*(.85-sin(a)*.2)
 col=(255,155,13) if 127<r+R.uniform(-18,18)<201 else (61,21,12)
 if r<60:col=(104,61,6)
 d.ellipse((x-h,y-h,x+h,y+h),(37,9,4))
 d.ellipse((x-h*.7,y-h,x+h*.65,y+h*.33),tuple(int(b*v) for b in col))
 d.ellipse((x-h*.32,y-h,x+h*.24,y-h*.5),tuple(int(b*v*1.5+16) for b in col))
im.save('bloom.png')
im.thumbnail((550,550));im.save('small.png')
