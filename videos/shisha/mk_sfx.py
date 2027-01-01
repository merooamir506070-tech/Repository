# المؤثرات متوقتة على كلمات الصوت: python3 mk_sfx.py -> sfx.json (بعد run.sh)
import json, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
L = json.loads(open('build/timing.js').read().split('=', 1)[1].strip().rstrip(';'))['lines']
C = """0 الشيشة pop .5|0 أقل pop .4|0 ضررًا thud .45|0 السجائر pop .5|1 فاكرة pop .5|1 بيعدّي whoosh .35|1 المية splash .4|2 المية drip .5|2 بتنضّفه pop .5|3 نمشي wipe .4|3 أول whoosh .4|3 الفحم spark .5
4 بيطلّع steam .35|4 غاز fizz .4|4 أول thud .5|4 لون beep .4|4 ريحة beep .4|5 بتنزل steam .4|5 المعسل pop .45|5 دخان fizz .4|5 نيكوتين pop .5|5 وقطران pop .5|5 ومواد pop .5|5 السرطان boom .35
6 بتشده wind .4|6 الدخان whoosh .4|6 الماسورة pop .45|6 المية splash .45|7 هتمسك chime .4|7 السموم beep .45|8 جوه fizz .4|8 فقاقيع pop .5|8 لحظة pop .4|8 الناحية whoosh .45
9 تمسك drip .5|9 جزء pop .45|9 معظم thud .5|9 بتكمّل whoosh .45|10 أكسيد pop .45|10 بالذات thud .4|10 مش beep .4|10 بيدوب fizz .35|11 بتعمل pop .45|11 بتبرّد wipe .45|11 بس chime .45
12 ناعم chime .35|12 وتشد wind .5|12 وأعمق thud .4|13 يوصل whoosh .35|13 الرئة thud .4|13 ومنها wipe .35|13 يدخل pop .4|13 الدم splash .4|14 هيموجلوبين pop .5|14 العربية rev .35|14 بتوصّل pop .45|14 الأكسجين chime .4
15 بيمسك clank .5|15 أقوى thud .4|15 بأكتر pop .5|15 ميتين boom .35|15 وياخد clank .5|16 لمخك thud .35|16 وقلبك thud .35|16 يقل wipe .45|16 بصداع pop .5|16 ودوخة pop .5|16 وغثيان pop .5
17 الاستمرار tick .5|17 القلب thud .5|17 والرئة thud .5|17 والفم boom .35|18 نيجي creak .35|18 بالسجائر clink .45|19 قعدة pop .45|19 ممكن tick .5|19 توصل tick .5|19 لحوالي tick .5|19 نَفَس bell .45
20 تعرّضك pop .35|20 لأول pop .35|20 أكسيد pop .4|20 كربون pop .4|20 أكتر pop .45|20 سيجارة pop .45|20 تسع boom .4|21 المعسل pop .4|21 نيكوتين chime .4|21 الفحم spark .45|21 بيطلّع steam .35|21 نفس thud .5
22 لأ beep .5|22 بديل thud .55|22 والمية drip .45|22 بتخلّي wind .4|22 أسهل pop .45|22 صدرك thud .45"""
out = []
for c in C.replace('\n', '|').split('|'):
    n, w, f, g = c.split(); l = L[int(n)]; i = next(i for i, x in enumerate(l['text'].split()) if x.startswith(w)); out.append({"line": int(n), "at": round(l['w'][i] - l['start'], 2), "fx": f, "gain": float(g)})
json.dump(out, open('sfx.json', 'w'), ensure_ascii=False); print(len(out))
