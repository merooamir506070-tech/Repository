# كليب لكل مشهد (سؤال + حل) من build/video.mp4 → build/clips
import json,os,subprocess
from concurrent.futures import ThreadPoolExecutor as Ex
T=json.loads(open('build/timing.js').read().split('=',1)[1].strip().rstrip(';'));L=T['lines'];os.makedirs('build/clips',exist_ok=True)
S=[0]+[L[i]['start']-.12 for i in range(2,15,2)]+[T['duration']+1.5];N=['big','wide','crooked','bump','long','selfie','nostrils','ending']
def cut(i): subprocess.run(['ffmpeg','-v','error','-y','-ss',f'{S[i]:.2f}','-i','build/video.mp4','-t',f'{S[i+1]-S[i]:.2f}','-c:v','libx264','-crf','19','-preset','veryfast','-threads','1','-c:a','aac','-b:a','160k',f'build/clips/scene{i+1}_{N[i]}.mp4'],check=True)
with Ex(4) as e: list(e.map(cut,range(8)))
