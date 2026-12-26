// ══ رسومات فيلر الشفايف: قطاع الشفة lipSec()، شبكة الجل net()، الست رقم ٢ من قدام wF()، شفايف lipsF()، شريان ves() ══
var HR3 = "#2b1d16", HR3D = "#4a3226", HR3L = "#6a4a38", SW3 = "#cf7f86", SW3D = "#ad6068", GEL = "#a9dde6", GELD = "#3f93a8", WAT = "#6db4dd", LIPC = "#cf6a6c", LIPD = "#a8434c", GLOVE = "#7fa9cf", MUSM = "#c8695a", ENZ = "#7ea04a";
function bgC(c) { return '<rect x="-600" y="-600" width="1840" height="2300" fill="' + c + '"/>'; }
function lb(px, py, lx, ly, text, col, k, sz) { k = clamp(k); if (k <= 0) return ""; var z = sz || 34, up = ly < py; return line(px, py, lerp(px, lx, k), lerp(py, ly + (up ? 12 : -z * 0.9), k), INK, 2.6) + circle(px, py, 6, col, false, 1.8) + op((k - 0.5) * 2, '<g stroke="#f8f2e4" stroke-width="9" stroke-linejoin="round" paint-order="stroke">' + T(text, lx, ly, z, col, 900) + '</g>'); }
function magnL(x, y, r, inner, k, tx, ty) { var kk = clamp(k * 1.5); return (kk > 0 && tx != null ? P_("M" + f(tx) + " " + f(ty) + " L" + f(lerp(tx, x, kk)) + " " + f(lerp(ty, y, kk)), INK, 3.4, ' stroke-dasharray="9 8"') + circle(tx, ty, 9, "none", false, 3.4) : "") + inset(x, y, r, inner, k - 0.2) + (k > 0.4 ? circle(x, y, r, "none", false, 6) : ""); }

// ── شفايف من قدام (النص عند خط الشفة، العرض ±230). o: p امتلاء 0..1.2، c ركن الفم (سالب ابتسامة)، col، open، sw ──
function lipsD(p, c, o) { var hu = 48 + 48 * p, hl = 58 + 58 * p, w = 226 + 10 * p, q = o || 0;
  return { u: "M" + -w + " " + c + " C-150 " + f(-hu * 0.7) + " -76 " + f(-hu * 1.3) + " -40 " + f(-hu * 1.14) + " C-18 " + f(-hu * 1.04) + " -10 " + f(-hu * 0.88) + " 0 " + f(-hu * 0.86) + " C10 " + f(-hu * 0.88) + " 18 " + f(-hu * 1.04) + " 40 " + f(-hu * 1.14) + " C76 " + f(-hu * 1.3) + " 150 " + f(-hu * 0.7) + " " + w + " " + c + " C130 " + f(4 - q) + " 60 " + f(-4 - q) + " 0 " + f(8 - q) + " C-60 " + f(-4 - q) + " -130 " + f(4 - q) + " " + -w + " " + c + " Z",
    l: "M" + -w + " " + c + " C-130 " + f(4 + q) + " -60 " + f(-4 + q) + " 0 " + f(8 + q) + " C60 " + f(-4 + q) + " 130 " + f(4 + q) + " " + w + " " + c + " C160 " + f(hl * 0.95 + q) + " 74 " + f(hl * 1.3 + q) + " 0 " + f(hl * 1.3 + q) + " C-74 " + f(hl * 1.3 + q) + " -160 " + f(hl * 0.95 + q) + " " + -w + " " + c + " Z", hu: hu, hl: hl }; }
