# توقيت مؤقت من عدد الحروف لحد ما الصوت يوصل (للصور بس)
import json, os
D = os.path.dirname(os.path.abspath(__file__)) + "/.."
t, O = 0.3, []
for l in filter(None, map(str.strip, open(D + "/script.txt"))):
    W = l.split(" "); a = t; w = []
    for x in W: w.append(round(t, 3)); t += 0.075 * len(x) + 0.09 + (0.25 if x[-1] in ",.?:" else 0)
    O.append({"text": l, "start": a, "end": round(t, 3), "w": w}); t += 0.25
os.makedirs(D + "/build", exist_ok=True)
open(D + "/build/timing.js", "w").write("window.TIMING = " + json.dumps({"duration": t, "lines": O}) + ";")
