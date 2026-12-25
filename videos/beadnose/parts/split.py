# يلزق أجزاء الصوت ويعمل timing.js، ومعاه وقت كل كلمة (w) من السكتات المقاسة. كل سطر: [رقم أول كلمة، بداية الكلام، نهايته] جوه الجزء
import sys, os, json
D = os.path.dirname(os.path.abspath(__file__)) + "/.."
sys.path.insert(0, os.path.abspath(D + "/../../.claude/skills/eh-elhekaya-animation/engine"))
import video as V
P = [
 [[[0,0.02,1.79],[6,2.02,2.43]], [[0,2.87,5.34]], [[0,5.54,9.46]], [[0,9.72,10.08],[2,10.34,11.15]]],
 [[[0,0,1.72],[6,1.94,3.46]], [[0,3.54,5.16],[3,5.34,7.0]], [[0,7.37,9.31]], [[0,9.46,10.64],[3,10.81,12.13]], [[0,12.36,13.10],[2,13.18,14.02],[4,14.2,15.22],[7,15.28,16.2]]],
 [[[0,0.17,1.38],[3,1.67,3.78]], [[0,4.05,5.77],[5,5.92,6.71]], [[0,7.2,8.09],[3,8.45,9.49],[6,9.62,11.11]], [[0,11.74,12.3],[2,12.48,13.42],[5,13.7,14.85]]],
 [[[0,0,2.5],[8,2.78,3.26],[9,3.5,4.27]], [[0,4.7,6.16],[4,6.5,8.35]], [[0,8.63,9.8],[4,10.09,11.29]], [[0,11.76,13.59],[5,13.73,14.85]]],
 [[[0,0,1.46],[6,1.52,2.38],[9,2.59,3.56]], [[0,3.83,5.78],[5,6.13,7.74]], [[0,8.22,9.35],[4,9.58,11.14]], [[0,11.6,12.56],[4,12.79,14.3]], [[0,14.95,16.66]], [[0,16.95,19.1],[9,19.2,20.7]]]]
lines = V.lines_of(D); SR = V.SR; os.makedirs(D + "/build", exist_ok=True)
T, li, t = [], 0, 0.3; frames = b"\x00\x00" * int(0.3 * SR); GAP = b"\x00\x00" * int(0.35 * SR)
for p, part in enumerate(P, 1):
    tmp = D + "/build/tmp.wav"; V.decode(f"{D}/parts/p{p}.wav", tmp); fr = V.wav_frames(tmp)
    for sg in part:
        W = lines[li].split(); ws = []
        for q, (a, s, e) in enumerate(sg):
            b = sg[q + 1][0] if q + 1 < len(sg) else len(W); tot = sum(len(x) for x in W[a:b]); acc = 0
            for x in W[a:b]: ws.append(round(t + s + (e - s) * acc / tot, 2)); acc += len(x)
        T.append({"i": li, "start": round(t + sg[0][1], 2), "end": round(t + sg[-1][2], 2), "text": lines[li], "w": ws}); li += 1
    frames += fr + GAP; t += len(fr) / 2 / SR + 0.35
assert li == len(lines)
V.write_wav(D + "/build/voice.wav", frames)
open(D + "/build/timing.js", "w", encoding="utf-8").write("window.TIMING = " + json.dumps({"duration": round(t, 2), "lines": T}, ensure_ascii=False) + ";\n")
for l in T: print(l["i"], l["start"], l["end"], l["text"][:40])
print("total", round(t, 2))
