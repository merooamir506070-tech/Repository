# يقطع build/video.mp4 لكليب لكل سطر (من أول السطر لأول السطر اللي بعده) في build/clips/
import json, os, subprocess
D = os.path.dirname(os.path.abspath(__file__)) + "/.."
T = json.loads(open(D + "/build/timing.js", encoding="utf-8").read().split("=", 1)[1].rstrip().rstrip(";"))
L = T["lines"]; SIZES = [4, 5, 5, 5, 4]; os.makedirs(D + "/build/clips", exist_ok=True)
jobs = []
part = [p for p, n in enumerate(SIZES, 1) for _ in range(n)]
for i, l in enumerate(L):
    a = 0 if i == 0 else l["start"] - 0.15
    b = (L[i + 1]["start"] - 0.15) if i + 1 < len(L) else T["duration"] + 1.5
    out = f"{D}/build/clips/p{part[i]}_scene{i:02d}.mp4"
    jobs.append(["ffmpeg", "-v", "error", "-y", "-ss", f"{a:.2f}", "-i", D + "/build/video.mp4", "-t", f"{b - a:.2f}", "-c:v", "libx264", "-crf", "20", "-preset", "veryfast", "-c:a", "aac", "-b:a", "160k", "-threads", "1", out])

from concurrent.futures import ThreadPoolExecutor
with ThreadPoolExecutor(4) as ex: list(ex.map(lambda c: subprocess.run(c, check=True), jobs))
print(len(jobs), 'clips')
