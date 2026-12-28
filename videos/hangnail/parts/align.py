# بديل Whisper من غير إنترنت: يوزّع كلمات السكريبت على الكلام حسب السكتات -> parts/whisper.json
import subprocess, json, os, re, numpy as np
os.chdir(os.path.dirname(os.path.abspath(__file__)) + "/.."); S = [7, 6, 7, 4, 8, 1]
L = [l for l in open("script.txt", encoding="utf-8").read().split("\n") if l.strip()]; o = {}; li = 0
wt = lambda w: len(re.sub("[^ء-ي]", "", w)) + 1.2
for p, n in enumerate(S, 1):
    a = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", f"parts/p{p}.wav", "-ac", "1", "-ar", "16000", "-f", "s16le", "-"], capture_output=True).stdout, np.int16).astype(float)
    e = np.sqrt(np.convolve(a * a, np.ones(480) / 480, "same"))[::160]; v = e > max(120, np.percentile(e, 95) * 0.045)
    sil = []; i = 0
    while i < len(v):
        if not v[i]:
            j = i
            while j < len(v) and not v[j]: j += 1
            if j - i >= 12: sil.append((i / 100, j / 100))
            i = j
        else: i += 1
    s0 = sil[0][1] if sil and sil[0][0] < .05 else 0; s1 = sil[-1][0] if sil and sil[-1][1] > len(v) / 100 - .05 else len(v) / 100
    gaps = [g for g in sil if g[0] > s0 and g[1] < s1]; seg = []; c = s0
    for g in gaps: seg.append((c, g[0])); c = g[1]
    seg.append((c, s1)); m = len(seg)
    # فواصل متوقعة: نهاية سطر أو علامة ترقيم؛ DP يوزّع المقاطع على العبارات
    ph = []
    for k, l in enumerate(L[li:li + n]):
        cur = []
        ws = l.split()
        for q, w in enumerate(ws):
            cur.append(w)
            if re.search("[،؟!…:.]$", w) or q == len(ws) - 1: ph.append((k, cur, q == len(ws) - 1)); cur = []
    W = [sum(wt(w) for w in x[1]) for x in ph]; D = [b - a_ for a_, b in seg]; rate = sum(D) / sum(W); N = len(ph); INF = 1e9
    C = np.full((N + 1, m + 1), INF); B = {}; C[0, 0] = 0
    for i in range(N):
        for j in range(m):
            if C[i, j] >= INF: continue
            for di in range(1, 4):
                if i + di > N: break
                for dj in range(1, 7):
                    if j + dj > m: break
                    d = sum(D[j:j + dj]); w = sum(W[i:i + di]) * rate; cost = (d - w) ** 2 / (w * .25) + .25 * (di - 1) + sum(.9 for x in ph[i:i + di - 1] if x[2])
                    if j + dj < m: cost -= min(.6, seg[j + dj][0] - seg[j + dj - 1][1]) * (1.6 if ph[i + di - 1][2] else .8)
                    if C[i, j] + cost < C[i + di, j + dj]: C[i + di, j + dj] = C[i, j] + cost; B[i + di, j + dj] = (i, j)
    k = (N, m); G = []
    while k != (0, 0): G.append((B[k], k)); k = B[k]
    out = []
    for (i, j), (i2, j2) in G[::-1]:
        ws = [w for x in ph[i:i2] for w in x[1]]; tot = sum(map(wt, ws)); dur = sum(D[j:j2]); c = 0
        def at(z, end):
            for a_, b in seg[j:j2]:
                if z <= b - a_ + (1e-6 if end else -1e-6): return a_ + z
                z -= b - a_
            return seg[j2 - 1][1]
        for w in ws: s = at(c, 0); c += wt(w) / tot * dur; out.append([w, round(s, 2), round(at(c, 1), 2)])
        print(p, round(seg[j][0], 2), round(seg[j2 - 1][1], 2), f"{dur / tot / rate:.2f}", " ".join(ws))
    o[p] = out; li += n
json.dump(o, open("parts/whisper.json", "w"), ensure_ascii=False)
