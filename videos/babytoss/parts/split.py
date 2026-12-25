# يلزق أجزاء الصوت ويعمل timing.js، ومعاه وقت كل كلمة (w) من السكتات المقاسة. كل سطر: [رقم أول كلمة، بداية الكلام، نهايته] جوه الجزء
import sys, os, json
D = os.path.dirname(os.path.abspath(__file__)) + "/.."
sys.path.insert(0, os.path.abspath(D + "/../../.claude/skills/eh-elhekaya-animation/engine"))
import video as V
P = [
 [[[0,0,2.18]], [[0,2.77,3.33],[2,3.45,4.47],[4,4.64,6.06]], [[0,6.46,8.83]], [[0,9.35,10.47],[4,10.65,12.99]], [[0,13.36,15.22],[6,15.45,17.17]]],
 [[[0,0,2.59],[7,2.79,3.76]], [[0,4.24,6.50],[7,6.88,8.98]], [[0,9.62,10.22],[1,10.39,10.99],[3,11.31,12.24],[6,12.49,13.88]], [[0,14.22,15.98],[7,16.04,18.70]]],
 [[[0,0,1.29],[4,1.65,3.42]], [[0,3.88,5.76],[4,5.96,8.10]], [[0,8.60,9.36],[2,9.44,11.22],[6,11.40,12.92]], [[0,13.61,16.79],[9,17.34,18.67]]],
 [[[0,0,1.97],[6,2.26,3.19]], [[0,3.60,7.25]], [[0,7.67,9.21],[5,9.50,10.67]], [[0,11.12,11.64],[2,11.93,13.44],[6,13.59,15.21],[10,15.50,17.08]], [[0,17.42,21.96]]],
 [[[0,0,1.57],[5,1.78,4.82],[12,5.26,6.42]], [[0,7.06,7.73],[3,8.25,10.24],[9,10.59,11.16],[11,11.35,12.17]], [[0,12.68,13.56],[5,13.79,14.45],[6,14.64,15.50]], [[0,15.94,17.05],[5,17.19,19.0]]],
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
