# توقيت مؤقت لحد ما الصوت ييجي: كل كلمة على قد طولها
import json, os
D = os.path.dirname(os.path.abspath(__file__)); os.makedirs(D + "/build", exist_ok=True); t = 0.3; T = []
for i, l in enumerate(x for x in open(D + "/script.txt", encoding="utf-8").read().split("\n") if x.strip()):
    s = t; w = []
    for x in l.split(): w.append(round(t, 2)); t += 0.14 + 0.065 * len(x)
    T.append({"i": i, "start": round(s, 2), "end": round(t, 2), "text": l, "w": w}); t += 0.35
open(D + "/build/timing.js", "w", encoding="utf-8").write("window.TIMING = " + json.dumps({"duration": round(t, 2), "lines": T}, ensure_ascii=False) + ";\n")
