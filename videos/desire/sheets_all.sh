#!/bin/sh
# صور كل المشاهد مجمعة بالأجزاء (المشهد 0 بصورتين) في build/parts_sheets
cd "$(dirname "$0")"; node stills.js 0.28 0 && cp build/stills/scene00.png build/s0a.png
node stills.js 0.94 0,1,2,3,4,5,6,7,8,9,10 & node stills.js 0.94 11,12,13,14,15,16,17,18,19,20,21 & wait; python3 sheets.py
python3 - <<'P'
from PIL import Image,ImageDraw,ImageFont
D='build/';ims=[(Image.open(D+'s0a.png'),'0 (a)')]+[(Image.open(D+f'stills/scene{i:02d}.png'),'0 (b)' if i==0 else str(i)) for i in range(4)]
w,h=ims[0][0].size;o=Image.new('RGB',(5*w+120,h+80),'#222');d=ImageDraw.Draw(o)
for k,(m,t) in enumerate(ims):
    x=20+k*(w+20);o.paste(m,(x,20));d.text((x+w//2-30,h+28),t,fill='white',font=ImageFont.load_default(36))
o.save(D+'parts_sheets/part1.png')
a=[ims[0][0]]+[Image.open(D+f'stills/scene{i:02d}.png') for i in range(22)]
o=Image.new('RGB',(8*330,3*587))
for k,m in enumerate(a):o.paste(m.resize((330,587)),(330*(k%8),587*(k//8)))
o.save(D+'all.png')
P
