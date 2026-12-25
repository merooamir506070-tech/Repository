# مطابقة الصوت بالنص بـ pocketsphinx: وقت كل كلمة في parts/align.json
import json,os,re,subprocess
from pocketsphinx import Decoder
D=os.path.dirname(os.path.abspath(__file__))+"/..";L=[l.strip() for l in open(D+"/script.txt") if l.strip()];S=[4,4,7,4,5];out={};i=0
SAY={"34c":"thirty four c.","32d":"thirty two d.","a":"a"}
def say(w):
    k=re.sub(r"[^a-z0-9'-]","",w.lower())
    if k in SAY: return SAY[k].split()
    if w in("A,","B,","C,","D."): return [k+"."]
    return k.split("-")
for p,n in enumerate(S,1):
    raw=subprocess.run(["ffmpeg","-v","error","-i",f"{D}/parts/p{p}.wav","-ar","16000","-ac","1","-f","s16le","-"],capture_output=True).stdout
    f=Decoder(samprate=16000,loglevel="FATAL");f.start_utt();f.process_raw(raw,full_utt=True);f.end_utt();print(p,"HEARD:",f.hyp().hypstr if f.hyp() else None)
    ws=[q for l in L[i:i+n] for w in l.split() for q in say(w)]
    d=Decoder(samprate=16000,loglevel="FATAL",lm=None)
    d.add_word("loosest","L UW S AH S T",True)
    miss=[w for w in ws if d.lookup_word(w) is None]
    if miss: print("missing",miss)
    d.set_align_text(" ".join(ws));d.start_utt();d.process_raw(raw,full_utt=True);d.end_utt()
    sg=[(re.sub(r"\(\d+\)","",s.word),s.start_frame/100,s.end_frame/100) for s in d.seg()]
    sg=[s for s in sg if not s[0].startswith(("<","["))];assert [s[0] for s in sg]==ws,(len(sg),len(ws));k=0
    for _ in range(n):
        q=[]
        for w in L[i].split(): m=len(say(w));q.append((sg[k][1],sg[k+m-1][2]));k+=m
        out[str(i)]={"s":q[0][0],"e":q[-1][1],"w":[x[0] for x in q]};print(i,q[0][0],q[-1][1],round(len(q)/(q[-1][1]-q[0][0]),1),L[i][:40]);i+=1
json.dump(out,open(D+"/parts/align.json","w"))
