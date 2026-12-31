# المؤثرات متوقتة على كلمات الصوت: python3 mk_sfx.py -> sfx.json (بعد run.sh)
import json, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
L = json.loads(open('build/timing.js').read().split('=', 1)[1].strip().rstrip(';'))['lines']
C = """0 تشد creak .35|0 الميت wipe .35|0 تجرحها zap .5|0 تحس drip .5|1 قشرة pop .4|1 فتمسكها tick .5|1 وتشدها creak .4|2 حتة pop .45|2 ميتة pop .35|2 تنزّل drip .55|2 دم؟ chime .3|3 القشرة whoosh .4|3 ميتة pop .4|3 ناحية pop .4|4 ناشف pop .35|4 ماسك thud .5|5 تشدها creak .4|5 بتاخد snip .7|5 طبقة wipe .4|5 لسه pop .4|6 شعيرات pop .4|6 وأعصاب zap .35|7 بلسعة zap .55|7 نقطة drip .6|8 جرح thud .5|8 والبكتيريا fizz .45|9 الشفايف ping .35|9 بالذات؟ pop .45
10 حوالي tick .5|10 خمستاشر tick .5|10 طبقة tick .5|10 تلاتة pop .45|10 لخمسة pop .45|11 غدد pop .4|11 عرق beep .35|11 والزيوت pop .4|11 قليلة drip .45|12 بتهرب steam .3|12 أسرع pop .4|13 ولما wind .35|13 بتلحسها slosh .4|14 بيتبخر steam .4|14 ثواني tick .5|14 أنشف creak .35|15 فتقشر pop .4|15 وتشد snip .5|15 ميلحقش beep .4|16 حط pop .4|16 سادة wipe .35|16 ريحة beep .3|16 نعناع beep .3
17 بيشتغل steam .35|17 الحلة clank .5|17 بيحبس slosh .35|17 المية pop .35|18 تلم wipe .35|18 جديد chime .45|19 مضايقاك tick .4|19 متشدهاش beep .5|19 رطبها wipe .35|19 وسيبها chime .4|20 يجهز pop .35|20 هتقع whoosh .4|20 لوحدها pop .4|20 دم chime .5|21 عدى tick .5|21 تلات tick .5|21 أسابيع tick .5|21 بتقشر pop .4|21 بتنزف drip .5|21 لدكتور chime .45"""
out = []
for c in C.replace('\n', '|').split('|'):
    n, w, f, g = c.split(); l = L[int(n)]; i = next(i for i, x in enumerate(l['text'].split()) if x.startswith(w)); out.append({"line": int(n), "at": round(l['w'][i] - l['start'], 2), "fx": f, "gain": float(g)})
json.dump(out, open('sfx.json', 'w'), ensure_ascii=False); print(len(out))
