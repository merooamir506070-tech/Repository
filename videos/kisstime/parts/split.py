# يلزق أجزاء الصوت ويعمل build/timing.js: محاذاة كلمات السكريبت بتفريغ Whisper (parts/whisper.json)
import sys, os, json, re, difflib
D = os.path.dirname(os.path.abspath(__file__)) + "/.."
sys.path.insert(0, os.path.abspath(D + "/../../.claude/skills/eh-elhekaya-animation/engine"))
import video as V
S = [6, 4, 5, 5, 5]
lines = V.lines_of(D); SR = V.SR; os.makedirs(D + "/build", exist_ok=True); W = json.load(open(D + "/parts/whisper.json"))
N = lambda w: re.sub("[أإآ]", "ا", re.sub("[^ء-يA-Z0-9]", "", w)).replace("ة", "ه").replace("ى", "ي")
sim = lambda a, b: difflib.SequenceMatcher(None, a, b).ratio()
def align(ws, H):   # DP: كل كلمة سكريبت بتاخد من 0 لـ3 كلمات مسموعة، أو كلمتين سكريبت لكلمة مسموعة
    n, m = len(ws), len(H); INF = 1e9; C = [[INF] * (m + 1) for _ in range(n + 1)]; B = {}; C[0][0] = 0
    for i in range(n + 1):
        for j in range(m + 1):
            if C[i][j] >= INF: continue
            for di, dj in ((1, 1), (1, 2), (1, 3), (2, 1), (1, 0), (0, 1), (2, 2)):
                if i + di > n or j + dj > m: continue
                a = "".join(ws[i:i + di]); b = "".join(N(h[0]) for h in H[j:j + dj])
                c = C[i][j] + (0.9 if not (di and dj) else (1 - sim(a, b)) * max(di, dj) + 0.08 * abs(di - dj))
                if c < C[i + di][j + dj]: C[i + di][j + dj] = c; B[i + di, j + dj] = (i, j)
    T = [None] * n; k = (n, m)
    while k != (0, 0):
        p = B[k]; di = k[0] - p[0]; dj = k[1] - p[1]
        if di and dj:
            a, z = H[p[1]][1], H[k[1] - 1][2]; L = [len(ws[p[0] + q]) for q in range(di)]; s = a
            for q in range(di): e = s + (z - a) * L[q] / sum(L); T[p[0] + q] = [s, e]; s = e
        k = p
    for i in range(n):
        if T[i] is None: a = T[i - 1][1] if i else 0; T[i] = [a, a + .15]
    return T
t = 0.3; frames = b"\x00\x00" * int(0.3 * SR); GAP = b"\x00\x00" * int(0.35 * SR); T = []; li = 0
for p, n in enumerate(S, 1):
    tmp = D + "/build/tmp.wav"; V.decode(f"{D}/parts/p{p}.wav", tmp); fr = V.wav_frames(tmp); off = t; frames += fr + GAP; t += len(fr) / 2 / SR + 0.35
    al = align([N(w) for l in lines[li:li + n] for w in l.split()], W[str(p)]); i = 0
    for l in lines[li:li + n]:
        k = len(l.split()); q = al[i:i + k]; i += k
        T.append({"i": li, "start": round(off + q[0][0], 2), "end": round(off + q[-1][1], 2), "text": l, "w": [round(off + a, 2) for a, b in q]}); li += 1
# السطر 15: Whisper ماسمعش «طب والمدة»، فالكلمات متقاسة من موجة الصوت
T[15].update(start=61.54, end=63.4, w=[61.54, 61.72, 62.75, 63.04, 63.16])
V.write_wav(D + "/build/voice.wav", frames)
open(D + "/build/timing.js", "w", encoding="utf-8").write("window.TIMING = " + json.dumps({"duration": round(t, 2), "lines": T}, ensure_ascii=False) + ";\n")
for l in T: print(l["i"], l["start"], l["end"], " ".join(f"{w}[{a:.1f}]" for w, a in zip(l["text"].split(), l["w"])))
print("total", round(t, 2))
