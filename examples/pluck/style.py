from request import *
import math
blue='#b6d2ff';ink='#102342';mid='#52627a';snow='#f5f6f8';pale='#e6eefc'
def label(d,x,y,s,n,col=ink,al=0,k=2):
 txt(d,round(x),round(y),s,round(n),col,k,-.047 if k!=1 else .016,al)
def mixcol(a,b,f):
 from PIL.ImageColor import getrgb
 return tuple(round(y*f+x*(1-f)) for x,y in zip(getrgb(a),getrgb(b)))
def ease(t,a,b):return e(t,a,b)
def lin(a,b,k):return a+(b-a)*k
def zig(d,x,y,r,col):
 for i in range(12):
  a=pi*i/6
  d.line((x+r*.23*cos(a),y+r*.23*sin(a),x+r*cos(a),y+r*sin(a)),col,max(1,round(r*.13)))
def serif(im,x,y,w,c=ink,fold=0):
 k=w/800
 for i,(xx,yy,g) in enumerate(letters):
  if i==2 and fold>.995:continue
  s=k*(1-fold if i==2 else 1)
  if s<.03:continue
  z=Image.new('RGBA',g.size,c);z.putalpha(g.getchannel('A'))
  stamp(im,z,x+(xx-400)*k,y+(yy-192)*k,g.width*s)
def dateblock(d,x,y,k,c):
 label(d,x,y,'12–18',78*k,c,0,0);label(d,x+214*k,y,'Jun',46*k,c)
def art(n):
 w,h=[(800,1000),(800,800),(450,800)][n]
 im=Image.new('RGB',(w,h),blue);d=ImageDraw.Draw(im)
 if n==0:
  stamp(im,flower,717,725,979,0)
  serif(im,398,190,808)
  label(d,44,412,'Botanical',37,ink,0,0);label(d,44,450,'Festival',37,ink,0,0)
  zig(d,72,537,30,ink)
  dateblock(d,39,955,.94,ink)
 if n==1:
  stamp(im,flower,737,555,875,0)
  serif(im,337,152,670)
  label(d,38,353,'Botanical',36,ink,0,0);label(d,38,390,'Festival',36,ink,0,0)
  zig(d,67,482,30,ink);dateblock(d,33,757,.92,ink)
 if n==2:
  stamp(im,small,381,456,651,0);serif(im,223,155,448)
  label(d,24,269,'Botanical',25,ink,0,0);label(d,24,296,'Festival',25,ink,0,0)
  zig(d,43,337,19,ink);dateblock(d,22,764,.8,ink)
 return im
P,Q,R=map(art,range(3))
Y,X=np.mgrid[:H,:W]
def studio():
 a=(.42+.32*np.sin((X*.6+Y)*.0047)+.23*np.cos((X-Y*.2)*.004)).clip(0,1)[:,:,None]
 return Image.fromarray(np.uint8(np.clip(np.array([218,226,239])*(1-a)+a*np.array([255,254,250])+np.random.default_rng(2).normal(0,1.55,(H,W,1)),0,255)))
