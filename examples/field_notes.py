"""Original fictional demo. Python 3.10+, Pillow and imageio-ffmpeg. See field-notes.md."""
from PIL import Image, ImageDraw, ImageFont
from functools import lru_cache
from pathlib import Path
import math, os, sys
W,H,FPS=1280,720,30
ink,paper,accent='#162e29','#f4f1e9','#b5391c'
@lru_cache(None)
def font(size,role='body'):
    name={'body':'arial.ttf','strong':'arialbd.ttf','title':'georgia.ttf'}[role]
    return ImageFont.truetype(str(Path(os.getenv('DEMO_FONTS','C:/Windows/Fonts'))/name),size)
def ease(t,start,d):
    x=min(1,max(0,(t-start)/d))
    return x*x*(3-2*x)
def art(i):
    sky,sun,back,mid,front=[('#f3c38e','#ce4220','#bc643f','#853933','#402832'),('#b8d7d6','#fff5ce','#78aeb1','#347989','#13465b'),('#e8dfb8','#e79b51','#9cab7e','#507969','#193f34')][i]
    a=Image.new('RGB',(288,344),'#fffdf7')
    d=ImageDraw.Draw(a)
    p=Image.new('RGB',(264,274),sky)
    q=ImageDraw.Draw(p)
    x=[171,84,134][i]
    q.ellipse((x-43,42,x+43,128),fill=sun)
    for j,c in enumerate([back,mid,front]):
        def ridge(u):
            if i==0:return 115+j*52+25*math.sin(u/54+j*2)+11*math.sin(u/34)
            if i==1:return 153+j*44+9*math.sin(u/45+j*3)+4*math.sin(u/14)
            return 105+j*56+abs((u+51*j)%140-70)*.84
        q.polygon([(u,ridge(u)) for u in range(264)]+[(264,274),(0,274)],fill=c)
    a.paste(p,(12,12))
    d.text((16,300),['01   Dunes','02   Tides','03   Ridge'][i],font=font(26,'strong'),fill=ink)
    return a
cards=[art(i) for i in range(3)]
def render(t):
    im=Image.new('RGB',(W,H),paper)
    d=ImageDraw.Draw(im)
    def label(x,y,s,size,role='body',color=ink,anchor='mm'):
        d.text((x,y),s,font=font(size,role),fill=color,anchor=anchor)
    label(50,42,'Field Notes',32,'title',anchor='lm')
    label(1230,42,'CONCEPT DEMO   /   01',19,'strong',anchor='rm')
    d.line((50,76,1230,76),fill='#acb3a6',width=2)
    if t<4.95:
        label(640,138,'Three prints.',62,'title')
    else:
        label(640,138,'One field guide.',62,'title')
    for i in [2,1,0]:
        start=ease(t,.11*i,.65)
        slide=ease(t,3.55+.09*(2-i),1.0)
        x=round(640+(i-1)*332*(1-slide)+i*19*slide-19*slide)
        y=round(368+(1-start)*18-i*9*slide+slide*12)
        d.rectangle((x-142,y-168,x+146,y+176),fill='#d7d4ca')
        im.paste(cards[i],(x-144,y-172))
    if t<4.95:
        press=max(0,1-abs(t-3.2)/.14)
        r=round(166-press*6)
        d.rounded_rectangle((640-r,586,640+r,658),36,fill=ink)
        label(640,621,'Merge to PDF' if t<3.2 else 'Merging…',34,'strong',paper)
    else:
        label(640,603,'Field-notes.pdf',37,'strong')
        label(640,655,'3 pages',34,'body',accent)
    if 1.7<=t<3.54:
        p=ease(t,1.7,1.32)
        x=round(1320-566*p)
        y=round(686-58*p-65*math.sin(p*math.pi))
        cur=Image.new('RGBA',(64,70))
        cd=ImageDraw.Draw(cur)
        pts=[(3,3),(5,52),(17,41),(28,63),(39,57),(28,36),(45,36),(3,3)]
        cd.polygon(pts,fill=accent)
        cd.line(pts,fill=paper,width=3,joint='curve')
        if t>3.28:cur.putalpha(cur.getchannel('A').point(lambda a:round(a*(1-ease(t,3.28,.26)))))
        im.paste(cur,(x-3,y-3),cur)
    return im
if __name__=='__main__':
    import imageio_ffmpeg as ff
    path=sys.argv[1] if len(sys.argv)>1 else 'field-notes.mp4'
    if Path(path).exists():raise FileExistsError(path)
    out=ff.write_frames(path,(W,H),fps=FPS,codec='libx264',quality=9,output_params=['-movflags','+faststart'])
    out.send(None)
    try:
        for n in range(8*FPS):out.send(render(n/FPS).tobytes())
    finally:out.close()
