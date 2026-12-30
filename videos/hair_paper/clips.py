# يقص الفيديو لمقطع لكل سطر → build/clips/partP_lineNN.mp4
import json,os,subprocess
from concurrent.futures import ThreadPoolExecutor
d=os.path.dirname(os.path.abspath(__file__))+'/build/';T=json.loads(open(d+'timing.js').read().split('=',1)[1].strip().rstrip(';'));L=T['lines'];P=[1]*5+[2]*5+[3]*3+[4]*6+[5]*4;os.makedirs(d+'clips',exist_ok=True)
def go(i):
    a=0 if i==0 else (L[i-1]['end']+L[i]['start'])/2;b=T['duration'] if i==len(L)-1 else (L[i]['end']+L[i+1]['start'])/2
    subprocess.check_call(['ffmpeg','-v','error','-y','-ss',f'{a:.3f}','-i',d+'video.mp4','-t',f'{b-a:.3f}','-c:v','libx264','-preset','veryfast','-crf','19','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-movflags','+faststart',f'{d}clips/part{P[i]}_line{i:02d}.mp4'])
with ThreadPoolExecutor(4) as e: list(e.map(go,range(len(L))))
