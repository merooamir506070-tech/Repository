# وقت كل كلمة: مطابقة مجموعات السطور بين السكتات (pocketsphinx) → parts/align.json
import json,os,re,subprocess
from pocketsphinx import Decoder
D=os.path.dirname(os.path.abspath(__file__))+"/..";L=[l.strip() for l in open(D+"/script.txt") if l.strip()]
SEG=[(1,0,9.63,[0,1]),(2,0,6.73,[2,3]),(3,0,9.2,[4,5,6]),(4,0,12.45,[7,8,9])]
X={"mucus":"M Y UW K AH S","swollen":"S W OW L AH N","jewelry":"JH UW AH L R IY","reflex":"R IY F L EH K S","unwind":"AH N W AY N D","fingertip":"F IH NG G ER T IH P","slimmer":"S L IH M ER","yank":"Y AE NG K","floss":"F L AO S","knuckle":"N AH K AH L","snug":"S N AH G","swell":"S W EH L"}
W=lambda s:[re.sub(r"[^a-z'-]","",w.lower()) for w in s.split()];out={}
for p,a,b,ls in SEG:
    raw=subprocess.run(["ffmpeg","-v","error","-i",f"{D}/parts/p{p}.wav","-ar","16000","-ac","1","-f","s16le","-"],capture_output=True).stdout
    seg=raw[int(a*16000)*2:int(b*16000)*2]+b"\0"*9600;ws=[w for i in ls for w in W(L[i])]
    d=Decoder(samprate=16000,loglevel="FATAL",lm=None);[d.add_word(w,ph,True) for w,ph in X.items() if not d.lookup_word(w)]
    m=[w for w in ws if not d.lookup_word(w)]
    if m: print("MISSING",m);continue
    d.set_align_text(" ".join(ws));d.start_utt();d.process_raw(seg,full_utt=True);d.end_utt()
    sg=[(re.sub(r"\(\d+\)","",s.word),a+s.start_frame/100,a+s.end_frame/100) for s in (d.seg() or [])];sg=[s for s in sg if s[0][0] not in "<["]
    if [s[0] for s in sg]!=ws: print("!!",ls,sg);continue
    k=0
    for i in ls:
        n=len(W(L[i]));q=sg[k:k+n];k+=n;out[str(i)]={"s":round(q[0][1],2),"e":round(q[-1][2],2),"w":[round(s[1],2) for s in q]};print(i,[(s[0],round(s[1],2)) for s in q],round(q[-1][2],2))
json.dump(out,open(D+"/parts/align.json","w"))
