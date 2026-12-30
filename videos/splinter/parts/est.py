# توقيت تقديري من طول الكلمات لحد ما الصوت الحقيقي يوصل
import os, json
D = os.path.dirname(os.path.abspath(__file__)) + "/.."; os.makedirs(D + "/build", exist_ok=True); t = .3; T = []
for i, l in enumerate(x.strip() for x in open(D + "/script.txt", encoding="utf-8") if x.strip()):
    s = t; w = []
    for q in l.split(): w.append(round(t, 2)); t += .17 + .055 * len(q) + (.25 if q[-1] in "،…" else 0)
    T.append({"i": i, "start": round(s, 2), "end": round(t, 2), "text": l, "w": w}); t += .35
open(D + "/build/timing.js", "w", encoding="utf-8").write("window.TIMING = " + json.dumps({"duration": round(t, 2), "lines": T}, ensure_ascii=False) + ";\n")
