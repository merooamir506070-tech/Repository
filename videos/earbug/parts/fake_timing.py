# توقيت مؤقت من غير صوت (للصور بس). لما التسجيل يوصل استخدم split.py
import json, os
D = os.path.dirname(os.path.abspath(__file__)) + "/.."
t = 0.3; T = []; os.makedirs(D + "/build", exist_ok=True)
for i, l in enumerate(x.strip() for x in open(D + "/script.txt", encoding="utf-8") if x.strip()):
    a = t; w = []
    for q in l.split(): w.append(round(t, 2)); t += 0.16 + 0.052 * len(q) + (0.2 if q[-1] in "،؟!" else 0)
    T.append({"i": i, "start": round(a, 2), "end": round(t, 2), "text": l, "w": w}); t += 0.35
open(D + "/build/timing.js", "w", encoding="utf-8").write("window.TIMING = " + json.dumps({"duration": round(t, 2), "lines": T}, ensure_ascii=False) + ";\n"); print(round(t, 1))
