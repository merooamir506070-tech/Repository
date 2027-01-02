# المؤثرات متوقتة على كلمات الصوت: python3 mk_sfx.py -> sfx.json (بعد run.sh)
import json, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
L = json.loads(open('build/timing.js').read().split('=', 1)[1].strip().rstrip(';'))['lines']
C = """0 تقص snip .55|0 الحتة thud .35|0 قبل wipe .35|0 إيه! pop .5|1 زايدة pop .45|1 سنطة pop .45|1 حاجة pop .45|1 تكشف beep .4|2 صغيرة pop .45|2 متعلقة wipe .3|2 بساق chime .35|3 لمستها tick .5|3 ناعمة pop .4|3 وبتتحرك creak .25
4 الأماكن wipe .35|4 بيحك creak .4|4 فيها pop .4|5 الرقبة، pop .45|5 الباط، pop .45|5 الصدر، pop .45|5 الفخدين pop .45|6 نص chime .4|6 واحدة pop .4|7 السن، pop .45|7 والوزن clank .25|7 والحمل، pop .45|7 ومقاومة beep .35|8 حميدة chime .45|8 بتعدي wipe .35
9 السنطة thud .45|9 مختلف pop .4|10 فيروس fizz .35|10 بيدخل wipe .35|10 جرح zap .3|11 فبتطلع creak .35|11 وقاعدتها wipe .35|11 ولازقة thud .35|12 نقط tick .5|12 سودا tick .5|12 مسدودة thud .4|13 مكان pop .4|13 لمكان pop .4|13 شخص wipe .35|13 لشخص pop .45|14 ناعمة pop .45|14 زايدة chime .4|14 وخشنة thud .4|14 سنطة beep .35
15 نزفت drip .6|16 شدتها zap .45|16 الموس wipe .4|16 أوعية fill .35|17 اغسلها splash .4|17 واضغط thud .4|17 يقف chime .45|18 بمقص snip .55|18 بخيط creak .35|18 كاوية fizz .45|19 تنزف drip .55|19 يلتهب zap .35|19 علامة thud .4
20 ماتكونش wipe .35|20 عارف pop .5|21 لونها pop .45|21 حجمها pop .45|21 شكلها pop .45|21 نزفت drip .5|21 دكتور chime .4|22 الدكتور bell .35|22 بالتجميد fizz .5|22 الكي spark .35|22 القص snip .55|22 المعقم chime .35|23 تسيبها chime .45|23 تكشف beep .45|24 لايك pop .5|24 وتابعنا chime .4"""
out = []
for c in C.replace('\n', '|').split('|'):
    n, w, f, g = c.split(); l = L[int(n)]; i = next(i for i, x in enumerate(l['text'].split()) if x.startswith(w)); out.append({"line": int(n), "at": round(l['w'][i] - l['start'], 2), "fx": f, "gain": float(g)})
json.dump(out, open('sfx.json', 'w'), ensure_ascii=False); print(len(out))
