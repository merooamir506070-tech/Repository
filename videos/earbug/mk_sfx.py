# المؤثرات متوقتة على كلمات الصوت: python3 mk_sfx.py -> sfx.json (بعد run.sh)
import json, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
L = json.loads(open('build/timing.js').read().split('=', 1)[1].strip().rstrip(';'))['lines']
C = """0 حشرة fizz .3|0 جوه wipe .35|1 وفجأة boom .3|1 خربشة creak .35|1 وزنّة hum .4|2 إزاي؟ pop .5|2 وليه pop .45|3 قناة pop .35|3 طوله wipe .3|3 اتنين chime .35|4 ضلمة wind .3|4 ودافي steam .3|4 مخبأ pop .45|5 نايم drip .25|5 صراصير fizz .35|6 جنوب pop .4|6 أربعة tick .5|6 وعشرين tick .5|6 حشرة chime .35|7 وأكتر thud .35|7 عشر chime .45
8 بسهولة wipe .35|8 المشكلة thud .35|8 الرجوع beep .35|9 تلف thud .4|9 لورا beep .35|10 لقدام wipe .35|10 أعمق pop .5|11 شمع pop .45|11 لزجة splash .25|11 التراب drip .4|12 يلزق splash .3|12 تموت thud .4|13 تزق thud .35|13 وتسد clank .35|13 سمعك hum .3|14 طبلة pop .45|14 سُمكه chime .3|15 رفرفة hum .5|15 طيارة jet .4
16 خربشتها creak .3|16 قرصتك zap .45|16 تلتهب beep .3|17 تتجرح creak .35|17 تتخرم pop .5|18 الغلطة beep .35|18 تدخّل wipe .35|18 قطن beep .35|19 بتزق thud .4|19 تجرح zap .4|20 تهدى chime .3|20 وتميّل wipe .35|20 لفوق pop .45|21 سليمة pop .4|21 نقّط drip .5|21 زيت drip .5|21 أطفال drip .45|21 دافي pop .4|21 يطلّعها splash .3|22 دم drip .5|22 إفرازات drip .4|22 وجع zap .4|22 متحطش beep .4|22 للدكتور chime .4|23 يبص pop .35|23 رجل pop .5|23 وتلهب zap .3"""
FX = set(os.environ.get('FX', '').split()); out = [{"line": 0, "at": .15, "fx": "fizz", "gain": .25}]
for c in C.replace('\n', '|').split('|'):
    n, w, f, g = c.split(); l = L[int(n)]; W = l['text'].split(); i = next((i for i, x in enumerate(W) if w in x), None)
    if i is None: print('مش موجودة', n, w, '<-', l['text']); continue
    if FX and f not in FX: print('مؤثر ناقص', f)
    out.append({"line": int(n), "at": round(l['w'][i] - l['start'], 2), "fx": f, "gain": float(g)})
json.dump(out, open('sfx.json', 'w'), ensure_ascii=False); print(len(out))
