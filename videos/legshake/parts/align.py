# مطابقة كلمات السكريبت مع الصوت بنطق تقريبي لكل كلمة (pip install pocketsphinx) -> parts/align.json
import json, os, subprocess
from pocketsphinx import Decoder
D = os.path.dirname(os.path.abspath(__file__)) + "/.."
L = [l.strip() for l in open(D + "/script.txt", encoding="utf-8") if l.strip()]; S = [5, 6, 3, 4, 5]
P = """lE riglak bititxaz liwaHdaha winta AAAid
inta AAid mirakkiz fi Suglak wifagqa tilAqi rukbitak talaa nazla min ger ma taxud balak
tab E illi biyiHsal guwwa riglak fil laHza di
ilqalb biyduxx iddam liHad riglak bisuhula bas ilmuSkila fi tarIq irrugUA
iddam lazim yitlaA lifOq Aks iggazibiyya
wAaSan kida Aandak madaxxa tanya guwwa riglak ismaha Aadalit issimmana
kul ma issimmana tinqibid bituAsur ilawrida witzuq iddam lifOq
wiguwwa ilawrida simamat sugayyara bitiqfil wara iddam AaSan ma yirgaAS
bas lamma tuqAud bissaAat min ger Haraka ilmadaxxa di bituqaf
iddam biyitgammaA taHt wiriglak titqal wimumkin tiwram
wikaman iddam illi daxil fi iSSarayIn biyibtaq wigidarha biyifqid guzq min murUnitu
awwil ma riglak tithaz ilmadaxxa bitiStagal tani
iddam biyigri asraA wiyHuk fi gidar iSSiryan
wilgidar yirud biqinnu yitallaA gAz ismu uksId innitrIk biyxalli iSSiryan yiwsaA
ilAulama garrabu da Aala Hidaaar Saxs qaAadu talat saAat kamlIn
kul waHid haz rigl waHda bas diqIqa haz warbaA daqAyiq rAHa wirrigl ittanya sabta
quwwit sarayan iddam Aala gidar iSSiryan zadit aktar min sit marrat waqt ilhaz
wifil axir Siryan irrigl issabta diAif wirrigl illi ithazzit fidlit salIma
tab mIn illi biyiddi ilamr muxxak wigaliban min ger ma tiHis
ilAulama biyraggaHu innaha tarIqa biyfarrag bIha ittawattur aw yifdal saHi wimrakkiz waqt ilmalal
bas ilhaz miS badIl Aan ilmaSi faqUm itHarrak kul Suwayya
walaw bitHis biragba muzAiga tiHarrak riglak xususan billEl isqal duktUr liqannaha mumkin tikUn mutalazimit tamalmul issaqEn
wisaAat sababha biykUn basIt zay naqs ilHadId""".split("\n")
M = dict(a="AE", A="AA", i="IH", I="IY", u="UH", U="UW", e="EH", E="EY", o="OW", O="OW", b="B", t="T", d="D", k="K", g="G", f="F", s="S", z="Z", S="SH", h="HH", H="HH", x="HH", r="R", l="L", m="M", n="N", w="W", y="Y")
def phones(w):
    o = []
    for c in w:
        q = M.get(c)
        if q and not (o and o[-1] == q): o.append(q)
    return " ".join(o)
A = {}; i0 = 0
for p, n in enumerate(S, 1):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", f"{D}/parts/p{p}.wav", "-ar", "16000", "-ac", "1", "-f", "s16le", "-"], capture_output=True).stdout
    d = Decoder(samprate=16000, lm=None, beam=1e-120, pbeam=1e-120, wbeam=1e-100); toks = []
    for k in range(i0, i0 + n):
        ws = P[k].split(); assert len(ws) == len(L[k].split()), (k, len(ws), len(L[k].split()))
        for j, w in enumerate(ws): name = f"w{k}x{j}"; d.add_word(name, phones(w), True); toks.append((k, name))
    d.set_align_text(" ".join(x[1] for x in toks)); d.start_utt(); d.process_raw(raw, full_utt=True); d.end_utt()
    seg = [s for s in d.seg() if s.word[0] == "w"]; 
    for (k, _), s in zip(toks, seg):
        o = A.setdefault(str(k), {"s": s.start_frame / 100, "e": 0, "w": []}); o["e"] = s.end_frame / 100; o["w"].append(s.start_frame / 100)
    i0 += n
# كلمات في آخر الجزء المطابقة بتفوّتها: متظبطة على السكتات
A["10"]["w"] = A["10"]["w"][:7] + [19.84, 20.30, 20.66, 20.92, 21.03]; A["10"]["e"] = 21.55
A["17"]["w"] = A["17"]["w"][:9] + [16.75, 17.0]; A["17"]["e"] = 17.3
assert all(len(A[str(k)]["w"]) == len(l.split()) for k, l in enumerate(L))
json.dump(A, open(D + "/parts/align.json", "w"))
for k, v in A.items(): print(k, v["s"], v["e"], v["w"])
