# يقسم كل جزء صوت على سطوره (4 سطور في كل جزء). نقط القطع متختارة يدوي من نص السكتات اللي بين الجمل.
import subprocess
lines=[l.strip() for l in open("script.txt",encoding="utf-8") if l.strip()]
cuts=[[5.05,6.02,8.98],[3.55,7.80,10.95],[3.45,5.82,9.13],[3.52,8.80,13.64],[3.38,9.54,15.82]]
n=1
for gi,c in enumerate(cuts):
    p=f"parts/p{gi+1}.wav"
    d=float(subprocess.run(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",p],capture_output=True,text=True).stdout)
    b=[0]+c+[d]
    for i in range(len(c)+1):
        subprocess.run(["ffmpeg","-v","error","-y","-i",p,"-ss",f"{b[i]:.3f}","-to",f"{b[i+1]:.3f}","-c:a","pcm_s16le",f"voice/{n:02d}.wav"],check=True)
        print(f"{n:02d} part{gi+1} {b[i]:6.2f}-{b[i+1]:6.2f}  {lines[n-1][:45]}"); n+=1
