# يلزق أجزاء الصوت ويعمل build/timing.js. كل مقطع: (بداية، نهاية، عدد كلماته). الجزء اللي ملفه لسه ناقص بياخد توقيت تقديري وصمت.
import sys, os, json
D = os.path.dirname(os.path.abspath(__file__)) + "/.."
sys.path.insert(0, os.path.abspath(D + "/../../.claude/skills/eh-elhekaya-animation/engine"))
import video as V
S = [5, 5, 3, 5, 5]
SEG = [[(0,1.85,7),(2.25,3.49,4),(3.7,6.0,7),(6.47,7.13,4),(7.56,9.95,7),(10.06,13.26,9),(13.36,16.13,7),(16.25,17.09,2)],
 [(0,.97,3),(1.09,2.37,3),(2.75,3.56,2),(3.69,4.41,3),(4.76,6.97,7),(7.27,8.61,5),(8.8,10.23,5),(10.48,11.89,4),(12.11,13.47,3),(13.77,14.7,4),(15.16,16.57,5),(16.87,17.66,2),(17.84,18.57,3)],
 [(0,1.39,5),(1.53,2.9,5),(3.44,5.03,4),(5.24,6.29,3),(6.55,8.16,5),(8.31,10.16,6)],
 [],
 [(0,.56,2),(.9,3.34,7),(3.45,4.66,4),(4.99,5.99,2),(6.37,7.39,3),(7.52,8.0,2),(8.27,8.9,2),(9.26,12.29,8),(12.38,14.84,6),(15.1,18.24,9),(18.38,18.95,2),(19.09,19.97,2),(20.36,21.18,3),(21.3,21.72,2)]]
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
