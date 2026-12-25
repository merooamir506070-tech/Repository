# صوت المستخدم (ملف واحد) → build/voice.wav و build/timing.js بوقت كل كلمة (pocketsphinx)
import json,os,re,subprocess
from pocketsphinx import Decoder
D=os.path.dirname(os.path.abspath(__file__));L=[l.strip() for l in open(D+"/script.txt") if l.strip()];V=D+"/voice/voice.wav";os.makedirs(D+"/build",exist_ok=True)
subprocess.run(["ffmpeg","-v","error","-y","-i",V,"-ar","48000","-ac","1","-c:a","pcm_s16le",D+"/build/voice.wav"],check=True)
CUT=[0,3.35,6.92,10.25,12.95,16.85,20.35,23.1,26.73]   # نص كل سكتة
raw=subprocess.run(["ffmpeg","-v","error","-i",V,"-ar","16000","-ac","1","-f","s16le","-"],capture_output=True).stdout;T=[]
for i,l in enumerate(L):
    a,b=CUT[i],CUT[i+1];ws=[re.sub(r"[^a-z']","",w.lower()) for w in l.split()]
    d=Decoder(samprate=16000,loglevel="FATAL",lm=None);d.set_align_text(" ".join(ws));d.start_utt();d.process_raw(raw[int(a*16000)*2:int(b*16000)*2],full_utt=True);d.end_utt()
    sg=[(re.sub(r"\(\d+\)","",s.word),a+s.start_frame/100,a+s.end_frame/100) for s in d.seg()];sg=[s for s in sg if s[0][0] not in "<["];assert [s[0] for s in sg]==ws
    T.append(dict(i=i,start=round(sg[0][1],2),end=round(sg[-1][2],2),text=l,w=[round(s[1],2) for s in sg]));print(T[-1]["start"],T[-1]["end"],[(s[0],round(s[1]-sg[0][1],2)) for s in sg])
open(D+"/build/timing.js","w").write("window.TIMING = "+json.dumps(dict(duration=26.73,lines=T))+";\n")
