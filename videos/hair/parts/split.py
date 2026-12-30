# يلزق أجزاء الصوت ويعمل timing.js، ومعاه وقت كل كلمة (w) من السكتات المقاسة. كل سطر: [رقم أول كلمة، بداية الكلام، نهايته] جوه الجزء
import sys, os, json
D = os.path.dirname(os.path.abspath(__file__)) + "/.."
sys.path.insert(0, os.path.abspath(D + "/../../.claude/skills/eh-elhekaya-animation/engine"))
import video as V
P = [
 [[[0,0,1.84],[6,2.21,2.68]], [[0,3.42,7.32]], [[0,7.85,11.12]], [[0,11.9,14.01]]],
 [[[0,0,3.95]], [[0,4.38,6.81]], [[0,7.3,9.27],[5,9.42,10.41]], [[0,10.82,13.74]], [[0,14.01,14.87],[2,15.14,16.39],[6,16.76,18.55]]],
 [[[0,0,2.55]], [[0,3.18,5.29],[5,5.73,6.67]], [[0,7.21,9.62],[8,9.95,11.86]], [[0,12.22,15.9]]],
 [[[0,0.16,1.43]], [[0,1.77,4.16]], [[0,4.39,6.79],[4,7.08,8.03],[8,8.4,9.4],[10,9.56,11.26]], [[0,11.6,14.43],[9,14.81,16.04]], [[0,16.5,18.94],[5,19.07,19.97],[8,20.29,21.85]]],
 [[[0,0,2.89]], [[0,3.28,5.13],[6,5.54,8.11]], [[0,8.81,10.13],[5,10.56,12.8]], [[0,13.52,15.73],[6,15.91,16.65]], [[0,17.03,18.03],[4,18.28,20.03],[10,20.42,21.89]], [[0,22.36,24.87],[8,25.06,27.43],[14,27.6,28.14]]],
 [[[0,0,1.22],[4,1.41,2.84]]]]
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
