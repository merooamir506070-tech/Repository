# يلزق أجزاء الصوت ويعمل timing.js، ومعاه وقت كل كلمة (w) من السكتات المقاسة. كل سطر: [رقم أول كلمة، بداية الكلام، نهايته] جوه الجزء
import sys, os, json
D = os.path.dirname(os.path.abspath(__file__)) + "/.."
sys.path.insert(0, os.path.abspath(D + "/../../.claude/skills/eh-elhekaya-animation/engine"))
import video as V
P = [
 [[[0,0,2.24],[8,2.49,3.69]], [[0,4.01,5.61],[4,5.80,8.13]], [[0,8.40,8.65],[1,8.85,10.91]], [[0,11.40,11.89],[1,12.22,14.4]]],
 [[[0,0,1.36],[4,1.65,3.96]], [[0,4.26,6.16],[6,6.45,8.73]], [[0,9.37,10.40]], [[0,10.71,14.14]], [[0,14.52,16.11],[4,16.40,17.59]], [[0,17.96,20.10],[7,20.42,21.5]]],
 [[[0,0,1.56]], [[0,1.96,6.11]], [[0,6.42,10.2]]],
 [[[0,0,2.2]], [[0,2.46,4.68],[5,4.94,6.68]], [[0,7.13,8.25],[3,8.49,10.32]], [[0,10.89,12.83],[4,13.13,14.12]], [[0,14.67,16.55],[5,17.06,18.1]]],
 [[[0,0,3.02]], [[0,3.29,4.98],[5,5.18,6.25]], [[0,6.82,9.55],[9,9.93,11.66]], [[0,12.18,12.67],[1,13.0,17.27]], [[0,17.77,18.68],[4,18.99,19.55]]],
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
