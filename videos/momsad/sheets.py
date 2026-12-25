# صور المراجعة: python3 sheets.py  -> build/rev/*.png
from PIL import Image, ImageDraw, ImageFont
import os, subprocess
from concurrent.futures import ThreadPoolExecutor
os.chdir(os.path.dirname(os.path.abspath(__file__))); S = [5, 5, 3, 4, 6]
EARLY = {0: .3, 3: .4, 5: .3, 10: .25, 11: .5, 15: .3, 17: .45, 18: .3, 20: .15, 21: .2}
jobs = [(i, .93) for i in range(23)] + list(EARLY.items())
subprocess.run(['node', 'stills.js', ','.join(f'{i}:{p}' for i, p in jobs)], check=True)
F = {(i, p): Image.open(f'build/stills/s{i:02d}_{round(p*100)}.png').copy() for i, p in jobs}
os.makedirs('build/rev', exist_ok=True); i = 0
for p, n in enumerate(S, 1):
    ks = sorted(k for k in F if i <= k[0] < i + n); i += n; cols = min(len(ks), 4); w, h = 720, 1280; rows = -(-len(ks) // cols)
    sh = Image.new('RGB', (cols * (w + 20) + 20, rows * (h + 60) + 20), '#222'); dr = ImageDraw.Draw(sh)
    for q, k in enumerate(ks):
        x = 20 + q % cols * (w + 20); y = 20 + q // cols * (h + 60); sh.paste(F[k], (x, y)); dr.text((x + w // 2 - 20, y + h + 8), str(k[0]), fill='white', font=ImageFont.load_default(38))
    sh.save(f'build/rev/part{p}.png'); sh.resize((sh.width // 2, sh.height // 2)).save(f'build/rev/small{p}.png')
