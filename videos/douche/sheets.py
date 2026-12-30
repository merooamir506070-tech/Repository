# صور المراجعة: python3 sheets.py [أجزاء] -> build/rev/*.png
from PIL import Image, ImageDraw, ImageFont
import os, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
os.chdir(os.path.dirname(os.path.abspath(__file__))); S = [3, 6, 5, 5, 5, 1]; want = [int(a) for a in sys.argv[1:]] or range(1, 7)
EARLY = [(0, .55), (3, .12), (5, .3), (9, .45), (11, .4), (13, .35), (14, .3), (16, .15), (16, .42), (17, .25), (18, .3), (20, .3), (20, .62), (21, .25), (22, .1), (23, .3)]
def grab(j):
    i, p = j; subprocess.run(['node', 'stills.js', str(p), str(i), str(round(p * 100))], check=True); return (i, p), Image.open(f'build/stills/s{i:02d}_{round(p*100)}.png').copy()
os.makedirs('build/rev', exist_ok=True); i = 0
for p, n in enumerate(S, 1):
    jobs = sorted([(k, .95) for k in range(i, i + n)] + [(k, v) for k, v in EARLY if i <= k < i + n]); i += n
    if p not in want: continue
    with ThreadPoolExecutor(4) as ex: F = list(ex.map(grab, jobs))
    cols = min(len(F), 4) if len(F) != 5 and len(F) != 6 else 3; w, h = 720, 1280; rows = -(-len(F) // cols)
    sh = Image.new('RGB', (cols * (w + 20) + 20, rows * (h + 60) + 20), '#222'); dr = ImageDraw.Draw(sh)
    for q, (k, im) in enumerate(F):
        x = 20 + q % cols * (w + 20); y = 20 + q // cols * (h + 60); sh.paste(im, (x, y)); dr.text((x + w // 2 - 20, y + h + 8), str(k[0]), fill='white', font=ImageFont.load_default(38))
    sh.save(f'build/rev/part{p}.png'); sh.resize((sh.width // 2, sh.height // 2)).save(f'build/rev/small{p}.png')
