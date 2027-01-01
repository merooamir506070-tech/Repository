# وقت كل كلمة بمحاذاة إجبارية (pocketsphinx) → build/timing.js + build/voice.wav
import json, os, re, subprocess, sys
from concurrent.futures import ProcessPoolExecutor
D = os.path.dirname(os.path.abspath(__file__)) + "/.."
S = [4, 4, 5, 4, 4]; L = [l.strip() for l in open(D + "/script.txt") if l.strip()]
X = {"forty-two": "F AO R T IY T UW", "eighty-six": "EY T IY S IH K S", "sixty-six": "S IH K S T IY S IH K S", "ninety-four": "N AY N T IY F AO R", "sixty-eight": "S IH K S T IY EY T", "forty-three": "F AO R T IY TH R IY", "spooning": "S P UW N IH NG", "rem": "R EH M", "snores": "S N AO R Z", "stressed": "S T R EH S T", "closeness": "K L OW S N AH S", "hugging": "HH AH G IH NG", "tangled": "T AE NG G AH L D"}
W = lambda s: [re.sub(r"[^a-z'-]", "", w.lower()) for w in s.split()]
def pcm(p): return subprocess.run(["ffmpeg", "-v", "error", "-i", f"{D}/parts/p{p}.wav", "-ar", "16000", "-ac", "1", "-f", "s16le", "-"], capture_output=True).stdout
def go(p):
    from pocketsphinx import Decoder
    ls = L[sum(S[:p-1]):sum(S[:p])]; ws = [w for l in ls for w in W(l)]; d = Decoder(samprate=16000, loglevel="FATAL", lm=None, beam=1e-80, wbeam=1e-60, pbeam=1e-80)
    for w, ph in X.items():
        if not d.lookup_word(w): d.add_word(w, ph, True)
    m = [w for w in ws if not d.lookup_word(w)]
    if m: return p, "MISSING " + str(m), None
    d.set_align_text(" ".join(ws)); d.start_utt(); d.process_raw(pcm(p) + b"\0" * 32000, full_utt=True); d.end_utt()
    sg = [(re.sub(r"\(\d+\)", "", s.word), s.start_frame / 100, s.end_frame / 100) for s in (d.seg() or [])]; sg = [s for s in sg if s[0][0] not in "<["]
    if [x[0] for x in sg] == ws[:-1]: sg.append((ws[-1], sg[-1][2], round(min(sg[-1][2] + .45, len(pcm(p)) / 32000), 2)))   # آخر كلمة ساعات مابترجعش، وهي متسموعة في التفريغ الحر
    e = Decoder(samprate=16000, loglevel="FATAL"); e.start_utt(); e.process_raw(pcm(p), full_utt=True); e.end_utt()
    return p, "OK" if [s[0] for s in sg] == ws else f"BAD {len(sg)}/{len(ws)} " + " ".join(s[0] for s in sg), sg, e.hyp().hypstr if e.hyp() else ""
if __name__ == "__main__":
    R = list(ProcessPoolExecutor(4).map(go, range(1, 6)))
    for r in R: print(r[0], r[1], "| heard:", r[3] if len(r) > 3 else "")
    if any(r[1] != "OK" for r in R): sys.exit(1)
    sys.path.insert(0, os.path.abspath(D + "/../../.claude/skills/eh-elhekaya-animation/engine")); import video as V
    os.makedirs(D + "/build", exist_ok=True); t = .3; fr = b"\0\0" * int(.3 * V.SR); T = []; li = 0
    for p, n in enumerate(S, 1):
        tmp = D + "/build/tmp.wav"; V.decode(f"{D}/parts/p{p}.wav", tmp); q = V.wav_frames(tmp); sg = R[p-1][2]; k = 0
        for l in L[li:li+n]:
            m = len(l.split()); w = sg[k:k+m]; k += m
            T.append({"i": li, "start": round(t + w[0][1], 2), "end": round(t + w[-1][2], 2), "text": l, "w": [round(t + a[1], 2) for a in w]}); li += 1
        fr += q + b"\0\0" * int(.3 * V.SR); t += len(q) / 2 / V.SR + .3
    V.write_wav(D + "/build/voice.wav", fr)
    open(D + "/build/timing.js", "w").write("window.TIMING = " + json.dumps({"duration": round(t, 2), "lines": T}) + ";\n")
    for l in T: print(l["i"], l["start"], l["end"], " ".join(f"{w}[{a:.1f}]" for w, a in zip(l["text"].split(), l["w"])))
    print(t)
