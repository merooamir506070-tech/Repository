# يلزق أجزاء الصوت ويعمل build/voice.wav وbuild/timing.js. SEG: مقاطع الكلام بين السكتات (جزء، بداية، نهاية، عدد كلمات)
import os, sys, json
D = os.path.dirname(os.path.abspath(__file__)) + "/.."
sys.path.insert(0, os.path.abspath(D + "/../../.claude/skills/eh-elhekaya-animation/engine"))
import video as V
lines = V.lines_of(D); SR = V.SR; os.makedirs(D + "/build", exist_ok=True)
SIZES = [5, 5, 4, 5, 4, 1]
SEG = {1: [(0, .97, 3), (1.30, 2.24, 4), (2.76, 6.20, 10), (6.60, 9.12, 9), (9.56, 10.65, 5), (10.77, 11.15, 2), (11.27, 12.75, 6), (13.16, 14.36, 3), (14.59, 15.35, 2), (15.56, 17.6, 7)],
 2: [(0, 1.29, 5), (1.54, 3.59, 6), (4.11, 6.16, 6), (6.41, 7.49, 4), (7.97, 8.97, 5), (9.33, 10.26, 3), (10.82, 12.89, 6), (13.10, 14.49, 6), (14.99, 17.76, 11)],
 3: [(.05, 1.85, 4), (1.98, 3.29, 4), (3.74, 5.91, 6), (6.17, 8.45, 7), (8.96, 10.20, 4), (10.29, 12.17, 7), (12.78, 15.14, 8), (15.44, 16.95, 4)],
 4: [(0, 1.35, 4), (1.49, 4.06, 6), (4.52, 7.58, 10), (8.05, 9.26, 5), (9.66, 11.13, 5), (11.60, 13.06, 3), (13.20, 15.22, 5), (15.62, 16.19, 2), (16.58, 18.3, 6)],
 5: [(0, 3.66, 12), (3.93, 5.16, 3), (5.65, 6.90, 4), (7.21, 8.81, 5), (9.41, 9.88, 2), (10.18, 12.11, 6), (12.45, 14.62, 7), (15.04, 16.3, 4)],
 6: [(0, 1.22, 4), (1.39, 2.85, 4)]}
t = .3; fr = b"\x00\x00" * int(.3 * SR); T = []; li = 0
for p, n in enumerate(SIZES, 1):
    V.decode(f"{D}/parts/p{p}.wav", D + "/build/tmp.wav"); x = V.wav_frames(D + "/build/tmp.wav")
    W = [w for l in lines[li:li + n] for w in l.split()]; assert len(W) == sum(s[2] for s in SEG[p]), (p, len(W), sum(s[2] for s in SEG[p]))
    A = []; k = 0
    for a, b, c in SEG[p]:
        L = [len(w.strip("،.؟…!")) + 1 for w in W[k:k + c]]; s = a
        for q in L: e = s + (b - a) * q / sum(L); A.append((s, e)); s = e
        k += c
    k = 0
    for l in lines[li:li + n]:
        c = len(l.split()); q = A[k:k + c]; k += c
        T.append({"i": li, "start": round(t + q[0][0], 2), "end": round(t + q[-1][1], 2), "text": l, "w": [round(t + a, 2) for a, b in q]}); li += 1
    fr += x + b"\x00\x00" * int(.35 * SR); t = len(fr) / 2 / SR
V.write_wav(D + "/build/voice.wav", fr)
open(D + "/build/timing.js", "w", encoding="utf-8").write("window.TIMING = " + json.dumps({"duration": round(t, 2), "lines": T}, ensure_ascii=False) + ";\n")
for l in T: print(l["i"], l["start"], l["end"], round(l["end"] - l["start"], 2))
print("total", round(t, 2))
