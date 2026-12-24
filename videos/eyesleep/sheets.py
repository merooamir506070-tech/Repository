# صور المراجعة: python3 sheets.py  -> build/rev/*.png
from PIL import Image, ImageDraw, ImageFont
import os, subprocess
from concurrent.futures import ThreadPoolExecutor
os.chdir(os.path.dirname(os.path.abspath(__file__))); S = [5, 5, 5, 5, 3, 1]
EARLY = {0: .3, 3: .2, 5: .2, 10: .15, 7: .3, 12: .72, 13: .4, 14: .5, 15: .4, 16: .25, 17: .35, 19: .6, 21: .4, 22: .4}
def grab(j):
    i, p = j; subprocess.run(['node', 'stills.js', str(p), str(i), str(round(p * 100))], check=True); return (i, p), Image.open(f'build/stills/s{i:02d}_{round(p*100)}.png').copy()
jobs = [(i, .93) for i in range(24)] + list(EARLY.items())
with ThreadPoolExecutor(4) as ex: F = dict(ex.map(grab, jobs))
os.makedirs('build/rev', exist_ok=True); i = 0
for p, n in enumerate(S, 1):
    ks = sorted(k for k in F if i <= k[0] < i + n); i += n; cols = min(len(ks), 4); w, h = 720, 1280; rows = -(-len(ks) // cols)
    sh = Image.new('RGB', (cols * (w + 20) + 20, rows * (h + 60) + 20), '#222'); dr = ImageDraw.Draw(sh)
    for q, k in enumerate(ks):
        x = 20 + q % cols * (w + 20); y = 20 + q // cols * (h + 60); sh.paste(F[k], (x, y)); dr.text((x + w // 2 - 20, y + h + 8), str(k[0]), fill='white', font=ImageFont.load_default(38))
    sh.save(f'build/rev/part{p}.png'); sh.resize((sh.width // 2, sh.height // 2)).save(f'build/rev/small{p}.png')
