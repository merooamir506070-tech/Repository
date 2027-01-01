# شيتات مراجعة لكل جزء، وعلى كل صورة رقم المشهد (العد من 1). الترتيب من shots.sh
import glob, subprocess, re
from PIL import Image, ImageDraw, ImageFont
F = sorted(glob.glob("build/snap/*.png")); N = [int(a) + 1 for a in re.findall(r" (\d+):[\d.]+", open("shots.sh").read())]
P = [(1,5),(6,9),(10,13),(14,18),(19,24)]; W, H = 540, 960; assert len(F) == len(N), (len(F), len(N))
ft = ImageFont.truetype(subprocess.run(["fc-match","-f","%{file}","sans:bold"],capture_output=True,text=True).stdout, 44)
for p, (a, b) in enumerate(P, 1):
    I = [(f, n) for f, n in zip(F, N) if a <= n <= b]; c = 3 if len(I) in (5, 6, 9) else 4; r = -(-len(I) // c)
    S = Image.new("RGB", (c * (W + 16) + 16, r * (H + 16) + 16), "#2a2622"); d = ImageDraw.Draw(S)
    for i, (f, n) in enumerate(I):
        x, y = 16 + i % c * (W + 16), 16 + i // c * (H + 16); S.paste(Image.open(f).convert("RGB").resize((W, H), Image.LANCZOS), (x, y))
        d.ellipse((x + 6, y + H - 84, x + 84, y + H - 6), fill="#c4532c", outline="#2a2622", width=4); d.text((x + 45, y + H - 46), str(n), font=ft, fill="white", anchor="mm")
    S.save(f"stills/part{p}.png")
