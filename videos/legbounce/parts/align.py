# مطابقة كلمات السكريبت مع الصوت (pip install pocketsphinx)، كل الأجزاء بالتوازي: python3 parts/align.py
import re,json,subprocess
from concurrent.futures import ProcessPoolExecutor
from pocketsphinx import Decoder
L=[l.strip() for l in open("script.txt")];S=[6,5,4,6,3];SUB={"artery's":"arteries"}
def part(p):
    n=S[p-1];i=sum(S[:p-1]);out={};toks=[]
    raw=subprocess.run(["ffmpeg","-v","error","-i",f"parts/p{p}.wav","-ar","16000","-ac","1","-f","s16le","-"],capture_output=True).stdout
    d=Decoder(samprate=16000,lm=None)
    for k in range(i,i+n):
        for wi,c in enumerate(L[k].split()):
            for q in re.sub(r"[^a-z' ]"," ",c.lower().replace("-"," ")).split(): toks.append((k,wi,SUB.get(q,q)))
    d.add_word('fidgeted','F IH JH IH T IH D',True)
    d.set_align_text(" ".join(t[2] for t in toks)); d.start_utt(); d.process_raw(raw,full_utt=True); d.end_utt()
    w=[s for s in d.seg() if s.word[0] not in "<["]
    w=[(s.start_frame/100,s.end_frame/100) for s in w]; assert len(w)==len(toks),(p,len(w),len(toks))
    for (k,wi,q),s in zip(toks,w):
        o=out.setdefault(str(k),{"s":s[0],"e":0,"w":[]}); o["e"]=s[1]
        if len(o["w"])==wi:o["w"].append(s[0])
    h=""
    if p>3:
        d=Decoder(samprate=16000); d.start_utt(); d.process_raw(raw,full_utt=True); d.end_utt(); h=d.hyp().hypstr
    return out,h
if __name__=="__main__":
    A={}
    with ProcessPoolExecutor(4) as ex:
        for o,h in ex.map(part,range(1,6)): A.update(o); print(h)
    json.dump(A,open("parts/align.json","w"))
    for k,v in A.items(): print(k,v["s"],v["e"],L[int(k)][:40])
