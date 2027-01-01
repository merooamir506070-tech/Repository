# توقيت تقديري للصور بس، لحد ما صوت المستخدم يوصل
import os, json
D = os.path.dirname(os.path.abspath(__file__)) + "/.."; os.makedirs(D + "/build", exist_ok=True); t = .3; T = []
for i, l in enumerate(x.strip() for x in open(D + "/script.txt", encoding="utf-8") if x.strip()):
    w = []; a = t
    for x in l.split(): w.append(round(t, 2)); t += .16 + .055 * len(x) + (.2 if x[-1] in "،…" else 0)
    T.append({"i": i, "start": round(a, 2), "end": round(t, 2), "text": l, "w": w}); t += .35
open(D + "/build/timing.js", "w", encoding="utf-8").write("window.TIMING = " + json.dumps({"duration": round(t, 2), "lines": T}, ensure_ascii=False) + ";\n")
