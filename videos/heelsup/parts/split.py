# يلزق أجزاء الصوت ويعمل build/timing.js من parts/words.json (وقت كل كلمة)
import sys, os, json
D = os.path.dirname(os.path.abspath(__file__)) + "/.."
sys.path.insert(0, os.path.abspath(D + "/../../.claude/skills/eh-elhekaya-animation/engine"))
import video as V
# كلمات المحاذاة وقفت قبلها: متقاسة من الموجة (وسطر 28 بتفريغ Whisper)
FIX = {28: {6: [17.17, 17.52], 7: [17.53, 17.86], 8: [17.88, 18.09], 9: [18.10, 18.29], 10: [18.30, 18.66]}, 29: {6: [2.10, 2.37], 7: [2.38, 2.82]}, 25: {0: [0.0, .5]}, 16: {0: [12.80, 13.05]}}
lines = V.lines_of(D); SR = V.SR; os.makedirs(D + "/build", exist_ok=True); W = json.load(open(D + "/parts/words.json"))
off = {}; t = 0.3; frames = b"\x00\x00" * int(0.3 * SR); GAP = b"\x00\x00" * int(0.35 * SR)
for p in range(1, 7):
    tmp = D + "/build/tmp.wav"; V.decode(f"{D}/parts/p{p}.wav", tmp); fr = V.wav_frames(tmp); off[p] = t; frames += fr + GAP; t += len(fr) / 2 / SR + 0.35
T = []
for i, l in enumerate(lines):
    p, ws = W[i]; ws = [list(x) for x in ws]; n = len(l.split())
    for k, v in sorted(FIX.get(i, {}).items()):
        if k < len(ws): ws[k] = v
        else: ws.append(v)
    assert len(ws) == n, (i, len(ws), n)
    T.append({"i": i, "start": round(off[p] + ws[0][0], 2), "end": round(off[p] + ws[-1][1], 2), "text": l, "w": [round(off[p] + a, 2) for a, b in ws]})
V.write_wav(D + "/build/voice.wav", frames)
open(D + "/build/timing.js", "w", encoding="utf-8").write("window.TIMING = " + json.dumps({"duration": round(t, 2), "lines": T}, ensure_ascii=False) + ";\n")
for l in T: print(l["i"], l["start"], l["end"], l["text"][:40])
print("total", round(t, 2))
