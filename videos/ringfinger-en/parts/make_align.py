# يحوّل نتيجة المطابقة (كلمة@وقت) لملف align.json: وقت كل كلمة في الترجمة جوه الجزء بتاعها
import sys,re,json
L=[l.strip() for l in open("script.txt") if l.strip()];out={}
for r in open(sys.argv[1]):
    m=re.match(r"(\d+) ([\d.]+) ([\d.]+) (.*@.*)",r)
    if not m: continue
    i=int(m[1]); ts=[float(x.rsplit("@",1)[1]) for x in m[4].split()]; ts[0]=float(m[2]); w=[];k=0
    for c in L[i].split(): w.append(ts[k]); k+=len(re.sub(r"[^a-z' ]"," ",c.lower().replace("-"," ")).split())
    assert k==len(ts),(i,k,len(ts)); out[i]={"s":float(m[2]),"e":float(m[3]),"w":w}
json.dump(out,open("parts/align.json","w")); print(len(out))
