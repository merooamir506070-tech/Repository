# شيتات مراجعة لكل جزء، وعلى كل صورة رقم المشهد (العد من 1)
import glob, subprocess, os
from PIL import Image, ImageDraw, ImageFont
F = sorted(glob.glob("build/snap/*.png")); N = [1, 1, 2, 2, 3, 4, 5, 6, 6, 7, 8, 9, 9, 10, 10, 11, 12, 12, 13, 13, 14, 15, 16, 17, 18, 18, 19, 19, 20, 20, 21, 21, 21, 22, 23]
P = [(1,5),(6,10),(11,13),(14,18),(19,23)]; W, H = 720, 1280; assert len(F) == len(N)
ft = ImageFont.truetype(subprocess.run(["fc-match","-f","%{file}","sans:bold"],capture_output=True,text=True).stdout, 44)
for p, (a, b) in enumerate(P, 1):
    I = [(f, n) for f, n in zip(F, N) if a <= n <= b]; c = 3 if len(I) in (5, 6, 9) else 4; r = -(-len(I) // c)
    S = Image.new("RGB", (c * (W + 16) + 16, r * (H + 16) + 16), "#2a2622"); d = ImageDraw.Draw(S)
    for i, (f, n) in enumerate(I):
        x, y = 16 + i % c * (W + 16), 16 + i // c * (H + 16); S.paste(Image.open(f).convert("RGB").resize((W, H), Image.LANCZOS), (x, y))
        d.ellipse((x + 6, y + H - 84, x + 84, y + H - 6), fill="#c4532c", outline="#2a2622", width=4); d.text((x + 45, y + H - 46), str(n), font=ft, fill="white", anchor="mm")
    S.save(f"stills/part{p}.png")