bg=studio()
def shadow(im,x,y,w,h,r=0,amp=58):
 w,h=int(w),int(h);x,y=round(x),round(y)
 if x-w/2>W+80 or x+w/2<-80 or w>1800:return
 for rad,v,off in [(25,amp,23),(6,amp//2,6)]:
  p=rad*3;m=Image.new('L',(w+2*p,h+2*p));ImageDraw.Draw(m).rounded_rectangle((p,p,p+w,p+h),r,v)
  im.paste(ink,(x-w//2-p,y-h//2-p+off,x-w//2-p+m.width,y-h//2-p+off+m.height),m.filter(ImageFilter.GaussianBlur(rad)))
def card(im,p,x,y,w):
 shadow(im,x,y,w,w*p.height/p.width);stamp(im,p,x,y,w)
def lozenge(d,x,y,s,z=1):
 w=202*z;h=71*z;d.rounded_rectangle((x,y,x+w,y+h),17*z,'white')
 q=12 if '1:1' in s else 8
 d.rounded_rectangle((x+37-q,y+23,x+37+q,y+48),3,outline=ink,width=2);ui(d,x+65,y+34,s,25,ink,0,'lm')
def wrap(im,t):
 d=ImageDraw.Draw(im);x=134-868*e(t,2.75,3.61)
 def line(s,y,f,size,b=False):
  if f<=0:return
  m=Image.new('RGBA',(775,size+36));ui(ImageDraw.Draw(m),2,(size+30)/2,s,size,ink,b,'lm')
  a=round((size+36)*f);m=m.crop((0,0,775,a));im.paste(m,(round(x),round(y+(1-f)*size)),m)
 if t>.37:
  y=205+round(90*(1-e(t,.37,.98)));x-=round(760*(1-e(t,.37,.98)))
  d.ellipse((x,y,x+65,y+65),ink);zig(d,x+32,y+32,22,blue);ui(d,x+84,y+31,'林晓   /   花展主办方',26,mid,0,'lm')
 line('海报定了。',294,e(t,.48,1.11),71)
 line('再出两版，今天发。',397,e(t,.71,1.38),70,1)
 for j,v in enumerate(['方图  1:1','竖屏  9:16']):
  u=e(t,1.26+.22*j,1.75+.22*j)
  if u:
   yy=559+420*(1-u);lozenge(d,x+220*j,yy,v)
def warn(im,t,j,x,y):
 d=ImageDraw.Draw(im)
 v=e(t,3.86+1.19*j,4.23+1.19*j)*(1-e(t,4.52+1.22*j,4.93+1.22*j))
 if v<.01:return
 a='日期被裁掉了' if not j else '标题也放不下'
 xx=x+(540 if not j else -537);yy=y+(143 if not j else -121)+55*(1-v)
 pill(d,xx,yy,280,76,mixcol('#eef1f9',ink,v))
 if v>.3:ui(d,xx,yy-2,a,33,mixcol('#eef1f9','white',v),1)
def crop(im,x,y,w,j,f,t):
 if x-w/2>W+70 or x+w/2<-70:return
 w=round(w/2)*2;h=round(w*.625)*2;x=round(x);y=round(y);l=x-w//2;top=y-h//2
 a=round((.1484375*w*f) if j else 0);b=round(.1*h*f if not j else 0)
 p=P.resize((w,h),Image.Resampling.BILINEAR)
 shadow(im,x,y,w-2*a,h-2*b)
 if f:
  im.paste(Image.blend(p,Image.new('RGB',p.size,'#eff2f7'),.73),(l,top))
 im.paste(p.crop((a,b,w-a,h-b)),(l+a,top+b))
 if f>.01:
  d=ImageDraw.Draw(im);r=l+w-a;bt=top+h-b;l+=a;top+=b
  d.rectangle((l,top,r,bt),outline=ink,width=2)
  for xx,k in [(l,1),(r,-1)]:
   for yy,g in [(top,1),(bt,-1)]:d.line((xx+k*28,yy,xx,yy,xx,yy+28*g),ink,6)
  if t>6.21:label(d,x,top-17,'9:16' if j else '1:1',23,mid,.5,1)
def tool(im,t):
 d=ImageDraw.Draw(im)
 y=781+198*(1-e(t,5.86,6.45))
 s=1-.08*e(t,7.35,7.62)+.08*e(t,7.62,7.8)
 shadow(im,800,y,474*s,94*s,47);pill(d,800,y,474*s,94*s,'white')
 ui(d,690,y-2,'2 个尺寸',27,ink)
 pill(d,909,y,238*s,78*s,ink);zig(d,837,y,19,blue);ui(d,930,y-1,'智能重排',29,'white',1)
 q=e(t,6.08,7.29);cursor(im,1620-661*q,960-169*q-143*sin(pi*q),1.18)
def camera(t):
 im=bg.copy();u=e(t,0,1.24);v=e(t,2.72,3.91);g=e(t,4.37,5.17);h=e(t,5.66,6.37)
 x=800+358*u-502*v-1145*g+917*h;y=450-71*v+125*g-123*h
 w=1620-1060*u+133*v-233*h
 if t<2.76:
  stamp(im,P,800+358*u,964-514*u,w) if u<.22 else card(im,P,800+358*u,964-514*u,w)
 else:
  crop(im,x,y,w,0,e(t,3.25,3.98),t)
  crop(im,x+1450-806*h,y,w,1,e(t,4.68,5.34),t)
 if t<3.61:wrap(im,t)
 if t>=3.7:warn(im,t,0,x,450);warn(im,t,1,x+1450-806*h,450)
 if t>5.84:tool(im,t)
 return im

def burst(t):
 u=e(t,7.6,8.58);g=e(t,8.01,9.3)
 im=camera(7.62) if t<8.47 else Image.new('RGB',(W,H),ink)
 if t<8.48:
  d=ImageDraw.Draw(im);x=910-110*u;y=780-330*u
  for j,col in enumerate([blue,ink]):
   r=1320*e(t,7.6+j*.12,8.22+j*.12)
   a=np.arange(360)*pi/180
   rad=r*(1+.12*np.cos(12*a-9*u))
   d.polygon(list(zip(x+rad*np.cos(a),y+rad*np.sin(a))),col)
 if t>7.99:
  for j,(x,y,gl) in enumerate(letters):
   if j==2:continue
   f=e(t,8.02+.065*abs(j-2),9.15+.08*abs(j-2))
   z=Image.new('RGBA',gl.size,blue);z.putalpha(gl.getchannel('A'))
   size=1.86-.13*e(t,9.12,10.22)
   xx=800+(x-400)*size+(j-2)*430*(1-f)
   yy=450+(y-198)*size+(-1)**j*590*(1-f)
   stamp(im,z,xx,yy,gl.width*size,(-1)**j*32*(1-f))
  a=e(t,7.99,8.63);b=e(t,8.47,9.37)
  stamp(im,flower,800,500-26*b,a*(1330-982*b),80*(1-b)-7*g)
 return im
def bloomlayout(t):
 u=e(t,10,11.07)
 v=e(t,10.62,11.85)
 im=bg.copy()
 x=800-316*u;y=450-15*v
 sz=1.73-1.13*u
 w=round(lin(1660,480,u));h=round(lin(920,480,u))
 if t>10.65:
  a=e(t,10.65,11.92)
  off=round(1130-561*(1-a));Y=round(450+99*sin(a*pi))
  card(im,R.convert('RGBA'),off,Y,350)
 if u>.035:shadow(im,x,y,w,h,0,round(58*u))
 d=ImageDraw.Draw(im)
 color=mixcol(ink,blue,u)
 d.rectangle((x-w/2,y-h/2,x+w/2,y+h/2),color)
 if u<.995:
  z=w/800
  a=Image.new('RGB',(w,h),ink)
  serif(a,w/2,h/2,w*.975,blue,1)
  b=Image.new('RGB',(w,h),blue)
  serif(b,w/2,h/2,w*.975,ink,1)
  cut=round(w*e(t,10.19,10.91))
  if cut:a.paste(b.crop((0,0,cut,h)),(0,0))
  stamp(a,small,w/2,h/2+24*z,187*z,-7+7*u)
  im.paste(a,(round(x-w/2),round(y-h/2)))
 else:
  card0=Image.new('RGB',(800,800),blue)
  a=e(t,11,11.89)
  serif(card0,400-63*a,400-248*a,780-110*a,ink,1-e(t,11.08,11.49))
  stamp(card0,small,400+337*a,424+131*a,187+688*a,0)
  if a>.52:
   f=ImageDraw.Draw(card0);c=mixcol(blue,ink,e(t,11.47,11.77))
   label(f,38,353,'Botanical',36,c,0,0);label(f,38,390,'Festival',36,c,0,0)
   zig(f,67,482,30,c);dateblock(f,33,757+145*(1-a),.92,c)
  stamp(im,card0,x,y,w)
 return im
def feed(t):
 u=e(t,13.21,14.96);v=e(t,13.57,15.26)
 im=bg.copy()
 for j,p in enumerate([Q,R]):
  f=v if j else u
  x=round(lin([484,1130][j],[552,1054][j],f))
  y=round(lin([435,450][j],[432,461][j],f))
  w=round(lin([480,350][j],384,f))
  h=round(w*p.height/p.width);hh=round(lin(h,682,f))
  l=x-w//2;top=y-hh//2
  shadow(im,x,y,w+20*f,hh+22*f,round(52*f),65)
  d=ImageDraw.Draw(im)
  if f>0:
   r=round(50*f)
   d.rounded_rectangle((l-10*f,top-10*f,l+w+10*f,top+hh+10*f),r,ink,outline='#7c8490',width=2)
   d.rounded_rectangle((l,top,l+w,top+hh),r-6 if r>6 else 0,'white')
  z=p.resize((w,h),1)
  mask=Image.new('L',(w,h));ImageDraw.Draw(mask).rounded_rectangle((0,0,w,h),round(j*f*42),255)
  im.paste(z,(l,y-h//2),mask)
  if f>.8:
   if j:
    d.line((l+27,top+51,l+w-27,top+51),'#edf5ff',4)
    d.line((l+27,top+51,l+27+round(330*e(t,15,16.92)),top+51),ink,4)
   else:
    d.ellipse((l+22,top+69,l+74,top+121),ink);zig(d,l+48,top+95,17,blue)
    label(d,l+86,top+103,'flora.festival',24,ink,0,0)
    label(d,l+w-63,top+100,'···',31,ink,0,0)
    d.text((l+23,top+558),'♡   ◯   ↗',font=typeface('seguisym',29),anchor='lm',fill=ink)
    label(d,l+25,top+614,'Flora     12–18 June',24,ink,0,0)
   pill(d,x,top+20,84,19,black);pill(d,x,top+hh-17,110,5,ink)
  if t<13.62:
   a=e(t,11.82+j*.13,12.29+j*.13)*(1-e(t,13.12,13.55))
   if a:
    yy=y+h//2+55
    col=mixcol('#eaeff7',ink,a)
    ui(d,x,yy,['1:1    日期完整','9:16    标题完整'][j],26,col,1)
 return im
def shot(t):
 if t<7.6:return camera(t)
 if t<10:return burst(t)
 if t<11.95:return bloomlayout(t)
 im=feed(t) if t<17.74 else Image.new('RGB',(W,H),ink)
 if t>16.44:
  q=e(t,16.44,17.59);d=ImageDraw.Draw(im)
  for i,col in enumerate([blue,ink]):
   a=e(t,16.44+.1*i,17.47+.1*i)
   if a>0:
    for j in range(2):
     r=930*a;xx=552+502*j;yy=450;d.ellipse((xx-r,yy-r,xx+r,yy+r),col)
  f=e(t,17.31,18.55)
  if f:
   p=Image.new('RGB',(562,235),ink);txt(ImageDraw.Draw(p),0,187,'Pluck',214,blue,0,-.071)
   im.paste(p.crop((0,0,max(1,round(562*f)),235)),(round(904-234*f),327))
  stamp(im,flower,800-237*f,450,808*e(t,16.6,17.35)-599*e(t,17.25,18.4),110-113*e(t,16.67,18.75))
 return im

def film(t):
 p=shot(t)
 if any(a<t<b for a,b in [(.13,1.03),(2.91,3.75),(4.46,5.09),(5.72,6.3),(7.72,8.95),(10.26,11.79),(16.6,18.25)]):
  p=Image.blend(p,Image.blend(shot(t-.009),shot(t+.009),.5),.53)
 return p
