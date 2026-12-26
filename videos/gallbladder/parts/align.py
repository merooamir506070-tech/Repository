# وقت كل كلمة: مطابقة كل سطر لوحده بين السكتات (pocketsphinx) → parts/align.json
import json,os,re,subprocess
from pocketsphinx import Decoder
D=os.path.dirname(os.path.abspath(__file__))+"/..";L=[l.strip() for l in open(D+"/script.txt") if l.strip()]
CUT=[[0,4.2,7.35,11.0,14.39],[0,1.63,6.41,7.15,11.55],[0,3.55,7.44,10.47],[0,1.6,5.89]];SAY={"cck":["c.","c.","k."]}
say=lambda w:(lambda k:SAY.get(k,[k]))(re.sub(r"[^a-z']","",w.lower()));out={};i=0
for p,c in enumerate(CUT,1):
    raw=subprocess.run(["ffmpeg","-v","error","-i",f"{D}/parts/p{p}.wav","-ar","16000","-ac","1","-f","s16le","-"],capture_output=True).stdout
    for a,b in zip(c,c[1:]):
        seg=raw[int(a*16000)*2:int(b*16000)*2]+b"\0"*9600;h=Decoder(samprate=16000,loglevel="FATAL");h.start_utt();h.process_raw(seg,full_utt=True);h.end_utt()
        ws=[q for w in L[i].split() for q in say(w)];sg=[]
        d=Decoder(samprate=16000,loglevel="FATAL",lm=None);d.set_align_text(" ".join(ws));d.start_utt();d.process_raw(seg,full_utt=True);d.end_utt()
        sg=[(re.sub(r"\(\d+\)","",s.word),a+s.start_frame/100,a+s.end_frame/100) for s in d.seg()];sg=[s for s in sg if s[0][0] not in "<["]
        print(i,"HEARD:",h.hyp().hypstr if h.hyp() else None)
        if [s[0] for s in sg]!=ws: print("  !!",[s for s in sg])
        else:
            k=0;q=[]
            for w in L[i].split(): q.append(round(sg[k][1],2));k+=len(say(w))
            out[str(i)]={"s":q[0],"e":round(sg[-1][2],2),"w":q};print("  ",[(w,round(x-q[0],2)) for w,x in zip(L[i].split(),q)],out[str(i)]["e"])
        i+=1
out["8"]["w"][6]=1.42   # السكتة قبل Because
out["10"]={"s":7.52,"e":10.36,"w":[7.52,7.76,7.96,8.33,8.46,8.86,8.94,9.29,9.51,9.6,9.85,9.96,10.27]}   # كلمة it آخر الجزء مش واضحة في التسجيل
json.dump(out,open(D+"/parts/align.json","w"))
