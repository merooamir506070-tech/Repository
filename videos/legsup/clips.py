import json,subprocess,os
os.chdir(os.path.dirname(os.path.abspath(__file__)));L=json.loads(open('build/timing.js').read().split('=',1)[1].strip().rstrip(';'))['lines'];os.makedirs('build/clips',exist_ok=True)
E=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0','build/video.mp4']))
for i,l in enumerate(L):
    a=0 if i==0 else l['start'];b=E if i==7 else L[i+1]['start']
    subprocess.check_call(['ffmpeg','-v','error','-y','-ss',str(a),'-i','build/video.mp4','-t',f'{b-a:.3f}','-c:v','libx264','-preset','veryfast','-crf','19','-pix_fmt','yuv420p','-c:a','aac','-movflags','+faststart',f'build/clips/scene{i+1}.mp4'])
