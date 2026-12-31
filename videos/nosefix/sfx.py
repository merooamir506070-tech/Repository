# مؤثرات مربوطة بوقت الكلمات → sfx.json
import json
T=json.loads(open('build/timing.js').read().split('=',1)[1].strip().rstrip(';'))['lines'];o=[]
def c(i,k,fx,g,d=0): o.append({"line":i,"at":round(T[i]["w"][k]-T[i]["start"]+d,2),"fx":fx,"gain":g})
for i,k in [(0,2),(2,3),(4,3),(6,2),(8,3),(10,4),(12,2)]: c(i,k,"pop",.5)
for i in (1,3,5,7,9,11,13): c(i,0,"tick",.45)
for i,k in [(1,2),(3,2),(5,6),(7,4),(11,3),(13,3)]: c(i,k,"thud",.45)
c(9,2,"zap",.25)
for i,k in [(1,5),(3,4),(5,7),(7,5),(9,4)]: c(i,k,"wipe",.35)
for i,k,d in [(1,5,.4),(3,4,.35),(5,7,.25),(7,5,.35),(9,4,.3),(11,9,.4),(13,8,.2),(14,8,.75)]: c(i,k,"chime",.35,d)
c(11,5,"whoosh",.4); c(11,9,"servo",.3); c(13,4,"whoosh",.35); c(14,7,"ping",.35); c(14,8,"pop",.5,.3); c(14,8,"pop",.5,.75)
json.dump(o,open('sfx.json','w'))
