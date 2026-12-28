# وقت كل كلمة: مطابقة كل جزء كامل (pocketsphinx) → parts/align.json
import json,os,re,subprocess
from pocketsphinx import Decoder
D=os.path.dirname(os.path.abspath(__file__))+"/..";L=[l.strip() for l in open(D+"/script.txt") if l.strip()]
SIZES=[4,3,4,2,3];ADD={"cud":"K AH D","rijs":"R IH JH S","leviticus":"L AH V IH T IH K AH S","deuteronomy":"D UW T ER AA N AH M IY","quran":"K ER AA N"}
def dec(lm):
    d=Decoder(samprate=16000,loglevel="FATAL",**({} if lm else {"lm":None}))
    for w,p in ADD.items():
        if d.lookup_word(w) is None: d.add_word(w,p,True)
    return d
cl=lambda w:re.sub(r"[^a-z']","",w.lower());out={};i=0
for p,n in enumerate(SIZES,1):
    raw=subprocess.run(["ffmpeg","-v","error","-i",f"{D}/parts/p{p}.wav","-ar","16000","-ac","1","-f","s16le","-"],capture_output=True).stdout+b"\0"*9600
    h=dec(True);h.start_utt();h.process_raw(raw,full_utt=True);h.end_utt();print(p,"HEARD:",h.hyp().hypstr if h.hyp() else None)
    ws=[cl(w) for l in L[i:i+n] for w in l.split()]
    d=dec(False);d.set_align_text(" ".join(ws));d.start_utt();d.process_raw(raw,full_utt=True);d.end_utt()
    sg=[(re.sub(r"\(\d+\)","",s.word),s.start_frame/100,(s.end_frame+1)/100) for s in d.seg()];sg=[s for s in sg if s[0][0] not in "<["]
    assert [s[0] for s in sg]==ws,sg
    k=0
    for l in L[i:i+n]:
        m=len(l.split());q=sg[k:k+m];k+=m;out[str(i)]={"s":q[0][1],"e":q[-1][2],"w":[x[1] for x in q]};i+=1
        print(" ",i-1,q[0][1],q[-1][2],[(x[0],round(x[1]-q[0][1],2)) for x in q])
json.dump(out,open(D+"/parts/align.json","w"))
