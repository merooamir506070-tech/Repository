// ══ باقي رسومات التنميل: nsec() قطاع العصب المشترك، footN() الرجل، kneeN() الركبة، bodyV() جسم من قدام، living() الصالة، pj() الراجل بالجنب ══
var NRVC = "#f2c14e", REDN = "#d8392e", BLUN = "#4f86c0", GRNN = "#5f8f3f", MUSN = "#cf7060";
var PJO = { who: "zizo", sh: "#a9c4d8", shD: "#7fa3bd", pa: "#46587a", paD: "#35445f", belt: 0 };
function pj(x, y, s, P, o) { return person(x, y, s, P, Object.assign({}, PJO, o || {})); }
var SITN = { tr: -84, th1: -2, sh1: 86, th2: -6, sh2: 80, ua1: 62, fa1: 10, ua2: 55, fa2: 5, hd: 0 };
var CROSS = { tr: -96, th1: -20, sh1: 38, th2: -4, sh2: 88, ua1: 66, fa1: -8, ua2: 40, fa2: -30, hd: 4 };
function bgN(c) { return defsNb() + '<rect x="-1200" y="-1200" width="3040" height="3600" fill="' + (c || "#ecdcc0") + '"/><rect x="-1200" y="-1200" width="3040" height="3600" fill="url(#hatch)" opacity=".24"/>'; }
function pulseG(x, y, r, k) { return gl(x, y, r * 3.6, "gNv", k) + op(k, circle(x, y, r, "#fffbe6", false, 2.2)); }
// ── الصالة: كنبة ولمبة وبرواز ──
var LFY = 900;
function living(t, o) {
  o = o || {}; var s = bgN("#e9d3b0"), i; for (i = -8; i < 20; i++) s += line(i * 84, -900, i * 84, LFY, "#dcc198", 3);
  s += R(-900, LFY, 2440, 900, "#b98a62", 4) + '<rect x="-900" y="' + LFY + '" width="2440" height="900" fill="url(#hatch)" opacity=".5"/>' + E(330, LFY + 66, 330, 40, "#8fb0a6", 3.6) + E(330, LFY + 66, 280, 30, "none", 3, ' stroke-dasharray="14 10"');
  if (o.pic !== 0) s += R(404, 190, 170, 130, "#f8f2e4", 4, 4) + '<path d="M414 310 L460 240 L496 284 L522 258 L564 310 Z" fill="#8aa678" stroke="' + INK + '" stroke-width="2.6"/>' + circle(530, 226, 13, "#f2c14e", false, 2.4);
  if (o.sofa !== 0) s += shape("M-60 880 V470 C-60 430 70 430 78 470 L104 760 H400 C432 760 440 780 440 806 V880 Z", "#5f8d84", true, 4.2) + R(66, 756, 366, 62, "#79a89e", 4, 16) + R(-30, 878, 26, 24, "#6d4a34", 3) + R(400, 878, 26, 24, "#6d4a34", 3) + P_("M10 500 L34 744", "#4a736b", 5);
  if (o.plant !== 0) s += shape("M540 900 L528 800 H610 L598 900 Z", "#c4532c", true, 3.6) + [-34, -12, 14, 38].map(function (a, j) { return G(568, 802, 1, shape("M0 0 C-22 -40 -20 -110 0 -140 C20 -110 22 -40 0 0 Z", j % 2 ? "#6f9a5c" : "#86ad6c", false, 3), a + 2 * Math.sin(t * 1.4 + j)); }).join("");
  return s;
}
// ── الرجل من الجنب: الكعب عند (0,0) والصوابع يمين ──
var FTP = "M-66 -1300 L-52 -760 C-40 -560 -34 -380 -40 -270 C-44 -200 -84 -120 -78 -52 C-74 -8 -44 4 -8 2 C60 -2 90 -20 140 -16 C190 -10 240 4 292 2 L312 -58 C290 -92 224 -120 176 -160 C130 -200 122 -270 124 -340 C128 -480 148 -620 150 -760 L160 -1300 Z";
var FNV = [[62, -1300], [60, -780], [54, -560], [48, -360], [44, -230], [84, -130], [180, -78], [280, -44], [350, -34]], FAR = [[96, -1300], [92, -780], [88, -560], [84, -360], [84, -220], [130, -120], [220, -72], [296, -40]];
// o: wig تحريك صوابع، xr، nerve، blood 0..1، still الدم واقف، weak، grey لون باهت، stone
function footN(x, y, s, t, o) {
  o = o || {}; var g = "", w = (o.wig || 0) * (10 + 16 * Math.sin(t * 6)), i, sk = o.col || "url(#skN)";
  g += '<path d="' + FTP + '" fill="#2a2622" opacity=".16" transform="translate(22 14)"/>';
  for (i = 3; i > 0; i--) g += G(286 + i * 2, -26 - i * 9, 1, shape("M-10 -20 C20 -26 " + f(58 - i * 5) + " -24 " + f(64 - i * 5) + " -4 C" + f(62 - i * 5) + " 14 20 16 -10 12 Z", o.col || "#dda27d", false, 3.2), -w * (0.7 + i * 0.12));
  var toe = G(290, -28, 1, shape("M-12 -34 C24 -46 78 -40 86 -8 C88 20 50 32 -8 30 Z", sk, false, 3.8) + shape("M52 -34 C68 -32 84 -22 84 -8 C74 -4 60 -10 50 -18 Z", o.col ? "#cfd8e2" : "#f8dccf", false, 2.4), -w);
  g += shape(FTP, sk, false, 4) + toe + '<path d="M280 -84 L300 -4" stroke="none"/>' + clipD(FTP, '<path d="M60 -1300 L60 -760 C40 -300 60 -160 240 -70 L320 -60 V-1300 Z" fill="url(#hatch)" opacity=".75"/>');
  g += E(40, -178, 25, 25, o.col || "#eab592", 0) + P_("M18 -190 q22 -20 46 0", SKND, 4) + P_("M-60 -40 q20 26 60 26 M120 -34 q50 -8 90 12", SKND, 3.4) + P_("M-34 -250 q14 40 -6 86", SKND, 3.2);
  if (o.grey) g += op(o.grey, shape(FTP, "#a99db3", false, 4));
  if (o.xr) g += op(o.xr * 0.74, clipD(FTP, '<rect x="-120" y="-1300" width="460" height="1320" fill="#7b5146"/>')) + op(o.xr, bone(28, -1300, 40, -230, 50) + shape("M-60 -30 C-70 -90 -20 -130 30 -120 C70 -110 70 -60 40 -34 C0 -14 -46 -8 -60 -30 Z", "#f3ead4", true, 3) + E(52, -178, 40, 30, "#f3ead4", 3) + bone(116, -112, 236, -52, 32) + bone(262, -44, 300, -34, 20) + bone(316, -30, 350, -28, 15));
  if (o.blood) { var d = smN(FAR); g += op(o.blood, P_(d, INK, 19) + P_(d, o.still ? "#8a5a5c" : REDN, 13)); for (i = 0; i < 12; i++) { var p = o.still ? i / 12 : wrap(t * 0.4 + i / 12, 0, 1), q = along(FAR, p); g += op(o.blood, circle(q[0], q[1], 5, "#ffc2b0", false, 1.6)); } }
  if (o.nerve) { var n = smN(FNV); g += op(o.nerve, P_(n, "#ffd24a", 40, ' opacity=".3"') + P_(n, INK, 19) + P_(n, NRVC, 13) + P_(n, "#fff0b4", 4) + P_("M180 -78 q40 34 100 52 M84 -130 q-30 60 -100 80", INK, 11) + P_("M180 -78 q40 34 100 52 M84 -130 q-30 60 -100 80", NRVC, 6)); for (i = 0; i < 8; i++) { var q2 = along(FNV, wrap(t * 0.45 + i / 8, 0, 1)); g += pulseG(q2[0], q2[1], 8, o.nerve * (1 - (o.weak || 0) * 0.8)); } }
  if (o.cuff) return G(x, y, s, clipD("M-300 -640 H600 V200 H-300 Z", g) + shape("M-84 -800 H186 L196 -600 H-92 Z", "#46587a", true, 5) + P_("M-90 -630 H194", "#35445f", 9)); return G(x, y, s, g + (o.over || ""));
}
var FPR = (function () { var P = [], i; for (i = 0; i < 70; i++) { var u = hash(i * 3 + 1), v = hash(i * 5 + 2); P.push(u < 0.42 ? [-20 + v * 130, -200 - hash(i + 60) * 330] : [-50 + v * 400, -20 - hash(i + 60) * Math.max(24, 130 - v * 110)]); } return P; })();
function fpricks(x, y, s, t, k, big) { if (k <= 0) return ""; var g = ""; FPR.forEach(function (p, i) { if (hash(i + 40) > k) return; var v = Math.sin(wrap(t * (1.1 + hash(i + 5) * 0.9) + hash(i), 0, 1) * Math.PI); if (v > 0.3) g += spark4(p[0], p[1], (14 + hash(i + 9) * 15) * v * (big || 1), hash(i + 2) * 50 - 25, i % 5 === 0 ? "#fff" : i % 3 === 0 ? "#ff9d3c" : "#ffd94f"); }); return G(x, y, s, g); }
function pinN(x, y, rot, s, col) { return G(x, y, s, P_("M0 0 V-52", INK, 6) + P_("M0 0 V-50", "#c9cdd2", 3) + shape("M-15 -52 H15 L10 -66 V-90 L17 -100 H-17 L-10 -90 V-66 Z", col || REDN, false, 3) + P_("M-5 -88 V-68", "#fff", 3), rot); }
// ── قطاع العصب بالعرض: ضغط من فوق، عضم من تحت، والشعيرات حواليه ──
var CYN = 560, HN = 118;
function gau(x) { return Math.exp(-Math.pow((x - 320) / 100, 2)); }
// o: pin الزنقة، cap فتحة الشعيرات، o2 كمية الأكسجين، sig قوة الإشارة بعد الزنقة، rand لخبطة، noP من غير ضغط
function nsec(t, o) {
  o = o || {}; var pin = o.pin || 0, cap = o.cap == null ? 1 : o.cap, o2 = o.o2 == null ? 1 : o.o2, sig = o.sig == null ? 1 : o.sig, rnd = o.rand || 0, s = bgN("#e8a08e"), i, x, k;
  var H = function (x) { return HN * (1 - 0.58 * pin * gau(x)); }, C = function (x) { return CYN + 62 * pin * gau(x) + 4 * Math.sin(x / 90 + t * 1.2); };
  var L = function (fn) { var P = []; for (x = -140; x <= 780; x += 20) P.push([x, fn(x)]); return P; };
  for (i = 0; i < 46; i++) s += P_("M" + f(-160 + hash(i) * 920) + " " + f(60 + hash(i + 50) * 300) + " q36 -14 74 4", "#d6826f", 5);
  s += R(-300, CYN + HN + 62, 1300, 700, "#f3ead4", 4.6) + '<rect x="-300" y="' + (CYN + HN + 62) + '" width="1300" height="34" fill="#e2d3b2"/>'; for (i = 0; i < 44; i++) s += E(-140 + hash(i + 7) * 920, CYN + HN + 124 + hash(i + 17) * 270, 10 + 14 * hash(i), 6 + 9 * hash(i + 3), "#dcc9a2", 2.2);
  // العصب
  var up = L(function (x) { return C(x) - H(x); }), dn = L(function (x) { return C(x) + H(x); }), d = poly(up) + " " + poly(dn.slice().reverse()).replace("M", "L") + " Z", g = "";
  s += '<path d="' + d + '" fill="#ffd24a" opacity="' + (0.25 * sig + 0.12 * Math.sin(t * 5) * sig).toFixed(2) + '" stroke="#ffd24a" stroke-width="50"/>' + '<path d="' + d + '" fill="#f7e3ae" stroke="' + INK + '" stroke-width="5"/>';
  for (i = 0; i < 7; i++) {
    var off = (i - 3) / 3.5, W = L(function (x) { return C(x) + H(x) * off * 0.94 + 5 * Math.sin(x / 34 + i * 2) * (1 - pin * gau(x)) + (rnd ? rnd * 5 * Math.sin(t * 30 + x / 14 + i) : 0); }), dd = poly(W), col = i % 2 ? "#e98f4e" : NRVC;
    g += P_(dd, INK, 23) + P_(dd, col, 17) + P_(dd, i % 2 ? "#f7c08f" : "#fff0b4", 4);
    for (k = 0; k < 5; k++) { var p = wrap(t * 0.42 * (i % 2 ? 1 : -1) + k / 5 + hash(i), 0, 1), px = -120 + p * 880, past = i % 2 ? px > 300 : px < 340, a = past ? clamp(sig + (sig < 0.9 && sig > 0.05 ? 0.3 * Math.sin(t * 23 + k * 5) : 0)) : 1 - rnd; g += pulseG(px, C(px) + H(px) * off * 0.94, 8, a); }
  }
  s += clipD(d, g);
  // الشعيرات: فوق وتحت العصب، وبتضيق عند الزنقة
  [-1, 1].forEach(function (z) {
    var V = L(function (x) { return C(x) + z * (H(x) + 27 * (1 - 0.55 * pin * gau(x))); }), wv = function (x) { return 22 * lerp(1, cap, gau(x) > 0.02 ? Math.min(1, gau(x) * 1.6) : 0) + 1.5; }, a = V.map(function (q) { return [q[0], q[1] - wv(q[0]) / 2]; }), b = V.map(function (q) { return [q[0], q[1] + wv(q[0]) / 2]; });
    for (var j = 0; j < 8; j++) { var bx = -90 + j * 118, by = C(bx) + z * H(bx), wb = 2 + 7 * lerp(1, cap, gau(bx)); s += P_("M" + bx + " " + f(by + z * 22) + " q" + 14 + " " + f(-z * 24) + " 2 " + f(-z * 46), INK, wb + 4) + P_("M" + bx + " " + f(by + z * 22) + " q14 " + f(-z * 24) + " 2 " + f(-z * 46), mix("#9a7b86", REDN, lerp(1, cap, gau(bx))), wb); }
    s += '<path d="' + poly(a) + " " + poly(b.reverse()).replace("M", "L") + ' Z" fill="' + mix("#b0606a", REDN, cap) + '" stroke="' + INK + '" stroke-width="3.6"/>';
    for (k = 0; k < 13; k++) { var rp = wrap(t * 0.3 + k / 13, 0, 1), rx = -130 + rp * 900, ok = cap > 0.5 || rx < 230; if (!ok && cap < 0.3) continue; if (cap <= 0.5) rx = Math.min(rx, 200 + (k % 4) * 10); var ry = C(rx) + z * (H(rx) + 27 * (1 - 0.55 * pin * gau(rx))); s += E(rx, ry, 9, Math.min(7, wv(rx) * 0.36), "#ffb8a4", 2); }
  });
  // الأكسجين
  for (i = 0; i < 16; i++) { if (hash(i + 21) > o2) continue; var zz = i % 2 ? 1 : -1, ox = 20 + (i * 97) % 610, pp = wrap(t * 0.4 + hash(i), 0, 1), oy = C(ox) + zz * lerp(H(ox) + 24, H(ox) * 0.25, pp); s += op(Math.sin(pp * Math.PI) * 1.5, circle(ox, oy, 17, "#cfe6f5", false, 2.8) + T("O₂", ox, oy + 6, 17, "#1f4f7a", 900)); }
  if (rnd) for (i = 0; i < 22; i++) { var sv = Math.sin(wrap(t * (1.3 + hash(i)) + hash(i + 4), 0, 1) * Math.PI), sx = 10 + hash(i + 11) * 620; if (sv > 0.25) s += op(rnd, spark4(sx, C(sx) + (hash(i + 31) - 0.5) * 2.5 * H(sx), 36 * sv, hash(i) * 60, i % 3 ? "#ffd94f" : "#ff9d3c")); }
  // الضغط من فوق
  if (o.press !== 0) { var pr = o.press == null ? 1 : o.press, py = lerp(-140, C(320) - H(320) - 44, pr); s += op(clamp(pr * 3), shape("M-300 -400 V120 C40 130 170 " + f(py * 0.5 + 80) + " 218 " + f(py - 46) + " C262 " + f(py + 14) + " 378 " + f(py + 14) + " 422 " + f(py - 46) + " C470 " + f(py * 0.5 + 80) + " 600 130 940 120 V-400 Z", MUSN, true, 5) + P_("M-40 40 C120 60 220 " + f(py * 0.4) + " 270 " + f(py - 60) + " M680 40 C520 60 420 " + f(py * 0.4) + " 370 " + f(py - 60) + " M320 -60 V" + f(py - 50), "#a94f42", 7)); }
  return s;
}
function o2bar(x, y, k, t) { return card(x, y, 76, 290) + R(x + 20, y + 58, 36, 212, "#e5dcc6", 3, 12) + R(x + 20, y + 58 + 212 * (1 - k), 36, 212 * k, k < 0.4 ? REDN : BLUN, 3, 12) + T("O₂", x + 38, y + 42, 28, INK, 900); }
// ── الركبة من قدام: عضمة الشظية والعصب لافف عليها ──
function kneeN(t, pin) {
  var s = bgN("#dfe3dc"), leg = "M170 -200 C176 100 196 300 214 420 C222 480 210 540 212 600 C214 760 246 960 256 1250 H452 C468 1000 486 800 474 640 C470 560 456 500 466 430 C490 300 510 100 512 -200 Z";
  s += shape(leg, "url(#skN)", false, 5) + clipD(leg, '<rect x="100" y="-200" width="460" height="1500" fill="#7b5146" opacity=".55"/>');
  s += bone(336, -180, 336, 400, 96) + E(300, 424, 50, 46, "#f3ead4", 3.4) + E(376, 424, 50, 46, "#f3ead4", 3.4) + E(338, 380, 44, 52, "#fbf4e2", 3.8) + bone(330, 530, 338, 1240, 84) + bone(436, 560, 424, 1240, 40) + E(434, 556, 32, 34, "#fbf4e2", 3.8);
  var N = [[398, -180], [404, 100], [410, 320], [436 - 0, 470], [474 - 16 * pin, 566], [446, 660], [406, 760], [396, 950], [394, 1240]], d = smN(N), i; s += P_(d, "#ffd24a", 44, ' opacity=".35"') + P_(d, INK, 24) + P_(d, NRVC, 17) + P_(d, "#fff0b4", 5);
  for (i = 0; i < 11; i++) { var p = wrap(t * 0.35 + i / 11, 0, 1), q = along(N, p); s += pulseG(q[0], q[1], 9, q[1] > 560 ? 1 - 0.85 * pin * (0.7 + 0.3 * Math.sin(t * 20 + i)) : 1); }
  var X = lerp(760, 452, pin); s += shape("M" + X + " 566 C" + X + " 450 " + f(X + 90) + " 410 " + f(X + 220) + " 400 L1100 380 V800 L" + f(X + 200) + " 740 C" + f(X + 90) + " 724 " + X + " 680 " + X + " 566 Z", "#46587a", true, 5);
  return s + gl(474, 566, 110 + 12 * Math.sin(t * 7), "gRd", pin);
}
// ── جسم كامل من قدام (تيشيرت وشورت) والأعصاب من الضهر للأطراف. o: nv، xr، half نص أحمر، face، armD الدراع واقع ──
function bodyV(t, o) {
  o = o || {}; var sk = "#e6ae8a", s = "", nv = o.nv || 0, ad = o.armD || 0;
  [-1, 1].forEach(function (z) { var X = function (v) { return 320 + z * v; };
    s += limb3([[X(44), 640], [X(50), 800], [X(52), 960]], sk, 54) + shape("M" + X(28) + " 966 C" + X(24) + " 1000 " + X(36) + " 1012 " + X(66) + " 1012 C" + X(96) + " 1012 " + X(94) + " 984 " + X(78) + " 962 Z", sk, false, 3.8);
    var W = [X(152), 640], b = [X(136), 520]; s += limb3([[X(92), 436], b, W], sk, 36) + limb3([[X(92), 436], [X(118), 484]], "#a9c4d8", 56) + G(W[0], W[1], 1, [-15, -5, 5, 15].map(function (q, i) { return limb3([[q, 20], [q * 1.25, 50 - Math.abs(q) * 0.5]], sk, 9); }).join("") + limb3([[-z * 14, 10], [-z * 28, 32]], sk, 10) + E(0, 14, 23, 25, sk, 0) + P_("M-22 8 q-3 14 6 26 M22 8 q3 14 -6 26", INK, 3)); });
  s += shape("M288 330 H352 V400 H288 Z", sk, false, 0) + P_("M290 330 V392 M350 330 V392", INK, 3.8);
  s += shape("M238 620 L226 760 L308 764 L320 690 L332 764 L414 760 L402 620 Z", "#46587a", true, 4) + shape("M284 384 C300 404 340 404 356 384 C400 392 426 398 438 424 L412 520 L404 660 H236 L228 520 L202 424 C214 398 240 392 284 384 Z", "#a9c4d8", true, 4) + P_("M284 384 C300 412 340 412 356 384", "#f8f2e4", 9);
  if (o.half) { s += op(o.half * (0.42 + 0.1 * Math.sin(t * 6)), P_("M412 436 L456 520 L472 640", REDN, 36) + P_("M412 436 L438 484", REDN, 56) + E(472, 658, 24, 28, REDN, 0) + [-15, -5, 5, 15].map(function (q) { return P_("M" + (472 + q) + " 660 L" + (472 + q * 1.25) + " " + (690 - Math.abs(q) * 0.5), REDN, 9); }).join("") + P_("M364 720 L370 800 L372 958", REDN, 54) + '<path d="M348 966 C344 1000 356 1012 386 1012 C416 1012 414 984 398 962 Z" fill="' + REDN + '"/>' + '<path d="M320 398 L356 386 C400 392 426 398 438 424 L412 520 L404 660 L414 760 L332 764 L320 700 Z" fill="' + REDN + '"/>') + op(o.half, line(320, 180, 320, 1030, REDN, 5, ' stroke-dasharray="16 12"')); }
  s += G(320, 262, 0.74, faceN(t, Object.assign({ open: 1, mood: "calm" }, o.face || {})));
  if (nv) {
    var sp = [[320, 372], [320, 480], [320, 640]], g = "", B = [], i, j;
    [-1, 1].forEach(function (z) { var X = function (v) { return 320 + z * v; }; B.push([[320, 410], [X(60), 412], [X(100), 420], [X(136), 520], [X(150), 630], [X(154), 684]]); B.push([[320, 640], [X(34), 660], [X(48), 800], [X(52), 950], [X(66), 1000]]); B.push([[X(150), 630], [X(170), 676]]); B.push([[X(150), 630], [X(138), 674]]); });
    for (i = 0; i < 9; i++) g += R(302, 396 + i * 27, 36, 20, "#f3ead4", 2.6, 6); var A = [sp].concat(B);
    A.forEach(function (b, k) { var d = poly(b); g += P_(d, "#ffd24a", k ? 24 : 34, ' opacity=".32"') + P_(d, INK, k ? 12 : 16) + P_(d, NRVC, k ? 7 : 11); });
    B.forEach(function (b, k) { for (j = 0; j < 4; j++) { var q = along(b, wrap(t * 0.5 + j / 4, 0, 1)); g += pulseG(q[0], q[1], 6, 1); } }); s += op(nv, g);
  }
  return s;
}
// ── إيد مدلدلة من المعصم (شلل ليلة السبت). up 0 مدلدلة، 1 مرفوعة ──
function wristD(x, y, s, t, up, try_) {
  var a = lerp(72, -8, up) + (try_ || 0) * 5 * Math.sin(t * 15), sk = "url(#skN)", H = "M-14 -40 C30 -54 90 -50 128 -36 C134 -10 130 22 120 36 C80 46 20 46 -14 38 Z", g = "";
  [[126, -26, 82, -4], [130, -8, 94, 2], [128, 12, 86, 6], [120, 28, 66, 12]].forEach(function (q, i) { g = G(q[0], q[1], 1, shape("M-16 -13 C20 -17 " + (q[2] - 14) + " -15 " + q[2] + " -6 C" + (q[2] + 6) + " 6 " + (q[2] - 10) + " 13 -16 13 Z", sk, false, 3.6), lerp(16 + i * 4, q[3], up)) + g; });
  g += shape(H, sk, false, 3.8) + G(20, 30, 1, shape("M-14 -16 C20 -14 60 4 76 24 C76 40 58 40 46 32 C20 22 -10 14 -20 6 Z", sk, false, 3.6), 14) + P_("M70 -30 q10 18 4 40", SKND, 3);
  return G(x, y, s, shape("M-620 -78 C-400 -84 -160 -58 10 -42 C24 -20 22 20 8 40 C-160 60 -400 84 -620 86 Z", sk, true, 4.2) + G(0, 0, 1, g, a) + shape("M-620 -96 H-330 C-316 -40 -316 50 -330 104 H-620 Z", "#a9c4d8", true, 4.2) + P_("M-346 -94 q14 98 0 196", "#7fa3bd", 9));
}
function docN(x, y, s, P, o) { return person(x, y, s, P, Object.assign({ who: "fikri", coat: 1 }, o || {})); }
function pill(x, y, s, rot) { return G(x, y, s, R(-46, -20, 92, 40, "#f8f2e4", 3.4, 20) + '<path d="M0 -20 H26 a20 20 0 0 1 0 40 H0 Z" fill="#e0913c" stroke="' + INK + '" stroke-width="3.4"/>' + P_("M-30 -8 h20", "#fff", 5), rot); }
function ambul(x, y, s, t) { var b = Math.sin(t * 9) > 0; return G(x, y, s, gl(-20, -196, 110, b ? "gRd" : "gNv", 0.8) + R(-44, -196, 48, 26, b ? REDN : BLUN, 3.6, 6) + shape("M-190 -20 V-170 H90 L150 -100 C180 -94 190 -80 190 -60 V-20 Z", "#fbf7ec", true, 4.4) + '<rect x="-188" y="-84" width="376" height="20" fill="' + REDN + '"/>' + shape("M66 -154 H88 L132 -102 H66 Z", "#9fc3d8", false, 3.4) + R(-120, -152, 62, 60, "#fbf7ec", 0) + '<path d="M-98 -150 h20 v18 h18 v20 h-18 v18 h-20 v-18 h-18 v-20 h18 Z" fill="' + REDN + '" stroke="' + INK + '" stroke-width="2.6"/>' + [-104, 108].map(function (w) { return circle(w, -14, 34, "#2f2d2b", false, 4) + circle(w, -14, 14, "#c9cdd2", false, 3) + G(w, -14, 1, line(-12, 0, 12, 0, INK, 3) + line(0, -12, 0, 12, INK, 3), t * 400); }).join("")); }
