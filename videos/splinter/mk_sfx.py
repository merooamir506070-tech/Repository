# المؤثرات متوقتة على كلمات الصوت: python3 mk_sfx.py -> sfx.json (بعد run.sh)
import json, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
L = json.loads(open('build/timing.js').read().split('=', 1)[1].strip().rstrip(';'))['lines']
C = """0 خشب wipe .35|0 دخلت zap .5|0 واتكسرت creak .35|0 جوه snip .7|0 إيه chime .3|1 بتمسك thud .35|1 بشكّة zap .5|2 تلاقي pop .4|2 خط ping .35|3 الملقاط clink .35|3 تمسك tick .5|3 وتشد creak .4|3 تتكسر snip .8|4 طلع pop .4|4 مدفون thud .45|5 إيه pop .4|5 مش pop .4|6 فوق chime .3|6 بسيط chime .4|7 ميت wipe .35|7 بيتجدد wipe .3|7 كل tick .5|7 كام tick .5|7 أسبوع tick .5|8 بيطلع wipe .35|8 يزق creak .3|8 السطح chime .45
9 غرزت thud .6|9 ضمان beep .35|10 أوعية pop .4|10 وأعصاب zap .35|10 مناعة pop .45|11 الخشب pop .5|11 بتعتبره bell .4|11 غريب bell .3|12 بتوسع fill .3|12 ويورم fill .35|12 ويوجعك zap .45|13 بتتجمع pop .4|13 تاكله creak .35|14 أكبر thud .5|14 فمش beep .35|15 تبني tick .5|15 حواليه tick .5|15 سور tick .5|15 الخلايا tick .5|15 بكتلة pop .45
16 مسام pop .4|16 بكتيريا fizz .45|17 اتكاترت fizz .4|17 يتجمع slosh .4|17 خراج thud .5|18 إيدك splash .4|18 وصابون fizz .4|18 وعقّم clink .4|19 أقرب ping .35|19 وشدها wipe .35|19 دخولها chime .4|20 بلاش beep .45|20 للدكتور chime .4|21 خشب pop .45|21 لأن charge .25|21 مش beep .3|22 احمرار pop .45|22 صديد pop .45|22 سخونية pop .45|22 متستناش beep .45|23 لايك pop .5|23 وتابعنا chime .4"""
out = []
for c in C.replace('\n', '|').split('|'):
    n, w, f, g = c.split(); l = L[int(n)]; i = next(i for i, x in enumerate(l['text'].split()) if x.startswith(w)); out.append({"line": int(n), "at": round(l['w'][i] - l['start'], 2), "fx": f, "gain": float(g)})
json.dump(out, open('sfx.json', 'w'), ensure_ascii=False); print(len(out))
