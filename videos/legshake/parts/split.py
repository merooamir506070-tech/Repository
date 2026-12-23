# يلزق أجزاء الصوت ويعمل build/voice.wav وbuild/timing.js من parts/align.json (وقت كل كلمة)
import os,sys,json;sys.dont_write_bytecode=True
D=os.path.dirname(os.path.abspath(__file__))+"/.."
sys.path.insert(0,os.path.abspath(D+"/../../.claude/skills/eh-elhekaya-animation/engine"))
import video as V
A=json.load(open(D+"/parts/align.json"));lines=V.lines_of(D);SIZES=[5,6,3,4,5];SR=V.SR;os.makedirs(D+"/build",exist_ok=True)
t=0.3;fr=b"\x00\x00"*int(0.3*SR);T=[];i=0
for p,n in enumerate(SIZES,1):
    V.decode(f"{D}/parts/p{p}.wav",D+"/build/tmp.wav");x=V.wav_frames(D+"/build/tmp.wav")
    for _ in range(n):
        a=A[str(i)];T.append({"i":i,"start":round(t+a["s"],2),"end":round(t+a["e"],2),"text":lines[i],"w":[round(t+q,2) for q in a["w"]]});i+=1
    fr+=x+b"\x00\x00"*int(0.35*SR);t=len(fr)/2/SR
V.write_wav(D+"/build/voice.wav",fr)
open(D+"/build/timing.js","w").write("window.TIMING = "+json.dumps({"duration":round(t,2),"lines":T},indent=1,ensure_ascii=False)+";\n");print("total",round(t,2))
