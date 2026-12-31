# يلزق أجزاء الصوت ويعمل build/voice.wav وbuild/timing.js. SEG: مقاطع الكلام بين السكتات (جزء، بداية، نهاية، عدد كلمات)
import os, sys, json
D = os.path.dirname(os.path.abspath(__file__)) + "/.."
sys.path.insert(0, os.path.abspath(D + "/../../.claude/skills/eh-elhekaya-animation/engine"))
import video as V
lines = V.lines_of(D); SR = V.SR; os.makedirs(D + "/build", exist_ok=True)
SIZES = [5, 5, 4, 4, 5]
SEG = {1: [(0, 2.58, 10), (3.01, 6.1, 10), (6.54, 8.82, 7), (9.03, 9.99, 4), (10.37, 11.82, 4), (12.08, 14.02, 6), (14.4, 17.77, 11)],
 2: [(.06, 2.18, 6), (2.49, 3.47, 2), (3.64, 4.40, 2), (4.6, 7.57, 7), (7.73, 9.45, 4), (9.57, 11.05, 6), (11.29, 13.17, 5), (13.66, 16.1, 5), (16.26, 17.53, 3), (17.86, 19.23, 3), (19.63, 21.12, 4)],
 3: [(0, 1.63, 4), (1.97, 3.75, 5), (4.03, 4.86, 2), (5.16, 7.58, 7), (7.8, 8.92, 3), (9.23, 11.21, 4), (11.5, 13.52, 5), (13.85, 17.96, 12), (18.27, 21.42, 7)],
 4: [(0, 1.91, 4), (2.07, 3.68, 5), (4.21, 4.66, 2), (5.04, 6.95, 7), (7.08, 7.95, 3), (8.13, 9.2, 3), (9.57, 10.37, 3), (10.61, 12.17, 4), (12.3, 13.54, 3), (13.67, 15.89, 7), (16.3, 17.45, 3), (17.67, 20.33, 8), (20.51, 21.18, 2)],
 5: [(.01, 2.3, 7), (2.51, 4.7, 6), (4.94, 5.62, 1), (5.87, 8.55, 9), (8.85, 9.71, 3), (9.87, 10.64, 3), (10.89, 12.07, 3), (12.3, 13.94, 5), (14.21, 15.5, 4), (15.71, 18.15, 7), (18.44, 19.82, 3)]}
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
