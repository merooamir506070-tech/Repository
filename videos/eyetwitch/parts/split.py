# يقسم كل جزء صوت على سطوره، ويعمل build/voice.wav وbuild/timing.js. الجزء الناقص بيتعوض بسكوت تقديري.
import sys, os, json
D = os.path.dirname(os.path.abspath(__file__)) + "/.."
sys.path.insert(0, os.path.abspath(D + "/../../.claude/skills/eh-elhekaya-animation/engine"))
import video as V
lines = V.lines_of(D); SIZES = [4, 4, 4, 4, 4, 1]; SR = V.SR
os.makedirs(D + "/build", exist_ok=True)
T, frames, t, li = [], b"\x00\x00" * int(0.3 * SR), 0.3, 0
# حدود مظبوطة بالإيد (بداية السكتة بالثانية) للأجزاء اللي التقسيم التلقائي غلط فيها
FORCE = {}
# قص آخر الجزء (بالثانية بعد شيل السكوت اللي في الأول): زيادات بعد آخر كلمة
CUTEND = {1: 17.25}
GAP = b"\x00\x00" * int(0.35 * SR)
for p, n in enumerate(SIZES, 1):
    src = f"{D}/parts/p{p}.wav"
    if not os.path.exists(src):   # تقدير: ٠.٤٢ ثانية للكلمة
        for k in range(n):
            dur = 0.42 * len(lines[li].split()); T.append({"i": li, "start": round(t, 2), "end": round(t + dur, 2), "text": lines[li], "est": True})
            frames += b"\x00\x00" * int(dur * SR) + GAP; t += dur + 0.35; li += 1
        print(f"part {p}: missing, estimated"); continue
    tmp = D + "/build/tmp.wav"; V.decode(src, tmp, trim=True); fr = V.wav_frames(tmp)
    sg, total = V.speech_segments(tmp, 0.08 if p in FORCE else 0.12)
    if p in CUTEND:
        n_ = int(CUTEND[p] * SR); fade = int(0.08 * SR); import struct
        smp = list(struct.unpack('<%dh' % (len(fr) // 2), fr))[:n_]
        for k in range(fade): smp[n_ - fade + k] = int(smp[n_ - fade + k] * (1 - k / fade))
        fr = struct.pack('<%dh' % len(smp), *smp); sg = [[a, min(b, CUTEND[p])] for a, b in sg if a < CUTEND[p]]
    # نختار حدود السطور من بين السكتات: أقرب سكتة للحد المتوقع (بنسبة عدد الحروف)، ونفضّل السكتات الطويلة
    a0, a1 = sg[0][0], sg[-1][1]; L_ = [len(lines[li + k].replace(" ", "")) for k in range(n)]
    exp = [a0 + (a1 - a0) * sum(L_[:k + 1]) / sum(L_) for k in range(n - 1)]
    gaps = [(sg[j][1], sg[j + 1][0]) for j in range(len(sg) - 1)]
    import itertools
    best = None
    for comb in itertools.combinations(range(len(gaps)), n - 1):
        c = sum(abs((gaps[j][0] + gaps[j][1]) / 2 - e) - 1.5 * (gaps[j][1] - gaps[j][0]) for j, e in zip(comb, exp))
        if best is None or c < best[0]: best = (c, comb)
    cuts = best[1]
    if p in FORCE: cuts = [min(range(len(gaps)), key=lambda j: abs(gaps[j][0] - x)) for x in FORCE[p]]
    segs = []; st = a0
    for j in cuts: segs.append([st, gaps[j][0]]); st = gaps[j][1]
    segs.append([st, a1])
    # كل سطر بياخد من أول كلامه لأول كلام السطر اللي بعده (عشان الصوت مايتقطعش)
    for k, s in enumerate(segs):
        T.append({"i": li, "start": round(t + s[0], 2), "end": round(t + s[1], 2), "text": lines[li]}); li += 1
    frames += fr + GAP; t += len(fr) / 2 / SR + 0.35
    print(f"part {p}: " + ", ".join(f"{s[0]:.1f}-{s[1]:.1f}" for s in segs))
V.write_wav(D + "/build/voice.wav", frames)
open(D + "/build/timing.js", "w", encoding="utf-8").write("window.TIMING = " + json.dumps({"duration": round(t, 2), "lines": T}, ensure_ascii=False, indent=1) + ";\n")
for l in T: print(f"{l['i']:>2} {l['start']:6.2f} {l['end']:6.2f} {len(l['text'].split())/(l['end']-l['start']):.2f}w/s {'EST' if l.get('est') else ''} {l['text'][:40]}")
print("total", round(t, 2))
