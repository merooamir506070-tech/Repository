# صور المراجعة لكل جزء تسجيل: build/parts_sheets/partN.png (المشهد اللي فيه لقطتين بيظهر مرتين)
from PIL import Image, ImageDraw, ImageFont
import os, subprocess
os.chdir(os.path.dirname(os.path.abspath(__file__))); S = [5, 4, 5, 4, 5, 1]; TWO = {0: .4, 3: .3, 4: .2, 16: .5, 17: .3, 19: .25, 20: .4, 21: .25, 22: .3}
subprocess.run(['node', 'stills.js', '0.93'], check=True); F = {(i, 1): Image.open(f'build/stills/scene{i:02d}.png').copy() for i in range(24)}
for i, p in TWO.items(): subprocess.run(['node', 'stills.js', str(p), str(i)], check=True); F[(i, 0)] = Image.open(f'build/stills/scene{i:02d}.png').copy()
os.makedirs('build/parts_sheets', exist_ok=True); i = 0
for p, n in enumerate(S, 1):
    ks = sorted(k for k in F if i <= k[0] < i + n); i += n; cols = min(len(ks), 4); w, h = 720, 1280; rows = -(-len(ks) // cols)
    sh = Image.new('RGB', (cols * w + (cols + 1) * 20, rows * (h + 60) + 20), '#222'); dr = ImageDraw.Draw(sh)
    for q, k in enumerate(ks):
        x = 20 + q % cols * (w + 20); y = 20 + q // cols * (h + 60); sh.paste(F[k], (x, y)); dr.text((x + w // 2 - 20, y + h + 8), str(k[0]), fill='white', font=ImageFont.load_default(38))
    sh.save(f'build/parts_sheets/part{p}.png')
