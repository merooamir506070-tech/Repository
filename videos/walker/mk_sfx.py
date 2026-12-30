# المؤثرات متوقتة على كلمات الصوت: python3 mk_sfx.py -> sfx.json (بعد run.sh)
import json, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
L = json.loads(open('build/timing.js').read().split('=', 1)[1].strip().rstrip(';'))['lines']
C = """0 ابنك tick .35|0 بالطريقة beep .4|0 دي؟ zap .45|0 بتأخر drop .5|0 بالك! pop .4|1 إيديه pop .4|1 لفوق، creak .35|1 وماشي tick .35|2 الغلط beep .45|2 وإيه pop .45|2 الصح؟ chime .4
3 بتترفع creak .35|3 بيميل wipe .4|3 لقدام. pop .45|4 طراطيف tick .45|4 ووزنه whoosh .35|4 متعلق creak .4|5 إنت pop .45|5 مش whoosh .35|5 هو. beep .4|6 رجلين pop .4|6 توازن. chime .45|7 تشدّه whoosh .5|7 فجأة، zap .45|7 الشدة creak .4|7 تخلع thud .5|7 مفصل pop .4
8 تنزل wipe .4|8 وتمسك pop .4|8 كتفه pop .45|8 أقل. chime .45|9 مفرود، wipe .35|9 بطنه pop .45|9 وضهره pop .45|9 ورجليه pop .45|10 خفف pop .4|10 واحدة tick .45|10 واحدة. chime .4|11 يزحف tick .35|11 لأن fizz .35|11 بيقوّي chime .4|12 يقف wipe .4|12 ويسند thud .3|12 الكنبة. chime .4|13 خطوة tick .45|13 وراها tick .45|13 وعينك pop .45
14 وقعة thud .45|14 تتخضش، pop .45|14 جزء chime .45|15 راقبت tick .35|15 الطفل pop .4|15 أكتر fizz .35|15 ألفين chime .45|16 حوالي thud .3|16 سبعتاشر thud .35|16 ويقوم wipe .4|16 يكمّل! chime .45
17 تقارنش beep .45|17 بابن pop .4|18 تسع pop .45|18 وتمنتاشر chime .45|19 بدري pop .45|19 اتأخر pop .45|19 طبيعيين. chime .45|20 تمنتاشر pop .45|20 لوحده، beep .35|20 اكشف wipe .4|20 دكتور pop .45|21 تستعجلش tick .45|21 طفلك pop .4|22 سيبه pop .35|22 يتعلم pop .4|22 بالتدريج، pop .45|22 وهيمشي chime .5|22 جاهز. fizz .3|23 لايك pop .5|23 وتابعنا chime .4"""
FX = set(os.environ.get('FX', '').split()); out = []
for c in C.replace('\n', '|').split('|'):
    n, w, f, g = c.split(); l = L[int(n)]; W = l['text'].split(); i = next((i for i, x in enumerate(W) if x == w), None)
    if i is None: print('مش موجودة', n, w, '<-', l['text']); continue
    if FX and f not in FX: print('مؤثر ناقص', f)
    out.append({"line": int(n), "at": round(l['w'][i] - l['start'], 2), "fx": f, "gain": float(g)})
json.dump(out, open('sfx.json', 'w'), ensure_ascii=False); print(len(out))
