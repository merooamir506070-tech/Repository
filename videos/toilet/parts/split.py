# يلزق أجزاء الصوت في build/voice.wav ويعمل build/timing.js. حدود السطور (بداية السكتة، بداية الكلام) اتقاست بالسكتات.
import sys, os, json
D = os.path.dirname(os.path.abspath(__file__)) + "/.."
sys.path.insert(0, os.path.abspath(D + "/../../.claude/skills/eh-elhekaya-animation/engine"))
import video as V
SIZES = [5, 5, 4, 5, 4, 1]
CUTS = {1: [(4.95, 5.35), (10.12, 10.43), (12.89, 13.47), (15.94, 16.24)], 2: [(5.46, 5.88), (9.11, 9.46), (12.45, 12.9), (16.19, 16.38)],
        3: [(4.38, 4.79), (8.15, 8.55), (12.63, 13.10)], 4: [(2.75, 2.89), (5.84, 6.32), (9.22, 9.49), (13.47, 13.65)],
        5: [(3.67, 4.17), (12.11, 12.59), (14.37, 14.76)], 6: []}
EDGE = {1: (0, 20.4), 2: (0, 19.85), 3: (0, 16.6), 4: (0, 16.7), 5: (0, 17.4), 6: (0, 2.9)}
lines = V.lines_of(D); SR = V.SR; os.makedirs(D + "/build", exist_ok=True)
T, li, t, frames = [], 0, 0.3, b"\x00\x00" * int(0.3 * SR); GAP = b"\x00\x00" * int(0.3 * SR)
for p, n in enumerate(SIZES, 1):
    tmp = D + "/build/tmp.wav"; V.decode(f"{D}/parts/p{p}.wav", tmp); fr = V.wav_frames(tmp)
    st = [EDGE[p][0]] + [c[1] for c in CUTS[p]]; en = [c[0] for c in CUTS[p]] + [EDGE[p][1]]
    for a, b in zip(st, en): T.append({"i": li, "start": round(t + a, 2), "end": round(t + b, 2), "text": lines[li]}); li += 1
    frames += fr + GAP; t += len(fr) / 2 / SR + 0.3
V.write_wav(D + "/build/voice.wav", frames)
open(D + "/build/timing.js", "w", encoding="utf-8").write("window.TIMING = " + json.dumps({"duration": round(t, 2), "lines": T}, ensure_ascii=False, indent=1) + ";\n")
for l in T: print(l["i"], l["start"], l["end"], round(len(l["text"].replace(" ", "")) / (l["end"] - l["start"]), 1), l["text"][:40])
print("total", round(t, 2))
