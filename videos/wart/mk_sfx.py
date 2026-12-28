# المؤثرات متوقتة على كلمات الصوت: python3 mk_sfx.py -> sfx.json (بعد run.sh)
import json, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
L = json.loads(open('build/timing.js').read().split('=', 1)[1].strip().rstrip(';'))['lines']
C = """0 نتوء pop .4|0 وبيوجعك thud .4|0 ماشي zap .4|0 الموس wipe .4|0 وتقصه beep .4|1 كالو pop .45|1 مسمار pop .45|1 ثؤلول pop .45|1 فيروس fizz .35|2 التلاتة whoosh .35|2 إزاي pop .4|3 تخين creak .3|3 واسعة wipe .35|3 مش chime .3|4 قلب pop .4|4 لجوه thud .35|4 فبيوجعك zap .45|5 الأخمصي pop .4|5 فيروس fizz .35|5 HPV thud .4
6 بتفضل wipe .35|6 بتقطع zap .3|6 وتلف wipe .35|7 وجعك zap .4|7 القرصة pop .35|7 الدوسة pop .35|7 ثؤلول chime .35|8 نقط tick .45|8 صغيرة tick .4|8 جذور pop .4|9 ندخل whoosh .5|9 النقط pop .35|10 بيدخل fizz .35|10 جرح creak .3|10 حافي splash .35|10 مبلول splash .4|11 السطحية wipe .3|11 تتكاثر fizz .4|11 أسرع pop .35
12 بوزنك thud .5|12 بيتزق thud .4|12 لبره beep .3|13 باين pop .4|13 مستخبي thud .4|14 أوعية drip .4|14 الضغط thud .35|14 بيتجلط drip .45|15 متجلط chime .4|15 جذور beep .35|16 قصيته wipe .4|16 ينزف drip .5|16 يتنقل fizz .4|17 يشيل creak .35|17 المتراكم creak .3
18 حمض drip .45|18 الساليسيليك fizz .45|18 طبقة wipe .35|19 يجمّده steam .4|19 السائل steam .3|19 مية tick .4|19 الصفر chime .3|20 أكتر pop .4|20 جلسة pop .4|20 كام pop .35|21 سكر pop .4|21 بينزف drip .4|21 شكله pop .4|21 روح chime .35|21 ومتجربش beep .35|22 شبشب chime .4|22 وحوالين splash .35
23 التجميد steam .35|23 بيدمّر clink .45|23 ينبّه bell .3|23 تهاجمه zap .35|24 الأطفال pop .35|24 بتخلّص chime .4|24 شهور tick .4|24 سنين pop .35|25 لايك pop .5|25 وتابعنا chime .4"""
out = []
for c in C.replace('\n', '|').split('|'):
    n, w, f, g = c.split(); l = L[int(n)]; i = next(i for i, x in enumerate(l['text'].split()) if x.startswith(w)); out.append({"line": int(n), "at": round(l['w'][i] - l['start'], 2), "fx": f, "gain": float(g)})
json.dump(out, open('sfx.json', 'w'), ensure_ascii=False); print(len(out))
