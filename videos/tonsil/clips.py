# يقص مشهد لكل سطر: python3 clips.py -> build/clips/NN.mp4
import json, subprocess, os
from concurrent.futures import ThreadPoolExecutor
os.chdir(os.path.dirname(os.path.abspath(__file__)) + '/build'); T = json.loads(open('timing.js').read().split('=', 1)[1].strip().rstrip(';')); L = T['lines']
def cut(i):
    a = 0 if i == 0 else L[i]['start'] - .04; z = L[i+1]['start'] - .06 if i + 1 < len(L) else T['duration'] + 1.4
    subprocess.run(['ffmpeg','-v','error','-y','-ss',f'{a:.3f}','-i','video.mp4','-t',f'{z-a:.3f}','-threads','1','-c:v','libx264','-preset','veryfast','-crf','18','-c:a','aac','-b:a','160k','-movflags','+faststart',f'clips/{i:02d}.mp4'], check=True)
list(ThreadPoolExecutor(4).map(cut, range(len(L))))
