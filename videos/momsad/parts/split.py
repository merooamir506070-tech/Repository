# يلزق أجزاء الصوت ويعمل timing.js، ومعاه وقت كل كلمة (w) من السكتات المقاسة. كل سطر: [رقم أول كلمة، بداية الكلام، نهايته] جوه الجزء
import sys, os, json
D = os.path.dirname(os.path.abspath(__file__)) + "/.."
sys.path.insert(0, os.path.abspath(D + "/../../.claude/skills/eh-elhekaya-animation/engine"))
import video as V
P = [
 [[[0,0,2.11],[5,2.55,3.81]], [[0,4.46,5.78],[4,5.98,8.24]], [[0,8.45,11.09]], [[0,12.03,12.93],[4,13.39,16.34]], [[0,16.54,20.5]]],
 [[[0,0,2.65],[5,3.07,4.66]], [[0,5.07,7.01],[6,7.32,8.60]], [[0,8.82,9.38],[2,9.72,11.0]], [[0,11.24,15.21]], [[0,15.62,17.95]]],
 [[[0,0,3.67]], [[0,3.91,9.17]], [[0,9.43,12.95]]],
 [[[0,0,2.85]], [[0,3.43,7.54]], [[0,7.85,11.64],[10,12.02,13.44]], [[0,13.71,14.63],[2,14.87,16.9]]],
 [[[0,0,3.44]], [[0,3.74,7.38]], [[0,7.58,10.08]], [[0,10.48,11.39],[3,11.62,14.56]], [[0,14.87,16.28],[3,16.52,18.1]], [[0,18.46,19.42],[3,19.58,21.5]]]]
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
