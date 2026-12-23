# يلزق أجزاء الصوت في build/voice.wav ويعمل build/timing.js. حدود السطور (بداية السكتة، بداية الكلام) اتقاست بالسكتات واتأكدت بـDTW.
import sys, os, json
D = os.path.dirname(os.path.abspath(__file__)) + "/.."
sys.path.insert(0, os.path.abspath(D + "/../../.claude/skills/eh-elhekaya-animation/engine"))
import video as V
SIZES = [4, 5, 6, 3, 5]
CUTS = {1: [(3.12, 3.49), (7.46, 7.66), (10.62, 10.83)], 2: [(4.43, 4.59), (9.02, 9.13), (11.81, 12.14), (16.57, 16.72)],
        3: [(3.41, 3.84), (7.56, 8.11), (12.25, 12.67), (16.22, 16.61), (20.98, 21.52)], 4: [(3.81, 4.39), (6.48, 7.13)],
        5: [(3.96, 4.51), (10.52, 10.98), (14.85, 15.07), (18.78, 19.25)]}
EDGE = {1: (0, 14.36), 2: (0.11, 20.24), 3: (0, 25.56), 4: (0, 12.36), 5: (0, 23.4)}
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
