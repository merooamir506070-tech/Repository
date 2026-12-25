# يلزق أجزاء الصوت ويعمل timing.js، ومعاه وقت كل كلمة (w) من السكتات المقاسة. كل سطر: [رقم أول كلمة، بداية الكلام، نهايته] جوه الجزء
import sys, os, json
D = os.path.dirname(os.path.abspath(__file__)) + "/.."
sys.path.insert(0, os.path.abspath(D + "/../../.claude/skills/eh-elhekaya-animation/engine"))
import video as V
P = [
 [[[0,0,2.72],[9,3.09,5.44]], [[0,5.67,7.37],[6,7.55,9.58]], [[0,9.94,12.22]], [[0,12.53,14.56]], [[0,14.94,17.84]], [[0,18.15,19.83],[5,20.12,21.5]]],
 [[[0,0,0.57],[2,0.78,2.31]], [[0,2.81,4.74],[7,5.16,6.58]], [[0,7.22,9.86],[8,10.03,10.92]], [[0,11.97,12.46],[2,12.92,15.60]], [[0,15.92,17.7]]],
 [[[0,0,2.37],[6,2.62,4.20],[11,4.58,5.87]], [[0,6.10,8.56],[6,9.10,10.39]], [[0,10.93,12.34],[4,12.74,14.17]], [[0,14.65,15.74],[5,15.93,16.77]]],
 [[[0,0,1.88],[6,2.28,3.88]], [[0,4.53,5.70],[4,5.84,8.12]], [[0,8.44,10.91],[6,11.13,13.48]], [[0,13.85,16.80],[9,17.13,19.11]], [[0,19.38,21.07],[5,21.21,23.7]]],
 [[[0,0,2.10],[5,2.53,4.28],[9,4.58,6.04]], [[0,6.58,8.37],[6,8.52,9.77]], [[0,10.09,12.76],[7,13.06,15.30]], [[0,15.71,18.82],[7,19.18,21.2]]],
 [[[0,0,1.22],[4,1.41,2.9]]]]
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
