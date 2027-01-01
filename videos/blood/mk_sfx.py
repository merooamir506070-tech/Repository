# المؤثرات متوقتة على كلمات الصوت: python3 mk_sfx.py -> sfx.json (بعد run.sh)
import json, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
L = json.loads(open('build/timing.js').read().split('=', 1)[1].strip().rstrip(';'))['lines']
C = """0 بيزرق thud .4|0 وإيه wipe .35|0 تحت slosh .4|1 سحبت drip .5|1 ورجعت wipe .35|2 بصيت wipe .3|2 لقيت thud .55|2 بنفسجي pop .5|3 جه pop .4|3 والإبرة wipe .35|4 الإبرة clink .35|4 بتعدي wipe .35|4 وتدخل zap .4|4 وريد pop .4
5 بيتسحب fill .45|5 الأنبوبة drip .4|5 تخرج wipe .4|6 خرم pop .5|7 بيحطولك wipe .3|7 قطنة thud .3|7 اضغط thud .5|8 بيقفل creak .25|8 الصفايح tick .5|8 الدموية tick .5|8 تتجمع pop .4|8 وتسده chime .45
9 ثواني tick .5|9 وشلت wipe .35|9 بيتسرب slosh .5|9 الخرم fill .35|10 المحبوس fizz .3|10 الكدمة pop .5|11 تتني creak .35|11 القطنة beep .5|12 مش pop .4|12 يتسرب slosh .5
13 تفرد wipe .4|13 وتضغط thud .45|13 غير beep .35|13 دقيقتين chime .4|14 دوا pop .45|14 اضغط tick .5|14 وقت tick .5|14 أطول chime .4|15 بيروح pop .45|16 خلايا pop .45|16 تبلع creak .35|16 وتكسره snip .6|16 حتة snip .5
17 بنفسجي pop .45|17 لأخضر chime .35|17 لأصفر chime .45|18 بتخف chime .45|19 خلال tick .4|19 أسبوعين tick .4|19 تقريباً tick .4|19 بتختفي chime .45|20 الورم pop .5|20 الوجع zap .4|20 إيدك zap .4|20 روح bell .45
21 جسمك pop .4|21 مش beep .4|22 الحديد ping .5|22 ويصنع wipe .35|22 دم pop .5|22 جديد chime .5|23 لايك pop .5|23 وتابعنا chime .4"""
out = []
for c in C.replace('\n', '|').split('|'):
    n, w, f, g = c.split(); l = L[int(n)]; i = next(i for i, x in enumerate(l['text'].split()) if x.startswith(w)); out.append({"line": int(n), "at": round(l['w'][i] - l['start'], 2), "fx": f, "gain": float(g)})
json.dump(out, open('sfx.json', 'w'), ensure_ascii=False); print(len(out))
