# writes config.json keywords + sfx.json, both placed on the exact spoken words (run after parts/align.py)
import json, os, re
D = os.path.dirname(os.path.abspath(__file__)); T = json.loads(open(D + "/build/timing.js").read().split("=", 1)[1].rstrip().rstrip(";"))["lines"]
n = lambda w: re.sub(r"[^a-z\-']", "", w.lower())
def at(i, w):
    for k, x in enumerate(T[i]["text"].split()):
        if n(x) == w: return round(T[i]["words"][k][0] - T[i]["start"], 2)
    raise SystemExit(f"no {w} in {i}")
KW = {0:"collapses tongue",1:"stop! life",2:"nobody swallow",3:"anchored floor jaw",4:"happening",5:"loose tongue",6:"block airway",7:"fingers spoon wallet",8:"bitten teeth deeper",9:"tap shout",10:"emergency speaker",11:"tilt lift chin",12:"look listen feel ten",13:"side back",14:"tongue drain",15:"gasping heart stopped",16:"cpr hard fast",17:"defibrillator",18:"seizure cushion time",19:"breathing five minutes",20:"athletes collapsed",21:"eighty-four percent tongue",22:"christian eriksen's heart",23:"shock back playing"}
kw = {}
for i, s in KW.items():
    want = [x.strip("!") for x in s.split()]; kw[str(i)] = {w: "o" for w in T[i]["text"].split() if n(w) in want}
json.dump({"style": "custom", "title": "", "sub": "", "brand": "", "music": True, "keywords": kw}, open(D + "/config.json", "w"), ensure_ascii=False, indent=1)
S = [(0,"collapses","whoosh",.4,0),(0,"collapses","thud",.6,.6),(0,"what","ping",.4,0),(1,"reach","wipe",.4,.2),(1,"stop","clank",.6,0),(1,"cost","thud",.4,0),(2,"truth","pop",.4,0),(2,"nobody","creak",.35,.1),(2,"actually","pop",.4,0),
(3,"floor","ping",.4,0),(3,"jaw","ping",.45,0),(4,"happening","wipe",.4,-.3),(5,"loose","thud",.45,.1),(5,"includes","pop",.4,0),(6,"slide","wipe",.4,.1),(6,"block","thud",.6,0),(7,"fingers","zap",.35,.35),(7,"spoon","zap",.35,.2),(7,"wallet","zap",.35,.12),
(8,"bitten","clank",.45,0),(8,"teeth","clink",.6,0),(8,"push","wipe",.4,0),(9,"tap","thud",.35,.05),(9,"tap","thud",.35,.45),(9,"shout","pop",.5,0),(10,"call","notify",.4,0),(10,"speaker","beep",.45,0),
(11,"tilt","creak",.35,.1),(11,"lift","wipe",.35,0),(11,"tongue","wind",.4,0),(11,"moves","chime",.45,0),(12,"look","pop",.35,0),(12,"listen","pop",.35,0),(12,"feel","pop",.35,0),(12,"ten","tick",.5,-.2),(12,"ten","tick",.5,.1),(12,"ten","tick",.5,.4),
(13,"normally","chime",.4,0),(13,"roll","whoosh",.5,0),(13,"side","pop",.4,0),(14,"back","chime",.35,0),(14,"vomit","drip",.45,.2),(14,"drain","drip",.45,.2),(15,"gasping","wind",.35,0),(15,"tongue","zap",.4,0),(15,"heart","thud",.5,0),(15,"stopped","beep",.5,0),
(16,"push","thud",.4,0),(16,"push","thud",.4,.53),(16,"push","thud",.4,1.05),(16,"push","thud",.4,1.58),(16,"push","thud",.4,2.1),(16,"push","thud",.4,2.63),(17,"send","whoosh",.4,0),(17,"it","notify",.45,0),(17,"what","beep",.45,0),
(18,"seizure","zap",.35,-.3),(18,"hold","zap",.35,0),(18,"cushion","whoosh",.35,0),(18,"time","tick",.5,0),(18,"time","tick",.5,.35),(19,"stops","wipe",.3,0),(19,"lasts","tick",.5,0),(19,"lasts","tick",.5,.3),(19,"five","bell",.45,0),
(20,"studied","tick",.4,0),(20,"collapsed","thud",.35,0),(21,"eighty-four","tick",.4,0),(21,"percent","chime",.5,.3),(21,"tongue","pop",.4,0),(21,"cpr","pop",.4,0),(22,"christian","pop",.4,0),(22,"stopped","thud",.55,.6),(22,"stopped","beep",.4,0),
(23,"cpr","thud",.4,0),(23,"cpr","thud",.4,.5),(23,"shock","zap",.7,0),(23,"brought","beep",.4,0),(23,"playing","chime",.5,0)]
json.dump([{"line": i, "at": max(0, round(at(i, w) + dt, 2)), "fx": x, "gain": g} for i, w, x, g, dt in S], open(D + "/sfx.json", "w"), indent=0)
