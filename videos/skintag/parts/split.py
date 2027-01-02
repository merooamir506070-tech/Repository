# يلزق أجزاء الصوت ويعمل build/timing.js. كل مقطع: (بداية، نهاية، عدد كلماته). الجزء اللي ملفه لسه ناقص بياخد توقيت تقديري وصمت.
import sys, os, json
D = os.path.dirname(os.path.abspath(__file__)) + "/.."
sys.path.insert(0, os.path.abspath(D + "/../../.claude/skills/eh-elhekaya-animation/engine"))
import video as V
S = [4, 5, 6, 5, 4, 1]
SEG = [[(0,2.09,8),(2.48,3.45,5),(3.98,5.45,4),(5.77,6.92,3),(7.23,8.9,5),(9.43,10.24,2),(10.51,11.92,4),(12.26,13.56,5),(13.9,16.98,7)],
 [(0,2.57,8),(2.85,5.99,8),(6.36,7.69,3),(7.93,10.4,7),(10.83,14.61,8),(15.16,17.45,7)],
 [(0,1.46,4),(1.72,2.6,2),(2.92,4.46,5),(4.91,6.55,6),(6.91,8.19,3),(8.56,10.16,5),(10.46,11.85,5),(12.24,13.84,5),(14.24,14.74,1),(14.96,15.63,2),(15.91,17.23,5),(17.47,18.5,3),(18.84,19.3,1),(19.52,20.75,3),(20.99,21.6,2),(22.02,22.94,2),(23.24,23.9,2)],
 [(0,1.34,4),(1.66,6.52,13),(6.97,7.91,2),(8.17,10.28,8),(10.71,12.49,4),(12.73,14.85,8),(15.24,16.4,3),(16.62,19.1,8)],
 [(0,2.76,9),(3.14,4.52,4),(4.84,5.83,3),(6.23,7.54,5),(7.98,9.21,4),(9.79,10.5,2),(10.68,12.7,6),(13.04,14.65,5),(15.21,16.68,7),(17.13,18.48,5),(18.77,19.49,2)],
 [(0,1.22,4),(1.41,2.9,4)]]
lines = V.lines_of(D); SR = V.SR; os.makedirs(D + "/build", exist_ok=True)
t = 0.3; frames = b"\x00\x00" * int(0.3 * SR); GAP = b"\x00\x00" * int(0.35 * SR); T = []; li = 0
for p, n in enumerate(S, 1):
    L0 = lines[li:li + n]; al = []; off = t; wav = f"{D}/parts/p{p}.wav"
    if os.path.exists(wav):
        tmp = D + "/build/tmp.wav"; V.decode(wav, tmp); fr = V.wav_frames(tmp); ws = [w for l in L0 for w in l.split()]; i = 0
        assert SEG[p - 1], f"ضيف مقاطع الجزء {p}"; assert len(ws) == sum(s[2] for s in SEG[p - 1]), (p, len(ws))
        for a, b, k in SEG[p - 1]:
            L = [len(w) + 1 for w in ws[i:i + k]]; i += k; x = a
            for q in L: e = x + (b - a) * q / sum(L); al.append((x, e)); x = e
    else:
        x = 0; print("!! ناقص p%d" % p)
        for l in L0:
            for w in l.split(): e = x + .1 + .052 * len(w); al.append((x, e)); x = e + (.25 if w[-1] in "،…" else 0)
            x += .3
        fr = b"\x00\x00" * int(x * SR)
    frames += fr + GAP; t += len(fr) / 2 / SR + 0.35; i = 0
    for l in L0:
        k = len(l.split()); q = al[i:i + k]; i += k
        T.append({"i": li, "start": round(off + q[0][0], 2), "end": round(off + q[-1][1], 2), "text": l, "w": [round(off + a, 2) for a, b in q]}); li += 1
V.write_wav(D + "/build/voice.wav", frames)
open(D + "/build/timing.js", "w", encoding="utf-8").write("window.TIMING = " + json.dumps({"duration": round(t, 2), "lines": T}, ensure_ascii=False) + ";\n")
for l in T: print(l["i"], l["start"], l["end"], " ".join(f"{w}[{a:.1f}]" for w, a in zip(l["text"].split(), l["w"])))
print("total", round(t, 2))
