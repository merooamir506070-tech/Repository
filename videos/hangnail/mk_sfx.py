# المؤثرات متوقتة على كلمات الصوت: python3 mk_sfx.py -> sfx.json (بعد run.sh)
import json, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
L = json.loads(open('build/timing.js').read().split('=', 1)[1].strip().rstrip(';'))['lines']
C = """0 صغيرة creak .35|0 إنت zap .45|0 أذيت thud .4|1 هتطلع pop .35|1 وفجأة wipe .45|1 وسابت zap .35|1 بيحرق fizz .35|2 أصغر pop .45|2 حبة pop .45|2 الوجع beep .3|2 كله pop .4|3 نقرّب whoosh .4|3 جواه chime .3|4 ضفرك thud .35|4 شريط pop .45|4 اتشقق creak .35|5 البرد wind .3|5 الغسيل splash .35|5 والصابون fizz .3
6 ميت pop .45|6 قصّيته clink .5|6 هتحس chime .35|7 التاني thud .3|7 لسه pop .45|7 حي pop .4|8 متوقع creak .35|8 يتقطع clink .35|9 بيتسلخ wipe .5|9 السليم zap .35|10 تشد creak .35|10 فيتقشر wipe .45|10 طويل pop .45|11 تشد creak .4|11 بيطول wipe .35|11 وبينزل thud .4|12 ويوصل drip .4|12 الدم drip .5|12 والأعصاب zap .45
13 استنى beep .4|13 دراعك pop .45|13 وميوجعكش pop .45|14 صوابعك ping .35|14 إحساسًا chime .35|15 الواحد pop .35|15 حوالي tick .45|15 وأربعين chime .4|16 نهايات spark .35|16 إشارة zap .4|16 للمخ ping .4|17 الفروع spark .35|17 الغطا wipe .35|17 بيحميها zap .3|18 المية splash .3|18 والصابون fizz .3|18 نقطة drip .5|18 تنط zap .5|19 بتستخدم pop .4|19 صوابعك pop .4|19 طول pop .4|19 اليوم pop .4|19 يتخبط thud .5
20 فتحت creak .5|20 للبكتيريا fizz .35|21 بسنانك creak .35|21 بكتيريا fizz .35|22 يوم tick .4|22 يحمر wipe .3|22 وينبض thud .4|22 صديد drip .4|23 ضيق pop .4|23 ورم thud .35|23 بيضغط zap .4|24 تعمل pop .45|24 إيه pop .4|25 دافية splash .4|25 كام tick .4|25 يطرى chime .3|26 قص pop .3|26 بقصافة clink .5|26 غير beep .3|27 مرطب splash .25|27 لأن wipe .3|27 الأول chime .35
28 واتجرحت thud .3|28 اغسلها splash .4|28 وغطيها wipe .4|28 نضيفة chime .35|29 صديد pop .4|29 الاحمرار pop .4|29 سكر pop .4|29 لدكتور chime .35|29 ومتفتحهاش beep .35|30 إيدك wipe .3|30 امسك thud .5|31 قصها clink .5|31 ومتشدهاش beep .35|32 لايك pop .5|32 وتابعنا chime .4"""
FX = set(os.environ.get('FX', '').split()); out = []
for c in C.replace('\n', '|').split('|'):
    n, w, f, g = c.split(); l = L[int(n)]; W = l['text'].split(); i = next((i for i, x in enumerate(W) if x.startswith(w)), None)
    if i is None: print('مش موجودة', n, w, '<-', l['text']); continue
    if FX and f not in FX: print('مؤثر ناقص', f)
    out.append({"line": int(n), "at": round(l['w'][i] - l['start'], 2), "fx": f, "gain": float(g)})
json.dump(out, open('sfx.json', 'w'), ensure_ascii=False); print(len(out))
