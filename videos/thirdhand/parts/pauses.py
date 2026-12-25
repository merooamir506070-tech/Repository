# السكتات الدقيقة (طاقة كل 10ms) لكل جزء
import wave,numpy as np,os
D=os.path.dirname(os.path.abspath(__file__))
for p in range(1,6):
    w=wave.open(f"{D}/p{p}.wav");sr=w.getframerate();x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)
    h=sr//100;r=np.sqrt((x[:len(x)//h*h].reshape(-1,h)**2).mean(1))+1;db=20*np.log10(r/np.percentile(r,95))
    db=np.convolve(db,np.ones(3)/3,'same');q=db<-26;out=[];i=0
    while i<len(q):
        if q[i]:
            j=i
            while j<len(q) and q[j]:j+=1
            if j-i>=11:out.append(f"{i/100:.2f}-{j/100:.2f}({(j-i)*10})")
            i=j
        else:i+=1
    print(p,f"{len(x)/sr:.2f}",' '.join(out))
