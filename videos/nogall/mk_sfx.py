# المؤثرات متوقتة على كلمات الصوت: python3 mk_sfx.py -> sfx.json (بعد run.sh)
import json, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
L = json.loads(open('build/timing.js').read().split('=', 1)[1].strip().rstrip(';'))['lines']
C = """0 المرارة… pop .5|0 هيحصل wipe .35|0 لجسمك chime .35|1 الكمتراية pop .5|1 الكبد ping .35|2 فاكرة pop .4|2 بتعمل gear .3|2 الصفرا beep .4|3 الكبد chime .35|3 لتر fill .4|3 يوم tick .5|4 مخزن fill .35|4 وتسحب drip .5|4 مركزة chime .35|5 أكلة pop .35|5 بتتعصر squeeze .5|5 وتنزلها splash .35|6 بتفتت pop .45|6 لنقط fizz .4|6 يهضمها pop .4|7 اتشال wipe .4|7 مين chime .3|7 الدهون pop .4
8 بيقفل beep .3|8 القناة clink .45|8 بتاعة clink .4|8 ويطلعها wipe .35|8 فتحة pop .4|9 الكبد ping .3|9 للأمعاء slosh .35|9 مفتوح chime .4|10 يكمل gear .3|10 ولا chime .35|11 تتخزن beep .35|11 بتنزل drip .5|11 نقطة drop .45|11 طول chime .3|12 بتهضم chime .35|12 الدفعة splash .35|13 محمر sizzle .3|13 بانتفاخ fill .4|13 وتقل thud .45|14 إسهال whoosh .4|14 العصارة slosh .35|14 للقولون thud .4|14 وتهيجه zap .4
15 بيتحسن chime .4|15 أسبوع tick .5|15 شهر tick .5|16 قسم wipe .35|16 وجبات pop .45|16 صغيرة chime .35|17 المقلي sizzle .3|17 والدسم beep .4|17 الشوفان pop .4|17 والخضار pop .45|18 أغلب pop .35|18 العادي chime .4|19 اصفرت pop .45|19 سخونية pop .45|19 وجع pop .45|19 للدكتور bell .4|20 طول tick .5|20 علاج chime .4|21 الحصان pop .45|21 مرارة beep .4|22 نقطة drop .45|22 زيك pop .45|22 بالظبط chime .4|23 لايك pop .5|23 وتابعنا chime .4"""
out = []
for c in C.replace('\n', '|').split('|'):
    n, w, f, g = c.split(); l = L[int(n)]; i = next(i for i, x in enumerate(l['text'].split()) if x.startswith(w)); out.append({"line": int(n), "at": round(l['w'][i] - l['start'], 2), "fx": f, "gain": float(g)})
json.dump(out, open('sfx.json', 'w'), ensure_ascii=False); print(len(out))
