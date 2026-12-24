# يلزق أجزاء الصوت ويعمل timing.js، ومعاه وقت كل كلمة (w) من السكتات المقاسة. كل سطر: [رقم أول كلمة، بداية الكلام، نهايته] جوه الجزء
import sys, os, json
D = os.path.dirname(os.path.abspath(__file__)) + "/.."
sys.path.insert(0, os.path.abspath(D + "/../../.claude/skills/eh-elhekaya-animation/engine"))
import video as V
P = [
 [[[0,0,.71],[3,1.08,2.11],[7,2.38,4.15]], [[0,4.76,6.4]], [[0,6.72,9.49]], [[0,9.87,13.97]], [[0,14.32,17.2]]],
 [[[0,0,2.77]], [[0,3.38,5.66]], [[0,6.25,9.94],[9,10.46,11.63]], [[0,12.06,15.51]], [[0,15.9,17.9]]],
 [[[0,0,1.87]], [[0,2.14,3.58],[4,3.87,4.83]], [[0,5.08,9.49]], [[0,9.85,11.88],[5,12.32,13.95]], [[0,14.29,15.63],[5,15.9,16.7]]],
 [[[0,0,3.43]], [[0,3.69,6.89]], [[0,7.26,8.15],[3,8.82,9.69]], [[0,10.29,13.27]], [[0,13.85,16.41],[9,16.73,17.88]]],
 [[[0,0,6.05],[13,6.24,6.84]], [[0,7.33,11.52]], [[0,12.04,14.34],[6,14.7,15.05],[7,15.3,17.75]]],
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
