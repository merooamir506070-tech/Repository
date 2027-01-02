# المؤثرات متوقتة على كلمات الصوت: python3 mk_sfx.py -> sfx.json (بعد run.sh)
import json, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
L = json.loads(open('build/timing.js').read().split('=', 1)[1].strip().rstrip(';'))['lines']
C = """0 كحّيت wind .5|0 وطلعت whoosh .4|0 حتة pop .5|0 ريحتها fizz .4|0 وحشة thud .4|1 مش pop .4|1 عادية، beep .5|1 حصوة chime .45|2 حصوة pop .5|2 جوه whoosh .4|2 زورك؟ bell .4
3 اللوزتين chime .4|3 كتلتين pop .5|3 جنبين whoosh .4|4 مناعتك pop .5|4 تتعرف tick .5|4 الميكروبات fizz .4|4 داخلة whoosh .35|5 سطحهم wipe .35|5 مليان whoosh .45|5 حفر pop .45|5 وجيوب thud .4
6 بيتحشر whoosh .35|6 فتافيت pop .5|6 أكل pop .4|6 وخلايا pop .45|6 ومخاط. splash .45|7 البكتيريا pop .5|7 ومكان tick .45|7 فتتجمع fizz .5|7 وتتكاثر. fizz .5
8 الكالسيوم clink .5|8 والأملاح clink .45|8 بيترسبوا spark .35|9 فيتماسك creak .45|9 حصوة clank .5|9 لونها chime .4|10 البكتيريا pop .4|10 بتطلّع steam .45|10 كبريت، fizz .45|10 ريحة pop .5
11 تغسل wipe .5|11 كويس، chime .4|11 والريحة steam .4|11 ترجع. thud .5|12 واقفة thud .5|12 بوجع zap .4|12 بتبلع. drip .5|13 الوجع zap .35|13 يسمّع whoosh .35|13 ودنك، ping .45|13 سليمة. chime .45
14 دراسة hum .35|14 بالأشعة beep .5|14 أربعة pop .5|14 عشرة pop .5|14 حصوات bell .4|15 كتير chime .35|15 ممكن pop .45|15 يحسوش pop .4|16 تعمل whoosh .35|16 إيه bell .45|16 عندك؟ pop .45
17 بمية splash .45|17 وملح، clink .45|17 وده splash .45|17 تتحرك creak .35|17 وتطلع. pop .6|18 واغسل wipe .5|18 ونضّف pop .5|18 واشرب splash .4|19 واوعى boom .35|19 بدبوس whoosh .4|19 ملقاط clink .5|19 ضفرك، beep .55|19 تجرحها zap .4|19 وتنزف. drip .5
20 كبيرة thud .45|20 دكتور whoosh .4|20 يشيلها pop .55|20 العيادة. chime .45|21 وشيل pop .4|21 آخر bell .45|21 أول tick .5|22 نزيف، thud .5|22 لوزة thud .5|22 وجع thud .5|22 اكشف notify .5
23 البيضا pop .4|23 مش chime .45|23 عرفت whoosh .4|23 الريحة steam .4|23 منين. bell .4"""
out = []
for c in C.replace('\n', '|').split('|'):
    n, w, f, g = c.split(); l = L[int(n)]; i = next(i for i, x in enumerate(l['text'].split()) if x.startswith(w)); out.append({"line": int(n), "at": round(l['w'][i] - l['start'], 2), "fx": f, "gain": float(g)})
json.dump(out, open('sfx.json', 'w'), ensure_ascii=False); print(len(out))
