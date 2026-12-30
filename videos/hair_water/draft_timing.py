# توقيت تقديري قبل ما الصوت يوصل (من طول الكلمات) -> build/timing.js. لما الصوت ييجي استخدم parts/split.py
import os, json
D = os.path.dirname(os.path.abspath(__file__)); os.makedirs(D + "/build", exist_ok=True); T, t = [], .3
for i, l in enumerate(x.strip() for x in open(D + "/script.txt", encoding="utf-8") if x.strip()):
    w, s = [], t
    for x in l.split(" "): w.append(round(t, 2)); t += .075 * len(x) + (.2 if x[-1] in "،…؟." else 0)
    T.append({"i": i, "start": s, "end": round(t, 2), "text": l, "w": w}); t = round(t + .35, 2)
open(D + "/build/timing.js", "w", encoding="utf-8").write("window.TIMING = " + json.dumps({"duration": t, "lines": T}, ensure_ascii=False) + ";\n")
print(T[0], t)
