# المؤثرات متوقتة على كلمات الصوت: python3 mk_sfx.py -> sfx.json (بعد run.sh)
import json, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
L = json.loads(open('build/timing.js').read().split('=', 1)[1].strip().rstrip(';'))['lines']
C = """0 الفيب pop .45|0 السجاير pop .45|0 بيوصل whoosh .35|0 فعلًا bell .4|1 بتسحبهم wind .45|1 مش thud .5|2 نحطهم whoosh .45|2 جنب thud .5|3 أول pop .5|3 الحرارة steam .4
4 بتحرق spark .5|4 التبغ pop .4|4 وطرفها wipe .4|4 تسعميت boom .4|5 حرق beep .45|5 سلك zap .35|5 بيسخن fizz .45|5 رذاذ steam .4|6 تاني pop .5|6 إيه pop .45|6 طالع whoosh .35
7 أكتر wipe .4|7 مادة pop .45|7 منهم whoosh .35|7 سبعين thud .5|7 سرطان boom .4|8 القطران drip .5|8 بيلزق splash .35|8 وأول whoosh .4|8 بياخد clank .45|8 مكان pop .45
9 سحابة steam .35|9 بخار drip .5|9 مش beep .5|9 خالص thud .45|10 بروبيلين pop .5|10 وجلسرين pop .5|10 مواد pop .5|11 آثار spark .35|11 معادن clink .5|11 طالعة clink .5|11 السلك zap .35
12 تالت pop .5|12 إيه pop .45|13 بتبوظ creak .4|13 الشعيرات pop .4|13 فالبلغم splash .45|13 يتراكم pop .45|13 تلتهب boom .35|14 بتكسر clank .5|14 جدران pop .4|14 انتفاخ thud .5
15 بيوصل whoosh .35|15 لعمق pop .45|15 وممكن wipe .35|15 يهيّج fizz .45|16 دراسات wipe .4|16 بالتهاب pop .45|16 وانتفاخ pop .45|16 بس whoosh .35|16 المدى tick .5|16 لسه bell .4
17 رابع pop .5|17 الإدمان clank .55|18 زي chime .45|18 السيجارة pop .4|18 نيكوتين pop .5|18 ومعظم pop .4|19 مين creak .35|19 أخطر bell .4|20 السجاير creak .35|20 أخطر thud .5|20 دخانها pop .4|20 سامة pop .5
21 أقل pop .45|21 مش pop .4|21 آمن beep .55|22 مش pop .4|22 فالفيب whoosh .4|22 بديل thud .5|22 بتدخله wind .4|22 ضرر boom .35|23 معمولة chime .35|23 الهوا wind .45|23 النضيف chime .45|24 لايك pop .55|24 وتابعنا ping .5"""
out = []
for c in C.replace('\n', '|').split('|'):
    n, w, f, g = c.split(); l = L[int(n)]; i = next(i for i, x in enumerate(l['text'].split()) if x.startswith(w)); out.append({"line": int(n), "at": round(l['w'][i] - l['start'], 2), "fx": f, "gain": float(g)})
json.dump(out, open('sfx.json', 'w'), ensure_ascii=False); print(len(out))
