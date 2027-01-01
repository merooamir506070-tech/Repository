# يلزق أجزاء الصوت ويعمل build/timing.js. كل مقطع: بداية ونهاية من السكتات، وعدد كلماته؛ الكلمات جوه المقطع بتتوزع بطولها.
import sys, os, json
D = os.path.dirname(os.path.abspath(__file__)) + "/.."
sys.path.insert(0, os.path.abspath(D + "/../../.claude/skills/eh-elhekaya-animation/engine"))
import video as V
S = [6, 6, 3, 4, 5, 1]
SEG = [[(0,1.08,3),(1.54,2.89,5),(3.69,5.03,4),(5.24,6.42,5),(6.95,8.22,5),(8.94,9.45,2),(9.66,10.11,1),(10.88,12.04,3),(12.33,15.46,8),(16.24,17.24,3),(17.64,20.63,9)],
 [(0,.62,2),(1.06,2.19,4),(2.73,5.59,8),(5.96,8.66,7),(9.33,11.29,6),(11.78,14.43,9),(15.06,15.93,3),(16.59,18.99,9),(19.46,19.71,1),(20.06,21.06,2),(21.33,22.17,2),(22.63,23.67,3),(24.02,26.99,8)],
 [(0,.61,2),(1.07,2.2,4),(2.75,5.19,7),(5.53,7.75,4),(8.11,11.05,6),(11.53,12.89,4)],
 [(0,2.36,6),(2.68,4.93,5),(5.39,8.19,7),(8.55,10.64,7),(11.15,12.15,3),(12.52,13.89,4),(14.14,16.95,8)],
 [(0,.87,4),(1.52,2.71,4),(2.95,4.59,6),(5.13,7.05,6),(7.59,9.08,5),(9.44,10.23,3),(10.53,12.42,6),(13.04,14.65,6),(15.22,15.81,2)],
 [(0,1.22,4),(1.4,2.9,4)]]
lines = V.lines_of(D); SR = V.SR; os.makedirs(D + "/build", exist_ok=True)
t = 0.3; frames = b"\x00\x00" * int(0.3 * SR); GAP = b"\x00\x00" * int(0.35 * SR); T = []; li = 0
for p, n in enumerate(S, 1):
    tmp = D + "/build/tmp.wav"; V.decode(f"{D}/parts/p{p}.wav", tmp); fr = V.wav_frames(tmp); off = t; frames += fr + GAP; t += len(fr) / 2 / SR + 0.35
    ws = [w for l in lines[li:li + n] for w in l.split()]; assert len(ws) == sum(s[2] for s in SEG[p - 1]), (p, len(ws), sum(s[2] for s in SEG[p-1]))
    al = []; i = 0
    for a, b, k in SEG[p - 1]:
        L = [len(w) + 1 for w in ws[i:i + k]]; i += k; x = a
        for q in L: e = x + (b - a) * q / sum(L); al.append((x, e)); x = e
    i = 0
    for l in lines[li:li + n]:
        k = len(l.split()); q = al[i:i + k]; i += k
        T.append({"i": li, "start": round(off + q[0][0], 2), "end": round(off + q[-1][1], 2), "text": l, "w": [round(off + a, 2) for a, b in q]}); li += 1
V.write_wav(D + "/build/voice.wav", frames)
open(D + "/build/timing.js", "w", encoding="utf-8").write("window.TIMING = " + json.dumps({"duration": round(t, 2), "lines": T}, ensure_ascii=False) + ";\n")
for l in T: print(l["i"], l["start"], l["end"], " ".join(f"{w}[{a:.1f}]" for w, a in zip(l["text"].split(), l["w"])))
print("total", round(t, 2))
