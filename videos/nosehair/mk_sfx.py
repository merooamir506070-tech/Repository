# المؤثرات متوقتة على كلمات الصوت: python3 mk_sfx.py -> sfx.json (بعد run.sh)
import json, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
L = json.loads(open('build/timing.js').read().split('=', 1)[1].strip().rstrip(';'))['lines']
C = """0 بالكامل pop .5|1 شكله pop .35|1 فبتنتفه zap .4|1 جدوره thud .35|2 أصلًا pop .4|2 ليه؟ pop .5|3 بتتنفس wind .3|3 عشرة tick .5|3 لتر chime .35|4 تراب pop .45|4 ودخان pop .45|4 وحبوب pop .45|4 وميكروبات pop .5|5 الباب wind .3|5 شعر pop .45
6 مية tick .5|6 وعشرين tick .5|6 الشبكة chime .3|7 الأتربة thud .3|7 الكبيرة thud .4|7 بتخبط thud .4|7 وبتقف pop .5|8 الصغيرة fizz .3|8 فبتعدّي wipe .35|9 خط wipe .3|9 مخاط splash .3|9 بتمسك drip .4|10 أهداب pop .4|10 الموج waves .3|10 وتزق wipe .35|11 تحس drip .4|11 بتقضي fizz .4|12 بتدفّي steam .3|12 وترطّبه drip .4|12 قبل pop .4
13 الجيوب chime .35|13 فراغات wind .25|14 غاز fizz .3|14 أكسيد pop .45|14 تقاوم zap .3|15 شيلت wipe .4|16 بس wind .35|16 مبقاش thud .5|17 مرضى pop .35|17 قليل pop .45|17 ربو tick .4|17 كتير pop .45|18 دليل pop .45|18 العلماء pop .4
19 نفسه zap .35|19 جرح thud .4|19 والبكتيريا fizz .3|19 التهاب beep .3|20 نادرة pop .45|20 المنطقة beep .3|20 ممكن wipe .3|21 الطرف pop .4|21 ماكينة motor .3|21 مخصوصة chime .4|22 ومتنتفوش beep .35|23 مش thud .3|23 حارس pop .5|23 باب clank .35|24 لايك pop .5|24 وتابعنا chime .4"""
FX = set(os.environ.get('FX', '').split()); out = [{"line": 0, "at": .5, "fx": "zap", "gain": .4}, {"line": 0, "at": .85, "fx": "pop", "gain": .45}] + [{"line": 21, "at": 1.2 + i * .48, "fx": "clink", "gain": .3} for i in range(5)]
for c in C.replace('\n', '|').split('|'):
    n, w, f, g = c.split(); l = L[int(n)]; W = l['text'].split(); i = next((i for i, x in enumerate(W) if w in x), None)
    if i is None: print('مش موجودة', n, w, '<-', l['text']); continue
    if FX and f not in FX: print('مؤثر ناقص', f)
    out.append({"line": int(n), "at": round(l['w'][i] - l['start'], 2), "fx": f, "gain": float(g)})
json.dump(out, open('sfx.json', 'w'), ensure_ascii=False); print(len(out))
