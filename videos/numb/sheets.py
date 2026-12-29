# صور المراجعة لكل جزء: python3 sheets.py -> build/rev/partN.png (بعد run.sh)
from PIL import Image, ImageDraw, ImageFont
import os, subprocess
os.chdir(os.path.dirname(os.path.abspath(__file__))); S = [6, 6, 4, 3, 4]; os.makedirs('build/rev', exist_ok=True)
AT = {0:[.1,.5,.97],1:[.4,.95],4:[.95],6:[.4,.95],12:[.2,.95],13:[.5,.95],14:[.5,.95],16:[.35,.95],17:[.3,.95],19:[.25,.45,.97],20:[.35,.6,.75,.97],21:[.5,.95],22:[.5,.97]}
jobs = [(i, p) for i in range(sum(S)) for p in AT.get(i, [.94])]
subprocess.run(['node', 'grab.js'] + [f'{i}:{p}' for i, p in jobs], check=True)
F = [(j, Image.open(f'build/stills/s{j[0]:02d}_v{round(j[1]*100)}.png').convert('RGB')) for j in jobs]
a = 0
for n, c in enumerate(S, 1):
    G = [(j, im) for j, im in F if a <= j[0] < a + c]; a += c; cols = 3 if len(G) > 4 else 2; rows = -(-len(G) // cols); w, h = 720, 1280
    sh = Image.new('RGB', (cols * (w + 20) + 20, rows * (h + 66) + 20), '#222'); d = ImageDraw.Draw(sh)
    for q, (j, im) in enumerate(G): x = 20 + q % cols * (w + 20); y = 20 + q // cols * (h + 66); sh.paste(im, (x, y)); d.text((x + w // 2 - 20, y + h + 8), str(j[0]), fill='white', font=ImageFont.load_default(42))
    sh.save(f'build/rev/part{n}.png')
