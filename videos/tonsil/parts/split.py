# يلزق أجزاء الصوت ويعمل build/timing.js. كل مقطع: بداية ونهاية من السكتات، وعدد كلماته؛ الكلمات جوه المقطع بتتوزع بطولها.
import sys, os, json
D = os.path.dirname(os.path.abspath(__file__)) + "/.."
sys.path.insert(0, os.path.abspath(D + "/../../.claude/skills/eh-elhekaya-animation/engine"))
import video as V
S = [5, 5, 4, 5, 5]
SEG = [[(0,3.83,10),(4.42,5.76,5),(5.93,7.35,4),(7.84,9.65,6),(9.90,12.43,8),(12.61,15.95,11)],
 [(0,1.48,4),(1.80,3.47,5),(3.85,8.0,9),(8.51,8.96,1),(9.20,11.39,5),(11.81,13.41,2),(13.81,14.39,2),(14.62,16.88,6),(17.27,18.37,2),(18.58,20.5,5)],
 [(0,.98,2),(1.34,4.06,7),(4.29,5.50,4),(5.90,6.47,2),(6.74,9.10,7),(9.32,11.37,8),(11.58,13.08,5),(13.58,16.3,9)],
 [(0,3.99,11),(4.32,5.47,4),(5.96,7.87,8),(8.55,9.84,5),(10.33,11.78,4),(12.03,14.07,6),(14.55,15.76,3),(16.13,17.49,4),(17.79,18.8,3)],
 [(0,3.20,9),(3.43,4.65,4),(5.17,6.79,6),(7.11,9.10,7),(9.52,12.01,9),(12.64,16.39,13),(16.59,17.26,3),(17.91,18.26,1),(18.47,22.0,12)]]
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
