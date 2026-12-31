from style import *
def soundtrack():
 a=read('score.wav').copy()
 clicks=read('click.wav');sweep=read('air.wav')
 for t,g in [(.55,.78),(1.32,.42),(1.58,.44),(3.98,.62),(5.33,.56),(7.6,1.38),(11.14,.49),(11.83,.45),(15.04,.67),(18.32,.54)]:put(a,t,clicks,g)
 for t,g in [(3.1,.71),(4.41,.82),(7.7,1.21),(9.97,.68),(10.82,.67),(14.12,.52),(16.86,.74)]:put(a,t,sweep,g)
 write('blue.wav',a*.93/max(.93,abs(a).max()))
def render(out):
 soundtrack()
 enc=ff.write_frames('blue-silent.mp4',(W,H),fps=30,codec='libx264',quality=9,macro_block_size=4,output_params=['-preset','veryfast'])
 enc.send(None)
 for i in range(600):enc.send(film(i/30).tobytes())
 enc.close()
 sp.run([ff.get_ffmpeg_exe(),'-loglevel','error','-y','-i','blue-silent.mp4','-i','blue.wav','-c:v','copy','-c:a','aac','-b:a','224k','-movflags','+faststart',out],check=True)
if __name__=='__main__':
 import sys
 render(sys.argv[1] if len(sys.argv)>1 else 'Pluck-Blue.mp4')
