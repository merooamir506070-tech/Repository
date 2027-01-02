# المؤثرات متوقتة على كلمات الصوت: python3 mk_sfx.py -> sfx.json (بعد run.sh)
import json, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
L = json.loads(open('build/timing.js').read().split('=', 1)[1].strip().rstrip(';'))['lines']
C = """0 بتعملها splash .3|0 كوارث beep .45|0 أخطر boom .4|1 أول pop .4|1 سخنة steam .45|1 لفترة tick .5|2 بتوسّع fill .35|2 ينزل wipe .4|3 يقل creak .3|3 لمخك wipe .35|4 تدوخ spark .3|4 وتقع thud .7|5 دافية chime .4|5 عشر tick .5
6 بدوخة beep .3|6 اقفل clank .35|6 واقعد thud .35|7 تاني pop .4|7 تفتح splash .45|7 مرة fizz .3|8 فتشهق wind .4|8 وقلبك beep .35|8 وضغطك creak .3|9 خطر beep .4|9 القلب thud .35|9 والضغط pop .4|10 برجليك splash .35|10 وإيديك splash .3|10 وبرّد chime .35
11 تالت pop .4|11 مبلولة drip .55|11 وصابون fizz .3|11 غير whoosh .5|12 أمريكا pop .4|12 تمانية thud .45|12 الوقوع boom .25|13 سجادة wipe .4|13 ونشّف wipe .4|13 تخرج chime .4|14 رابع pop .4|14 الشاحن beep .35|14 جنب drip .5
15 وقع splash .6|15 الكهربا zap .65|15 جسمك spark .5|16 ناس wipe .4|16 البانيو thud .35|17 بره chime .4|17 الكهربا zap .45|18 خامس pop .4|18 تقفل clank .5|19 جوه drip .45|19 كل thud .55|19 كسر thud .6|19 بتفرق tick .5
20 غير clink .5|20 وعرّف pop .4|21 أخطر boom .45|21 سخان hum .35|21 مقفول thud .45|22 غلط beep .35|22 بيطلع steam .35|22 أول pop .4|23 لون pop .4|23 ريحة pop .4|23 هتحس creak .3|24 مكان pop .45|24 الأكسجين pop .35|24 وأقوى thud .45
25 بصداع beep .3|25 ودوخة spark .3|25 تفقد thud .55|25 تنادي wind .3|26 مدخنة clank .3|26 سليمة chime .4|26 تهوية wind .4|27 دوخت beep .3|27 اخرج whoosh .45|27 ونادي pop .4|28 ابعت notify .45|28 لأي pop .35|29 لايك pop .5|29 وتابعنا chime .5"""
out = []
for c in C.replace('\n', '|').split('|'):
    n, w, f, g = c.split(); l = L[int(n)]; i = next(i for i, x in enumerate(l['text'].split()) if x.startswith(w)); out.append({"line": int(n), "at": round(l['w'][i] - l['start'], 2), "fx": f, "gain": float(g)})
json.dump(out, open('sfx.json', 'w'), ensure_ascii=False); print(len(out))
