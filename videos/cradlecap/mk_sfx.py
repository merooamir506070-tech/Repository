# المؤثرات متوقتة على كلمات الصوت: python3 mk_sfx.py -> sfx.json (بعد parts/split.py)
import json, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
L = json.loads(open('build/timing.js').read().split('=', 1)[1].strip().rstrip(';'))['lines']
C = """0 بتظهر pop .4|0 صفرا ping .35|0 تشيليها tick .45|0 تأذيه chime .35|1 سميكة thud .4|1 ومتقشرة creak .35|1 ولازقة thud .45|2 وساخة pop .45|2 مقصرة drop .4|3 وساخة beep .35|3 عدوى beep .35|3 غلط chime .45|4 قشرة ping .35|4 شهور tick .5
5 يخوّفك thud .4|5 بتوجعوش pop .4|5 بتهرشه pop .4|6 منين pop .45|7 معروف ping .35|7 عندك whoosh .4|8 حامل pop .4|8 بيعدّي wipe .35|8 المشيمة chime .3|9 يتولد pop .45|9 بيفضل tick .45|10 فبتنشّط charge .25|10 جذور ping .3
11 تطلّع drip .5|11 أكتر splash .3|12 بتقع drop .4|12 بالك wipe .3|13 بتمسك thud .4|13 تقع creak .3|14 يلزق wipe .35|14 مبلول splash .3|15 تلزق thud .35|15 فوق thud .4|15 سميكة thud .5|16 إزاي chime .45
17 ادهني drip .45|17 زيت drip .45|17 فازلين pop .4|18 شوية tick .5|18 تطرى wipe .3|18 تستعجليش beep .3|19 سرّحيها wipe .4|19 ناعمة chime .3|19 تفك wipe .35|20 واغسلي splash .4|20 بشامبو fizz .35|20 واشطفيه splash .4
21 الصابون beep .35|21 الكبار beep .35|22 شعر drop .35|22 هيطلعوا chime .45|23 أوعي beep .45|23 بضوافرك creak .35|23 تجرحي zap .35|24 طبيعي chime .4|24 كرري whoosh .35|25 بيقل wipe .35|25 لوحدها chime .35|25 أسابيع tick .5|25 شهور tick .5
26 ورم pop .45|26 نزف drip .45|26 وصلت pop .45|26 للدكتور chime .4|27 راسه pop .35|27 بكرة whoosh .4|27 ذكرى chime .45|28 لايك pop .5|28 وتابعنا chime .4"""
out = []
for c in C.replace('\n', '|').split('|'):
    n, w, f, g = c.split(); l = L[int(n)]; W = l['text'].split(); i = next((i for i, x in enumerate(W) if x.strip('،.؟') == w), None)
    if i is None: print('مش موجودة', n, w, '<-', l['text']); continue
    out.append({"line": int(n), "at": round(l['w'][i] - l['start'], 2), "fx": f, "gain": float(g)})
json.dump(out, open('sfx.json', 'w'), ensure_ascii=False); print(len(out))
