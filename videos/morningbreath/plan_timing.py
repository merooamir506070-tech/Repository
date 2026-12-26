"""Estimated timing until the user's voice arrives (then: video.py timing)."""
import json,os
d=os.path.dirname(os.path.abspath(__file__)); t=.2; T=[]
for i,l in enumerate(x.strip() for x in open(d+'/script.txt') if x.strip()):
    n=len(l.split())/2.95; ws=l.split(); tot=sum(len(w)+2 for w in ws); W=[]; a=0
    for w in ws: W.append(round(t+n*a/tot,2)); a+=len(w)+2
    T.append(dict(w=W,i=i,start=round(t,2),end=round(t+n,2),text=l)); t+=n+.22
open(d+'/build/timing.js','w').write('window.TIMING = '+json.dumps(dict(duration=round(t,2),lines=T))+';\n'); print(round(t,2),'s')
