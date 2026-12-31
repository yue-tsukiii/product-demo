import wave,numpy as np,glob
def read(s):
    w=wave.open(glob.glob(s)[0]);return np.frombuffer(w.readframes(w.getnframes()),dtype='<i2').reshape(-1,2).astype(float)/32768
def write(f,a):
    with wave.open(f,'wb') as w:
        w.setparams((2,2,48000,0,'NONE',''))
        w.writeframes((np.clip(a,-.98,.98)*32767).astype('<i2').tobytes())


def seg(x,a,b,fade=.01):
    p=x[round(a*48000):round(b*48000)].copy()
    l=min(len(p)//2,round(fade*48000));r=np.linspace(0,1,l)[:,None]
    p[:l]*=r;p[-l:]*=r[::-1]
    return p
def put(x,t,y,gain):
    i=round(t*48000);x[i:i+len(y)]+=y*gain
