import sys,json,subprocess,numpy as np
from faster_whisper import WhisperModel
m=WhisperModel(sys.argv[1],device="cpu",compute_type="int8");o={}
for p in range(1,6):
    s,_=m.transcribe(np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",f"parts/p{p}.wav","-ac","1","-ar","16000","-f","s16le","-"],capture_output=True).stdout,np.int16).astype(np.float32)/32768,language="ar",word_timestamps=True,beam_size=5)
    o[p]=[[w.word.strip(),round(w.start,2),round(w.end,2)] for x in s for w in x.words]
    print(p," ".join(w[0] for w in o[p]))
json.dump(o,open("parts/whisper.json","w"),ensure_ascii=False)
