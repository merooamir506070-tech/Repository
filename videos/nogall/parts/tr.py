# تفريغ الأجزاء بنموذج Whisper small (sherpa-onnx): python3 parts/tr.py <فولدر النموذج>
import sys, json, subprocess, numpy as np, sherpa_onnx, concurrent.futures as F
M = sys.argv[1] + "/small-"
def run(p):
    r = sherpa_onnx.OfflineRecognizer.from_whisper(M+"encoder.int8.onnx", M+"decoder.int8.onnx", M+"tokens.txt", language="ar", num_threads=2, enable_segment_timestamps=True)
    a = np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",f"parts/p{p}.wav","-ac","1","-ar","16000","-f","s16le","-"],capture_output=True).stdout,np.int16).astype(np.float32)/32768
    s = r.create_stream(); s.accept_waveform(16000, a); r.decode_stream(s); return p, s.result
with F.ThreadPoolExecutor(2) as ex:
    for p, r in ex.map(run, range(1, 7)):
        print(p, r.text); print("   ", [(round(a,2), round(d,2), x) for a, d, x in zip(getattr(r,'segment_timestamps',[]), getattr(r,'segment_durations',[]), getattr(r,'segment_texts',[]))], [round(x,2) for x in r.timestamps][:20])
