# محاذاة كل كلمة بالصوت (pocketsphinx بقاموس عربي تقريبي) -> parts/words.json
import re, json, os, subprocess
from pocketsphinx import Decoder
D=os.path.dirname(os.path.abspath(__file__)); L=[l.strip() for l in open(D+'/../script.txt',encoding='utf-8') if l.strip()]
S=[6,7,7,5,4,1]
M=dict(ب='B',ت='T',ث='S',ج='G',ح='HH',خ='K',د='D',ذ='Z',ر='R',ز='Z',س='S',ش='SH',ص='S',ض='D',ط='T',ظ='Z',ع='AA',غ='G',ف='F',ك='K',ل='L',م='M',ن='N',ه='HH')
M['ق']=None; V='اأإآوييىةؤئء'
def ph(w,q):
    w=re.sub('[^ء-ي]','',w); o=[]; n=len(w)
    for i,c in enumerate(w):
        a={'ا':'AA','أ':'AE','إ':'IH','آ':'AA','ى':'AE','ة':'AH'}.get(c)
        if c=='و': a='W' if i==0 or (i+1<n and w[i+1] in 'اةي') else 'UW'
        if c=='ي': a='Y' if i==0 or (i+1<n and w[i+1] in 'اةو') else 'IY'
        if c in 'ؤئء': a=None
        if c=='ق': a=q
        a=a or M.get(c)
        if not a: continue
        VS=('AA','AE','IH','AH','UW','IY','EH')
        if o and o[-1] not in VS and a not in VS and i%2==0: o.append('EH' if i<3 else 'IH')
        if o and o[-1]==a: continue
        o.append(a)
    return ' '.join(o or ['AH'])
out=[]; li=0
for p,n in enumerate(S,1):
    raw=subprocess.run(['ffmpeg','-v','error','-i',f'{D}/p{p}.wav','-ac','1','-ar','16000','-f','s16le','-'],capture_output=True).stdout
    ws=[w for l in L[li:li+n] for w in l.split()]; T=[]
    for beam in (1e-80,1e-120,1e-200):   # بناخد أكمل محاذاة
        d=Decoder(lm=None,beam=beam,wbeam=1e-60 if beam==1e-80 else beam,pbeam=beam,loglevel='FATAL'); ids=[]
        for i,w in enumerate(ws):
            k=f'w{i}'; d.add_word(k,ph(w,'AH'),False); d.add_word(k+'(2)',ph(w,'K'),False); ids.append(k)
        d.set_align_text(' '.join(ids)); d.start_utt(); d.process_raw(raw,full_utt=True); d.end_utt()
        T2=[[g.start_frame/100,(g.end_frame+1)/100] for g in (d.seg() or []) if g.word.startswith('w')]
        if len(T2)>len(T): T=T2
    if len(T)<len(ws): print('ناقص في آخر الجزء',p,len(T),len(ws))
    i=0
    for l in L[li:li+n]:
        W=l.split(); out.append([p,T[i:i+len(W)]]); print(p,li,' '.join(f'{w}[{a:.2f}-{b:.2f}]' for w,(a,b) in zip(W,T[i:i+len(W)]))); i+=len(W); li+=1
json.dump(out,open(D+'/words.json','w'))
