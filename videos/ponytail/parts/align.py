# يحدد حدود الجمل من السكتات + طول الكلام (DP) ويكتب parts/seg.json
import wave, json, os, re, numpy as np
D=os.path.dirname(os.path.abspath(__file__)); L=[l.strip() for l in open(D+'/../script.txt',encoding='utf-8') if l.strip()]
S=[4,5,5,5,4]; li=0; OUT=[]
VOW=set('اويىآ')
def wt(w):
    w=re.sub('[^ء-ي\u0651]','',w); return sum(1.35 if c in VOW else 1.0 for c in w)+.6
for p,n in enumerate(S,1):
    w=wave.open(f'{D}/p{p}.wav'); sr=w.getframerate(); x=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768.
    h=sr//100; m=len(x)//h; db=20*np.log10(np.sqrt((x[:m*h].reshape(m,h)**2).mean(1))+1e-6); thr=np.percentile(db,90)-27
    q=db<thr; gaps=[];i=0
    while i<m:
        if q[i]:
            j=i
            while j<m and q[j]: j+=1
            if j-i>=4: gaps.append((i/100,j/100))
            i=j
        else: i+=1
    st=gaps[0][1] if gaps and gaps[0][0]<.03 else 0; en=gaps[-1][0] if gaps and gaps[-1][1]>m/100-.05 else m/100
    G=[g for g in gaps if g[0]>st and g[1]<en]
    def voiced(t): return t-st-sum(max(0,min(t,b)-a) for a,b in G if a<t)
    TV=voiced(en); lines=L[li:li+n]; br=[]; acc=0; tot=sum(wt(a) for l in lines for a in l.split())
    for k,l in enumerate(lines):
        W=l.split()
        for i,a in enumerate(W):
            acc+=wt(a); e=i==len(W)-1
            if e and k==n-1: continue
            if e or a.endswith('،'): br.append((acc/tot*TV,k,i+1,e))
    K=len(G); dp=[[1e9]*(K) for _ in br]; bk=[[None]*K for _ in br]
    for b,(ex,k,i,e) in enumerate(br):
        best=(1e9,None) if b else (0,None)
        for g,(a,c) in enumerate(G):
            if b and g: best=min(best,(dp[b-1][g-1],g-1),key=lambda z:z[0])
            pv=br[b-1][0] if b else 0
            # تكلفة: بُعد الطول المتوقع بين كل فاصلين + قصر السكتة
            cand=[(dp[b-1][z]+abs((voiced(a)-voiced(G[z][0]))-(ex-pv))*1.6,z) for z in range(g)] if b else [(abs(voiced(a)-ex)*1.6,None)]
            if cand:
                c0=min(cand,key=lambda z:z[0]); dp[b][g]=c0[0]+abs(voiced(a)-ex)*.6-min(c-a,.45)*(6 if e else 4); bk[b][g]=c0[1]
    g=int(np.argmin(dp[-1])); ch=[]
    for b in range(len(br)-1,-1,-1): ch.append(g); g=bk[b][g]
    ch=ch[::-1]; seg=[[] for _ in range(n)]; s0=st; w0=0; k0=0
    print('part',p,'gaps',[(a,round(c-a,2)) for a,c in G if c-a>.07])
    for (ex,k,i,e),g in zip(br,ch):
        a,c=G[g]; seg[k].append([w0,round(s0,2),round(a,2)]); s0=c; w0=0 if e else i
        print('  ',lines[k].split()[i-1],a,'exp',round(ex,2),'got',round(voiced(a),2),'gap',round(c-a,2))
    seg[n-1].append([w0,round(s0,2),round(en,2)]); OUT.append(seg); li+=n
json.dump(OUT,open(D+'/seg.json','w'))
