# المؤثرات متوقتة على كلمات الصوت: python3 mk_sfx.py -> sfx.json
import json, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
L = json.loads(open('build/timing.js').read().split('=', 1)[1].strip().rstrip(';'))['lines']
C = """0 sleep wipe .3|0 because wipe .3|0 saying pop .45|1 far pop .45|1 wrapped pop .45|1 does ping .3|1 matter? ping .35|2 scares notify .3|2 back wipe .35|3 It thud .35|3 fight. boom .35|4 a tick .35|4 thousand tick .35|4 most pop .45|4 position chime .4|5 Forty-two wipe .35|5 percent pop .4|6 touching, chime .4|6 closeness pop .4|6 own wipe .3|7 big wipe .3|7 gap pop .4|7 middle pop .45|8 inch pop .4|8 happy drop .4|8 eighty-six chime .35|9 more wipe .3|9 thirty tick .4|9 dropped drop .45|9 sixty-six. thud .35|10 wasn't thud .4|10 touch. chime .45|11 Ninety-four drop .35|11 touched pop .4|11 compared whoosh .3|11 sixty-eight drop .35|12 all beep .3|12 hand pop .45|12 foot pop .45|12 still chime .35|13 spooning, pop .4|13 face pop .4|13 all pop .4|14 a tick .35|14 couples, pop .4|14 closer wipe .3|14 less chime .35|15 sharing wipe .3|15 sleep. chime .3|16 lab beep .25|16 ten pop .45|16 stages beep .25|16 lined chime .4|17 careful: notify .35|17 love, thud .4|17 trouble. thud .4|18 it's wind .35|18 snores, creak .35|18 back zap .3|19 inches, thud .4|19 what pop .4|19 talk pop .45|19 it. chime .3|20 reach wipe .3|20 hold chime .45"""
out = []
for c in C.split('|'):
    n, w, f, g = c.split(); l = L[int(n)]; i = next(i for i, x in enumerate(l['text'].split()) if x.startswith(w)); out.append({"line": int(n), "at": round(l['w'][i] - l['start'], 2), "fx": f, "gain": float(g)})
json.dump(out, open('sfx.json', 'w')); print(len(out))
