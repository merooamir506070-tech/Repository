# المؤثرات متوقتة على كلمات الصوت: python3 mk_sfx.py -> sfx.json (بعد run.sh)
import json, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
L = json.loads(open('build/timing.js').read().split('=', 1)[1].strip().rstrip(';'))['lines']
C = """0 جسمك pop .35|0 ونمت thud .55|0 طول؟ chime .35|1 عشوة clink .4|1 بخمس tick .5|1 دقايق tick .5|1 كنت thud .4|2 معدتك pop .45|2 لسه gear .35|2 الشغل، slosh .3|2 جواك؟ chime .3
3 بينزل drop .4|3 تعصره squeeze .45|3 وتفرز drip .5|3 حمض fizz .45|4 ممكن tick .5|4 أربع tick .5|4 ساعات tick .5|4 تفضى. slosh .35|5 عضلة pop .4|5 بتفتح wipe .4|5 للأكل drop .45|5 وتقفل thud .45
6 الجاذبية wipe .35|6 البوابة، pop .4|6 تحت. chime .35|7 تنام whoosh .45|7 ضهرك، thud .45|7 مستوى ping .35|8 بتضغط squeeze .45|8 تفتح creak .35|9 يتسرب slosh .4|9 بحرقان sizzle .45
10 زورك، fizz .4|10 فتصحى pop .5|10 مر beep .3|10 بكحة. bump .45|11 ريقك drip .5|11 كل drip .45|11 يغسل splash .3|11 الحمض chime .35|12 بيقل drip .5|12 فالحمض fizz .35|12 وقت tick .5|12 أطول. tick .5
13 دراسة pop .45|13 تلات tick .5|13 العشا pop .35|13 بحوالي pop .4|13 سبع bell .4|14 ده whoosh .4|14 السكر clink .4|15 نفس clink .4|15 ستة tick .5|15 عشرة، tick .5|15 وناموا thud .35
16 السكر wipe .35|16 تمنتاشر chime .35|16 وحرق sizzle .35|16 عشرة beep .35|17 بأقل tick .5|17 تصحى pop .5|17 أكتر pop .4|18 مرة pop .4|18 مش chime .3|18 المشكلة wipe .4|18 يوم. beep .4
19 تسيب tick .5|19 ساعتين chime .35|19 ساعات tick .5|19 والسرير. pop .4|20 جعت pop .4|20 حاجة pop .4|20 خفيفة chime .35|20 الدسم sizzle .3|20 والحراق. beep .4|21 نام whoosh .45|21 جنبك thud .4|21 الشمال. chime .4|22 تحت slosh .35|22 صعب pop .35|22 يطلعلك! chime .45"""
out = []
for c in C.replace('\n', '|').split('|'):
    n, w, f, g = c.split(); l = L[int(n)]; i = next(i for i, x in enumerate(l['text'].split()) if x.startswith(w)); out.append({"line": int(n), "at": round(l['w'][i] - l['start'], 2), "fx": f, "gain": float(g)})
json.dump(out, open('sfx.json', 'w'), ensure_ascii=False); print(len(out))
