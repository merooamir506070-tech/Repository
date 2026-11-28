# يقسم كل جزء صوت على سطوره: يختار السكتات اللي بتخلي طول كل سطر متناسب مع طول كلامه
import re, subprocess, sys, itertools
lines=[l.strip() for l in open("script.txt",encoding="utf-8") if l.strip()]
groups=[2,4,4,3,3,3]
def sil(p):
    r=subprocess.run(["ffmpeg","-hide_banner","-i",p,"-af","silencedetect=noise=-35dB:d=0.15","-f","null","-"],capture_output=True,text=True).stderr
    s=[float(x) for x in re.findall(r"silence_start: ([\d.]+)",r)]; e=[float(x) for x in re.findall(r"silence_end: ([\d.]+)",r)]
    d=float(subprocess.run(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",p],capture_output=True,text=True).stdout)
    return list(zip(s,e)),d
k=0; n=1
for gi,g in enumerate(groups):
    p=f"parts/p{gi+1}.wav"; S,d=sil(p); L=lines[k:k+g]; ch=[len(x) for x in L]; tot=sum(ch)
    cand=[(a,b) for a,b in S if b<d-0.2 and a>0.5]
    best=None
    for combo in itertools.combinations(range(len(cand)),g-1):
        cuts=[(cand[c][0]+cand[c][1])/2 for c in combo]; b=[0]+cuts+[d]
        err=sum(((b[i+1]-b[i])/d-ch[i]/tot)**2 for i in range(g)) - 0.02*sum(cand[c][1]-cand[c][0] for c in combo)
        if best is None or err<best[0]: best=(err,cuts)
    b=[0]+best[1]+[d]
    for i in range(g):
        subprocess.run(["ffmpeg","-v","error","-y","-i",p,"-ss",f"{b[i]:.3f}","-to",f"{b[i+1]:.3f}","-c:a","pcm_s16le",f"voice/{n:02d}.wav"],check=True)
        print(f"{n:02d} part{gi+1} {b[i]:6.2f}-{b[i+1]:6.2f}  {L[i][:45]}"); n+=1
    k+=g
