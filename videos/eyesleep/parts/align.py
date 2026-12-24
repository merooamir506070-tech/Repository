# مطابقة الصوت بالنص بـ pocketsphinx: وقت كل كلمة في parts/align.json
import json,os,re,subprocess
from pocketsphinx import Decoder
D=os.path.dirname(os.path.abspath(__file__))+"/..";L=[l.strip() for l in open(D+"/script.txt") if l.strip()];S=[3,5,4,4,6];out={};i=0
norm=lambda w:re.sub(r"[^a-z']","",w.lower())
for p,n in enumerate(S,1):
    raw=subprocess.run(["ffmpeg","-v","error","-i",f"{D}/parts/p{p}.wav","-ar","16000","-ac","1","-f","s16le","-"],capture_output=True).stdout
    f=Decoder(samprate=16000,loglevel="FATAL");f.start_utt();f.process_raw(raw,full_utt=True);f.end_utt();print(p,"HEARD:",f.hyp().hypstr if f.hyp() else None)
    ws=[norm(w) for l in L[i:i+n] for w in l.split()]
    d=Decoder(samprate=16000,loglevel="FATAL",lm=None)
    miss=[w for w in ws if d.lookup_word(w) is None]
    if miss: print("missing",miss)
    d.set_align_text(" ".join(ws));d.start_utt();d.process_raw(raw,full_utt=True);d.end_utt()
    sg=[(re.sub(r"\(\d+\)","",s.word),s.start_frame/100,s.end_frame/100) for s in d.seg()]
    sg=[s for s in sg if not s[0].startswith(("<","["))];assert [s[0] for s in sg]==ws,(len(sg),len(ws));k=0
    for _ in range(n):
        m=len(L[i].split());q=sg[k:k+m];k+=m;out[str(i)]={"s":q[0][1],"e":q[-1][2],"w":[x[1] for x in q]};print(i,q[0][1],q[-1][2],round(m/(q[-1][2]-q[0][1]),1),L[i][:40]);i+=1
json.dump(out,open(D+"/parts/align.json","w"))