function lipsF(x, y, s, o) {
  o = o || {}; var p = o.p || 0, c = o.c || 0, D = lipsD(p, c, o.open), col = o.col || LIPC, w = o.sw || 4, g = "";
  if (o.open) g += shape("M-200 " + c + " C-120 " + -o.open + " 120 " + -o.open + " 200 " + c + " C120 " + f(o.open + 14) + " -120 " + f(o.open + 14) + " -200 " + c + " Z", "#6e2a2c", false, w);
  g += shape(D.u, col, false, w) + shape(D.l, col, false, w);
  g += '<path d="' + D.u + '" fill="' + LIPD + '" opacity=".28"/>';
  for (var i = -5; i <= 5; i++) { if (!i) continue; g += P_("M" + i * 30 + " " + f(16 + (o.open || 0)) + " q" + i * 1.6 + " " + f(D.hl * 0.36) + " " + i * 1.2 + " " + f(D.hl * 0.62), LIPD, w * 0.5, ' opacity=".45"') + P_("M" + i * 28 + " " + f(-6 - (o.open || 0)) + " q" + i + " " + f(-D.hu * 0.22) + " " + i * 1.4 + " " + f(-D.hu * 0.42), LIPD, w * 0.5, ' opacity=".45"'); }
  g += P_("M-70 " + f(D.hl * 0.62 + (o.open || 0)) + " C-30 " + f(D.hl * 0.78 + (o.open || 0)) + " 20 " + f(D.hl * 0.78 + (o.open || 0)) + " 56 " + f(D.hl * 0.64 + (o.open || 0)), "#fbe3dc", w * (1.6 + 1.6 * p), ' opacity=".75"');
  if (o.patch) g += clipD(D.u + " " + D.l, o.patch);
  return G(x, y, s, g + (o.ex ? o.ex(D) : ""));
}
// ── الست رقم ٢ من قدام (الأصل بين العينين). o: gx gy lid brow، p امتلاء الشفايف، red احمرار حواليها، c، open، patch، ex ──
function wF(x, y, s, t, o) {
  o = o || {}; var g = "", l = o.lid || 0, br = o.brow || 0, sw = 4 * Math.sin(t * 1.5), bl = Math.sin(t * 1.1 + 1) > 0.985 ? 0.9 : l;
  // شعر طويل مفرود نازل ورا الكتاف
  g += shape("M0 -276 C-140 -280 -214 -180 -210 -40 C-212 120 " + f(-222 + sw) + " 300 " + f(-214 + sw) + " 640 L" + f(214 - sw) + " 640 C" + f(222 - sw) + " 300 212 120 210 -40 C214 -180 140 -280 0 -276 Z", HR3, true, 3.4);

  g += shape("M-280 620 C-270 440 -180 380 -76 356 L76 356 C180 380 270 440 280 620 L280 1100 L-280 1100 Z", SW3, true, 3.4);
  g += shape("M-54 214 L-60 352 C-50 400 -20 436 0 470 C20 436 50 400 60 352 L54 214 Z", SKINS, false, 3) + shape("M-62 340 L-100 366 L-34 470 L0 500 L0 468 C-30 430 -56 392 -62 340 Z M62 340 L100 366 L34 470 L0 500 L0 468 C30 430 56 392 62 340 Z", SW3D, false, 3);
  [-1, 1].forEach(function (d) { g += '<g transform="scale(' + d + ' 1)">' + shape("M150 60 C186 120 " + f(204 + sw * d) + " 300 " + f(190 + sw * d) + " 610 C168 630 140 628 122 606 C138 430 150 300 128 190 Z", HR3, true, 3) + P_("M164 130 C182 260 178 420 166 600 M150 200 C160 330 156 460 144 600", HR3L, 3) + '</g>'; });
  [-1, 1].forEach(function (d) { g += '<g transform="scale(' + d + ' 1)">' + shape("M162 -14 C190 -36 206 -14 198 20 C193 54 180 72 162 62 Z", SKINB, false, 3) + circle(180, 74, 12, "#f8f3e6", false, 2.6) + circle(176, 70, 3.4, "#fff", false, 0) + '</g>'; });
  g += shape("M-166 -70 C-176 40 -166 120 -122 190 C-84 244 -40 272 0 272 C40 272 84 244 122 190 C166 120 176 40 166 -70 C158 -204 -158 -204 -166 -70 Z", SKINB, false, 3.4);
  g += '<path d="M166 -70 C176 40 166 120 122 190 C84 244 40 272 0 272 C64 246 126 164 136 -30 Z" fill="#dc9f7b" opacity=".28"/><ellipse cx="-100" cy="92" rx="34" ry="24" fill="#ee8f7c" opacity=".32"/><ellipse cx="100" cy="92" rx="34" ry="24" fill="#ee8f7c" opacity=".32"/>';
  g += shape("M-172 -10 C-200 -150 -140 -262 10 -262 C150 -258 200 -150 172 -10 C166 -80 146 -130 86 -178 C40 -120 -60 -92 -126 -84 C-150 -70 -164 -44 -172 -10 Z", HR3, true, 3.2) + P_("M86 -178 C50 -150 -20 -138 -90 -128 M96 -206 C40 -226 -40 -214 -110 -176 M110 -190 C136 -160 152 -120 158 -80", HR3L, 4) + P_("M60 -210 C20 -190 -50 -170 -120 -140", HR3D, 3.4);
  [-1, 1].forEach(function (d) { g += P_("M" + d * 120 + " " + f(-46 + 6 * br) + " C" + d * 98 + " " + f(-76 + 2 * br) + " " + d * 62 + " " + f(-74 - 4 * br) + " " + d * 40 + " " + f(-58 - 16 * br), HR3D, 8.5); });
  g += eyeF(-78, 0, o.gx || 0, o.gy || 0, bl, { ghost: 0 }) + eyeF(78, 0, o.gx || 0, o.gy || 0, bl, { ghost: 0 });
  if (bl < 0.9) [-1, 1].forEach(function (d) { var yy = 44 * bl; g += P_("M" + d * 142 + " " + f(-4 + yy * 0.3) + " l" + d * 14 + " -12 M" + d * 130 + " " + f(-18 + yy * 0.7) + " l" + d * 12 + " -14 M" + d * 114 + " " + f(-28 + yy) + " l" + d * 8 + " -14", INK, 4); });
  g += P_("M-6 40 C-10 62 -24 78 -20 90 C-10 101 10 101 20 90 C24 80 16 74 12 66", INK, 2.8) + P_("M-11 92 q5 -5 8 2 M11 92 q-5 -5 -8 2", INK, 2);
  if (o.red) g += op(o.red, '<ellipse cx="0" cy="162" rx="' + f(88 + 3 * Math.sin(t * 5)) + '" ry="52" fill="#d8483c" opacity=".3"/>');
  g += lipsF(0, 164, 0.27, { p: o.p || 0, c: o.c == null ? -16 : o.c, open: o.open, col: o.lcol, patch: o.patch, sw: 9 });
  return G(x, y, s, g + (o.ex || ""));
}

