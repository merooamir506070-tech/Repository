# صور المراجعة: python3 sheets.py  -> build/rev/*.png
from PIL import Image, ImageDraw, ImageFont
import os, subprocess
from concurrent.futures import ThreadPoolExecutor
os.chdir(os.path.dirname(os.path.abspath(__file__))); S = [6, 6, 4, 6, 6, 1]
EARLY = {1: .5, 7: .32, 20: .35, 22: .5, 26: .7}
jobs = [(i, {0: .85, 12: .6, 17: .8, 19: .7, 23: .45, 25: .8}.get(i, .93)) for i in range(29)] + list(EARLY.items())
subprocess.run(['node', 'stills.js', ','.join(f'{i}:{p}' for i, p in jobs)], check=True)
F = {(i, p): Image.open(f'build/stills/s{i:02d}_{round(p*100)}.png').copy() for i, p in jobs}
os.makedirs('build/rev', exist_ok=True); i = 0
for p, n in enumerate(S, 1):
    ks = sorted(k for k in F if i <= k[0] < i + n); i += n; cols = min(len(ks), 4); w, h = 720, 1280; rows = -(-len(ks) // cols)
    sh = Image.new('RGB', (cols * (w + 20) + 20, rows * (h + 60) + 20), '#222'); dr = ImageDraw.Draw(sh)
    for q, k in enumerate(ks):
        x = 20 + q % cols * (w + 20); y = 20 + q // cols * (h + 60); sh.paste(F[k], (x, y)); dr.text((x + w // 2 - 20, y + h + 8), str(k[0] + 1), fill='white', font=ImageFont.load_default(38))
    sh.save(f'build/rev/part{p}.png'); sh.resize((sh.width // 2, sh.height // 2)).save(f'build/rev/small{p}.png')
