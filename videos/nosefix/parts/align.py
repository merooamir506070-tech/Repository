# وقت كل كلمة (pocketsphinx forced alignment) → build/timing.js + build/voice.wav
import json,os,re,subprocess,sys
from pocketsphinx import Decoder
sys.dont_write_bytecode=True
D=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+"/..");sys.path.insert(0,os.path.abspath(D+"/../../.claude/skills/eh-elhekaya-animation/engine"))
import video as V
L=V.lines_of(D);PARTS=[range(0,6),range(6,10),range(10,15)];X={"selfies":"S EH L F IY Z","mustache":"M AH S T AE SH","nostrils":"N AA S T R AH L Z"}
fr=b"\0\0"*int(.3*V.SR);T=[]
for p,ls in enumerate(PARTS,1):
    src=f"{D}/voice/0{p}.wav";t0=len(fr)/2/V.SR
    raw=subprocess.run(["ffmpeg","-v","error","-i",src,"-ar","16000","-ac","1","-f","s16le","-"],capture_output=True).stdout+b"\0"*9600
    ws=[(i,re.sub(r"[^a-z']","",w.lower())) for i in ls for w in L[i].split()]
    d=Decoder(samprate=16000,loglevel="FATAL",lm=None)
    for w,ph in X.items():
        if not d.lookup_word(w): d.add_word(w,ph,True)
    miss=[w for _,w in ws if not d.lookup_word(w)]
    if miss: sys.exit("MISSING "+str(miss))
    d.set_align_text(" ".join(w for _,w in ws));d.start_utt();d.process_raw(raw,full_utt=True);d.end_utt()
    sg=[s for s in (d.seg() or []) if s.word[0] not in "<["]
    q=[[s.start_frame/100,s.end_frame/100] for s in sg]
    if p==3: q[-1][1]=14.57; q.append([14.57,14.69]); q[15][0]=4.77   # «it» الأخيرة سريعة، و«then» بعد سكتة
    if len(q)!=len(ws): sys.exit(f"!! part {p}: {len(q)} vs {len(ws)}")
    k=0
    for i in ls:
        n=len(L[i].split());z=q[k:k+n];k+=n
        T.append({"i":i,"start":round(t0+z[0][0],2),"end":round(t0+z[-1][1],2),"text":L[i],"w":[round(t0+r[0],2) for r in z]})
    V.decode(src,D+"/build/tmp.wav");fr+=V.wav_frames(D+"/build/tmp.wav")+b"\0\0"*int(.3*V.SR)
V.write_wav(D+"/build/voice.wav",fr)
open(D+"/build/timing.js","w").write("window.TIMING = "+json.dumps({"duration":round(len(fr)/2/V.SR,2),"lines":T},indent=1)+";\n")
