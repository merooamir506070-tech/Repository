# المؤثرات متوقتة على كلمات الصوت: python3 mk_sfx.py -> sfx.json (بعد run.sh)
import json, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
L = json.loads(open('build/timing.js').read().split('=', 1)[1].strip().rstrip(';'))['lines']
C = """0 أغرب thud .5|0 هتشوفها wipe .4|0 راجل wipe .3|0 لقى thud .5|0 بالعكس pop .5|1 المفاجأة pop .4|1 ويخلوه wipe .35|1 يمشي chime .4|2 مقلوبة pop .45|2 تمشي pop .4|3 سرطان thud .5|3 الركبة pop .4
4 الكيماوي drip .5|4 مش beep .45|4 لازم wipe .35|4 الجزء pop .4|5 مفصل ping .45|6 اتبترت thud .4|6 هيخسر pop .4|6 أهم beep .45|7 تحت wipe .35|7 مفصل chime .4|7 الكاحل pop .5
8 الجزء wipe .4|8 المصاب pop .35|8 سليمين chime .45|9 العصب zap .4|9 بيحرّك zap .3|9 ويحس pop .4|10 بيرفعوا wipe .4|10 ويلفوها creak .4|10 درجة chime .45
11 بشريحة clink .5|11 ومسامير tick .6|12 يبقى pop .4|12 الركبة pop .4|12 والصوابع wipe .35|12 لورا pop .45|13 ليه pop .5|14 الكاحل pop .35|14 بيتني creak .25|14 والركبة pop .35|14 بتتني creak .25
15 القدم wipe .4|15 يتني creak .25|15 نفس chime .5|16 يلحم creak .25|16 تلات tick .5|16 لست tick .5|16 شهور pop .4|16 القدم wipe .4|16 صناعي clink .45
17 صوابعه wipe .3|17 تتفرد clink .4|17 يرفعها wipe .3|17 تتني creak .3|18 التدريب thud .3|18 المخ pop .45|18 بيتعلم zap .35|18 ركبة chime .4|19 حاسس zap .35|19 بقدمه pop .4|19 ألم pop .4|19 الطرف beep .4
20 رجعت wipe .4|20 وتلعب thud .55|20 وتتزلج wipe .45|21 حوالي tick .5|21 مية tick .5|21 وأول pop .35|21 سل pop .45|21 سرطان beep .4|22 دي thud .3|22 هي bell .4|22 للملعب chime .5|23 لايك pop .5|23 وتابعنا chime .4"""
out = []
for c in C.replace('\n', '|').split('|'):
    n, w, f, g = c.split(); l = L[int(n)]; i = next(i for i, x in enumerate(l['text'].split()) if x.startswith(w)); out.append({"line": int(n), "at": round(l['w'][i] - l['start'], 2), "fx": f, "gain": float(g)})
json.dump(out, open('sfx.json', 'w'), ensure_ascii=False); print(len(out))
