# المؤثرات متوقتة على كلمات الصوت: python3 mk_sfx.py -> sfx.json (بعد run.sh)
import json, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
L = json.loads(open('build/timing.js').read().split('=', 1)[1].strip().rstrip(';'))['lines']
C = """0 إيه wipe .35|0 جوه pop .5|1 مية… drip .55|1 مفيهوش thud .4|1 خالص! beep .35|2 مية… drip .5|2 شايل pop .45|3 بصينا wipe .45|3 الدهون chime .45|4 وممكن thud .55|4 خمسة clank .3|4 الشبعان pop .35
5 ولا beep .35|5 والعمود wipe .4|5 ماشي chime .35|6 مخزن creak .3|6 الأكل pop .45|7 الأكل thud .35|7 يسحب wipe .35|7 طاقة zap .3|8 يصغر wipe .4|8 يميل thud .45|9 ياكل pop .35|9 يتملي fill .35|9 ويقف chime .45
10 متجمعة pop .45|10 متوزعة wipe .4|11 بتحبس fizz .3|11 جاكيت thud .45|12 واحدة pop .4|12 يطرد steam .3|13 والمية… drip .55|13 العطش wind .25|13 إزاي pop .45|14 تعلى beep .3|14 درجات chime .35|14 يعرق drip .5
15 ربع thud .45|15 عايش chime .45|16 يشرب fill .4|16 لتر pop .4|16 عشر tick .5|17 بيضاوية pop .45|17 وبتتنفخ fill .35|17 تنفجر chime .4|18 الصغير pop .45|18 سنام wipe .35|18 دهون pop .4|19 المفاجأة chime .45|19 أصلًا wind .35|19 الصحرا pop .35
20 القطب pop .5|20 عضم thud .45|20 عملاق boom .25|20 عمره pop .4|21 السنام chime .35|21 الشتا wind .35|22 مخزن pop .35|22 ممكن wipe .4|22 التلج chime .5"""
out = []
for c in C.replace('\n', '|').split('|'):
    n, w, f, g = c.split(); l = L[int(n)]; i = next(i for i, x in enumerate(l['text'].split()) if x.startswith(w)); out.append({"line": int(n), "at": round(l['w'][i] - l['start'], 2), "fx": f, "gain": float(g)})
json.dump(out, open('sfx.json', 'w'), ensure_ascii=False); print(len(out))
