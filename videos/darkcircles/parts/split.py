# يلزق أجزاء الصوت ويعمل timing.js، ومعاه وقت كل كلمة (w) من السكتات المقاسة. كل سطر: [رقم أول كلمة، بداية الكلام، نهايته] جوه الجزء
import sys, os, json
D = os.path.dirname(os.path.abspath(__file__)) + "/.."
sys.path.insert(0, os.path.abspath(D + "/../../.claude/skills/eh-elhekaya-animation/engine"))
import video as V
P = [
 [[[0,0,2.13],[8,2.33,3.66]], [[0,4.32,6.1],[4,6.21,8.01]], [[0,8.69,10.06],[6,10.33,10.98]]],
 [[[0,0,3.15]], [[0,3.5,5.76],[5,5.81,7.96]], [[0,8.24,10.75],[6,10.99,12.06]], [[0,12.53,13.79],[4,13.88,16.6]], [[0,17.05,17.76],[3,18.2,19.7],[7,19.8,21.13]]],
 [[[0,0,1.67],[4,1.95,3.4]], [[0,4.01,6.64]], [[0,7,8.53],[3,8.9,10.68],[9,10.71,11.8]], [[0,12.13,13.56],[4,13.89,15.23]]],
 [[[0,0,1.66],[6,2.05,2.56]], [[0,3.13,3.64],[2,3.89,5.91]], [[0,6.33,7.53],[3,7.77,8.66],[7,8.93,10.0]], [[0,10.57,12.5],[5,13.01,13.6]], [[0,14.24,16.23],[6,16.61,18.63]], [[0,18.87,19.73],[2,19.95,20.51],[3,20.7,21.96]]],
 [[[0,0,1.26],[4,1.72,1.95],[5,2.25,4.02],[10,4.11,5.34]], [[0,5.45,7.07],[3,7.2,8.69]], [[0,9.21,10.12],[3,10.5,12.4]], [[0,12.59,13.71],[3,13.87,14.82],[6,15.07,16.33],[11,16.48,18.02]], [[0,18.13,19.54],[3,19.6,20.77],[7,21.06,21.67]]],
 [[[0,0,1.22],[4,1.4,2.88]]]]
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
