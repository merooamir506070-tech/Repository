# المؤثرات متوقتة على كلمات الصوت: python3 mk_sfx.py -> sfx.json (بعد run.sh)
import json, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
L = json.loads(open('build/timing.js').read().split('=', 1)[1].strip().rstrip(';'))['lines']
C = """0 جوه whoosh .4|0 لما thud .3|0 تتنمل؟ fizz .5|1 الدم creak .4|1 وقف، pop .4|1 لونها pop .45|1 طبيعي؟ beep .4|2 الدم pop .4|2 العصب. zap .45|3 كابل pop .45|3 ماشي wipe .4|3 صباعك. chime .4|4 آلاف spark .4|4 إحساس pop .45|4 حركة. pop .45|5 بتجري zap .4|5 بسرعة rev .4|5 مية pop .45
6 رجل wipe .35|6 بيتزنق thud .5|6 ركبتك. pop .35|7 نفس whoosh .35|7 الزنقة thud .45|7 إيدك. fizz .45|8 الضغط thud .5|8 بيقفل creak .4|8 الشعيرات pop .4|9 يقل، drop .45|9 تتقطع zap .45|10 حرّكي pop .45|10 والرسالة whoosh .4|10 ضعيفة drop .4|10 توصلش. beep .4|11 تقيلة، thud .55|11 مش pop .45
12 تغيّر wipe .4|12 الدم splash .35|12 يوصله. chime .45|13 متلخبط، spark .5|13 عشوائية zap .45|13 تلمسك. pop .35|14 اللخبطة pop .35|14 لشكشكة، fizz .4|14 ألف spark .45|14 دبوس tick .5|15 الشكشكة fizz .4|15 علامة chime .5|15 يشتغل. pop .35
16 إيه؟ pop .4|16 شيل wipe .45|16 وحرّك creak .3|16 بالراحة pop .4|16 يرجع. chime .45|17 تقومش beep .45|17 حاسة fizz .35|17 تقع. thud .55|18 العادي tick .45|18 دقايق. chime .45
19 بيتكرر tick .45|19 كتير tick .45|19 سبب tick .45|19 اكشف، pop .45|19 سكر pop .45|19 نقص pop .45|19 عصب pop .45|20 فجأة zap .45|20 ضعف drop .45|20 كلام pop .4|20 معووج، creak .4|20 اتصل beep .5|20 بالإسعاف notify .45|20 جلطة thud .5|21 ضهر thud .35|21 وصحيت whoosh .35|21 كف beep .4|22 السبت، pop .45|22 بتخف، chime .45|22 تاخد wipe .35|22 أسابيع! pop .5"""
FX = set(os.environ.get('FX', '').split()); out = []
for c in C.replace('\n', '|').split('|'):
    n, w, f, g = c.split(); l = L[int(n)]; W = l['text'].split(); i = next((i for i, x in enumerate(W) if x == w), None)
    if i is None: print('مش موجودة', n, w, '<-', l['text']); continue
    if FX and f not in FX: print('مؤثر ناقص', f)
    out.append({"line": int(n), "at": round(l['w'][i] - l['start'], 2), "fx": f, "gain": float(g)})
json.dump(out, open('sfx.json', 'w'), ensure_ascii=False); print(len(out))
