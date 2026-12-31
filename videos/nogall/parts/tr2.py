# يفرّغ مقاطع قصيرة بين السكتات عشان نعرف كل مقطع فيه أنهي كلمات: python3 parts/tr2.py <model> "p:a-b" ...
import sys, subprocess, numpy as np, sherpa_onnx, concurrent.futures as F
M=sys.argv[1]+"/small-"; J=sys.argv[2:]; mk=lambda: sherpa_onnx.OfflineRecognizer.from_whisper(M+"encoder.int8.onnx",M+"decoder.int8.onnx",M+"tokens.txt",language="ar",num_threads=2)
R=[mk(),mk()]; A={p:np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",f"parts/p{p}.wav","-ac","1","-ar","16000","-f","s16le","-"],capture_output=True).stdout,np.int16).astype(np.float32)/32768 for p in range(1,7)}
def go(k):
    o=[]
    for j in J[k::2]:
        p,x=j.split(":"); a,b=map(float,x.split("-")); s=R[k].create_stream(); s.accept_waveform(16000,np.concatenate([A[int(p)][int(a*16000):int(b*16000)],np.zeros(4800,np.float32)])); R[k].decode_stream(s); o.append((j,s.result.text))
    return o
with F.ThreadPoolExecutor(2) as ex:
    for j,t in sorted(sum(ex.map(go,[0,1]),[]), key=lambda q:(q[0].split(":")[0], float(q[0].split(":")[1].split("-")[0]))): print(j,t)
