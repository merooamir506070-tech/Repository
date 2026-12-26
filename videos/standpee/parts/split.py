# يلزق أجزاء الصوت ويعمل timing.js، ومعاه وقت كل كلمة (w) من السكتات المقاسة. كل سطر: [رقم أول كلمة، بداية الكلام، نهايته] جوه الجزء
import sys, os, json
D = os.path.dirname(os.path.abspath(__file__)) + "/.."
sys.path.insert(0, os.path.abspath(D + "/../../.claude/skills/eh-elhekaya-animation/engine"))
import video as V
P = [
 [[[0,0.13,1.51],[4,1.80,2.23]], [[0,2.79,4.90]], [[0,5.34,6.30],[4,6.44,7.24]], [[0,7.88,9.93]], [[0,10.33,11.91],[5,12.17,13.82]]],
 [[[0,0,0.70],[2,0.88,2.09],[5,2.18,4.16]], [[0,4.65,7.07]], [[0,7.40,8.26],[3,8.42,8.99],[5,9.11,9.96]], [[0,10.57,12.34],[6,12.53,13.04]], [[0,13.41,14.06],[3,14.15,16.23]]],
 [[[0,0,1.35]], [[0,1.83,3.20],[4,3.39,5.24]], [[0,5.39,6.34],[3,6.47,8.62]], [[0,9.07,9.76],[3,9.96,12.20]], [[0,12.69,13.55],[3,13.85,15.71]], [[0,15.97,18.27],[7,18.58,20.45]]],
 [[[0,0,1.62],[5,1.82,2.39],[6,2.85,3.89]], [[0,4.34,6.50],[6,6.74,7.31],[7,7.49,8.68]], [[0,8.80,9.97],[4,10.09,12.25]], [[0,12.50,15.02],[7,15.37,16.35]]],
 [[[0,0,0.61],[2,0.83,3.67]], [[0,3.91,6.92]], [[0,7.56,8.73],[4,9.15,10.48]], [[0,10.63,13.83]], [[0,13.96,16.75],[10,17.05,18.29]], [[0,18.84,19.32],[1,19.62,20.35],[3,20.56,21.09]]],
 [[[0,0,1.22],[4,1.41,2.85]]]]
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
