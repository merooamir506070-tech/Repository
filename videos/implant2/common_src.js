// ══ دعامة العضو الهيدروليكية (نسخة ٢): ستايل «شاشة أشعة» غامق، خطوط مضيئة. العالم 640×1045، النص (320, 522) ══
INK = "#d6ecf5"; PAPER = "#0d1824"; ORANGE = "#ffb547"; BLUE = "#4fd1e8"; OLIVE = "#7be08a"; PUTTY = "#33495b"; SKIN = "#d9a184"; BONE = "#e9f3f8"; GREY = "#8aa3b5";
var CY = "#4fd1e8", CYD = "#1f6f85", AMB = "#ffc24a", RED = "#ff5d6c", REDD = "#7c2531", GRN = "#7be08a", YEL = "#ffe066", SAL = "#6fe3ff", SIL = "#cfe9f5", DIM = "#5c7a90", DK = "#101a24", WALLN = "#14283a", FLOORN = "#0f2030";
function neon(inner) { return '<g filter="url(#neon)">' + inner + '</g>'; }
function pth(d, stroke, w, fill, ex) { return '<path d="' + d + '" stroke="' + stroke + '" stroke-width="' + (w || 2) + '" fill="' + (fill || "none") + '" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
function glow(x, y, r, id, o) { return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="url(#' + (id || "glowC") + ')"' + (o != null ? ' opacity="' + f(o) + '"' : "") + '/>'; }
// كروت وتاجات بالستايل الغامق
function card(x, y, w, h, fill) { return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" rx="14" fill="' + (fill || "rgba(8,18,28,.92)") + '" stroke="' + CY + '" stroke-width="2.4" filter="url(#neon)"/>'; }
function tag(text, x, y, k, col, sz, fill) { k = pop(k); if (k <= 0) return ""; sz = sz || 30; var w = text.length * sz * 0.6 + 44; col = col || AMB; return G(x, y, k, '<rect x="' + f(-w / 2) + '" y="' + f(-sz * 0.95) + '" width="' + f(w) + '" height="' + f(sz * 1.9) + '" rx="' + f(sz * 0.95) + '" fill="rgba(8,18,28,.94)" stroke="' + col + '" stroke-width="2.6" filter="url(#neon)"/>' + T(text, 0, sz * 0.36, sz, col, 800)); }
function check(x, y, k) { return pbub(x, y, k, glow(0, 0, 80, "glowC", 0.6) + circle(0, 0, 44, "#0f3a2c", false, 0) + '<circle r="44" fill="none" stroke="' + GRN + '" stroke-width="4" filter="url(#neon)"/>' + pth("M-20 2 L-6 16 L22 -14", GRN, 9)); }
function xMark(x, y, k, s) { return pbub(x, y, k, G(0, 0, s || 1, '<circle r="44" fill="#3a1218" stroke="' + RED + '" stroke-width="4" filter="url(#neon)"/>' + pth("M-18 -18 L18 18 M18 -18 L-18 18", RED, 9))); }
function qMark(x, y, k, t, s) { k = pop(k); return k <= 0 ? "" : G(x, y, k * (s || 1), glow(0, 0, 90, "glowA", 0.7) + '<circle r="50" fill="rgba(8,18,28,.9)" stroke="' + AMB + '" stroke-width="3.5" filter="url(#neon)"/>' + T("؟", 0, 30, 84, AMB, 900), Math.sin((t || 0) * 3) * 8); }
function scanBg(t) { var s = paper() + '<rect x="-600" y="-600" width="1840" height="2400" fill="url(#grid)" opacity=".6"/>'; for (var i = 0; i < 26; i++) { var y = ((hash(i) * 1100 - t * (12 + hash(i + 4) * 20)) % 1100 + 1100) % 1100 - 30; s += '<circle cx="' + f(-60 + hash(i + 2) * 760) + '" cy="' + f(y) + '" r="' + f(1.2 + hash(i + 5) * 2) + '" fill="' + CY + '" opacity="' + f(0.15 + 0.25 * hash(i + 9)) + '"/>'; } var sy = ((t * 120) % 1300) - 120; return s + '<rect x="-600" y="' + f(sy) + '" width="1840" height="3" fill="' + CY + '" opacity=".18"/>'; }
function frameHud(x, y, w, h, col) { col = col || CY; var c = 26, d = "M" + x + " " + (y + c) + " V" + y + " H" + (x + c) + " M" + (x + w - c) + " " + y + " H" + (x + w) + " V" + (y + c) + " M" + (x + w) + " " + (y + h - c) + " V" + (y + h) + " H" + (x + w - c) + " M" + (x + c) + " " + (y + h) + " H" + x + " V" + (y + h - c); return neon(pth(d, col, 3)); }

// ══ القطاع المشترك: صورة أشعة أمامية لنص الجسم التحتاني ══
// o: dev(إظهار الدعامة) cyl res pump tubes / fill(مليان المحلول جوه الاسطوانتين) / e(الانتصاب 0..1) / blood(دم طبيعي) / flow(+1 للأمام، -1 للرجوع)
//    art artBad nerve nerveBad / hl("res","pump","cyl","blad") / press / inc(جرح) / nat(إظهار الاسطوانتين الطبيعيين)
var BASE = [320, 672];
var TUBE_RP = [[410, 594], [432, 652], [428, 730], [402, 792], [384, 812]];
var TUBE_PC1 = [[372, 818], [352, 772], [336, 716], [330, 684]];
var TUBE_PC2 = [[372, 818], [344, 778], [318, 722], [310, 684]];
function bodyScan(t, o) {
  o = o || {}; var s = "", e = clamp(o.e || 0), fill = clamp(o.fill == null ? 0 : o.fill);
  // الجسم
  var body = "M200 100 C196 220 190 300 186 360 C178 430 150 500 148 580 C148 700 160 820 176 1100 L300 1100 C304 900 310 800 320 760 C330 800 336 900 340 1100 L464 1100 C480 820 492 700 492 580 C490 500 462 430 454 360 C450 300 444 220 440 100 Z";
  s += '<path d="' + body + '" fill="url(#skinX)"/>' + neon(pth(body, CY, 2.4, "none", ' opacity=".75"'));
  s += E(320, 330, 7, 10, "none", 2, ' opacity=".7"');
  // العضم (الحوض)
  var bn = function (d) { return '<path d="' + d + '" fill="' + BONE + '" fill-opacity=".06" stroke="' + BONE + '" stroke-opacity=".3" stroke-width="2"/>'; };
  s += bn("M300 455 C268 418 222 392 196 414 C176 440 186 500 214 540 C236 570 262 598 282 628 L300 612 C296 560 304 500 300 455 Z");
  s += bn("M340 455 C372 418 418 392 444 414 C464 440 454 500 426 540 C404 570 378 598 358 628 L340 612 C344 560 336 500 340 455 Z");
  s += bn("M298 452 L342 452 L336 560 L320 600 L304 560 Z");
  s += bn("M244 610 C268 600 300 606 316 628 L316 660 C296 668 268 674 250 666 C238 650 236 624 244 610 Z") + bn("M396 610 C372 600 340 606 324 628 L324 660 C344 668 372 674 390 666 C402 650 404 624 396 610 Z");
  s += E(272, 640, 12, 16, PAPER, 1.2, ' opacity=".35"') + E(368, 640, 12, 16, PAPER, 1.2, ' opacity=".35"');
  s += bn("M214 600 A26 26 0 1 1 214 601 Z") + bn("M426 600 A26 26 0 1 1 426 601 Z") + bn("M196 620 L226 618 L238 1100 L204 1100 Z") + bn("M444 620 L414 618 L402 1100 L436 1100 Z");
  // الشرايين والأعصاب
  if (o.art) { var ac = o.artBad ? mix("#ff5d6c", "#6a3a44", 0.55 + 0.25 * Math.sin(t * 5)) : RED, aw = o.artBad ? 2.6 : 5;
    var A1 = [[320, 300], [314, 380], [270, 450], [262, 540], [296, 626], [312, 672]], A2 = [[320, 300], [326, 380], [370, 450], [378, 540], [344, 626], [328, 672]];
    s += op(o.art, neon(pth(smooth(A1), ac, aw) + pth(smooth(A2), ac, aw)) + (o.artBad ? "" : flow(A1, t, 6, "#ffd0d5", 0.5, 3.4, 1, "none") + flow(A2, t + 0.3, 6, "#ffd0d5", 0.5, 3.4, 1, "none")));
    if (o.artBad) [[268, 470], [374, 470], [290, 610], [350, 610]].forEach(function (p, i) { s += op(o.art, E(p[0], p[1], 7, 5, "#c9a35a", 1.4)); }); }
  if (o.nerve) { var N1 = [[316, 470], [300, 540], [296, 600], [306, 650], [316, 672]], N2 = [[324, 470], [340, 540], [344, 600], [334, 650], [324, 672]], nc = o.nerveBad ? "#8a7a3a" : YEL;
    var dash = o.nerveBad ? ' stroke-dasharray="14 10"' : "";
    s += op(o.nerve, neon(pth(smooth(N1), nc, 3.2, "none", dash) + pth(smooth(N2), nc, 3.2, "none", dash)));
    if (!o.nerveBad) { var q1 = along(N1, (t * 0.6) % 1), q2 = along(N2, (t * 0.6 + 0.5) % 1); s += op(o.nerve, glow(q1[0], q1[1], 16, "glowA") + glow(q2[0], q2[1], 16, "glowA")); }
    else { for (var z = 0; z < 4; z++) { var zz = along(N1, 0.3 + z * 0.15); s += op(o.nerve * (0.5 + 0.5 * Math.sin(t * 14 + z)), pth("M" + f(zz[0] - 8) + " " + f(zz[1]) + " l6 -6 l4 8 l6 -6", AMB, 2)); } } }
  // المثانة
  s += (o.hl == "blad" ? glow(320, 575, 90, "glowA", 0.6) : "") + E(320, 575, 52, 40, "#c9a23a", 2, ' fill-opacity=".28" stroke="' + AMB + '" stroke-opacity=".8"');
  // الكيس والخصيتين
  s += E(320, 800, 80, 60, "url(#skinX)", 2, ' stroke="' + CY + '" stroke-opacity=".65"') + E(282, 796, 18, 25, "#e7a3b0", 1.6, ' fill-opacity=".25" stroke-opacity=".6"') + E(358, 778, 17, 23, "#e7a3b0", 1.6, ' fill-opacity=".25" stroke-opacity=".6"');
  // الخزان
  var dv = o.dev == null ? 0 : o.dev, rk = clamp(o.res == null ? dv : o.res), pk = clamp(o.pump == null ? dv : o.pump), ck = clamp(o.cyl == null ? dv : o.cyl), tk = clamp(o.tubes == null ? dv : o.tubes);
  if (tk > 0) s += op(tk, neon(pth(smooth(TUBE_RP), SIL, 3.4) + pth(smooth(TUBE_PC1), SIL, 3) + pth(smooth(TUBE_PC2), SIL, 3)));
  if (o.flow && tk > 0) { var fw = o.flow > 0; var P1 = fw ? TUBE_RP : TUBE_RP.slice().reverse(), P2 = fw ? TUBE_PC1 : TUBE_PC1.slice().reverse(), P3 = fw ? TUBE_PC2 : TUBE_PC2.slice().reverse();
    s += flow(P1, t, 5, SAL, 0.9, 5, 1, "none") + flow(P2, t, 4, SAL, 0.9, 4.4, 1, "none") + flow(P3, t + 0.12, 4, SAL, 0.9, 4.4, 1, "none"); }
  if (rk > 0) { var lv = 1 - fill * 0.85; s += op(rk, (o.hl == "res" ? glow(412, 560, 90, "glowC", 0.9) : "") + G(412, 560, pop(rk), circle(0, 0, 34, "#0e3346", false, 0) + clipD("M-34 0 A34 34 0 1 0 34 0 A34 34 0 1 0 -34 0 Z", '<path d="M-40 ' + f(34 - 68 * lv + Math.sin(t * 3) * 2) + ' q20 ' + f(-5 * Math.sin(t * 4)) + ' 40 0 t40 0 V40 H-40 Z" fill="' + SAL + '" opacity=".75"/>') + '<circle r="34" fill="none" stroke="' + SIL + '" stroke-width="3" filter="url(#neon)"/>' + E(-12, -14, 8, 5, "#fff", 0, ' opacity=".45"'))); }
  if (pk > 0) { var sq = clamp(o.press || 0); s += op(pk, (o.hl == "pump" ? glow(378, 826, 70, "glowC", 0.9) : "") + G(378, 826, pop(pk), E(0, 2, 16 * (1 - 0.3 * sq), 18, "#0e3346", 3, ' stroke="' + SIL + '" filter="url(#neon)"') + R(-7, -22, 14, 8, AMB, 1.4, 2) + E(-5, -4, 4, 6, "#fff", 0, ' opacity=".4"'))); }
  // العضو
  var sy = lerp(1, -0.62, e) * lerp(1, 1.12, e), sx = lerp(1, 1.14, e), Lp = 150;
  var pen = "M-29 0 C-31 60 -30 110 -26 " + (Lp - 20) + " C-22 " + (Lp + 8) + " 22 " + (Lp + 8) + " 26 " + (Lp - 20) + " C30 110 31 60 29 0 Z";
  var inner = '<path d="' + pen + '" fill="#163248" fill-opacity=".75"/>' + neon(pth(pen, CY, 2.4)) + pth("M-25 " + (Lp - 26) + " Q0 " + (Lp - 14) + " 25 " + (Lp - 26), CY, 1.6, "none", ' opacity=".6"');
  var nat = o.nat == null ? (ck > 0 ? 1 - ck : 1) : o.nat, bl = clamp(o.blood || 0);
  if (nat > 0) inner += op(nat, R(-24, 6, 21, Lp - 36, mix("#5a3440", "#ff4d5e", bl), 1.4, 10, ' stroke-opacity=".6" fill-opacity="' + f(0.35 + 0.5 * bl) + '"') + R(3, 6, 21, Lp - 36, mix("#5a3440", "#ff4d5e", bl), 1.4, 10, ' stroke-opacity=".6" fill-opacity="' + f(0.35 + 0.5 * bl) + '"') + (bl > 0.05 ? dots(t, -22, 10, 44, Lp - 44, Math.round(14 * bl), "#ffd0d5", 18) : ""));
  if (ck > 0) { var cyl = function (x0) { var h = Lp - 34, fh = h * fill; return '<rect x="' + f(x0) + '" y="6" width="20" height="' + f(h) + '" rx="10" fill="#0e3346"/>' + '<rect x="' + f(x0 + 2) + '" y="' + f(8 + h - fh) + '" width="16" height="' + f(Math.max(0, fh - 4)) + '" rx="8" fill="' + SAL + '" opacity=".85"/>' + '<rect x="' + f(x0) + '" y="6" width="20" height="' + f(h) + '" rx="10" fill="none" stroke="' + SIL + '" stroke-width="2.2"/>'; };
    inner += op(ck, (o.hl == "cyl" ? '<rect x="-34" y="0" width="68" height="' + (Lp - 20) + '" rx="30" fill="url(#glowC)"/>' : "") + G(0, 0, 1, cyl(-24) + cyl(4)) ); }
  s += '<g transform="translate(' + BASE[0] + ' ' + BASE[1] + ') scale(' + f(sx) + ' ' + f(sy) + ')">' + inner + '</g>';
  if (Math.abs(sy) < 0.35) s += op(1 - Math.abs(sy) / 0.35, E(320, 672 + sy * 60, 30 * sx, 24, "#163248", 2.4, ' stroke="' + CY + '" filter="url(#neon)"'));
  if (o.inc) s += op(o.inc, neon(pth("M300 " + f(706) + " Q320 714 342 706", RED, 3, "none", ' stroke-dasharray="7 6"')));
  return s;
}

// ══ الدعامة لوحدها (رسم هندسي): o.fill o.flow o.parts([1,1,1]) ══
function deviceBP(x, y, s, t, o) {
  o = o || {}; var P = o.parts || [1, 1, 1], fill = clamp(o.fill || 0), g = "";
  var R1 = [[110, -96], [132, -20], [120, 60], [96, 132]], C1 = [[70, 172], [-10, 180], [-80, 150], [-90, 118]], C2 = [[70, 172], [-40, 200], [-118, 160], [-128, 118]];
  var tb = o.tubes == null ? 1 : clamp(o.tubes); if (tb > 0) g += op(tb, neon(pth(smooth(R1), SIL, 4.5) + pth(smooth(C1), SIL, 4) + pth(smooth(C2), SIL, 4)));
  if (o.flow) { var fw = o.flow > 0; g += flow(fw ? R1 : R1.slice().reverse(), t, 5, SAL, 0.8, 6, 1, "none") + flow(fw ? C1 : C1.slice().reverse(), t, 4, SAL, 0.8, 5, 1, "none") + flow(fw ? C2 : C2.slice().reverse(), t + 0.1, 4, SAL, 0.8, 5, 1, "none"); }
  if (P[0]) { var cyl = function (x0) { var h = 300, fh = h * fill; return G(0, 0, pop(P[0]), '<rect x="' + x0 + '" y="-190" width="34" height="' + h + '" rx="17" fill="#0e3346"/><rect x="' + (x0 + 4) + '" y="' + f(-186 + h - fh) + '" width="26" height="' + f(Math.max(0, fh - 8)) + '" rx="13" fill="' + SAL + '" opacity=".85"/>' + neon('<rect x="' + x0 + '" y="-190" width="34" height="' + h + '" rx="17" fill="none" stroke="' + SIL + '" stroke-width="3"/>') + '<path d="M' + (x0 + 8) + ' -170 V60" stroke="#fff" stroke-width="3" opacity=".3" stroke-linecap="round"/>'); }; g += cyl(-145) + cyl(-107); }
  if (P[1]) { var lv = 1 - fill * 0.85; g += G(110, -160, pop(P[1]), glow(0, 0, 110, "glowC", 0.5) + circle(0, 0, 64, "#0e3346", false, 0) + clipD("M-64 0 A64 64 0 1 0 64 0 A64 64 0 1 0 -64 0 Z", '<path d="M-70 ' + f(64 - 128 * lv + Math.sin(t * 3) * 3) + ' q35 ' + f(-8 * Math.sin(t * 4)) + ' 70 0 t70 0 V70 H-70 Z" fill="' + SAL + '" opacity=".75"/>') + neon('<circle r="64" fill="none" stroke="' + SIL + '" stroke-width="3.4"/>') + E(-22, -26, 14, 8, "#fff", 0, ' opacity=".4"')); }
  if (P[2]) g += G(90, 170, pop(P[2]), pumpShape(0, 0, 0.62, t, { sq: o.sq || 0 }));
  return G(x, y, s, g);
}
// المضخة (شكل البلحة): o.sq عصر / o.btn ضغط الزرار / o.hlBtn
function pumpShape(x, y, s, t, o) {
  o = o || {}; var sq = clamp(o.sq || 0), b = clamp(o.btn || 0), g = "";
  g += R(-40, -96, 80, 56, "#173a50", 2.6, 14, ' stroke="' + SIL + '"');
  g += (o.hlBtn ? glow(0, -104, 56, "glowA", 0.9) : "") + R(-22, -112 + 8 * b, 44, 18, AMB, 2.2, 6);
  var w = 62 * (1 - 0.34 * sq), bulb = "M" + f(-w * 0.75) + " -44 C" + f(-w) + " 0 " + f(-w) + " 70 0 96 C" + f(w) + " 70 " + f(w) + " 0 " + f(w * 0.75) + " -44 Z";
  g += '<path d="' + bulb + '" fill="#0e3346"/>' + clipD(bulb, '<rect x="-80" y="' + f(-40 + 60 * sq) + '" width="160" height="160" fill="' + SAL + '" opacity=".7"/>') + neon(pth(bulb, SIL, 3));
  for (var i = 0; i < 4; i++) g += pth("M" + f(-w * 0.7) + " " + (14 + i * 18) + " Q0 " + (22 + i * 18) + " " + f(w * 0.7) + " " + (14 + i * 18), SIL, 1.4, "none", ' opacity=".35"');
  g += E(-18, -8, 8, 16, "#fff", 0, ' opacity=".3"');
  return G(x, y, s, g);
}
// صباع (من الجنب): (x,y) طرفه، ang اتجاهه بالدرجات
function finger(x, y, ang, s) { var g = E(196, 6, 62, 52, SKIN, 2.4) + pth("M150 -30 Q190 -46 236 -30", "#9c6a52", 2) + '<path d="M0 -20 C40 -22 110 -26 160 -24 V26 C110 26 40 22 0 20 A20 20 0 0 1 0 -20 Z" fill="' + SKIN + '" stroke="' + INK + '" stroke-width="2.4"/>' + '<path d="M2 -12 h22 a8 8 0 0 1 0 16 h-22" fill="#f3d0bd" stroke="' + INK + '" stroke-width="1.4" opacity=".9"/>' + pth("M70 -20 q6 20 0 40 M110 -20 q6 20 0 40", "#9c6a52", 1.6); return G(x, y, s || 1, g, ang); }
// إيد بتمسك وتعصر: o.sq
function pumpClose(x, y, s, t, o) {
  o = o || {}; var sq = clamp(o.sq || 0), b = clamp(o.btn || 0), g = "";
  g += glow(0, 0, 260, "glowC", 0.35);
  g += neon(pth("M-14 -112 C-20 -180 -60 -230 -120 -260 M14 -112 C30 -190 80 -230 140 -262", SIL, 6));
  if (o.flow) { var Pa = [[-14, -112], [-20, -170], [-60, -222], [-120, -260]], Pb = [[14, -112], [30, -180], [80, -230], [140, -262]]; g += flow(o.flow > 0 ? Pa.slice().reverse() : Pa, t, 4, SAL, 0.9, 6, 1, "none") + flow(o.flow > 0 ? Pb : Pb.slice().reverse(), t, 4, SAL, 0.9, 6, 1, "none"); }
  g += pumpShape(0, 0, 1.6, t, { sq: sq, btn: b, hlBtn: o.hlBtn });
  if (o.fingers) { var gap = lerp(112, 74, sq); g += op(o.fingers, finger(-gap, 66, 180, 1.1) + finger(gap, 66, 0, 1.1)); }
  if (o.top) g += op(o.top, finger(0, -196 + 14 * b, -90, 1.1));
  return G(x, y, s, g);
}

// ══ الشخصيات (جديدة، من قدام) ══ o: shirt pants hair("short","grey","hijab") beard expr("worry","smile","happy","calm") coat mask arm("press","hip","wave","heart") glasses dress
function person(x, y, s, t, o) {
  o = o || {}; var g = "", b = Math.sin(t * 2.1 + x) * 1.6, sk = o.skin || "#d8a07f", sh = o.shirt || "#2f8f9d", pa = o.pants || "#2a3550", hc = o.hairC || "#1d1714";
  var lw = function (d, w, col) { return pth(d, INK, w + 5) + pth(d, col, w); };
  // رجلين
  if (o.dress) g += shape("M-46 -176 L-58 -14 H58 L46 -176 Z", o.dress, false, 2.4);
  else g += lw("M-17 -172 L-19 -14", 26, pa) + lw("M17 -172 L19 -14", 26, pa);
  g += E(-24, -8, 22, 10, "#1b222b", 2.2) + E(24, -8, 22, 10, "#1b222b", 2.2);
  // دراعات
  var armL = "M-58 -282 Q-74 -220 -70 -160", armR = "M58 -282 Q74 -220 70 -160", hR = [70, -160], hL = [-70, -160];
  if (o.arm == "press") { armR = "M58 -282 Q96 -250 120 -280"; hR = [122, -284]; }
  if (o.arm == "wave") { armR = "M58 -282 Q100 -320 96 -380"; hR = [96, -384]; }
  if (o.arm == "hip") { armL = "M-58 -282 Q-96 -230 -50 -190"; hL = [-50, -190]; armR = "M58 -282 Q96 -230 50 -190"; hR = [50, -190]; }
  if (o.arm == "heart") { armL = "M-58 -282 Q-80 -230 -20 -236"; hL = [-18, -238]; armR = "M58 -282 Q80 -230 20 -236"; hR = [18, -238]; }
  var slv = o.coat ? "#eef3f6" : sh;
  g += lw(armL, 22, slv) + lw(armR, 22, slv) + circle(hL[0], hL[1], 12, sk, false, 2.2) + circle(hR[0], hR[1], 12, sk, false, 2.2);
  // جسم
  var torso = "M-62 -290 C-66 -250 -52 -200 -46 -168 H46 C52 -200 66 -250 62 -290 C30 -304 -30 -304 -62 -290 Z";
  g += shape(torso, o.coat ? "#eef3f6" : sh, false, 2.4);
  if (o.coat) g += shape("M-16 -296 L0 -250 L16 -296 Z", sh, false, 1.8) + pth("M0 -250 V-172", "#9fb4c2", 2) + (o.steth ? pth("M-24 -292 Q-30 -240 -6 -226 Q16 -240 24 -292", "#3a4a58", 3) + circle(-6, -224, 6, "#9aa7b2", false, 1.6) : "");
  else g += pth("M-16 -296 Q0 -280 16 -296", INK, 2);
  if (o.dress && !o.coat) g += shape("M-46 -176 H46 L46 -168 H-46 Z", o.dress, false, 0);
  // راس
  g += R(-11, -318, 22, 22, sk, 2.2, 4);
  var hy = -350;
  if (o.hair == "hijab") g += shape("M-50 " + (hy + 6) + " C-54 " + (hy - 56) + " 54 " + (hy - 56) + " 50 " + (hy + 6) + " C54 " + (hy + 44) + " 40 " + (hy + 66) + " 0 " + (hy + 74) + " C-40 " + (hy + 66) + " -54 " + (hy + 44) + " -50 " + (hy + 6) + " Z", o.hijab || "#8c3a5a", false, 2.4);
  g += E(0, hy, 34, 40, sk, 2.4);
  if (o.hair != "hijab") g += E(-35, hy + 2, 6, 10, sk, 2) + E(35, hy + 2, 6, 10, sk, 2);
  if (o.hair == "hijab") g += pth("M-36 " + (hy - 16) + " Q0 " + (hy - 44) + " 36 " + (hy - 16), o.hijab2 || "#6d2c46", 7);
  else if (o.hair == "grey") g += shape("M-36 " + (hy - 6) + " C-38 " + (hy - 30) + " -26 " + (hy - 42) + " -10 " + (hy - 40) + " L-6 " + (hy - 30) + " C-20 " + (hy - 30) + " -30 " + (hy - 20) + " -32 " + (hy + 4) + " Z", "#c9d0d6", false, 1.8) + shape("M36 " + (hy - 6) + " C38 " + (hy - 30) + " 26 " + (hy - 42) + " 10 " + (hy - 40) + " L6 " + (hy - 30) + " C20 " + (hy - 30) + " 30 " + (hy - 20) + " 32 " + (hy + 4) + " Z", "#c9d0d6", false, 1.8);
  else g += shape("M-35 " + (hy - 2) + " C-40 " + (hy - 44) + " 30 " + (hy - 58) + " 38 " + (hy - 14) + " L34 " + (hy - 4) + " C26 " + (hy - 26) + " 0 " + (hy - 22) + " -16 " + (hy - 30) + " C-22 " + (hy - 18) + " -30 " + (hy - 14) + " -35 " + (hy - 2) + " Z", hc, false, 2);
  if (o.beard) g += shape("M-33 " + (hy + 4) + " C-30 " + (hy + 40) + " -10 " + (hy + 48) + " 0 " + (hy + 48) + " C10 " + (hy + 48) + " 30 " + (hy + 40) + " 33 " + (hy + 4) + " C26 " + (hy + 22) + " 14 " + (hy + 26) + " 0 " + (hy + 22) + " C-14 " + (hy + 26) + " -26 " + (hy + 22) + " -33 " + (hy + 4) + " Z", o.beard, false, 1.6);
  // الوش
  var ex = o.expr || "calm", blink = (t % 3.7) < 0.12 ? 0.2 : 1;
  g += E(-13, hy - 4, 3.6, 4.6 * blink, "#1b222b", 0) + E(13, hy - 4, 3.6, 4.6 * blink, "#1b222b", 0);
  var br = ex == "worry" ? "M-21 " + (hy - 12) + " L-7 " + (hy - 17) + " M21 " + (hy - 12) + " L7 " + (hy - 17) : "M-21 " + (hy - 15) + " Q-14 " + (hy - 19) + " -7 " + (hy - 15) + " M21 " + (hy - 15) + " Q14 " + (hy - 19) + " 7 " + (hy - 15);
  g += pth(br, o.hair == "grey" ? "#9aa3aa" : "#1d1714", 3);
  if (o.glasses) g += '<rect x="-25" y="' + (hy - 12) + '" width="20" height="15" rx="4" fill="none" stroke="#1b222b" stroke-width="2.4"/><rect x="5" y="' + (hy - 12) + '" width="20" height="15" rx="4" fill="none" stroke="#1b222b" stroke-width="2.4"/>' + pth("M-5 " + (hy - 5) + " H5", "#1b222b", 2.4);
  g += pth("M0 " + (hy - 2) + " L-4 " + (hy + 10) + " H3", "#9c6a52", 2);
  if (o.mask) g += shape("M-30 " + (hy + 6) + " Q0 " + (hy + 2) + " 30 " + (hy + 6) + " L26 " + (hy + 30) + " Q0 " + (hy + 40) + " -26 " + (hy + 30) + " Z", "#8fd3e0", false, 1.8);
  else if (ex == "worry") g += pth("M-10 " + (hy + 22) + " Q0 " + (hy + 15) + " 10 " + (hy + 22), "#7a3b32", 3);
  else if (ex == "happy") g += shape("M-13 " + (hy + 15) + " Q0 " + (hy + 32) + " 13 " + (hy + 15) + " Z", "#7a3b32", false, 1.8);
  else if (ex == "smile") g += pth("M-11 " + (hy + 16) + " Q0 " + (hy + 25) + " 11 " + (hy + 16), "#7a3b32", 3);
  else g += pth("M-9 " + (hy + 19) + " H9", "#7a3b32", 3);
  return G(x, y + b, s, g);
}
var MAN = { shirt: "#2f8f9d", pants: "#2a3550", beard: "#2a211c" };
var WIFE = { hair: "hijab", hijab: "#b34a6a", hijab2: "#8e3553", dress: "#d9a441", shirt: "#d9a441", skin: "#e2ad8c" };
var DOC = { hair: "grey", coat: 1, shirt: "#3d7ea6", pants: "#34495e", glasses: 1, steth: 1, skin: "#d29b7c" };
function mixo(a, b) { var r = {}, k; for (k in a) r[k] = a[k]; for (k in b) r[k] = b[k]; return r; }

// ══ خلفيات ══
function nightRoom(t) {
  var s = '<rect x="-600" y="-600" width="1840" height="2400" fill="' + WALLN + '"/>' + '<rect x="-600" y="820" width="1840" height="900" fill="' + FLOORN + '"/>' + neon(pth("M-600 820 H1240", CY, 2, "none", ' opacity=".45"'));
  s += R(400, 150, 170, 220, "#0a1622", 3, 8, ' stroke="' + CY + '" stroke-opacity=".5"') + pth("M485 150 V370 M400 260 H570", CY, 2, "none", ' opacity=".4"') + circle(530, 200, 22, "#f3f0d8", false, 0) + circle(540, 194, 20, "#0a1622", false, 0);
  for (var i = 0; i < 7; i++) s += circle(410 + hash(i) * 150, 160 + hash(i + 3) * 190, 1.6, "#fff", false, 0);
  s += glow(110, 330, 160, "glowA", 0.35 + 0.05 * Math.sin(t * 3)) + pth("M110 330 V820", "#3a4a58", 5) + shape("M70 330 L150 330 L130 270 L90 270 Z", "#e0b04a", false, 2);
  return s;
}
function orRoom(t) {
  var s = '<rect x="-600" y="-600" width="1840" height="2400" fill="#10232f"/>' + '<rect x="-600" y="860" width="1840" height="900" fill="#0c1b25"/>' + neon(pth("M-600 860 H1240", GRN, 2, "none", ' opacity=".4"'));
  s += glow(320, 170, 300, "glowW", 0.25) + pth("M320 -100 V110", "#5d7180", 6) + shape("M220 110 H420 L390 170 H250 Z", "#c7d3db", false, 2.4) + E(320, 172, 70, 10, "#fff8dc", 0, ' opacity=".9"');
  // مونيتور
  s += R(470, 330, 140, 100, "#06121a", 3, 8, ' stroke="' + GRN + '" stroke-opacity=".6"');
  var d = ""; for (var i = 0; i <= 60; i++) { var xx = 478 + i * 2.1, ph = ((i / 60) * 2 + t * 1.2) % 1, yy = 390 - (ph > 0.45 && ph < 0.5 ? 34 : ph > 0.5 && ph < 0.55 ? -14 : 0); d += (i ? " L" : "M") + f(xx) + " " + f(yy); }
  return s + neon(pth(d, GRN, 2.4));
}

// ══ أيقونات ══
function pills(x, y, s, t) { var g = R(-46, -60, 92, 120, "#d06b3a", 2.6, 12) + R(-52, -92, 104, 36, "#e9f3f8", 2.4, 8) + R(-32, -26, 64, 48, "#e9f3f8", 1.8, 4) + T("Rx", 0, 8, 26, DK, 900); [[-80, 70], [70, 64], [92, 40]].forEach(function (p, i) { g += G(p[0], p[1], 1, R(-16, -8, 32, 16, i ? "#7be0d0" : "#e9f3f8", 2, 8) + line(0, -8, 0, 8, INK, 1.4), 30 + i * 40 + Math.sin(t * 2 + i) * 6); }); return G(x, y, s, g); }
function syringe(x, y, s, rot, push) { push = push || 0; var g = R(-80, -18, 124, 36, "#173a50", 2.6, 6) + R(-76 + 60 * push, -14, 116 - 60 * push, 28, SAL, 0, 4, ' opacity=".6"') + pth("M44 0 H110", INK, 3) + R(-92 + 60 * push, -7, 16, 14, "#8aa3b5", 1.6) + R(-126 + 60 * push, -22, 30, 44, "#8aa3b5", 2, 4) + pth("M" + (-92 + 60 * push) + " 0 H" + (-126 + 60 * push), INK, 6); for (var i = 0; i < 5; i++) g += pth("M" + (-46 + i * 18) + " -18 V-6", INK, 1.6); return G(x, y, s, g, rot); }
function grape(x, y, s) { var g = pth("M0 -62 q8 -18 26 -20", "#8fbf6a", 5) + shape("M4 -66 C30 -90 60 -70 40 -52 C30 -60 16 -62 4 -66 Z", "#5f8f3a", false, 2); [[0, -40], [-22, -26], [22, -26], [0, -10], [-18, 8], [18, 8], [0, 28]].forEach(function (p) { g += circle(p[0], p[1], 17, "#7d4a9a", false, 2) + circle(p[0] - 5, p[1] - 6, 4, "#c6a6d6", false, 0); }); return G(x, y, s, g); }
function balloon(x, y, s, k, t) { var w = lerp(20, 62, k), h = lerp(40, 86, k), g = pth("M0 " + f(h) + " q10 30 -6 60", INK, 2) + '<ellipse cx="0" cy="0" rx="' + f(w) + '" ry="' + f(h) + '" fill="' + RED + '" fill-opacity=".85" stroke="' + INK + '" stroke-width="2.4"/>' + E(-w * 0.35, -h * 0.4, w * 0.18, h * 0.16, "#fff", 0, ' opacity=".5"'); return G(x, y, s, g, Math.sin(t * 2) * 5); }
function sugarCube(x, y, s) { var c = function (cx, cy) { return shape("M" + (cx - 20) + " " + (cy - 8) + " L" + cx + " " + (cy - 18) + " L" + (cx + 20) + " " + (cy - 8) + " L" + cx + " " + (cy + 2) + " Z", "#f4f8fa", false, 2) + shape("M" + (cx - 20) + " " + (cy - 8) + " L" + cx + " " + (cy + 2) + " L" + cx + " " + (cy + 26) + " L" + (cx - 20) + " " + (cy + 16) + " Z", "#cfdbe2", false, 2) + shape("M" + (cx + 20) + " " + (cy - 8) + " L" + cx + " " + (cy + 2) + " L" + cx + " " + (cy + 26) + " L" + (cx + 20) + " " + (cy + 16) + " Z", "#9fb2be", false, 2); }; return G(x, y, s, c(-22, 10) + c(22, 10) + c(0, -18)); }
function clockW(x, y, r, frac, t) { var a = frac * 6.283 - Math.PI / 2, g = glow(0, 0, r * 1.6, "glowC", 0.4) + '<circle r="' + r + '" fill="#0a1824" stroke="' + CY + '" stroke-width="4" filter="url(#neon)"/>'; for (var i = 0; i < 12; i++) { var q = i / 12 * 6.283; g += line(Math.cos(q) * r * 0.82, Math.sin(q) * r * 0.82, Math.cos(q) * r * 0.94, Math.sin(q) * r * 0.94, CY, 3); } g += '<path d="M0 0 L' + f(Math.cos(a) * r * 0.8) + ' ' + f(Math.sin(a) * r * 0.8) + ' A' + f(r * 0.8) + ' ' + f(r * 0.8) + ' 0 ' + (frac > 0.5 ? 1 : 0) + ' 0 0 ' + f(-r * 0.8) + ' Z" fill="' + AMB + '" opacity=".25"/>'; g += line(0, 0, Math.cos(a) * r * 0.78, Math.sin(a) * r * 0.78, AMB, 5) + line(0, 0, 0, -r * 0.5, INK, 6) + circle(0, 0, 6, INK, false, 0); return G(x, y, 1, g); }
function calPage(x, y, txt, sub, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; return G(x, y, k, R(-80, -90, 160, 180, "#0d2232", 3, 10, ' stroke="' + CY + '" filter="url(#neon)"') + R(-80, -90, 160, 44, CYD, 0, 10) + circle(-40, -90, 7, INK, false, 0) + circle(40, -90, 7, INK, false, 0) + T(sub || "أسبوع", 0, -58, 22, "#fff", 800) + T(txt, 0, 46, 66, AMB, 900)); }
function bacterium(x, y, s, t, i) { var g = ""; for (var k = 0; k < 6; k++) { var a = k / 6 * 6.283 + Math.sin(t * 3 + k) * 0.2; g += pth("M" + f(Math.cos(a) * 26) + " " + f(Math.sin(a) * 20) + " q" + f(Math.cos(a) * 16) + " " + f(Math.sin(a) * 6) + " " + f(Math.cos(a) * 24) + " " + f(Math.sin(a) * 18), "#9be07b", 2.4); } g += E(0, 0, 30, 22, "#3b8a3c", 2.4, ' stroke="#9be07b"') + circle(-8, -4, 4, "#9be07b", false, 0) + circle(10, 6, 3, "#9be07b", false, 0); return G(x + Math.sin(t * 2 + (i || 0)) * 6, y + Math.cos(t * 1.7 + (i || 0)) * 6, s, g, t * 20 + (i || 0) * 40); }
function shield(x, y, s, k) { return pbub(x, y, k, G(0, 0, s || 1, glow(0, 0, 90, "glowC", 0.6) + '<path d="M0 -60 L50 -40 C50 10 30 40 0 60 C-30 40 -50 10 -50 -40 Z" fill="#0e3346" stroke="' + CY + '" stroke-width="4" filter="url(#neon)"/>' + pth("M-18 0 L-4 14 L22 -16", GRN, 7))); }
function ruler(x, y, h, k) { if (k <= 0) return ""; var g = R(-18, 0, 36, h * k, "#2c4a5e", 2.4, 4, ' stroke="' + AMB + '"'); for (var i = 0; i * 20 < h * k; i++) g += line(-18, i * 20, i % 5 ? -6 : 4, i * 20, AMB, 2); return G(x, y, 1, g); }
function magnifier(x, y, s, t) { return G(x, y, s, glow(0, 0, 90, "glowC", 0.4) + '<circle r="56" fill="rgba(79,209,232,.12)" stroke="' + INK + '" stroke-width="8"/><circle r="56" fill="none" stroke="' + CY + '" stroke-width="3" filter="url(#neon)"/>' + pth("M40 40 L100 100", "#8a6a4a", 16) + E(-18, -22, 12, 8, "#fff", 0, ' opacity=".35"'), -10 + Math.sin(t * 2) * 6); }
function bar(x, yB, w, h, col, k, lbl, val) { var hh = h * ease(k); var g = '<rect x="' + f(x - w / 2) + '" y="' + f(yB - hh) + '" width="' + w + '" height="' + f(hh) + '" rx="8" fill="' + col + '" fill-opacity=".35" stroke="' + col + '" stroke-width="3" filter="url(#neon)"/>'; if (k > 0.2) g += T(val, x, yB - hh - 18, 40, col, 900); return g + T(lbl, x, yB + 44, 26, INK, 800); }
function implantIcon(x, y, s, on) { var c = on ? SAL : "#3a5163"; return G(x, y, s, R(-26, -40, 14, 70, c, 2, 7, ' fill-opacity=".7"') + R(-8, -40, 14, 70, c, 2, 7, ' fill-opacity=".7"') + circle(22, -26, 13, c, false, 2) + E(16, 42, 9, 11, c, 2)); }

// ══ كارت الصفحة (مشهد المتابعة) بالستايل الغامق ══
var FBB = "#1877f2";
function pageCardN(t, followed, k) {
  if (k <= 0) return ""; var ink0 = INK; INK = "#1b222b"; var g = "", RC = "M-80 0 A80 80 0 1 0 80 0 A80 80 0 1 0 -80 0 Z";
  g += '<rect x="40" y="150" width="560" height="780" rx="26" fill="#ffffff" stroke="' + CY + '" stroke-width="3" filter="url(#neon)"/>';
  g += clipD("M40 176 Q40 150 66 150 L574 150 Q600 150 600 176 L600 330 L40 330 Z", R(40, 150, 560, 180, "#f2dfe4", 0) + heart(210, 250, 3.2 + 0.08 * Math.sin(t * 4), "#c8323a") + heart(360, 230, 2.6, "#fff6f6") + T("شكراً", 120, 310, 34, "#c9a23a", 900));
  var av = '<circle r="80" fill="#cfe3ec"/>' + person(-34, 190, 0.5, t, mixo(MAN, { expr: "happy" })) + person(36, 190, 0.48, t, mixo(WIFE, { expr: "happy" }));
  g += G(470, 330, 1, '<circle r="90" fill="#fff" stroke="#b9c2ca" stroke-width="8"/>' + clipD(RC, av) + '<circle r="80" fill="none" stroke="#1b222b" stroke-width="2"/>' + circle(62, 62, 17, "#2fa84f", false, 3));
  g += T("محبة - m7ba", 250, 470, 40, "#1b222b", 900) + T("منشئ محتوى ريلز", 270, 515, 24, "#6b7680", 700);
  g += T("المتابعون ٢٫٧ مليون", 320, 570, 24, "#1b222b", 800);
  g += R(330, 620, 240, 70, followed ? "#e4e6eb" : FBB, 2.4, 16) + T(followed ? "متابَع" : "متابعة", 450, 666, 30, followed ? "#1b222b" : "#fff", 900);
  g += R(70, 620, 240, 70, "#e4e6eb", 2.4, 16) + T("مراسلة", 190, 666, 30, "#1b222b", 800);
  g += R(470, 730, 100, 54, "#dbe7fb", 0, 27) + T("الكل", 520, 767, 26, FBB, 800) + T("الصور", 400, 767, 26, "#6b7680", 700) + T("ريلز", 290, 767, 26, "#6b7680", 700);
  g += line(70, 820, 570, 820, "#e4e6eb", 3) + R(70, 850, 300, 18, "#e4e6eb", 0, 9) + R(70, 885, 420, 18, "#e4e6eb", 0, 9);
  INK = ink0;
  return G(320, 540, k, G(-320, -540, 1, g));
}
function likeIconN(x, y, k, t) { return pbub(x, y, k, glow(0, 0, 100, "glowC", 0.7) + '<circle r="54" fill="' + FBB + '" stroke="#fff" stroke-width="3"/>' + G(0, 4, 0.9 + 0.06 * Math.sin(t * 8), '<path d="M-22 -2 L-8 -2 L4 -30 C8 -40 20 -36 18 -24 L14 -8 L30 -8 C40 -8 42 2 38 8 L30 30 C28 36 22 38 16 38 L-8 38 L-8 -2 M-22 -2 L-22 38 L-10 38 L-10 -2 Z" fill="#fff" stroke="#fff" stroke-width="2"/>')); }
function tapHand(x, y, s, press) { return G(x, y + 10 * press, s, '<path d="M-14 0 C-14 -20 14 -20 14 0 V60 C40 50 60 64 56 90 L46 150 H-30 L-52 80 C-60 60 -40 52 -26 70 L-14 84 Z" fill="' + SKIN + '" stroke="#1b222b" stroke-width="3"/>' + '<path d="M-6 4 h12" stroke="#9c6a52" stroke-width="2"/>'); }
function hx(c) { return [parseInt(c.substr(1, 2), 16), parseInt(c.substr(3, 2), 16), parseInt(c.substr(5, 2), 16)]; }
function mix(a, b, k) { k = clamp(k); var A = hx(a), B = hx(b); return "rgb(" + A.map(function (v, i) { return Math.round(lerp(v, B[i], k)); }).join(",") + ")"; }
function callout(n, x, y, k) { return pbub(x, y, k, glow(0, 0, 50, "glowA", 0.7) + '<circle r="26" fill="rgba(8,18,28,.95)" stroke="' + AMB + '" stroke-width="3" filter="url(#neon)"/>' + T(n, 0, 10, 28, AMB, 900)); }
