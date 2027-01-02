# يلزق أجزاء الصوت ويعمل build/timing.js. كل مقطع: (بداية، نهاية، عدد كلماته). الجزء اللي ملفه لسه ناقص بياخد توقيت تقديري وصمت.
import sys, os, json
D = os.path.dirname(os.path.abspath(__file__)) + "/.."
sys.path.insert(0, os.path.abspath(D + "/../../.claude/skills/eh-elhekaya-animation/engine"))
import video as V
S = [7, 4, 3, 4, 3, 8, 1]
SEG = [
 [(0,3.08,7),(3.21,4.04,2),(4.17,4.44,1),(4.6,5.62,2),(5.85,9.11,10),(9.44,11.08,4),(11.27,12.64,4),(12.82,15.45,8),(15.64,16.08,1),(16.3,16.87,1),(16.98,17.93,3),(18.13,19.0,3),(19.12,20.86,5),(21.06,23.28,7),(23.51,24.16,2),(24.32,25.35,4)],
 [(0,.58,2),(1.14,4.1,9),(4.58,5.43,2),(5.63,9.26,9),(9.71,12.45,9),(12.64,13.74,3),(14.07,15.59,4)],
 [(0,.69,2),(1.18,4.6,8),(4.9,5.41,2),(5.57,7.38,7),(7.52,8.33,2),(8.58,12.0,9)],
 [(0,.65,2),(1.11,2.72,5),(3.15,5.59,9),(5.94,7.3,5),(7.56,9.48,9),(9.69,13.4,10)],
 [(0,.65,2),(.83,2.2,4),(2.53,3.73,5),(3.98,6.02,7),(6.27,7.36,5),(7.48,9.21,6)],
 [(0,.27,1),(.42,1.4,3),(1.6,4.28,9),(4.75,5.84,4),(5.97,8.06,6),(8.49,10.03,5),(10.25,11.46,5),(11.63,13.36,5),(13.65,15.42,6),(15.85,17.1,3),(17.23,19.57,9),(20.05,21.76,6),(22.09,23.23,4),(23.52,24.8,4),(25.0,26.12,3),(26.26,26.86,3),(27.35,29.55,10)],
 [(0,1.22,4),(1.41,2.95,4)]]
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
