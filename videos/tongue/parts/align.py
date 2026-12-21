# Forced alignment (pocketsphinx): exact start/end of every word -> timing.js (line start/end + "words")
import json, os, re, subprocess, pocketsphinx as ps
D = os.path.dirname(os.path.abspath(__file__)) + "/.."
src = open(D + "/build/timing.js", encoding="utf-8").read(); T = json.loads(src.split("=", 1)[1].rstrip().rstrip(";"))
SIZES = [4, 5, 6, 5, 4]
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", D + "/build/voice.wav", "-ar", "16000", "-ac", "1", D + "/build/v16.wav"], check=True)
pcm = open(D + "/build/v16.wav", "rb").read()[44:]
EXTRA = {"cpr": "S IY P IY AA R", "defibrillator": "D IY F IH B R AH L EY T ER", "eriksen's": "EH R IH K S AH N Z", "footballer": "F UH T B AO L ER", "christian": "K R IH S CH AH N", "speaker": "S P IY K ER"}
dec = ps.Decoder(samprate=16000, beam=1e-80, wbeam=1e-60, pbeam=1e-80)
for w, p in EXTRA.items():
    if dec.lookup_word(w) is None: dec.add_word(w, p, True)
norm = lambda w: re.sub(r"[^a-z' ]", "", w.lower().replace("-", " ")).strip("'").split()
i = 0
for n in SIZES:
    L = T["lines"][i:i + n]; a = max(0, L[0]["start"] - 0.25); b = L[-1]["end"] + 0.3
    toks = [(li, wi, x) for li, l in enumerate(L) for wi, w in enumerate(l["text"].split()) for x in norm(w)]
    for _, _, x in toks:
        if dec.lookup_word(x) is None: print("OOV", x)
    dec.set_align_text(" ".join(x for *_, x in toks))
    dec.start_utt(); dec.process_raw(pcm[int(a * 16000) * 2:int(b * 16000) * 2], full_utt=True); dec.end_utt()
    sg = [(re.sub(r"\(\d+\)", "", s.word), a + s.start_frame / 100, a + (s.end_frame + 1) / 100) for s in dec.seg() if not s.word.startswith(("<", "["))]
    print("part", i, len(sg), len(toks), "ok" if [s[0] for s in sg] == [x for *_, x in toks] else "MISMATCH")
    if len(sg) != len(toks):
        print([s[0] for s in sg]); print([x for *_, x in toks])
    while len(sg) < len(toks):   # last word swallowed at the very end of the recording ("again")
        sg.append((toks[len(sg)][2], sg[-1][2], sg[-1][2] + 0.3))
    for l in L: l["words"] = [None] * len(l["text"].split())
    for (li, wi, _), s in zip(toks, sg):
        w = L[li]["words"][wi]; L[li]["words"][wi] = [round(w[0] if w else s[1], 2), round(s[2], 2)]
    for l in L:
        print(f"{l['i']:>2} split {l['start']:.2f}-{l['end']:.2f}  aligned {l['words'][0][0]:.2f}-{l['words'][-1][1]:.2f}")
        l["start"], l["end"] = l["words"][0][0], l["words"][-1][1]
    i += n
open(D + "/build/timing.js", "w", encoding="utf-8").write("window.TIMING = " + json.dumps(T, ensure_ascii=False) + ";\n")
for l in T["lines"]: print(l["i"], " ".join(f"{w}@{x[0]-l['start']:.1f}" for w, x in zip(l["text"].split(), l["words"])))
