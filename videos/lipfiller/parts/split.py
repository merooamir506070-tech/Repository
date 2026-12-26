# يلزق أجزاء الصوت ويعمل timing.js، ومعاه وقت كل كلمة (w) من السكتات المقاسة. كل سطر: [رقم أول كلمة، بداية الكلام، نهايته] جوه الجزء
import sys, os, json
D = os.path.dirname(os.path.abspath(__file__)) + "/.."
sys.path.insert(0, os.path.abspath(D + "/../../.claude/skills/eh-elhekaya-animation/engine"))
import video as V
P = [
 [[[0,0,3.26]], [[0,3.74,5.48]], [[0,5.73,7.18],[6,7.35,8.31]], [[0,9.09,11.71]], [[0,12.39,14.17],[5,14.53,16.41]]],
 [[[0,0,2.12]], [[0,2.61,4.40],[6,4.71,5.97]], [[0,6.53,8.33],[6,8.67,9.80]], [[0,10.46,13.25]], [[0,14.00,16.37]], [[0,16.89,19.47]]],
 [[[0,0,0.69],[3,1.09,2.82],[8,3.12,3.95]], [[0,4.70,6.92],[5,7.42,8.30]], [[0,8.90,10.18],[5,10.41,11.57]], [[0,12.11,13.22],[4,13.70,15.76]], [[0,16.44,16.84],[1,17.12,18.78],[6,18.93,19.68],[8,20.05,20.71]], [[0,21.32,22.98],[5,23.32,24.00],[7,24.12,26.04],[12,26.18,27.17]]],
 [[[0,0,1.22],[3,1.63,4.11]], [[0,4.71,7.03]], [[0,7.71,11.08],[11,11.49,12.08],[13,12.23,13.43]], [[0,14.26,16.09],[6,16.31,17.84],[11,18.09,19.27]]],
 [[[0,0,0.76],[2,0.90,3.31],[11,3.57,4.37]], [[0,4.59,5.39],[2,5.60,7.42]]],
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
