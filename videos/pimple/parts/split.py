# يلزق أجزاء الصوت ويعمل timing.js، ومعاه وقت كل كلمة (w) من السكتات المقاسة. كل سطر: [رقم أول كلمة، بداية الكلام، نهايته] جوه الجزء
import sys, os, json
D = os.path.dirname(os.path.abspath(__file__)) + "/.."
sys.path.insert(0, os.path.abspath(D + "/../../.claude/skills/eh-elhekaya-animation/engine"))
import video as V
P = [
 [[[0,0.02,1.38],[5,1.91,3.58]], [[0,4.3,5.15],[3,5.4,7.02]], [[0,7.71,9.57]]],
 [[[0,0,2.2],[6,2.45,3.98]], [[0,4.34,6.8],[6,7.02,8.6]], [[0,9.09,10.81],[4,11.07,12.49]], [[0,12.94,14.38],[5,14.63,16.04]]],
 [[[0,0.01,0.95],[2,1.11,2.99]], [[0,3.39,5.99]], [[0,6.44,8.2],[4,8.53,10.01]], [[0,10.27,12.48],[6,12.6,14.04]], [[0,14.32,16.05],[4,16.15,17.74]], [[0,18.2,18.75],[1,19.03,20.57],[5,21.0,21.87],[8,22.13,23.88]]],
 [[[0,0.14,1.35],[4,1.54,2.8]], [[0,3.06,4.65],[4,4.78,5.93],[7,6.23,7.58]], [[0,7.83,8.88],[3,8.97,10.23],[6,10.39,11.3]], [[0,11.64,12.87],[3,13.13,13.81],[5,14.17,14.95],[8,15.37,16.18]]],
 [[[0,0.04,0.74],[3,1.13,2.45],[7,2.62,3.46]], [[0,3.73,7.35]], [[0,7.54,9.81],[5,9.93,11.6]], [[0,12.03,12.92],[3,13.09,15.15],[8,15.39,16.01]], [[0,16.37,18.4],[5,18.55,19.26],[8,19.35,20.43]], [[0,20.93,22.61],[4,22.74,24.16],[7,24.47,25.47],[10,25.56,26.6]]]]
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
