# المؤثرات متوقتة على كلمات الصوت: python3 mk_sfx.py -> sfx.json (بعد run.sh)
import json, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
L = json.loads(open('build/timing.js').read().split('=', 1)[1].strip().rstrip(';'))['lines']
C = """1 تفتكر pop .45|1 مش pop .4|2 بيقلق creak .3|2 مشكلة beep .35|3 عادية pop .45|3 الأتوبيس rev .3|4 مش pop .4|4 حاسس tick .4|5 REM zap .35|6 ساعة tick .5|6 ونص tick .5|7 الجفن wipe .35|7 أحلامك pop .4|8 بترتخي fizz .3|8 الحلم thud .4|9 علاقة pop .45
10 بيطلّع zap .35|10 نورأدرينالين pop .45|11 مقفولة clank .4|11 حارس pop .45|12 بتسكت fizz .35|13 نام creak .4|13 اتفتحت clank .4|14 والدم drip .4|15 الإسفنجة pop .4|15 بتتملي drip .4|16 بتتقفل clank .35|17 مرات pop .45|17 ساعة tick .45|18 مرة pop .4|19 الصبح bell .3|20 الفجر wipe .3|20 بتصحى bell .3|21 السبب thud .45|22 جديد drip .35|22 يحافظ pop .4|23 صيانة clank .35
24 ماتقلقش pop .45|24 وقلة pop .4|25 فترة pop .35|25 إنذار bell .3|25 القلب thud .4|25 السكر beep .35|26 أربع tick .5|26 حالة beep .35|27 زمان pop .4|27 بطوابع wipe .4|28 يلف wipe .35|28 مقطوع snip .55|28 حصل pop .45|29 غالبًا pop .4|29 المشكلة fizz .3|29 نفسية pop .45"""
FX = set(os.environ.get('FX', '').split()); out = [{"line": 0, "at": 1.85, "fx": "pop", "gain": .4}] + [{"line": 0, "at": a, "fx": f, "gain": g} for a, f, g in ((2.75, "bell", .4), (3.3, "bell", .35), (3.8, "pop", .6))]
for c in C.replace('\n', '|').split('|'):
    n, w, f, g = c.split(); l = L[int(n)]; W = l['text'].split(); i = next((i for i, x in enumerate(W) if w in x), None)
    if i is None: print('مش موجودة', n, w, '<-', l['text']); continue
    if FX and f not in FX: print('مؤثر ناقص', f)
    out.append({"line": int(n), "at": round(l['w'][i] - l['start'], 2), "fx": f, "gain": float(g)})
json.dump(out, open('sfx.json', 'w'), ensure_ascii=False); print(len(out))
