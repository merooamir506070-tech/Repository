# وقت كل كلمة بالمطابقة مع السكريبت (pocketsphinx) -> parts/align.json
import os,re,json,subprocess
from concurrent.futures import ProcessPoolExecutor
D=os.path.dirname(os.path.abspath(__file__));SIZES=[5,4,4,5,7]
L=[l.strip() for l in open(D+"/../script.txt") if l.strip()]
norm=lambda w:re.sub(r"[^a-z'-]","",w.lower())
EXTRA={"oxytocin":"AA K S IH T OW S IH N","cortisol":"K AO R T IH S AO L","pajamas":"P AH JH AA M AH Z","rem":"R EH M","fifty-six":"F IH F T IY S IH K S","twenty-five":"T W EH N T IY F AY V"}
def job(p):
    from pocketsphinx import Decoder
    a=sum(SIZES[:p]);idx=range(a,a+SIZES[p])
    pcm=subprocess.run(["ffmpeg","-v","error","-i",f"{D}/p{p+1}.wav","-ar","16000","-ac","1","-f","s16le","-"],capture_output=True).stdout
    ws=[(i,norm(w)) for i in idx for w in L[i].split()]
    d=Decoder(lm=None,loglevel="FATAL",beam=1e-80,wbeam=1e-60,pbeam=1e-80)
    miss=[w for _,w in ws if d.lookup_word(w) is None]
    for w in set(miss): d.add_word(w,EXTRA[w],True)
    d.set_align_text(" ".join(w for _,w in ws));d.start_utt();d.process_raw(pcm,full_utt=True);d.end_utt()
    S=[(re.sub(r"\(\d+\)","",s.word),s.start_frame/100,(s.end_frame+1)/100) for s in d.seg() if not s.word.startswith(("<","["))]
    assert [s[0] for s in S]==[w for _,w in ws],(p,len(S),len(ws))
    out={}
    for (i,_),s in zip(ws,S):
        o=out.setdefault(i,{"s":s[1],"e":s[2],"w":[]});o["w"].append(s[1]);o["e"]=s[2]
    return out
if __name__=="__main__":
    A={}
    with ProcessPoolExecutor(4) as ex:
        for o in ex.map(job,range(5)): A.update(o)
    json.dump(A,open(D+"/align.json","w"))
    for i in A: print(i,A[i]["s"],A[i]["e"],"|"," ".join(f"{w}@{t}" for w,t in zip(L[i].split(),A[i]["w"])))
