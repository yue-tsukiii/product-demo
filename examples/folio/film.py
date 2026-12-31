from art import *
import sys
W,H=1920,1080
fps=30
duration=10
cards=[Image.open(root/f'{i}.png').convert('RGB') for i in range(3)]
def e(t,a,b):
    u=min(1,max(0,(t-a)/(b-a)))
    return u*u*u*(10+u*(-15+u*6))
def mix(a,b,x):return a+(b-a)*x
def tag(d,c):
    mark(d,73,62,53,c)
    txt(d,138,103,'Folio',57,c)
    txt(d,1845,99,'INTERACTION STUDY    /    01',24,c,1,0,1)
def paper(im,i,x,y,w,angle=0):
    w=int(round(w));h=round(w*1.25)
    if w>2*max(x,W-x):
        src=cards[i]
        left,top=(.5-x/w)*1200,(.5-y/h)*1500
        im.paste(src.transform((W,H),Image.Transform.AFFINE,(1200/w,0,left,0,1500/h,top),Image.Resampling.BICUBIC))
        return
    p=cards[i].resize((w,h),Image.Resampling.LANCZOS)
    if abs(angle)>.01:
        p=p.convert('RGBA').rotate(angle,Image.Resampling.BICUBIC,expand=True)
    im.paste(p,(round(x-p.width/2),round(y-p.height/2)),p if p.mode=='RGBA' else None)
def arrow(im,x,y,scale):
    p=Image.new('RGBA',(210,250));d=ImageDraw.Draw(p)
    points=[(12,12),(16,196),(65,148),(104,233),(147,211),(103,129),(177,130),(12,12)]
    d.polygon(points,black);d.line(points,white,12,joint='curve')
    p=p.resize((round(70*scale),round(83*scale)),Image.Resampling.LANCZOS)
    im.paste(p,(round(x)-4,round(y)-4),p)
def intro(t):
    im=Image.new('RGB',(W,H))
    for j,i in enumerate([0,2,1]):
        if t<j*.56:break
        u=t-j*.56
        w=round(3500-570*u)
        page=Image.new('RGB',(W,H))
        paper(page,i,960+(u-.35)*490,470+(u-.35)*180,w)
        if j and u<.25:
            x=int(-360+(W+360)*e(u,0,.25))
            mask=Image.new('L',(W,H));ImageDraw.Draw(mask).polygon([(0,0),(x+360,0),(x,H),(0,H)],255) if x>=0 else ImageDraw.Draw(mask).polygon([(0,0),(x+360,0),(0,3*(x+360))],255)
            im.paste(page,(0,0),mask)
        else:im=page
    return im
def scene(t):
    if t<1.62:return intro(t)
    im=Image.new('RGB',(W,H),black);d=ImageDraw.Draw(im)
    zoom=e(t,1.62,2.95);join=e(t,5.06,6.14);out=e(t,6.17,7.18)
    if out>0:
        x=round(-400+out*2320)
        d.polygon([(0,0),(x+400,0),(x,H),(0,H)],'#e7e7e4') if x>=0 else d.polygon([(0,0),(x+400,0),(0,2.7*(x+400))],'#e7e7e4')
    if out==0 and zoom>.94:tag(d,white)
    if out>=.36:
        layer=Image.new('RGBA',im.size)
        ld=ImageDraw.Draw(layer)
        tag(ld,black)
        txt(ld,79,310,'PDF    /    03 PAGES',32,black,1,0)
        txt(ld,67,495,'Form',203,black,0,-.085)
        end=txt(ld,67,667,'Studies',203,black,0,-.085)
        txt(ld,end,667,'.pdf',115,blue,0,-.075)
        ld.line((80,745,915,745),fill=black,width=2)
        txt(ld,80,827,'Merged',48,black)
        ld.ellipse((864,784,916,836),fill=blue)
        ld.line([(877,809),(887,819),(904,800)],fill=white,width=5)
        txt(ld,80,1013,'FOLIO    /    CONCEPT DEMO',25,black,1,0)
        if out<1:layer.putalpha(layer.getchannel('A').point(lambda x:int(x*e(t,6.67,7.18))))
        im.paste(layer,(0,0),layer)
    if t<5.65:
        by=round(1220-278*e(t,2.57,3.13)+280*e(t,5.08,5.57))
        k=1-.045*max(0,1-abs(t-4.8)/.13)
        rw=round(254*k)
        d.rounded_rectangle((960-rw,by-59,960+rw,by+59),60,fill=white)
        if t<4.8:
            mark(d,755,by-19,52,blue)
            txt(d,837,by+17,'Merge to PDF',50,black)
        else:txt(d,960,by+17,'Merging…',50,black,0,-.05,.5)
    w=mix(3215,514,zoom)+95*join+28*out
    cx=mix(1033.5,960,zoom)+446*out
    cy=mix(497,497,zoom)+43*join
    if t<5.06:
        gap=w*1.104
        if gap<2440:
            paper(im,0,cx-gap,cy,w)
            paper(im,2,cx+gap,cy,w)
        paper(im,1,cx,cy,w)
    else:
        turn=e(t,7.58,8.16);turn2=e(t,8.72,9.3)
        progress=[turn,turn2,0]
        for i in (2,1,0):
            a=e(t,5.06+(2-i)*.075,6.12)
            offset=(i-1)*567*(1-a)+i*18*a
            angle=(1-i)*13*sin(pi*a)
            b=progress[i]
            x=cx+offset-42*sin(pi*b);y=cy-i*11*a
            if b<1:
                if b>0:
                    p=cards[i].resize((int(w),int(w*1.25)),Image.Resampling.LANCZOS)
                    mask=Image.new('L',p.size);q=ImageDraw.Draw(mask)
                    yy=(1-b)*(p.height+200)-200
                    q.polygon([(0,0),(p.width,0),(p.width,yy),(0,yy+200)],255) if yy>0 else q.polygon([(0,0),((yy+200)/200*p.width,0),(0,yy+200)],255)
                    im.paste(p,(round(x-w/2),round(y-w*.625)),mask)
                else:paper(im,i,x,y,w,angle)
        if out>.99:
            idx=1+int(turn>.5)+int(turn2>.5)
            for i,c in enumerate(colors):
                y=238+i*94
                d.rounded_rectangle((1781,y,1865,y+77),radius=7,fill=c,outline=black if idx==i+1 else None,width=3)
                txt(d,1823,y+49,'0'+str(i+1),33,white if i==0 else black,1,0,.5)
            txt(d,1406,1003,f'0{idx}   /   03',29,black,1,0,.5)
    if 3.26<t<5.15:
        a=e(t,3.26,4.55)
        arrow(im,1995-864*a+130*e(t,4.91,5.15),1088-136*a-130*sin(pi*a)+215*e(t,4.91,5.15),1-.1*max(0,1-abs(t-4.8)/.14))
    return im
if __name__=='__main__':
    if len(sys.argv)==1:
        s=Image.new('RGB',(1200,1125))
        for j,t in enumerate([.18,.83,1.53,2.3,3.32,4.77,5.59,6.48,7.36,7.92,8.44,9.65]):
            s.paste(scene(t).resize((400,225)),(j%3*400,j//3*225))
        s.crop((0,0,1200,900)).save(root/'preview.jpg',quality=94)
    else:
        import imageio_ffmpeg as ff
        out=ff.write_frames(sys.argv[1],(W,H),fps=fps,codec='libx264',quality=9,macro_block_size=8,output_params=['-movflags','+faststart'])
        out.send(None)
        try:
            for n in range(fps*duration):out.send(scene(n/fps).tobytes())
        finally:out.close()
