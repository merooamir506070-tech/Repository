# يلزق أجزاء الصوت ويعمل timing.js، ومعاه وقت كل كلمة (w) من السكتات المقاسة. كل سطر: [رقم أول كلمة، بداية الكلام، نهايته] جوه الجزء
import sys, os, json
D = os.path.dirname(os.path.abspath(__file__)) + "/.."
sys.path.insert(0, os.path.abspath(D + "/../../.claude/skills/eh-elhekaya-animation/engine"))
import video as V
P = [
 [[[0,0,1.75],[6,2.24,3.59]], [[0,4.04,8.08]], [[0,8.69,11.11]], [[0,11.78,14.20],[6,14.36,15.06]], [[0,15.49,18.70]]],
 [[[0,0,5.18]], [[0,5.39,7.84],[5,8.01,10.01]], [[0,10.51,11.54],[3,11.77,14.69]], [[0,15.05,19.27],[10,19.50,21.21]], [[0,21.51,24.2]]],
 [[[0,0,2.84]], [[0,3.15,4.60],[5,4.87,6.05]], [[0,6.43,9.24],[6,9.41,10.93]]],
 [[[0,0,2.75]], [[0,3.17,5.56],[7,5.75,9.06]], [[0,9.99,12.03]], [[0,12.26,15.73]], [[0,16.27,19.41],[8,19.86,21.14]]],
 [[[0,0,1.34],[5,1.47,3.23]], [[0,3.42,6.74]], [[0,6.95,9.74]], [[0,10.07,12.16],[5,12.77,13.72]], [[0,14.34,16.60],[8,16.91,18.98]], [[0,19.10,20.43],[4,20.79,22.68]]]]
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
