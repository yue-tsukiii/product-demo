from art import *
out=Image.new('RGB',(1920,1350),black)
d=ImageDraw.Draw(out)
mark(d,74,71,108,white)
txt(d,204,151,'Folio',113,white,0,-.084)
txt(d,1844,142,'VISUAL SYSTEM     /     01',31,white,1,0,1)
d.line((74,202,1846,202),'#575756',2)
for i in range(3):
    x=75+600*i
    out.paste(Image.open(root/f'{i}.png').resize((570,713),Image.Resampling.LANCZOS),(x,251))
    d.rectangle((x,1005,x+41,1046),fill=colors[i])
    txt(d,x+60,1037,colors[i].upper(),31,white,1,0)
    txt(d,x+568,1037,['01   /   KNOT','02   /   LOOP','03   /   PULSE'][i],27,white,1,0,1)
d.line((74,1093,1846,1093),'#575756',2)
txt(d,69,1261,'Form Studies.pdf',116,white,0,-.08)
for j,col in enumerate(colors):
    mark(d,1432+j*149,1174,119,col)
out.save(root/'Folio.png')
