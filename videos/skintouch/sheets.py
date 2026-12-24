# يجمع صور المشاهد (build/stills) في صورة لكل جزء تسجيل: build/parts_sheets/partN.png
from PIL import Image, ImageDraw, ImageFont
import os
D = os.path.dirname(os.path.abspath(__file__)) + '/build'; S = [5, 4, 4, 6, 4, 1]; i = 0
os.makedirs(D + '/parts_sheets', exist_ok=True)
for p, n in enumerate(S, 1):
    ims = [Image.open(f'{D}/stills/scene{j:02d}.png') for j in range(i, i + n)]
    w, h = ims[0].size; cols = min(n, 4); rows = (n + cols - 1) // cols
    sh = Image.new('RGB', (cols * w + (cols + 1) * 20, rows * (h + 60) + 20), '#222'); dr = ImageDraw.Draw(sh)
    for k, im in enumerate(ims):
        x = 20 + (k % cols) * (w + 20); y = 20 + (k // cols) * (h + 60)
        sh.paste(im, (x, y)); dr.text((x + w // 2 - 20, y + h + 10), f'{i + k}', fill='white', font=ImageFont.load_default(36))
    sh.save(f'{D}/parts_sheets/part{p}.png'); i += n
