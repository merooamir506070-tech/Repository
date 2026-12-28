# يلزق أجزاء الصوت ويحسب توقيت الجمل والكلمات من السكتات → build/voice.wav, build/timing.js
import os,json,subprocess,re,wave
D=os.path.dirname(os.path.abspath(__file__));SR=48000;L=[l.strip() for l in open(D+'/script.txt',encoding='utf8') if l.strip()]
# لكل جزء: [بداية, نهاية] كل سطر (من السكتات الطويلة)
B={1:[(.05,4.12),(4.80,8.84),(9.23,12.42)],2:[(.05,3.0),(3.5,6.3),(6.63,9.04),(9.47,12.09)],3:[(.05,3.86),(4.29,8.31),(8.76,10.78),(11.09,13.75)],4:[(.05,1.17),(1.64,6.95),(7.40,10.03),(10.50,13.58),(14.01,18.1)],5:[(.05,3.05),(3.72,8.06),(8.58,12.24),(12.76,16.36)]}
fr=b'';t=0;T=[];n=0
for p in sorted(B):
    f=f'{D}/parts/p{p}.wav';x=subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(SR),'-f','s16le','-'],capture_output=True,check=True).stdout
    e=subprocess.run(['ffmpeg','-hide_banner','-i',f,'-af','silencedetect=noise=-35dB:d=0.14','-f','null','-'],capture_output=True,text=True).stderr
    P=list(zip(map(float,re.findall(r'silence_start: ([\d.]+)',e)),map(float,re.findall(r'silence_end: ([\d.]+)',e))))
    for a,b in B[p]:
        w=L[n].split();c=[len(re.sub('[^ء-ي]','',q))+1.2 for q in w];S=[q for q in P if q[0]>a+.15 and q[1]<b-.15];tot=(b-a)-sum(z-y for y,z in S)
        cum=[0]
        for q in c:cum.append(cum[-1]+q)
        an=[(0,a,a)];last=0  # كل سكتة بتتثبّت على أقرب حد كلمة، والفاصلة ليها الأولوية
        off=0
        for y,z in S:
            v=y-a-off;off+=z-y;best=min(range(last+1,len(w)),key=lambda k:abs(cum[k]/cum[-1]*tot-v)-(.45 if w[k-1][-1] in '،:' else 0),default=None)
            if best is None:break
            an.append((best,y,z));last=best
        an.append((len(w),b,b));W=[]
        for (i,_,s),(j,q,_) in zip(an,an[1:]):
            for k in range(i,j):W.append(round(t+s+(q-s)*(cum[k]-cum[i])/(cum[j]-cum[i]),2))
        T.append(dict(i=n,start=round(t+a,2),end=round(t+b,2),text=L[n],w=W));print(n,round(b-a,2),' | '.join(' '.join(w[i:j]) for (i,*_),(j,*_) in zip(an,an[1:])));n+=1
    g=b'\0\0'*int(.35*SR);fr+=x+g;t+=len(x)/2/SR+.35
fr+=b'\0\0'*int(.7*SR);t+=.7
os.makedirs(D+'/build',exist_ok=True)
with wave.open(D+'/build/voice.wav','wb') as o:o.setnchannels(1);o.setsampwidth(2);o.setframerate(SR);o.writeframes(fr)
open(D+'/build/timing.js','w').write('window.TIMING = '+json.dumps(dict(duration=round(t,2),lines=T),ensure_ascii=False)+';\n');print('total',round(t,2))