// ── سلسلة حمض الهيالورونيك: خيط بحبات متبادلة ──
function chain(P, n, r, k, col) { k = k == null ? 1 : clamp(k); if (k <= 0) return ""; var Q = [], s = "", i, m = 26; for (i = 0; i <= m; i++) Q.push(along(P, i / m * k)); s += P_(poly(Q), INK, r * 1.05) + P_(poly(Q), col || BLUE, r * 0.62); for (i = 0; i < n; i++) if (i / (n - 1) <= k) { var q = along(P, i / (n - 1)); s += i % 2 ? circle(q[0], q[1], r, "#f0b25a", false, r * 0.22) : hex(q[0], q[1], r * 1.12, "#7fb3d5", r * 0.22); } return s; }
function hex(x, y, r, col, w) { var P = []; for (var i = 0; i < 6; i++) P.push([x + r * Math.cos(i * Math.PI / 3), y + r * Math.sin(i * Math.PI / 3)]); return shape(poly(P) + " Z", col, false, w); }
function wavy(x0, x1, y, amp, wl, ph) { var P = []; for (var i = 0; i <= 24; i++) { var x = lerp(x0, x1, i / 24); P.push([x, y + amp * Math.sin(x / wl + ph)]); } return P; }
// مقص الإنزيم: وش مبتسم على شكل باك-مان أخضر بيقفل بقه
function enz(x, y, s, t, rot, open) { var a = (open == null ? 0.18 + 0.3 * Math.abs(Math.sin(t * 7)) : open) * 1.6, r = 34, c = Math.cos(a), n = Math.sin(a); return G(x, y, s, '<path d="M0 0 L' + f(r * c) + ' ' + f(-r * n) + ' A' + r + ' ' + r + ' 0 1 0 ' + f(r * c) + ' ' + f(r * n) + ' Z" fill="' + ENZ + '" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>' + '<path d="M-22 10 a24 24 0 0 0 18 15" stroke="#b9d28a" stroke-width="5" fill="none" stroke-linecap="round"/>' + circle(-4, -17, 5, INK, false, 0), rot || 0); }
// ── شبكة الجل: 5 خيوط ووصلات. o: x وصلات 0..1، cut تقطيع 0..1، wat مية 0..1، sep تباعد الخيوط ──
var NY = [-128, -64, 0, 64, 128];
function net(x, y, s, t, o) {
  o = o || {}; var g = "", X = o.x == null ? 1 : o.x, cut = o.cut || 0, wat = o.wat || 0, i, j, hw = o.hw || 210;
  function yy(i, px) { return NY[i] * (1 + 0.12 * (o.puff || 0)) + 13 * Math.sin(px / 46 + i * 1.9 + t * (X > 0.9 && !cut ? 0.5 : 1.3)); }
  if (o.gel) g += op(o.gel, '<path d="M-' + (hw + 34) + ' -20 C-' + (hw + 40) + ' -170 -120 -196 0 -190 C130 -196 ' + (hw + 44) + ' -160 ' + (hw + 34) + ' 0 C' + (hw + 40) + ' 160 120 194 0 190 C-130 196 -' + (hw + 46) + ' 150 -' + (hw + 34) + ' -20 Z" fill="' + GEL + '" fill-opacity=".6" stroke="' + GELD + '" stroke-width="6"/>' + P_("M-150 -150 C-90 -172 -20 -174 40 -170", "#fff", 10));
  for (i = 0; i < 4; i++) for (j = 0; j < 6; j++) { if ((i + j) % 2) continue; var k = pop(clamp(X * 13 - (i * 3 + j / 2)) * 0.4), kc = clamp(cut * 14 - hash(i * 7 + j) * 8.5); if (k <= 0 || kc >= 1) continue; var px = -hw + 30 + j * (2 * hw - 60) / 5, a = yy(i, px), b = yy(i + 1, px); g += op(1 - kc, line(px, a, px, lerp(a, b, clamp(k)), INK, 13) + line(px, a, px, lerp(a, b, clamp(k)), ORANGE, 8)); }
  for (i = 0; i < 5; i++) for (j = 0; j < 6; j++) { var q = clamp(cut * 9 - hash(i * 5 + j + 40) * 7), x0 = -hw + j * 2 * hw / 6, x1 = x0 + 2 * hw / 6 - (cut > 0 ? 12 * clamp(cut * 6 - i) : 0), P = []; if (q >= 1) continue; for (var m = 0; m <= 4; m++) { var pxx = lerp(x0, x1, m / 4); P.push([pxx, yy(i, pxx) + q * 40]); } g += op(1 - q, chain(P, 4, 8.5)); }
  if (wat > 0) for (i = 0; i < 4; i++) for (j = 0; j < 5; j++) { var kw = clamp(wat * 20 - (i * 5 + j)); if (kw <= 0 || (cut && hash(i + j * 3) < cut * 1.2)) continue; var wx = -hw + 60 + j * (2 * hw - 90) / 4.4 + (i % 2) * 16, wy = (yy(i, wx) + yy(i + 1, wx)) / 2; g += dropS(wx, wy + 2, 0.62 * kw * (1 + 0.06 * Math.sin(t * 4 + i + j)), WAT); }
  return G(x, y, s, g);
}

