# نسخة من غير الجزء الرابع لحد ما صوته يوصل: python3 cut.py -> build/video_cut.mp4 (بعد render_par.js)
import json, os, sys, subprocess
D = os.path.dirname(os.path.abspath(__file__)); B = D + "/build/"; E = D + "/../../.claude/skills/eh-elhekaya-animation/engine"; sys.path.insert(0, E); sys.dont_write_bytecode = True
import video as V
T = json.loads(open(B + "timing.js").read().split("=", 1)[1].strip().rstrip(";")); L = T["lines"]
a = round((L[12]["end"] + L[13]["start"] - .05) / 2 * 30) / 30; b = round((L[18]["start"] - .06) * 30) / 30; gap = b - a; dv = 3 / 30;  # الصورة بتتقص بعد الصوت بـ3 فريم عشان المشهد اللي بعده يبدأ نضيف
end = T["duration"] + 1.5 - gap
fr = V.wav_frames(B + "voice.wav"); i, j = round(a * V.SR) * 2, round(b * V.SR) * 2; V.write_wav(B + "voice_cut.wav", fr[:i] + fr[j:])
C = json.load(open(B + "cues.json")); C["cues"] = [dict(c, t=round(c["t"] - (gap if c["t"] >= b - .1 else 0), 2)) for c in C["cues"] if not (a - .2 <= c["t"] < b - .1)]
json.dump(C, open(B + "cues_cut.json", "w")); subprocess.run([sys.executable, "-B", E + "/sfx.py", B + "voice_cut.wav", B + "cues_cut.json", B + "mix_cut.wav"], check=True)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", B + "video.mp4", "-i", B + "mix_cut.wav", "-filter_complex", f"[0:v]select='not(between(t,{a+dv-.005:.3f},{b+dv-.02:.3f}))',setpts=N/30/TB[v];[1:a]apad,afade=t=out:st={end-.8:.2f}:d=0.8,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000,alimiter=limit=0.7:level=false[a]", "-map", "[v]", "-map", "[a]", "-r", "30", "-c:v", "libx264", "-preset", "veryfast", "-crf", "17", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k", "-t", f"{end:.3f}", "-movflags", "+faststart", B + "video_cut.mp4"], check=True)
print("cut", a, b, "->", round(end, 2))
