# حدود السطور والعبارات متحددة بالإيد من السكتات في الصوت. كل عبارة: [عدد الكلمات، بداية، نهاية] بثواني الجزء.
import sys, os, json
D = os.path.dirname(os.path.abspath(__file__)) + "/.."
sys.path.insert(0, os.path.abspath(D + "/../../.claude/skills/eh-elhekaya-animation/engine"))
import video as V
lines = V.lines_of(D); SR = V.SR; os.makedirs(D + "/build", exist_ok=True)
P = {
 1: [[[4, 0, 1.49]], [[6, 1.76, 3.94], [8, 4.18, 6.78]], [[7, 7.16, 8.80], [3, 9.14, 10.19]], [[4, 10.54, 11.84], [5, 12.16, 14.29]]],
 2: [[[6, 0, 1.55]], [[2, 1.85, 2.29], [1, 2.79, 3.07], [9, 3.58, 5.87]], [[2, 6.38, 7.33], [3, 7.72, 8.55], [3, 9.09, 10.83]], [[2, 11.59, 11.95], [2, 12.29, 12.86], [4, 13.38, 15.18]]],
 3: [[[2, 0, 0.69], [2, 0.79, 1.88], [4, 2.14, 3.75]], [[2, 4.26, 5.06], [2, 5.20, 6.46], [7, 6.84, 8.85]], [[2, 9.38, 10.1], [3, 10.1, 11.67], [4, 12.02, 13.46]]],
 4: [[[2, 0, 0.6], [6, 0.93, 2.52]], [[6, 3.01, 5.02]], [[1, 5.37, 5.91], [2, 6.14, 6.99], [3, 7.18, 8.45]], [[2, 9.01, 9.58], [3, 9.86, 10.93], [2, 11.22, 12.22]]],
 5: [[[7, 0, 2.95], [2, 3.16, 4.06]], [[3, 4.55, 5.32], [3, 5.51, 6.21]], [[2, 6.74, 7.29], [3, 7.56, 8.21], [3, 8.33, 9.0]], [[4, 9.53, 11.16], [3, 11.29, 12.31]]],
}
T, frames, t, li = [], b"\x00\x00" * int(0.3 * SR), 0.3, 0
for p in range(1, 6):
    tmp = D + "/build/tmp.wav"; V.decode(f"{D}/parts/p{p}.wav", tmp); fr = V.wav_frames(tmp)
    for ph in P[p]:
        w = lines[li].split(); assert sum(x[0] for x in ph) == len(w), (li, len(w), sum(x[0] for x in ph)); ws, k = [], 0
        for n, a, b in ph:
            tot = sum(len(x) for x in w[k:k + n]); acc = 0
            for x in w[k:k + n]: ws.append(round(t + a + (b - a) * acc / tot, 2)); acc += len(x)
            k += n
        T.append({"i": li, "start": round(t + ph[0][1], 2), "end": round(t + ph[-1][2], 2), "text": lines[li], "ws": ws}); li += 1
    frames += fr + b"\x00\x00" * int(0.3 * SR); t += len(fr) / 2 / SR + 0.3
os.remove(tmp); V.write_wav(D + "/build/voice.wav", frames)
open(D + "/build/timing.js", "w", encoding="utf-8").write("window.TIMING = " + json.dumps({"duration": round(t, 2), "lines": T}, ensure_ascii=False, indent=1) + ";\n")
for l in T: print(l["i"], l["start"], l["end"], l["text"][:40])
