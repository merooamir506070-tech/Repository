# صور المراجعة لكل جزء: python3 sheets.py -> build/rev/partN.png (بعد run.sh)
from PIL import Image, ImageDraw, ImageFont
import os, subprocess
from concurrent.futures import ThreadPoolExecutor
os.chdir(os.path.dirname(os.path.abspath(__file__))); S = [4, 5, 6, 5, 4]; os.makedirs('build/rev', exist_ok=True)
AT = {0: [.25, .85], 1: [.45, .97], 2: [.9], 5: [.55, .97], 8: [.25, .97], 10: [.4, .97], 12: [.25, .97], 14: [.5, .97], 15: [.9], 18: [.5, .97], 19: [.2, .97], 20: [.12, .97], 21: [.55, .97], 22: [.3, .8, .97], 23: [.12, .5, .97]}
jobs = [(i, p) for i in range(sum(S)) for p in AT.get(i, [.97])]
def grab(j):
    i, p = j; subprocess.run(['node', 'stills.js', str(p), str(i), f'v{round(p*100)}'], check=True); return Image.open(f'build/stills/s{i:02d}_v{round(p*100)}.png').convert('RGB')
with ThreadPoolExecutor(4) as ex: F = list(zip(jobs, ex.map(grab, jobs)))
a = 0
for n, c in enumerate(S, 1):
    G = [(j, im) for j, im in F if a <= j[0] < a + c]; a += c; cols = 4 if len(G) > 6 else 3 if len(G) > 4 else 2; rows = -(-len(G) // cols); w, h = 720, 1280
    sh = Image.new('RGB', (cols * (w + 20) + 20, rows * (h + 66) + 20), '#222'); d = ImageDraw.Draw(sh)
    for q, (j, im) in enumerate(G): x = 20 + q % cols * (w + 20); y = 20 + q // cols * (h + 66); sh.paste(im, (x, y)); d.text((x + w // 2 - 20, y + h + 8), str(j[0]), fill='white', font=ImageFont.load_default(42))
    sh.save(f'build/rev/part{n}.png')
