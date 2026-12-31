# المؤثرات متوقتة على كلمات الصوت: python3 mk_sfx.py -> sfx.json (بعد parts/split.py)
import json, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
L = json.loads(open('build/timing.js').read().split('=', 1)[1].strip().rstrip(';'))['lines']
C = """0 راس pop .4|0 مسطّحة wipe .45|1 فوق، whoosh .4|1 مدوّرة pop .4|1 مفرودة. drop .45|2 إيه pop .45|2 فردها creak .35|3 عضمة tick .45|3 ناشفة tick .45|3 زينا. pop .35|4 كذا pop .4|4 طرية، pop .4|4 فواصل wipe .4
5 تعدّي creak .35|5 الولادة، pop .45|5 وتكبر wipe .35|6 بيكبر creak .35|6 وبيزق whoosh .4|6 ناحية. chime .35|7 ساندة thud .4|7 ساعات tick .45|7 كل tick .45|7 الحتة beep .35|8 تكبر wipe .35|8 مفرودة. drop .45
9 منتشر pop .4|9 كندية pop .4|9 نص pop .5|10 الشكل pop .4|10 بيضغط wipe .3|10 المخ. chime .45|11 الرقبة، pop .4|11 مشدودة creak .45|11 ناحية beep .35|12 أوعي zap .4|12 بطنه thud .4|13 الضهر whoosh .35|13 بيحميه chime .45|14 مخدة drop .4|14 تسد zap .4|14 نايم. thud .35
15 صاحي، pop .4|15 حطّيه wipe .35|15 بطنه pop .4|15 جنبه. chime .4|16 قليلة tick .45|16 كذا pop .4|16 وزوّدي wipe .35|16 نص chime .4|17 ليلة pop .35|17 اتجاه whoosh .45|17 يلف wipe .4|18 وشيليه pop .4|18 أكتر، chime .35|18 وقلّلي drop .4|19 يقعد pop .4|19 بيقل wipe .35|19 بيتحسن. chime .45
20 للدكتور pop .45|20 بتلف creak .35|20 واحدة، beep .4|20 بيزيد. drop .4|21 غريب pop .45|21 اتولد، tick .4|21 بارز zap .35|22 فواصل pop .35|22 قفلت thud .4|22 تتكشف pop .4|22 بسرعة. beep .4"""
out = []
for c in C.replace('\n', '|').split('|'):
    n, w, f, g = c.split(); l = L[int(n)]; W = l['text'].split(); i = next((i for i, x in enumerate(W) if x == w), None)
    if i is None: print('مش موجودة', n, w, '<-', l['text']); continue
    out.append({"line": int(n), "at": round(l['w'][i] - l['start'], 2), "fx": f, "gain": float(g)})
json.dump(out, open('sfx.json', 'w'), ensure_ascii=False); print(len(out))
