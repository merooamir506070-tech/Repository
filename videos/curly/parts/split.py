# يلزق أجزاء الصوت في build/voice.wav ويعمل build/timing.js. حدود السطور (بداية السكتة، بداية الكلام) اتقاست بالسكتات واتأكدت بـDTW.
import sys, os, json
D = os.path.dirname(os.path.abspath(__file__)) + "/.."
sys.path.insert(0, os.path.abspath(D + "/../../.claude/skills/eh-elhekaya-animation/engine"))
import video as V
SIZES = [5, 4, 5, 4, 5, 1]
CUTS = {1: [(4.03, 4.39), (7.14, 7.72), (9.49, 9.99), (13.38, 13.86)], 2: [(3.58, 3.77), (7.33, 7.65), (11.51, 11.88)],
        3: [(1.92, 2.37), (5.51, 5.8), (9.77, 10.21), (14.30, 14.78)], 4: [(4.35, 4.84), (8.79, 9.3), (14.35, 15.02)],
        5: [(3.37, 3.92), (8.09, 8.47), (12.81, 13.17), (19.09, 19.57)], 6: []}
EDGE = {1: (0, 17.5), 2: (0, 14.18), 3: (0, 16.84), 4: (0, 19.24), 5: (0, 24.5), 6: (0, 2.85)}
lines = V.lines_of(D); SR = V.SR; os.makedirs(D + "/build", exist_ok=True)
T, li, t, frames = [], 0, 0.3, b"\x00\x00" * int(0.3 * SR); GAP = b"\x00\x00" * int(0.3 * SR)
for p, n in enumerate(SIZES, 1):
    tmp = D + "/build/tmp.wav"; V.decode(f"{D}/parts/p{p}.wav", tmp); fr = V.wav_frames(tmp)
    st = [EDGE[p][0]] + [c[1] for c in CUTS[p]]; en = [c[0] for c in CUTS[p]] + [EDGE[p][1]]
    for a, b in zip(st, en): T.append({"i": li, "start": round(t + a, 2), "end": round(t + b, 2), "text": lines[li]}); li += 1
    frames += fr + GAP; t += len(fr) / 2 / SR + 0.3
V.write_wav(D + "/build/voice.wav", frames)
open(D + "/build/timing.js", "w", encoding="utf-8").write("window.TIMING = " + json.dumps({"duration": round(t, 2), "lines": T}, ensure_ascii=False, indent=1) + ";\n")
for l in T: print(l["i"], l["start"], l["end"], l["text"][:40])
print("total", round(t, 2))
