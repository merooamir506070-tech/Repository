# المؤثرات متوقتة على كلمات الصوت: python3 mk_sfx.py -> sfx.json (بعد run.sh)
import json, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
L = json.loads(open('build/timing.js').read().split('=', 1)[1].strip().rstrip(';'))['lines']
C = """0 البوسة pop .5|0 بتفرق tick .4|0 المخ pop .45|0 والجسم thud .45|1 لازم pop .5|1 ست tick .5|1 ثواني tick .5|1 بالظبط bell .4|1 هرمون chime .45
2 الرقم thud .45|2 منين pop .5|3 تتلامس spark .45|3 آلاف wipe .35|3 الأعصاب zap .4|3 إشارة zap .35|3 للمخ chime .4|4 بالذات pop .4|4 مساحة thud .45|4 أكبر wipe .35|5 بينتبه boom .3|5 لحظة chime .45|5 العداد tick .5|5 يوصل tick .5
6 خبير wipe .3|6 فدي pop .45|6 جون thud .4|7 تقف chime .35|7 وتركز pop .4|7 بدل wipe .4|7 بوسة pop .5|7 سريعة beep .4|7 وإنت whoosh .45|8 لطيفة chime .35|8 مفيش wipe .35|8 ستة thud .5|9 العلم fizz .35|9 قاس pop .5
10 هرمون pop .4|10 الكورتيزول pop .45|10 قل wipe .45|10 البوس pop .45|11 زاد chime .45|11 وقل wipe .45|11 والباحثين whoosh .35|11 استغربوا pop .5|12 طلبوا pop .4|12 يبوسوا pop .45|12 بعض pop .4|12 أكتر pop .4|12 ست pop .4|12 أسابيع bell .4
13 فالتوتر pop .4|13 قل wipe .4|13 والرضا pop .4|13 زاد chime .45|13 الكوليسترول pop .4|13 اتحسن chime .45|14 التكرار thud .55|14 عدد creak .35|15 والمدة pop .5|15 ملهاش pop .4|16 جت whoosh .35|16 الحضن chime .45
17 ثانية tick .5|17 خمس tick .5|17 وعشر tick .5|18 ارتاحت chime .4|18 الأطول chime .4|18 الثانية beep .35|19 المستعجلة whoosh .4|19 غير wipe .4|19 واخدة chime .4|20 ممكن pop .4|20 تزيد pop .4|20 البكتيريا boom .3
21 الخفيفة drip .4|21 ألف pop .5|22 عميقة wipe .35|22 عشر bell .4|22 ممكن tick .5|22 تنقل tick .5|22 حوالي tick .5|22 تمانين tick .5|22 مليون boom .45|23 بكتيريا pop .4|23 بتبقى wipe .35|23 شبه chime .45
24 متعدش pop .5|24 الثواني whoosh .5|24 حاضر chime .35|24 بقلبك thud .5|24 كل chime .45"""
out = []
for c in C.replace('\n', '|').split('|'):
    n, w, f, g = c.split(); l = L[int(n)]; i = next(i for i, x in enumerate(l['text'].split()) if x.startswith(w)); out.append({"line": int(n), "at": round(l['w'][i] - l['start'], 2), "fx": f, "gain": float(g)})
json.dump(out, open('sfx.json', 'w'), ensure_ascii=False); print(len(out))
