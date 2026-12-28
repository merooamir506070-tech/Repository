# وقت كل كلمة: مطابقة مجموعات السطور بين السكتات (pocketsphinx) → parts/align.json
import json,os,re,subprocess
from pocketsphinx import Decoder
D=os.path.dirname(os.path.abspath(__file__))+"/..";L=[l.strip() for l in open(D+"/script.txt") if l.strip()]
SEG=[(1,0,21.34,list(range(8)))]
X={"haircut":"HH EH R K AH T","eyebrows":"AY B R AW Z"}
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
FIX={(2,0):5.51,(2,2):6.16,(3,0):8.85,(4,2):11.39,(5,0):13.15,(6,0):15.76,(6,2):16.58,(7,5):20.31}  # كلمات بعد سكتة، من silencedetect
for (i,k),v in FIX.items(): out[str(i)]["w"][k]=v; out[str(i)]["s"]=out[str(i)]["w"][0]
json.dump(out,open(D+"/parts/align.json","w"))
