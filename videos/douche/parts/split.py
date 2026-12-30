# يلزق أجزاء الصوت ويعمل timing.js. كل سطر: [رقم أول كلمة، بداية الكلام، نهايته] جوه الجزء (مقاسة من السكتات والتفريغ)
import sys, os, json
D = os.path.dirname(os.path.abspath(__file__)) + "/.."
sys.path.insert(0, os.path.abspath(D + "/../../.claude/skills/eh-elhekaya-animation/engine"))
import video as V
P = [
 [[[0,0,.89],[2,1.08,1.69],[3,1.83,2.68]], [[0,3.21,6.36]], [[0,6.75,10.03]]],
 [[[0,0,3.26]], [[0,3.58,5.97]], [[0,6.46,7.97],[5,8.34,9.53]], [[0,9.94,12.66]], [[0,13.25,14.98],[5,15.39,17.33]], [[0,17.7,20.35],[10,20.7,21.38]]],
 [[[0,0,1.5],[5,1.65,3]], [[0,3.5,4.23],[2,4.72,5.5]], [[0,6.16,6.67],[1,6.91,8.77]], [[0,9.69,11.02],[4,11.51,12.59],[6,12.71,14.27]], [[0,14.8,16.42],[5,16.8,18.65]]],
 [[[0,0,1.39],[4,1.71,3.19],[8,3.33,4.51]], [[0,4.84,5.25],[1,5.5,8.57]], [[0,9.03,9.89],[3,10.32,10.95],[6,11.26,12.44]], [[0,12.81,13.63],[2,14.05,15.42]], [[0,15.8,17.18],[5,17.48,18.62]]],
 [[[0,0,3.37],[10,3.62,4.39]], [[0,4.93,6.43],[5,6.76,8.15]], [[0,8.9,10.59],[6,10.86,13.32]], [[0,13.94,16.55]], [[0,17.05,18.35],[4,18.85,20.61]]],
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