// ══ قطاع الشفتين من الجنب، الوش لليمين. o: v انتفاخ 0..1.2، g حجم الجل 0..1، ves توسيع الشعيرات، fl سوايل، red، wat، hole، rad ══
function UPL(v) { return [[300, 232], [400, 236], [446, 262], [440, 322], [452, 384], [476 + 12 * v, 430 - 8 * v], [522 + 48 * v, 452 - 20 * v], [548 + 78 * v, 502 - 8 * v], [538 + 68 * v, 550 + 12 * v], [498 + 32 * v, 576 + 14 * v], [440, 580 + 8 * v], [396, 560], [372, 480], [356, 380], [336, 290]]; }
function LOL(v) { return [[398, 604], [440, 598 + 8 * v], [498 + 30 * v, 604 + 12 * v], [532 + 58 * v, 640 + 8 * v], [526 + 54 * v, 690 + 14 * v], [480 + 16 * v, 734 + 8 * v], [440, 780], [438, 824], [472, 890], [492, 970], [470, 1060], [440, 1180], [320, 1180], [334, 900], [352, 780], [374, 690]]; }
function closed(P) { var n = P.length, d = "M" + f(P[0][0]) + " " + f(P[0][1]); for (var i = 0; i < n; i++) { var a = P[(i + n - 1) % n], b = P[i], c = P[(i + 1) % n], e = P[(i + 2) % n]; d += " C" + f(b[0] + (c[0] - a[0]) / 6) + " " + f(b[1] + (c[1] - a[1]) / 6) + " " + f(c[0] - (e[0] - b[0]) / 6) + " " + f(c[1] - (e[1] - b[1]) / 6) + " " + f(c[0]) + " " + f(c[1]); } return d + " Z"; }
function GC(v) { return [496 + 46 * v, 508 - 2 * v]; }     // مركز الجل في الشفة اللي فوق
function gelB(x, y, r, t) { var P = []; for (var i = 0; i < 9; i++) { var a = i / 9 * 6.283, q = r * (1 + 0.1 * Math.sin(i * 2.3 + t * 1.4)); P.push([x + Math.cos(a) * q * 1.12, y + Math.sin(a) * q * 0.92]); } var d = closed(P), s = '<path d="' + d + '" fill="' + GEL + '" fill-opacity=".93" stroke="' + GELD + '" stroke-width="3.4"/>', n = ""; for (i = -4; i <= 4; i++) n += P_(poly(wavy(x - r * 1.3, x + r * 1.3, y + i * r * 0.27, r * 0.05, r * 0.2, i + t * 0.6)), BLUE, 2) + (i < 4 ? [-3, -1, 1, 3].map(function (j) { var xx = x + (j + (i & 1)) * r * 0.28; return line(xx, y + i * r * 0.27, xx, y + (i + 1) * r * 0.27, ORANGE, 2); }).join("") : ""); return s + clipD(d, n) + P_("M" + f(x - r * 0.62) + " " + f(y - r * 0.46) + " q" + f(r * 0.2) + " " + f(-r * 0.22) + " " + f(r * 0.46) + " " + f(-r * 0.24), "#fff", 4.4); }
var CAPS = function (v) { return [[[425, 545], [452, 556], [486 + 22 * v, 556 + 10 * v], [520 + 50 * v, 536 + 6 * v]], [[425, 545], [440, 520], [454 + 4 * v, 470], [500 + 40 * v, 464 - 16 * v], [528 + 60 * v, 488 - 10 * v]], [[428, 640], [462, 636], [498 + 30 * v, 634 + 10 * v]], [[428, 640], [452, 680], [492 + 20 * v, 700 + 8 * v]]]; };
function lipSec(t, o) {
  o = o || {}; var v = o.v || 0, U = UPL(v), L = LOL(v), du = closed(U), dl = closed(L), s = paper() + bgC("#e3edee"), i, gw = o.g || 0;
  // المناخير والوش من ورا
  s += shape("M-300 -400 H470 C470 -200 500 -60 566 60 C612 120 616 176 572 206 C530 226 488 214 446 262 C400 290 330 250 300 232 L-300 260 Z", SKINB, true, 3.4) + P_("M552 178 C536 164 508 168 500 190", INK, 3.4);
  // تجويف الفم والعضم والسنان
  s += R(-300, 236, 640, 960, "#a8545a", 0) + shape("M-300 232 H330 C346 300 352 360 340 402 L250 402 C200 380 100 392 -300 392 Z", "#e58f8b", true, 3) + shape("M-300 232 H286 L300 352 L262 372 L-300 330 Z", BONE, true, 2.4);
  s += shape("M-300 1200 V800 C60 790 200 812 244 800 L336 800 C350 880 340 1000 330 1200 Z", "#e58f8b", true, 3) + shape("M-300 1200 V880 L286 860 L304 1200 Z", BONE, true, 2.4);
  s += shape("M-300 640 C-60 560 120 566 210 610 C250 640 230 700 170 730 C60 770 -140 780 -300 780 Z", "#d9767a", true, 3);
  s += shape("M250 392 C276 372 318 376 340 398 C362 470 366 560 356 604 C346 618 330 616 322 602 C300 540 262 470 250 392 Z", "#fdfaf0", true, 3) + shape("M256 806 C276 826 318 824 334 800 C350 740 348 660 338 622 C328 612 314 614 308 628 C290 690 262 740 256 806 Z", "#fdfaf0", true, 3);
  // الشفتين
  [[du, U, 0], [dl, L, 1]].forEach(function (q) {
    s += '<path d="' + q[0] + '" fill="#f6cfa8" stroke="' + INK + '" stroke-width="4"/>';
    var inn = "", lo = q[2];
    for (i = 0; i < 26; i++) { var fy = lo ? 760 + hash(i) * 420 : 246 + hash(i) * 180; inn += '<circle cx="' + f((lo ? 400 : 400) + hash(i + 5) * 70 - 14) + '" cy="' + f(fy) + '" r="' + f(8 + 6 * hash(i + 9)) + '" fill="#f7dc96" stroke="#d9b45e" stroke-width="1.8"/>'; }
    var M = lo ? [[384, 1100], [392, 900], [402, 780], [420, 700], [452, 660]] : [[362, 240], [386, 340], [404, 430], [428, 494], [462, 520]];
    inn += P_(smooth(M), INK, 45) + P_(smooth(M), MUSM, 40); for (i = -1; i <= 1; i++) inn += '<g transform="translate(' + i * 11 + ' 0)">' + P_(smooth(M), "#9c4438", 2.4) + '</g>';
    if (o.red) inn += '<circle cx="' + f(510 + 40 * v) + '" cy="' + (lo ? 670 : 510) + '" r="' + f(130 + 6 * Math.sin(t * 5)) + '" fill="#e0402f" opacity="' + f(0.3 * o.red) + '"/>';
    if (o.fl) for (i = 0; i < 46; i++) { var a = hash(i) * 6.283, r = 18 + 90 * ((hash(i + 3) + t * 0.12) % 1); inn += op(o.fl * 0.9, circle((lo ? 500 : 505) + 40 * v + Math.cos(a) * r, (lo ? 668 : 512) + Math.sin(a) * r * 0.62, 5 + 3 * hash(i + 8), i % 4 ? "#f7e3a0" : WAT, false, 1.4)); }
    s += clipD(q[0], inn + P_(q[0], "#eaa58b", 24) + P_(poly(lo ? q[1].slice(1, 6) : q[1].slice(5, 11)), LIPC, 0.1));
    s += clipD(q[0], P_(smooth(lo ? q[1].slice(0, 6) : q[1].slice(5, 12)), LIPC, 38) + P_(smooth(lo ? q[1].slice(11).concat([q[1][0]]) : q[1].slice(11)), "#d98482", 26));
    s += '<path d="' + q[0] + '" fill="none" stroke="' + INK + '" stroke-width="4"/>';
  });
  // شعيرات وشريان
  var wv = 5 + 7 * (o.ves || 0); CAPS(v).forEach(function (P, j) { s += P_(smooth(P), INK, wv + 3.4) + P_(smooth(P), "#d8483c", wv); if (o.fl || o.ves) s += flow(P, t, 4, "#f3a49a", 0.5, 2.6 + 1.6 * (o.ves || 0)); });
  [[425, 545], [428, 640]].forEach(function (q) { s += circle(q[0], q[1], 17, "#b8362c", false, 3.4) + circle(q[0], q[1], 9 + Math.sin(t * 6) * 1.4, "#ef7a68", false, 0); });
  if (gw > 0) { var c = GC(v), c2 = [488 + 44 * v, 672 + 6 * v]; if (o.wat) for (i = 0; i < 16; i++) { var wa = i / 16 * 6.283 + 0.2, wp = (t * 0.5 + hash(i)) % 1, rr = lerp(105, 30, wp); s += op(o.wat * Math.sin(wp * Math.PI), dropS(c[0] + Math.cos(wa) * rr, c[1] + Math.sin(wa) * rr * 0.72, 0.42, WAT)); } s += gelB(c[0], c[1], 40 * gw * (1 + 0.42 * v), t); if (o.both) s += gelB(c2[0], c2[1], 33 * gw * (1 + 0.42 * v), t + 2); }
  if (o.hole) { var h = HP3(v); s += circle(h[0], h[1], 26 + 9 * Math.sin(t * 7), "none", false, 0) + '<circle cx="' + f(h[0]) + '" cy="' + f(h[1]) + '" r="' + f(24 + 9 * Math.abs(Math.sin(t * 4))) + '" fill="none" stroke="#d8382c" stroke-width="6" opacity=".85"/>' + circle(h[0], h[1], 7, "#8c1f1a", false, 2.4); }
  return s;
}
function HP3(v) { return [522 + 48 * v, 452 - 20 * v]; }   // مكان دخول الإبرة
// ── سرنجة الفيلر: الطرف (0,0) والجسم لفوق. k نسبة اللي اتحقن، glove إيد الدكتور ──
function syG(x, y, s, rot, k, o) {
  o = o || {}; var L = 130 * (1 - k), g = line(0, 0, 0, -92, INK, 6.4) + line(0, -4, 0, -92, "#c9ced3", 2.6) + shape("M-9 -92 L-15 -122 H15 L9 -92 Z", o.col || "#e39a3b", false, 2.8) + R(-24, -282, 48, 162, "#f2f8fa", 3.2, 7) + R(-20, -126 - L, 40, L, o.liq || GEL, 0) + P_("M-12 " + f(-132 - L * 0.8) + " V-136", "#fff", 5) + R(-20, -138 - L, 40, 13, INK, 0) + line(0, -138 - L, 0, -322 - L * 0.8, "#aab2b8", 11) + R(-30, -334 - L * 0.8, 60, 14, "#aab2b8", 2.8, 6) + R(-42, -290, 84, 13, "#aab2b8", 2.8, 6);
  for (var i = 0; i < 5; i++) g += line(8, -146 - i * 26, 22, -146 - i * 26, INK, 2.4);
  if (o.glove) { g += shape("M34 -170 C70 -200 120 -230 190 -250 L260 -140 C190 -120 110 -110 60 -120 Z", GLOVE, true, 3.2) + [[-196, 0], [-226, 3], [-256, 8]].map(function (q) { return R(-34 + q[1], q[0], 82, 28, GLOVE, 3, 14); }).join("") + P_("M60 -262 C50 -330 30 -350 4 " + f(-340 - L * 0.8), INK, 35) + P_("M60 -262 C50 -330 30 -350 4 " + f(-340 - L * 0.8), GLOVE, 29) + shape("M182 -262 L272 -128 L460 -230 L360 -390 Z", "#f3f0e6", true, 3.2); }
  return G(x, y, s, g, rot);
}
// ── شريان بالطول: o: plug سدة جل 0..1 (جوه)، sq ضغط من بره 0..1، stop الدم واقف 0..1، en إنزيم ──
function rbc(x, y, s, a) { return G(x, y, s, E(0, 0, 21, 14, "#d8382c", 3) + E(0, 0, 10, 5.4, "#a8261d", 0), a); }
function ves(y, t, o) {
  o = o || {}; var g = "", sq = o.sq || 0, H = 62, X = 350, i, top = [], bot = [], x;
  for (x = -80; x <= 720; x += 20) { var n = sq * 50 * Math.exp(-Math.pow((x - X) / 88, 2)); top.push([x, y - H + n]); bot.unshift([x, y + H - n * 0.15]); }
  var d = poly(top) + " " + poly(bot).replace("M", "L") + " Z";
  g += '<path d="' + d + '" fill="#f3b0a2" stroke="' + INK + '" stroke-width="30" stroke-linejoin="round"/><path d="' + d + '" fill="#f3b0a2" stroke="#c4473a" stroke-width="23" stroke-linejoin="round"/>';
  var inn = "", st = o.stop || 0; for (i = 0; i < 26; i++) { var p = (hash(i * 3) + t * 0.32) % 1, xf = lerp(-90, 730, p), lim = X - 96, xs = lerp(-90, lim, hash(i * 3)) + 3 * Math.sin(t * 5 + i), px = lerp(xf, xs, st), yy = y + (hash(i + 20) - 0.5) * 78; if (sq > 0) yy = lerp(yy, y + 22, sq * Math.exp(-Math.pow((px - X) / 100, 2))); if (st > 0.5 && i > 21) continue; inn += rbc(px, yy, 0.86, 20 * Math.sin(i + t)); }
  g += clipD(d, inn); if (o.plug > 0) g += clipD(d, G(X, y, 1, G(0, 0, 1, '<g transform="scale(' + f(1.55 * (0.4 + 0.6 * o.plug)) + ' ' + f(0.4 + 0.6 * o.plug) + ')">' + gelB(0, 0, 70, t) + '</g>')));
  if (sq > 0) g += op(sq * 2, gelB(X, lerp(y - 190, y - 104, sq), 84, t));
  return g;
}
function tissue() { var s = paper() + bgC("#f7d3b4"), i; for (i = 0; i < 40; i++) s += '<path d="M' + f(-60 + hash(i) * 740) + ' ' + f(hash(i + 60) * 1050) + ' q30 -18 64 0 q30 16 60 -2" stroke="#e3a583" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>'; return s; }
// ── بقرة من قدام ──
function cow(x, y, s, t) {
  var e = 6 * Math.sin(t * 2.4), g = "", bl = Math.sin(t * 1.3) > 0.97 ? 0.95 : 0.12;
  [-1, 1].forEach(function (d) { g += '<g transform="scale(' + d + ' 1)">' + shape("M96 -176 C120 -230 170 -250 190 -300 C214 -240 190 -170 130 -146 Z", "#efe4c6", true, 3.4) + G(120, -110, 1, shape("M0 0 C40 -44 120 -46 160 -8 C130 40 50 46 0 30 Z", d > 0 ? "#fbf7ec" : "#4a3428", true, 3.4) + shape("M24 6 C54 -20 100 -22 128 -4 C100 20 54 24 24 14 Z", "#eba99a", false, 2), e) + '</g>'; });
  g += shape("M-130 -170 C-60 -206 60 -206 130 -170 C150 -80 128 40 112 130 C100 210 -100 210 -112 130 C-128 40 -150 -80 -130 -170 Z", "#fbf7ec", true, 3.6) + shape("M-130 -170 C-90 -192 -50 -196 -30 -194 C-14 -120 -20 -40 -60 10 C-90 30 -124 10 -134 -30 C-146 -90 -142 -140 -130 -170 Z", "#4a3428", true, 3);
  g += shape("M-26 -196 C-10 -232 30 -226 34 -194 C22 -168 -10 -166 -26 -196 Z", "#c9a06a", true, 2.8);
  g += shape("M-124 110 C-110 60 110 60 124 110 C140 190 80 226 0 226 C-80 226 -140 190 -124 110 Z", "#eeb0a2", true, 3.6) + E(-52, 126, 17, 24, "#8a4c46", 3, ' transform="rotate(16 -52 126)"') + E(52, 126, 17, 24, "#8a4c46", 3, ' transform="rotate(-16 52 126)"') + P_("M-54 186 C-20 204 20 204 54 186", INK, 4);
  return G(x, y, s, g + eyeC(-76, -52, 0.62, bl) + eyeC(76, -52, 0.62, bl));
}
function eyeC(x, y, s, l) { var d = "M-58 0 C-46 -52 46 -52 58 0 C46 44 -46 44 -58 0 Z"; return G(x, y, s, clipD(d, '<rect x="-70" y="-60" width="140" height="120" fill="#fbf8f0"/>' + E(0, 0, 40, 36, "#4a2c1a", 3) + E(0, 0, 25, 13, "#120d0a", 0) + circle(13, -14, 8, "#fff", false, 0) + '<rect x="-70" y="-60" width="140" height="' + f(20 + 90 * l) + '" fill="#c9a488" stroke="' + INK + '" stroke-width="3"/>') + '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="7"/>' + P_("M-50 -28 l-14 -14 M-28 -40 l-8 -18 M50 -28 l14 -14 M28 -40 l8 -18", INK, 5)); }
// ── ديك من الجنب، وشه لليمين ──
function rooster(x, y, s, t, glow) {
  var b = 7 * Math.sin(t * 5), g = "", C = ["#2f6f62", "#3f8f7a", "#c4532c", "#e39a3b", "#274a66"];
  C.forEach(function (c, i) { var d = "M-120 -40 C-200 " + (-150 - i * 26) + " " + (-300 + i * 24) + " " + (-190 - i * 22 + b) + " " + (-330 + i * 30) + " " + (-40 - i * 46 + b); g += P_(d, INK, 40) + P_(d, c, 33); });
  g += P_("M-20 90 V190 M-20 190 l34 14 M-20 190 l-26 14 M30 90 V190 M30 190 l34 14 M30 190 l-26 14", INK, 15) + P_("M-20 90 V190 M-20 190 l34 14 M-20 190 l-26 14 M30 90 V190 M30 190 l34 14 M30 190 l-26 14", "#e3a03a", 9);
  g += shape("M-150 -30 C-130 60 -40 124 40 104 C120 84 150 0 140 -90 L50 -120 C10 -60 -80 -30 -150 -30 Z", "#a8502e", true, 3.6) + shape("M-100 0 C-60 -40 20 -40 50 0 C30 50 -50 70 -96 40 Z", "#2f6f62", true, 3.2) + P_("M-60 14 q26 24 56 8 M-30 -4 q26 20 54 4", "#8fc3b0", 4);
  var h = shape("M46 -60 C30 -150 40 -220 90 -240 C140 -240 150 -190 146 -140 C160 -90 150 -40 130 -10 C100 20 60 0 46 -60 Z", "#e3a03a", true, 3.6) + P_("M66 -60 q10 40 30 50 M86 -90 q10 60 30 80 M110 -100 q6 50 18 70", "#a8671e", 4);
  if (glow) h += '<circle cx="104" cy="-290" r="' + f(120 + 10 * Math.sin(t * 5)) + '" fill="url(#glowO)" opacity="' + f(glow) + '"/>';
  h += shape("M48 -226 C30 -270 40 -300 54 -312 C60 -290 70 -286 76 -286 C74 -320 88 -342 100 -350 C104 -322 112 -310 118 -306 C124 -330 138 -342 150 -344 C148 -316 152 -304 156 -298 C166 -310 176 -312 184 -310 C182 -274 166 -240 150 -228 Z", "#d8382c", true, 3.6);
  h += shape("M56 -210 C60 -250 150 -260 160 -206 C164 -170 130 -152 100 -156 C70 -160 54 -180 56 -210 Z", "#e8b04a", false, 3.4) + shape("M156 -214 L206 -196 L154 -182 Z", "#f0c64a", false, 3.4) + shape("M132 -176 C156 -172 160 -130 144 -112 C126 -120 120 -160 132 -176 Z", "#d8382c", true, 3.2) + circle(122, -212, 13, "#fff", false, 3) + circle(125, -212, 6, INK, false, 0);
  return G(x, y, s, g + G(0, 0, 1, h, 3 * Math.sin(t * 5)));
}
function dayC(x, y, s, txt, k, top) { return cal(x, y, s, txt, k, top); }
var HR4 = "#9a4f2c", HR4D = "#6e3519", SWT = "#8e4a63", SWTD = "#6f3349", TR = "#7d8a55", TRD = "#626e40", SNK = "#f4efe0";
function mama4(x, y, s, t, o) {
  o = o || {}; var g = "", b = Math.sin(t * 2.2) * 1.5, pat = o.pat ? -Math.abs(Math.sin(t * 6)) * 12 : 0, sit = o.lap || o.prone, dy = sit ? 90 : 0;
  if (sit) {
    g += R(-90, -170, 130, 18, WOOD, 2.2, 3) + R(-90, -440, 18, 290, WOOD, 2.2, 3) + R(-84, -152, 12, 152, WOOD, 2) + R(22, -152, 12, 152, WOOD, 2);
    g += limb3([[-30, -186], [86, -176], [90, -14]], TRD, 38) + shape("M70 -14 C68 -2 104 0 110 -8 L100 -14 Z", SNK, false, 2);
    g += limb3([[-20, -180], [96, -170], [102, -14]], TR, 40) + shape("M82 -14 C80 -2 118 0 122 -8 L112 -14 Z", SNK, false, 2);
  } else {
    g += shape("M-30 -250 L-36 -14 L-4 -14 L2 -190 Z", TRD, true, 2.4) + shape("M-38 -14 C-40 -2 -6 -2 2 -10 L-4 -14 Z", SNK, false, 2);
    g += shape("M-16 -250 L30 -250 L36 -14 L2 -14 Z", TR, true, 2.4) + shape("M0 -14 C-2 -2 40 0 44 -8 L36 -14 Z", SNK, false, 2) + line(14, -236, 18, -30, "#2e3850", 1.4, ' opacity=".5"');
  }
  var u = "";
  u += shape("M-26 -400 Q2 -414 30 -400 L36 -240 Q2 -230 -34 -240 Z", SWT, false, 2.4);
  u += shape("M-30 -404 Q-16 -410 -4 -404 L6 -330 L" + (sit ? "10 -236 Q-14 -228 -40 -236" : "14 -150 Q-14 -142 -46 -152") + " L-38 -300 Z", SWT, true, 2.4);
  u += shape("M22 -398 Q30 -404 36 -396 L" + (sit ? "40 -240 Q34 -236 26 -238" : "46 -160 Q36 -154 26 -158") + " L22 -300 Z", SWTD, true, 2.2);
  var back = "", front = "", bb = "";
  if (o.hold) {
    back = limb3([[-8, -392], [6, -300], [62, -276]], SWTD, 22) + circle(66, -276, 11, SKINB, false, 1.8);
    bb = '<g transform="translate(58 -398) scale(0.92) rotate(6)">' + babyF({ burp: o.bburp, cry: o.bcry, sleep: o.bsleep, stain: o.bstain }, t) + '</g>';
    front = limb3([[14, -392], [48, -318 + pat * 0.4], [86, -346 + pat]], SWT, 22) + '<path d="M84 ' + f(-358 + pat) + ' q16 -2 18 12 q-6 10 -18 6 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2"/>' + (o.pat ? patMarks(112, -354, t, 1) : "");
  } else if (o.lap) {
    bb = baby(60, -196, 0.62, SIT, t, { smile: !o.bcry, cry: o.bcry, sleep: o.bburp });
    back = limb3([[-8, -392], [-30, -300], [34, -266 + pat]], SWTD, 22) + circle(38, -266 + pat, 11, SKINB, false, 1.8);
    front = limb3([[14, -392], [70, -330], [88, -300]], SWT, 22) + '<path d="M84 -306 q18 -4 22 8 q-8 10 -22 4 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2"/>' + (o.pat ? patMarks(10, -270, t, 1) : "");
  } else if (o.prone) {
    bb = baby(60, -206, 0.62, PRONE, t, { smile: 1 });
    back = limb3([[-8, -392], [-20, -300], [0, -250]], SWTD, 22) + circle(2, -246, 10, SKINB, false, 1.8);
    front = limb3([[14, -392], [40, -300], [30, -262 + pat]], SWT, 22) + '<path d="M18 ' + f(-268 + pat) + ' q14 -8 26 0 q-4 10 -26 6 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2"/>' + (o.pat ? patMarks(34, -300, t, 1) : "");
  } else {
    back = limb3([[-8, -392], [-22, -310], [-14, -236]], SWTD, 22) + circle(-14, -230, 10, SKINB, false, 1.8);
    front = limb3([[14, -392], [22, -312], [34, -236]], SWT, 22) + circle(36, -230, 11, SKINB, false, 2);
  }
  // الراس والشعر: بوب مموّج نحاسي لحد الكتف
  var h = "";
  h += '<path d="M-50 -470 C-60 -540 20 -566 50 -520 C64 -498 60 -470 50 -452 L40 -410 C30 -396 10 -398 4 -412 L-34 -404 C-56 -414 -66 -440 -50 -470 Z" fill="' + HR4 + '" stroke="' + INK + '" stroke-width="2.2"/>';
  h += R(-6, -444, 18, 40, SKINB, 2);
  h += shape("M10 -514 C36 -516 48 -494 46 -470 C46 -452 36 -436 18 -436 C6 -436 0 -450 0 -470 C0 -494 2 -512 10 -514 Z", SKINB, false, 2.2);
  h += '<path d="M46 -480 q8 6 2 13" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2"/>';
  h += '<path d="M-36 -500 C-20 -540 30 -546 48 -510 C30 -520 18 -514 8 -502 C2 -486 -10 -478 -22 -474 Z" fill="' + HR4 + '" stroke="' + INK + '" stroke-width="1.8"/>';
  h += '<path d="M-44 -470 q10 14 0 28 q-8 14 4 26 M-26 -468 q8 14 0 28 q-6 12 4 22" stroke="' + HR4D + '" stroke-width="2.4" fill="none"/>';
  h += circle(-2, -466, 8, SKINB, false, 1.8) + '<circle cx="-2" cy="-452" r="7" fill="none" stroke="#d8b04a" stroke-width="2.6"/>';
  h += '<path d="M-24 -404 C0 -390 30 -392 40 -404 L40 -394 C30 -380 -6 -380 -26 -394 Z" fill="' + SWTD + '" stroke="' + INK + '" stroke-width="2"/>';
  var bl = Math.abs(Math.sin(t * 0.8)) > 0.97 ? 0.25 : 1;
  h += E(30, -484, 3.6, 4.4 * bl, INK, 0) + line(22, -498, 40, -500, HR4D, 2.6) + line(32, -489, 38, -492, INK, 1.6);
  if (o.worry) h += line(20, -500, 36, -494, "#3a2418", 2.6);
  if (o.smile) h += '<path d="M26 -458 q8 7 15 -1" stroke="#b8434f" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="20" cy="-466" r="7" fill="#f0a58e" opacity=".7"/>';
  else h += line(27, -456, 37, -457, "#b8434f", 3);
  g += '<g transform="translate(0 ' + f(dy + b) + ')">' + back + u + h + '</g>' + (sit ? bb : '<g transform="translate(0 ' + f(b) + ')">' + bb + '</g>') + '<g transform="translate(0 ' + f(dy + b) + ')">' + front + '</g>';
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">' + g + '</g>';
}
