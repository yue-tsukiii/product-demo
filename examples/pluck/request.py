from base import *
from mix import read,write,seg,put
import imageio_ffmpeg as ff,subprocess as sp,random
from PIL import ImageChops
lime='#d7ff37';paper='#fff7df';black='#121212'
def title(d,x,y,w,n,c):txt(d,x,y,w,n,c,0,-.041,.5)
def mono(d,x,y,w,n,c,al=.5):txt(d,x,y,w,n,c,1,.012,al)
def pill(d,x,y,w,h,c):d.rounded_rectangle((x-w/2,y-h/2,x+w/2,y+h/2),h/2,c)
def stamp(im,o,x,y,w,rot=0):
 if w<2:return
 k=o.width/w;h=o.height/k
 if abs(rot)<.02:
  z=o.resize((round(w),max(1,round(h))),Image.Resampling.BILINEAR);l=round(x-w/2);t=round(y-h/2)
 else:
  a=rot*pi/180;c=cos(a)*k;s=sin(a)*k
  dx=(w*abs(c)+h*abs(s))/k/2;dy=(w*abs(s)+h*abs(c))/k/2
  l=max(0,int(x-dx));t=max(0,int(y-dy));r=min(W,int(x+dx+2));b=min(H,int(y+dy+2))
  if l>=r or t>=b:return
  z=o.transform((r-l,b-t),Image.Transform.AFFINE,(c,-s,o.width/2+c*(l-x)-s*(t-y),s,c,o.height/2+s*(l-x)+c*(t-y)),Image.Resampling.BILINEAR)
 im.paste(z,(l,t),z if z.mode=='RGBA' else None)
flower=Image.open('bloom.png').convert('RGBA')
small=flower.resize((840,840),1)
def typeface(name,n):return ImageFont.truetype('C:/Windows/Fonts/'+name+'.ttf',n)
def glyph(c,f,w,h,col):
 a=Image.new('L',(1300,1300));d=ImageDraw.Draw(a);d.text((190,990),c,font=typeface(f,980),fill=255,anchor='ls')
 m=a.crop(a.getbbox()).resize((w,h),1);g=Image.new('RGBA',(w,h),col);g.putalpha(m);return g
letters=[(152,189,glyph('F','times',218,280,black)),(290,183,glyph('l','timesi',100,302,black)),(404,236,glyph('o','timesi',177,199,black)),(548,235,glyph('r','timesi',145,196,black)),(674,236,glyph('a','timesi',180,199,black))]
def fine(d,x,y,word,n,al=0,col=black):
 txt(d,x,y,word,n,col,2,-.02,al)
def cursor(im,x,y,b=1):
 d=ImageDraw.Draw(im)
 pts=[(x+a*b,y+v*b) for a,v in [(0,0),(9,52),(21,38),(33,61),(44,55),(31,33),(50,31),(0,0)]]
 d.polygon(pts,black);d.line(pts,'white',3,joint='curve')
def icon(d,x,y,r,col):
 for j in range(8):
  a=pi*j/4;u=x+.55*r*cos(a);v=y+.55*r*sin(a);h=r*.34;d.ellipse((u-h,v-h,u+h,v+h),col)
 d.ellipse((x-r*.32,y-r*.32,x+r*.32,y+r*.32),black)

@lru_cache(None)
def cn(n,b):return ImageFont.truetype('C:/Windows/Fonts/msyh'+('bd' if b else '')+'.ttc',n)
def ui(d,x,y,s,n,col='white',bold=False,anchor='mm'):
 d.text((round(x),round(y)),s,font=cn(n,bold),fill=col,anchor=anchor)
