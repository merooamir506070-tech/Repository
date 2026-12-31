# المؤثرات متوقتة على كلمات الصوت: python3 mk_sfx.py -> sfx.json
import json, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
L = json.loads(open('build/timing.js').read().split('=', 1)[1].strip().rstrip(';'))['lines']
C = """0 enter wind .3|0 while wipe .3|0 fast? pop .4|1 exact pop .45|1 where ping .35|2 where pop .4|2 spread pop .4|2 last pop .4|3 The spray .6|3 alcohol fizz .4|3 scented chime .35|4 body thud .4|4 heat hum .3|5 heats sizzle .3|5 rise wind .3|6 warm wind .3|6 carries wipe .3|7 neck ping .45|7 best chime .4|8 warmer sizzle .3|8 faster wipe .35|9 spread pop .4|9 around chime .35|9 one beep .45|10 spray spray .45|10 neck pop .35|10 chest spray .4|10 slowly. chime .3|11 wrists pop .45|11 inner pop .45|11 movement wipe .35|12 swing whoosh .35|12 stir wind .35|13 rub wipe .35|13 together beep .5|14 crush beep .4|14 warms sizzle .35|14 first pop .4|15 Moisturize squeeze .4|15 unscented pop .4|16 Dry creak .35|16 Moisturized drop .45|17 Spray spray .55|17 six tick .5|17 inches pop .45|18 spray spray .5|18 hidden ping .4|18 stain. pop .4|19 smelling pop .4|19 add beep .45|19 used wipe .3|19 people chime .35|20 air wind .4|20 trail pop .4|21 "sillage" pop .45|21 wake waves .4|22 It's wind .35|22 follows chime .4"""
out = []
for c in C.split('|'):
    n, w, f, g = c.split(); l = L[int(n)]; i = next(i for i, x in enumerate(l['text'].split()) if x.startswith(w)); out.append({"line": int(n), "at": round(l['w'][i] - l['start'], 2), "fx": f, "gain": float(g)})
json.dump(out, open('sfx.json', 'w')); print(len(out))
