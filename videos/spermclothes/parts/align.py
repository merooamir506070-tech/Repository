# وقت كل كلمة: مطابقة مجموعات السطور بين السكتات (pocketsphinx) → parts/align.json
import json,os,re,subprocess
from pocketsphinx import Decoder
D=os.path.dirname(os.path.abspath(__file__))+"/..";L=[l.strip() for l in open(D+"/script.txt") if l.strip()]
SEG=[(1,0,3.57,[0]),(1,3.57,6.4,[1]),(1,6.4,8.45,[2]),(1,8.45,10.83,[3]),(1,10.83,14.56,[4]),
     (2,0,5.45,[5,6]),(2,5.45,8.1,[7]),(2,8.1,10.57,[8]),(2,10.57,12.42,[9]),
     (3,0,6.88,[10,11]),(3,6.95,15.8,[12,13]),(3,15.8,19.56,[14])]
X={"semen":"S IY M AH N","vagina":"V AH JH AY N AH","myth":"M IH TH","sperm":"S P ER M","soaks":"S OW K S","traps":"T R AE P S"}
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
