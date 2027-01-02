import json,os,subprocess
from concurrent.futures import ThreadPoolExecutor
d=os.path.dirname(os.path.abspath(__file__));T=json.loads(open(d+'/build/timing.js').read().split('=',1)[1].strip().rstrip(';'));L=T['lines']
END=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',d+'/build/video.mp4']))
P=[1]*7+[2]*4+[3]*3+[4]*4+[5]*3+[6]*8+[7];os.makedirs(d+'/build/clips',exist_ok=True)
def go(i):
    a=0 if i==0 else (L[i-1]['end']+L[i]['start'])/2; b=END if i==len(L)-1 else (L[i]['end']+L[i+1]['start'])/2
    o=f'{d}/build/clips/part{P[i]}_scene{i+1:02d}.mp4'
    subprocess.check_call(['ffmpeg','-v','error','-y','-ss',f'{a:.3f}','-i',d+'/build/video.mp4','-t',f'{b-a:.3f}','-c:v','libx264','-preset','veryfast','-crf','19','-pix_fmt','yuv420p','-threads','1','-c:a','aac','-b:a','160k','-movflags','+faststart',o]);return o
with ThreadPoolExecutor(4) as e: print(*e.map(go,range(len(L))),sep='\n')
