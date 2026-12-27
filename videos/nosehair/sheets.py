# صور المراجعة لكل جزء: python3 sheets.py -> build/rev/partN.png (بعد run.sh)
from PIL import Image, ImageDraw, ImageFont
import os, subprocess
from concurrent.futures import ThreadPoolExecutor
os.chdir(os.path.dirname(os.path.abspath(__file__))); S = [5, 4, 6, 4, 5, 1]; os.makedirs('build/rev', exist_ok=True)
AT = {0: [.06, .9], 1: [.4, .95], 9: [.4, .95], 11: [.45, .95], 19: [.45, .95], 21: [.6, .97]}
jobs = [(i, p) for i in range(sum(S)) for p in AT.get(i, [.94])]
def grab(j):
    i, p = j; subprocess.run(['node', 'stills.js', str(p), str(i), f'v{round(p*100)}'], check=True); return Image.open(f'build/stills/s{i:02d}_v{round(p*100)}.png').convert('RGB')
with ThreadPoolExecutor(4) as ex: F = list(zip(jobs, ex.map(grab, jobs)))
a = 0
for n, c in enumerate(S, 1):
    G = [(j, im) for j, im in F if a <= j[0] < a + c]; a += c; cols = 3 if len(G) > 4 else 2; rows = -(-len(G) // cols); w, h = 720, 1280
    sh = Image.new('RGB', (cols * (w + 20) + 20, rows * (h + 66) + 20), '#222'); d = ImageDraw.Draw(sh)
    for q, (j, im) in enumerate(G): x = 20 + q % cols * (w + 20); y = 20 + q // cols * (h + 66); sh.paste(im, (x, y)); d.text((x + w // 2 - 20, y + h + 8), str(j[0]), fill='white', font=ImageFont.load_default(42))
    sh.save(f'build/rev/part{n}.png')
