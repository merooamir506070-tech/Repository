# المؤثرات متوقتة على كلمات الصوت: python3 mk_sfx.py -> sfx.json (بعد run.sh)
import json, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
L = json.loads(open('build/timing.js').read().split('=', 1)[1].strip().rstrip(';'))['lines']
C = """0 إزاي pop .4|0 سخنة steam .4|0 تحوّل whoosh .4|0 مجعّد pop .35|0 لمفرود chime .35|1 شوية splash .4|1 يرجع wipe .45|1 تاني pop .4|1 حصلت ping .35|2 السر whoosh .4|2 الشعرة pop .4|3 معمولة wipe .4|3 الكيراتين pop .45|3 زي creak .35
4 ماسكة clink .35|4 بنوعين pop .45|4 الروابط pop .4|5 قوية clank .4|5 جدًا clink .4|5 الكبريت clank .4|5 المسامير thud .4|6 مجعّد pop .4|6 مفرود pop .4|7 روابط tick .4|7 الهيدروجينية pop .4|7 المغناطيس ping .4|8 ضعيفة zap .3|8 عددها tick .4|8 كبير chime .35|8 فبتمسك thud .35
9 تعدّي thud .4|9 حرارتها steam .4|9 ميتين beep .35|10 بتطرد steam .45|10 وبتفك zap .4|11 المكواة whoosh .4|11 بتشد creak .4|11 وتفردها wipe .4|12 تبرد chime .3|12 المغناطيسات tick .4|12 تمسك clink .45|12 المفرود chime .35|13 مؤقت thud .6|14 مسامير ping .3|14 وفاكرة wipe .35
15 دور drip .4|15 المية splash .4|16 بتشرب drip .4|16 الإسفنجة pop .4|16 الرطوبة wind .3|17 تدخل drip .45|17 وتفك zap .4|18 تشد creak .4|18 لتجعيدتها wipe .45|18 الطبيعية chime .35|19 ينفش fizz .4|19 رطب wind .3|19 نقطة drip .4
20 خدي beep .4|20 الحرارة steam .35|20 بتكسّر spark .4|20 الكيراتين creak .4|21 ترجعش wipe .3|21 ناشفة pop .35|21 وتتقصف spark .4|22 تكوي steam .4|22 مبلول beep .4|22 بتغلي fizz .45|22 فقاعات pop .4|22 تكسر thud .55|23 كويس wipe .35|23 واقي fizz .35|23 أقل tick .4|23 تنفع chime .4"""
FX = set(os.environ.get('FX', '').split()); out = []
for c in C.replace('\n', '|').split('|'):
    n, w, f, g = c.split(); l = L[int(n)]; W = l['text'].split(); i = next((i for i, x in enumerate(W) if x.startswith(w)), None)
    if i is None: print('مش موجودة', n, w, '<-', l['text']); continue
    if FX and f not in FX: print('مؤثر ناقص', f)
    out.append({"line": int(n), "at": round(l['w'][i] - l['start'], 2), "fx": f, "gain": float(g)})
json.dump(out, open('sfx.json', 'w'), ensure_ascii=False); print(len(out))
