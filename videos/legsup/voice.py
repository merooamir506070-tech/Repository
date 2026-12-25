# يجمّع ملفات voice/ (ملف لكل سطر) ويطلع build/voice.wav و build/timing.js بوقت كل كلمة (pocketsphinx)
import json,os,re,subprocess,wave
from pocketsphinx import Decoder
D=os.path.dirname(os.path.abspath(__file__));L=[l.strip() for l in open(D+"/script.txt") if l.strip()];os.makedirs(D+"/build",exist_ok=True)
GAP=0.2;t=0.15;buf=b"\0\0"*int(t*48000);T=[]
SIL="silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.03"
for i,l in enumerate(L):
    def dec(r): return subprocess.run(["ffmpeg","-v","error","-i",f"{D}/voice/{i+1:02d}.wav","-af",f"{SIL},areverse,{SIL},areverse","-ar",str(r),"-ac","1","-f","s16le","-"],capture_output=True,check=True).stdout
    a=dec(48000);dur=len(a)/96000;ws=[re.sub(r"[^a-z']","",w.lower()) for w in l.split()]
    d=Decoder(samprate=16000,loglevel="FATAL",lm=None)
    if d.lookup_word("glaucoma") is None: d.add_word("glaucoma","G L AO K OW M AH",True)
    print([w for w in ws if d.lookup_word(w) is None])
    d.set_align_text(" ".join(ws));d.start_utt();d.process_raw(b"\0"*6400+dec(16000)+b"\0"*6400,full_utt=True);d.end_utt()
    sg=[(re.sub(r"\(\d+\)","",s.word),s.start_frame/100-.2) for s in d.seg()];sg=[s for s in sg if s[0][0] not in "<["]
    assert [s[0] for s in sg]==ws,(sg,ws)
    T.append(dict(i=i,start=round(t,2),end=round(t+dur,2),text=l,w=[round(t+max(0,s[1]),2) for s in sg]))
    print(i,round(t,2),[f"{w}:{s[1]:.2f}" for w,s in zip(ws,sg)]);buf+=a+b"\0\0"*int(GAP*48000);t+=dur+GAP
with wave.open(D+"/build/voice.wav","wb") as w: w.setnchannels(1);w.setsampwidth(2);w.setframerate(48000);w.writeframes(buf)
open(D+"/build/timing.js","w").write("window.TIMING = "+json.dumps(dict(duration=round(t-GAP,2),lines=T))+";\n");print("dur",t)
