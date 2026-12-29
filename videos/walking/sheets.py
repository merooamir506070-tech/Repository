# صور المراجعة لكل جزء: python3 sheets.py -> build/rev/partN.png (بعد run.sh)
from PIL import Image, ImageDraw, ImageFont
import os, subprocess
os.chdir(os.path.dirname(os.path.abspath(__file__))); S = [3, 5, 6, 3, 6, 1]; os.makedirs('build/rev', exist_ok=True)
AT = {0: [.35, .95], 2: [.95], 4: [.4, .95], 5: [.4, .95], 7: [.35, .95], 8: [.2, .95], 14: [.4, .95], 20: [.45, .95], 22: [.25, .95]}
jobs = [(i, p) for i in range(sum(S)) for p in AT.get(i, [.94])]
subprocess.run(['node', 'grab.js'] + [f'{i}:{p}' for i, p in jobs], check=True)
F = [(j, Image.open(f'build/stills/s{j[0]:02d}_v{round(j[1]*100)}.png').convert('RGB')) for j in jobs]
a = 0
for n, c in enumerate(S, 1):
    G = [(j, im) for j, im in F if a <= j[0] < a + c]; a += c; cols = 3 if len(G) > 4 else 2; rows = -(-len(G) // cols); w, h = 720, 1280
    sh = Image.new('RGB', (cols * (w + 20) + 20, rows * (h + 66) + 20), '#222'); d = ImageDraw.Draw(sh)
    for q, (j, im) in enumerate(G): x = 20 + q % cols * (w + 20); y = 20 + q // cols * (h + 66); sh.paste(im, (x, y)); d.text((x + w // 2 - 20, y + h + 8), str(j[0]), fill='white', font=ImageFont.load_default(42))
    sh.save(f'build/rev/part{n}.png')
