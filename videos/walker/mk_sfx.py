# المؤثرات متوقتة على كلمات الصوت: python3 mk_sfx.py -> sfx.json (بعد run.sh)
import json, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
L = json.loads(open('build/timing.js').read().split('=', 1)[1].strip().rstrip(';'))['lines']
C = """0 المشاية tick .35|0 بتعلّم zap .45|0 المشي؟ pop .45|1 يمشي chime .4|1 العكس. drop .5|2 إزاي pop .4|2 اسمها pop .4|2 تأخّر beep .45|3 الكرسي creak .35|3 بيشيل whoosh .35|3 وزنه. pop .45|4 الحوض pop .45|4 والفخدين pop .45|4 مش drop .4
5 يقف wipe .35|5 ويتوازن. chime .45|6 وبص whoosh .35|6 بيزق tick .4|6 صوابعه. pop .45|7 يثبّت thud .4|7 كلها chime .45|8 ساندَاه creak .35|8 كل pop .4|8 نفسه. beep .4|9 تخبّي wipe .4|9 بيشوف beep .4
10 دراسة pop .4|10 كل pop .4|10 أربعة fizz .3|10 ارتبطت whoosh .35|10 تلات drop .45|11 والخطر zap .45|12 تجري whoosh .55|12 تسعين wipe .35|12 ثانية pop .45|13 يخبط thud .55|13 إيدك whoosh .35|13 توصله. pop .4|14 السلم، beep .5|14 إصابات pop .4|14 الوقوع whoosh .4|15 كندا pop .45|15 منعت thud .5|15 ألفين pop .45
16 الأرض! chime .5|17 يزحف، tick .35|17 دراعاته pop .4|17 وضهره pop .4|17 ورجليه. pop .4|18 هيمسك thud .3|18 ويشد creak .35|18 يقف. chime .45|19 خطوة tick .45|19 ينقل wipe .4|19 وزنه pop .4|20 وهيقع thud .45|20 ويقوم، wipe .4|20 بتعلّمه chime .45
21 قبل pop .45|21 سنة pop .45|21 طبيعي. chime .45|22 ونص pop .4|22 لوحده، beep .35|22 اسأل wipe .4|22 الدكتور. pop .45|23 يزحف pop .4|23 ويقف pop .4|23 ويقع، thud .3|23 وهيمشي chime .5"""
FX = set(os.environ.get('FX', '').split()); out = []
for c in C.replace('\n', '|').split('|'):
    n, w, f, g = c.split(); l = L[int(n)]; W = l['text'].split(); i = next((i for i, x in enumerate(W) if x == w), None)
    if i is None: print('مش موجودة', n, w, '<-', l['text']); continue
    if FX and f not in FX: print('مؤثر ناقص', f)
    out.append({"line": int(n), "at": round(l['w'][i] - l['start'], 2), "fx": f, "gain": float(g)})
json.dump(out, open('sfx.json', 'w'), ensure_ascii=False); print(len(out))
