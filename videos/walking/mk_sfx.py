# المؤثرات متوقتة على كلمات الصوت: python3 mk_sfx.py -> sfx.json (بعد run.sh)
import json, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
L = json.loads(open('build/timing.js').read().split('=', 1)[1].strip().rstrip(';'))['lines']
C = """0 من zap .45|0 مكانها fizz .3|0 سبعة؟ pop .5|1 الجملة pop .35|1 بتخاف drip .4|1 تلمس tick .35|2 ونلاقي fizz .35|2 كتير؟ pop .5|3 ننزل wipe .4|3 جلد wind .3|4 كيس hum .25|4 البصيلة. pop .5|5 بتطلّع creak .25|5 واحدة chime .4|6 مكان thud .35|6 سبعة. beep .4|7 خلايا wipe .3|7 تلوّن pop .5|8 بتحط fizz .4|8 الميلانين، pop .45|8 شعرك chime .4
9 السن، tick .45|9 بتقل drop .35|9 وبتبطّل drop .4|10 تطلع wipe .3|10 غير pop .4|10 بيضا. chime .4|11 بتشيل zap .45|11 البصيلة pop .5|12 فترة tick .4|12 بتطلّع creak .25|12 بيضا chime .35|13 جنبها pop .4|13 بيحس pop .4|13 بصيلة chime .35
14 أمال pop .4|14 منين؟ pop .5|15 بيزيد tick .4|15 سواء pop .45|16 بتدوّر wipe .35|16 فبتشوف fizz .3|16 مكنتش pop .45|17 النتف beep .45|18 المتكرر zap .35|18 يلهب steam .35|18 تنمو creak .3|18 لجوه pop .45|19 تتلف، drop .45|19 متطلعش beep .35|19 خالص. thud .4
20 بالمقص clink .5|20 عند pop .4|20 أو wipe .35|20 اصبغها. pop .45|21 دراسة pop .4|21 ألفين pop .45|21 رجع chime .45|21 لوحده! fizz .3|22 راجل waves .3|22 خمسة pop .45|22 رجعوا chime .4|22 إجازة pop .45|23 يعني waves .25|23 مش whoosh .35|23 يمكن pop .5|23 إجازة! chime .45|24 لايك pop .5|24 وتابعنا chime .4"""
FX = set(os.environ.get('FX', '').split()); out = []
for c in C.replace('\n', '|').split('|'):
    n, w, f, g = c.split(); l = L[int(n)]; W = l['text'].split(); i = next((i for i, x in enumerate(W) if x == w), None)
    if i is None: print('مش موجودة', n, w, '<-', l['text']); continue
    if FX and f not in FX: print('مؤثر ناقص', f)
    out.append({"line": int(n), "at": round(l['w'][i] - l['start'], 2), "fx": f, "gain": float(g)})
json.dump(out, open('sfx.json', 'w'), ensure_ascii=False); print(len(out))
