// ══ الست رقم ٢ من الأمام (من فيديو الكعب والفيلر) ══
// وش الست رقم ٢ من الأمام، مرسوم من جديد بتظليل ناعم (المشهدين 0 و4)
function lwk(s, k) { return s.replace(/stroke-width="([\d.]+)"/g, function (_, w) { return 'stroke-width="' + (w * k).toFixed(3) + '"'; }); }
var BDEFS = '<defs><radialGradient id="bSkin" cx=".45" cy=".42" r=".68"><stop offset="0" stop-color="#fbdcc3"/><stop offset=".62" stop-color="#f4c8a8"/><stop offset="1" stop-color="#dfa27f"/></radialGradient>'
  + '<linearGradient id="bNeck" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cf9170"/><stop offset=".45" stop-color="#eebb99"/><stop offset="1" stop-color="#f4c8a8"/></linearGradient>'
  + '<linearGradient id="bHair" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1f1410"/><stop offset=".3" stop-color="#4a3022"/><stop offset=".55" stop-color="#2b1d16"/><stop offset=".8" stop-color="#4a3022"/><stop offset="1" stop-color="#1f1410"/></linearGradient>'
  + '<linearGradient id="bBl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b9676f"/><stop offset=".5" stop-color="#d98b91"/><stop offset="1" stop-color="#b9676f"/></linearGradient>'
  + '<linearGradient id="bTr" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b59e75"/><stop offset=".5" stop-color="#d8c39c"/><stop offset="1" stop-color="#b59e75"/></linearGradient>'
  + '<radialGradient id="bCheek"><stop offset="0" stop-color="#ee7f6c" stop-opacity=".5"/><stop offset="1" stop-color="#ee7f6c" stop-opacity="0"/></radialGradient>'
  + '<radialGradient id="bShade"><stop offset="0" stop-color="#b86f50" stop-opacity=".5"/><stop offset="1" stop-color="#b86f50" stop-opacity="0"/></radialGradient>'
  + '<radialGradient id="bLight"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>'
  + '<radialGradient id="bIris"><stop offset="0" stop-color="#2a170c"/><stop offset=".5" stop-color="#8a5630"/><stop offset=".85" stop-color="#a86f3e"/><stop offset="1" stop-color="#4a2a15"/></radialGradient>'
  + '<linearGradient id="bLipU" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8737a"/><stop offset="1" stop-color="#a9444f"/></linearGradient>'
  + '<linearGradient id="bLipL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c75c66"/><stop offset=".55" stop-color="#e4868b"/><stop offset="1" stop-color="#bf5661"/></linearGradient>'
  + '<radialGradient id="bIn"><stop offset="0" stop-color="#ffd9cf"/><stop offset="1" stop-color="#f0a09b"/></radialGradient>'
  + '<radialGradient id="bGel" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="#f2fdff"/><stop offset=".45" stop-color="#a4e0ec"/><stop offset="1" stop-color="#4fa9c2"/></radialGradient></defs>';
function el(x, y, a, b, id, o) { return '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(a) + '" ry="' + f(b) + '" fill="url(#' + id + ')"' + (o != null ? ' opacity="' + f(o) + '"' : "") + '/>'; }
function fp(d, c, o) { return '<path d="' + d + '" fill="' + c + '"' + (o != null ? ' opacity="' + o + '"' : "") + '/>'; }
function fs(d, c, w, col) { return '<path d="' + d + '" fill="' + c + '" stroke="' + (col || INK) + '" stroke-width="' + w + '" stroke-linejoin="round"/>'; }
// الشفايف: p امتلاء، see شفافية، gel كمية الفيلر جوه (الأبعاد حوالين مركز الشفايف)
function lipsB(p, see, gel, t) {
  var W = 60 + 5 * p, U = 19 + 13 * p, L = 24 + 17 * p, s = "", i;
  var mid = "C" + f(-W * 0.6) + " 1 " + f(-W * 0.3) + " -4 -14 -1 C-6 1 -4 4 0 4 C4 4 6 1 14 -1 C" + f(W * 0.3) + " -4 " + f(W * 0.6) + " 1 " + f(W) + " 0";
  var dim = "C" + f(W * 0.6) + " 1 " + f(W * 0.3) + " -4 14 -1 C6 1 4 4 0 4 C-4 4 -6 1 -14 -1 C" + f(-W * 0.3) + " -4 " + f(-W * 0.6) + " 1 " + f(-W) + " 0";
  var top = "C" + f(-W * 0.72) + " " + f(-U * 0.5) + " " + f(-W * 0.42) + " " + f(-U) + " -15 " + f(-U) + " C-8 " + f(-U) + " -5 " + f(-U * 0.78) + " 0 " + f(-U * 0.76) + " C5 " + f(-U * 0.78) + " 8 " + f(-U) + " 15 " + f(-U) + " C" + f(W * 0.42) + " " + f(-U) + " " + f(W * 0.72) + " " + f(-U * 0.5) + " " + f(W) + " 0";
  var dU = "M" + f(-W) + " 0 " + top + " " + dim + " Z", dL = "M" + f(-W) + " 0 " + mid + " C" + f(W * 0.74) + " " + f(L * 0.7) + " " + f(W * 0.4) + " " + f(L * 1.06) + " 0 " + f(L * 1.06) + " C" + f(-W * 0.4) + " " + f(L * 1.06) + " " + f(-W * 0.74) + " " + f(L * 0.7) + " " + f(-W) + " 0 Z";
  s += el(0, L * 1.06 + 9, 40, 11, "bShade", 0.75) + fs(dU, "url(#bLipU)", 1.5, "#7d2f38") + fs(dL, "url(#bLipL)", 1.5, "#7d2f38");
  var cr = ""; for (i = -3; i <= 3; i++) if (i) cr += P_("M" + i * 10 + " 6 q" + f(i * 0.9) + " " + f(L * 0.3) + " " + f(i * 0.4) + " " + f(L * 0.62) + " M" + i * 10 + " -5 q" + f(i * 0.6) + " " + f(-U * 0.25) + " " + f(-i * 0.4) + " " + f(-U * 0.5), "#9a3a45", 0.8);
  s += op(0.35 * (1 - see), cr);
  if (see > 0) {
    var g = '<rect x="-80" y="-50" width="160" height="110" fill="url(#bIn)" opacity=".8"/>', v = "";
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (q) { var Y = q[1] < 0 ? -U * 0.4 : L * 0.45; v += P_("M" + q[0] * W * 0.95 + " " + q[1] * 1.5 + " C" + q[0] * 44 + " " + f(Y * 0.5) + " " + q[0] * 26 + " " + f(Y * 1.1) + " 0 " + f(Y * 0.8) + " M" + q[0] * 38 + " " + f(Y * 0.72) + " q" + -q[0] * 6 + " " + f(Y * 0.7) + " " + -q[0] * 14 + " " + f(Y * 0.8) + " M" + q[0] * 22 + " " + f(Y * 0.96) + " q" + -q[0] * 5 + " " + f(Y * 0.5) + " " + -q[0] * 13 + " " + f(Y * 0.5), "#d5483f", 1.5); });
    g += op(0.75, v);
    if (gel > 0) {
      var bl = function (d, k, hx, hy) { return '<path d="' + d + '" fill="url(#bGel)" fill-opacity=".92" stroke="#3f93a8" stroke-width="1.1" transform="translate(' + f(hx) + ' ' + f(hy) + ') scale(' + f(k) + ') translate(' + f(-hx) + ' ' + f(-hy) + ')"/>'; };
      var w = 1.2 * Math.sin(t * 3), kU = ease(clamp(gel * 1.9)), kV = ease(clamp(gel * 1.9 - 0.35)), kL = ease(clamp(gel * 1.7 - 0.45));
      [[1, kU], [-1, kV]].forEach(function (q) { if (q[1] <= 0) return; var m = q[0], X = function (x) { return f(m * x); }; g += bl("M" + X(7) + " " + f(-U * 0.44) + " C" + X(8) + " " + f(-U * 0.86 + w * 0.4) + " " + X(24) + " " + f(-U * 0.92) + " " + X(34) + " " + f(-U * 0.7) + " C" + X(44) + " " + f(-U * 0.5) + " " + X(51 + w) + " " + f(-U * 0.3) + " " + X(46) + " " + f(-U * 0.22) + " C" + X(34) + " " + f(-U * 0.16) + " " + X(8) + " " + f(-U * 0.2) + " " + X(7) + " " + f(-U * 0.44) + " Z", q[1], m * 27, -U * 0.5) + op(q[1], el(m * 24, -U * 0.68, 9, U * 0.09, "bLight")); });
      if (kL > 0) g += bl("M-46 " + f(L * 0.26) + " C-30 " + f(L * 0.16) + " 30 " + f(L * 0.16) + " 46 " + f(L * 0.26) + " C" + f(50 + w) + " " + f(L * 0.4) + " 30 " + f(L * 0.84) + " 0 " + f(L * 0.86 + w * 0.5) + " C-30 " + f(L * 0.84) + " " + f(-50 - w) + " " + f(L * 0.4) + " -46 " + f(L * 0.26) + " Z", kL, 0, L * 0.5) + op(kL, el(-12, L * 0.38, 20, L * 0.08, "bLight"));
    }
    s += op(see, clipD(dU, g) + clipD(dL, g)) + op(see, '<path d="' + dU + '" fill="none" stroke="#b34d58" stroke-width="2.6"/><path d="' + dL + '" fill="none" stroke="#b34d58" stroke-width="2.6"/>');
  }
  s += P_("M" + f(-W) + " 0 " + mid, "#6b242d", 2);
  return s + el(-4, L * 0.6, 24, L * 0.17, "bLight", 1 - 0.55 * see) + el(-15, -U * 0.72, 9, 2.6, "bLight", 0.8) + el(15, -U * 0.72, 9, 2.6, "bLight", 0.8);
}
function eyeB(d, gx, gy, bl) {   // d = ‎-1 شمال، 1 يمين
  var E_ = "M-40 7 C-28 -17 10 -25 42 -7 C28 15 -16 20 -40 7 Z", s = "", x = gx * 9 * d, y = gy * 5 - 3;
  s += el(0, -18, 50, 20, "bShade", 0.45);
  if (bl > 0.5) return '<g transform="scale(' + d + ' 1)">' + s + fp("M-40 7 C-28 -17 10 -25 42 -7 C28 15 -16 20 -40 7 Z", "#efbf9f") + P_("M-40 7 C-20 20 24 16 44 -6", "#1c1210", 4.4) + '</g>';
  s += clipD(E_, '<rect x="-50" y="-34" width="100" height="64" fill="#fffaf4"/><circle cx="' + f(x) + '" cy="' + f(y) + '" r="18.5" fill="url(#bIris)" stroke="#3a2010" stroke-width="1.4"/><circle cx="' + f(x) + '" cy="' + f(y) + '" r="7.6" fill="#120b08"/><circle cx="' + f(x + 6 * d) + '" cy="' + f(y - 6) + '" r="4.4" fill="#fff"/><circle cx="' + f(x - 6 * d) + '" cy="' + f(y + 6) + '" r="2" fill="#fff" opacity=".8"/>' + fp("M-50 -34 H50 V-6 C20 -20 -20 -16 -42 8 Z", "#6b3b28", 0.28)) + circle(-37, 6, 2.6, "#e79a8c", false, 0);
  s += fp("M-42 9 C-30 -20 10 -30 42 -10 C48 -9 54 -14 58 -20 C56 -8 50 -1 42 -3 C12 -19 -22 -12 -42 9 Z", "#1c1210") + P_("M30 -15 q8 -6 11 -14 M18 -20 q5 -7 6 -14 M5 -22 q2 -7 1 -13 M-9 -20 q-1 -6 -4 -11", "#1c1210", 1.8) + P_("M-30 12 C-10 20 20 17 40 -3", "#a56a50", 1.3) + P_("M-34 -9 C-18 -31 16 -37 44 -21", "#b87b5d", 1.7);
  s += fp("M-38 -45 C-16 -56 18 -60 54 -36 C22 -51 -8 -47 -36 -38 C-41 -38 -42 -43 -38 -45 Z", "#3b261b");
  return '<g transform="scale(' + d + ' 1)">' + s + '</g>';
}
function headW2(t, o) {
  o = o || {}; var s = "", bl = o.shut || Math.sin(t * 1.3 + 0.6) > 0.992 ? 1 : 0, sw = 3 * Math.sin(t * 1.4);
  [-1, 1].forEach(function (d) { s += el(d * 152, 116, 6, 6, "bLight") + circle(d * 151, 62, 8.5, "#fdf8ee", false, 1.4) + circle(d * 151 - 2.5, 59, 2.6, "#fff", false, 0); });
  s += fs("M0 -205 C-108 -205 -152 -120 -148 -30 C-146 40 -138 96 -108 150 C-80 198 -36 236 0 236 C36 236 80 198 108 150 C138 96 146 40 148 -30 C152 -120 108 -205 0 -205 Z", "url(#bSkin)", 2, "#8a5136");
  s += el(-86, 82, 46, 34, "bCheek") + el(86, 82, 46, 34, "bCheek") + el(0, 222, 46, 20, "bShade", 0.35) + el(0, -90, 70, 50, "bLight", 0.35);
  s += el(-24, 18, 11, 48, "bShade", 0.4) + el(24, 18, 11, 48, "bShade", 0.4) + el(0, 34, 9, 44, "bLight", 0.7) + el(0, 82, 26, 10, "bShade", 0.6) + el(1, 66, 11, 8, "bLight", 0.9);
  s += P_("M-23 74 C-29 66 -26 56 -19 55 M23 74 C29 66 26 56 19 55", "#a7654a", 1.8) + P_("M-9 82 C-4 86 4 86 9 82", "#a7654a", 1.7) + fp("M-20 77 C-16 71 -8 74 -8 80 C-12 83 -18 82 -20 77 Z M20 77 C16 71 8 74 8 80 C12 83 18 82 20 77 Z", "#7d4330");
  s += el(-5, 104, 3.5, 13, "bShade", 0.7) + el(5, 104, 3.5, 13, "bShade", 0.7);
  s += G(-70, 0, 1, eyeB(-1, o.gx || 0, o.gy || 0, bl)) + G(70, 0, 1, eyeB(1, o.gx || 0, o.gy || 0, bl)) + G(0, 146, 1, lipsB(o.p || 0, o.see || 0, o.gel || 0, t));
  if (o.sm) s += P_("M-60 146 q-7 -2 -10 -9 M60 146 q7 -2 10 -9", "#7d2f38", 2.4) + P_("M-78 128 q-7 12 -2 24 M78 128 q7 12 2 24", "#c98d6b", 1.8);
  // مقدمة الشعر: فرق في الجنب ونازل ناعم على الجنبين
  s += fs("M34 -218 C-70 -244 -172 -190 -172 -50 C-174 60 " + f(-186 + sw) + " 190 " + f(-190 + sw) + " 330 C-170 350 -146 340 -136 312 C-150 220 -138 130 -146 50 C-146 -20 -128 -70 -92 -104 C-50 -140 10 -160 34 -218 Z", "url(#bHair)", 2, "#140d0a");
  s += fs("M34 -218 C120 -230 176 -170 172 -50 C174 60 " + f(186 + sw) + " 190 " + f(190 + sw) + " 330 C170 350 146 340 136 312 C150 220 138 130 146 50 C146 -30 128 -96 92 -136 C72 -158 44 -180 34 -218 Z", "url(#bHair)", 2, "#140d0a");
  s += op(0.6, P_("M20 -210 C-60 -200 -140 -140 -152 -30 C-158 80 " + f(-168 + sw) + " 200 " + f(-168 + sw) + " 310 M4 -196 C-50 -178 -112 -130 -134 -60 M48 -208 C110 -200 154 -130 158 -30 C162 80 " + f(168 + sw) + " 200 " + f(168 + sw) + " 310", "#8a5f42", 2.2));
  return s;
}
// الجزء العلوي: شعر ورا + رقبة + بلوزة
function bustB(t, o) {
  var sw = 3 * Math.sin(t * 1.4), s = BDEFS;
  s += fs("M0 -232 C-130 -238 -186 -160 -182 -30 C-184 120 " + f(-200 + sw) + " 280 " + f(-196 + sw) + " 520 L" + f(196 + sw) + " 520 C" + f(200 + sw) + " 280 184 120 182 -30 C186 -160 130 -238 0 -232 Z", "url(#bHair)", 2, "#140d0a");
  s += fs("M-56 170 L-60 300 C-90 340 -150 350 -190 370 L0 500 L190 370 C150 350 90 340 60 300 L56 170 Z", "url(#bNeck)", 2, "#8a5136");
  s += fs("M-64 312 C-120 344 -210 352 -248 400 C-262 450 -214 640 -206 740 C-206 800 -226 850 -236 900 L236 900 C226 850 206 800 206 740 C214 640 262 450 248 400 C210 352 120 344 64 312 C50 370 22 410 0 432 C-22 410 -50 370 -64 312 Z", "url(#bBl)", 2.2, "#5e2f34");
  s += fs("M-64 312 L-100 334 L-42 430 L0 474 L0 432 C-24 408 -52 368 -64 312 Z M64 312 L100 334 L42 430 L0 474 L0 432 C24 408 52 368 64 312 Z", "#a85c64", 1.8, "#5e2f34") + P_("M-24 318 C-40 312 -60 316 -78 330 M24 318 C40 312 60 316 78 330", "#b87b5d", 1.8) + P_("M0 474 V880", "#a85c64", 2) + [540, 640, 740, 840].map(function (y) { return circle(0, y, 6, "#f3dcd6", false, 1.4); }).join("");
  return s + (o && o.mid || "") + headW2(t, o);
}
// الست رقم ٢ من الأمام كاملة: الوش الناعم بتاع فيديو الفيلر، ودراعات بتتحرك، وكعب أو حافية
// o: l/r = [كوع, إيد] بإحداثيات الجسم · heel 0..1 · worry · sm · gx/gy
function armF(d, el_, ha) {
  var A0 = Math.atan2(ha[1] - el_[1], ha[0] - el_[0]), e = [ha[0] - 14 * Math.cos(A0), ha[1] - 14 * Math.sin(A0)], B = function (w, c, x) { return '<path d="' + p + '" fill="none" stroke="' + c + '" stroke-width=\'' + w + '\'' + (x || "") + "/>"; };
  var p = "M" + d * 226 + " 452 Q" + f(el_[0]) + " " + f(el_[1]) + " " + f(e[0]) + " " + f(e[1]), a = Math.atan2(ha[1] - el_[1], ha[0] - el_[0]) * 180 / Math.PI;
  var hand = '<g transform="translate(' + f(ha[0]) + ' ' + f(ha[1]) + ') rotate(' + f(a) + ') scale(1 ' + (d * (ha[1] < 700 ? -1 : 1)) + ')">'
    + fs("M-20 -27 C10 -34 40 -34 62 -36 C92 -38 118 -34 118 -24 C124 -22 126 -10 120 -6 C124 0 122 11 114 13 C116 22 108 30 96 29 C70 34 20 32 -20 27 Z", "url(#bSkin)", 2, "#8a5136") + fs("M8 -24 C22 -52 46 -66 60 -60 C68 -52 52 -40 44 -26 Z", "url(#bSkin)", 2, "#8a5136") + P_("M74 -20 H116 M74 -5 H118 M74 11 H112", "#b87b5d", 1.7) + '</g>';
  var nx = -Math.sin(A0) * 52, ny = Math.cos(A0) * 52, cap = '<circle cx="' + d * 226 + '" cy="452" r="';
  return G(ha[0], ha[1], 1.18, G(-ha[0], -ha[1], 1, hand)) + cap + '55" fill="#5e2f34"/>' + B(110, "#5e2f34") + cap + '50" fill="#cc7c83"/>' + B(100, "#cc7c83") + B(34, "#dc979c", ' opacity=".45"')
    + P_("M" + f(e[0] + nx) + " " + f(e[1] + ny) + " L" + f(e[0] - nx) + " " + f(e[1] - ny), "#5e2f34", 4) + P_("M" + f(e[0] + nx - 26 * Math.cos(A0)) + " " + f(e[1] + ny - 26 * Math.sin(A0)) + " L" + f(e[0] - nx - 26 * Math.cos(A0)) + " " + f(e[1] - ny - 26 * Math.sin(A0)), "#a85c64", 3);
}
function shoeF(d, h) {   // مقدمة القدم من قدام: كعب مدبب أو حافية
  var x = d * 118, s = "";
  if (h > 0.5) return fs("M" + (x - 52) + " 2560 L" + (x + 52) + " 2560 C" + (x + 60) + " 2620 " + (x + 34) + " 2690 " + (x + 12 * d) + " 2728 C" + (x + 4 * d) + " 2738 " + (x - 6) + " 2736 " + (x - 8) + " 2726 C" + (x - 34) + " 2690 " + (x - 60) + " 2620 " + (x - 52) + " 2560 Z", "#1c1819", 2.4) + fs("M" + (x - 42) + " 2556 H" + (x + 42) + " Q" + (x + 30) + " 2606 " + x + " 2622 Q" + (x - 30) + " 2606 " + (x - 42) + " 2556 Z", "url(#bSkin)", 2, "#8a5136") + P_("M" + (x + 22) + " 2636 Q" + (x + 18) + " 2670 " + (x + 8) + " 2696", "#fff", 5, ' opacity=".55"');
  s += fs("M" + (x - 48) + " 2550 C" + (x - 62) + " 2600 " + (x - 66) + " 2640 " + (x - 60) + " 2664 L" + (x + 60) + " 2664 C" + (x + 66) + " 2640 " + (x + 62) + " 2600 " + (x + 48) + " 2550 Z", "url(#bSkin)", 2, "#8a5136");
  for (var i = 4; i >= 0; i--) { var w = i ? 12.5 : 19, q = x - d * (44 - (i ? 31 + (i - 1) * 23 : 0)), y = 2670 - i * 5; s += '<ellipse cx="' + q + '" cy="' + y + '" rx="' + w + '" ry="' + (w * 1.25) + '" fill="url(#bSkin)" stroke="#8a5136" stroke-width="2"/><ellipse cx="' + q + '" cy="' + (y + w * 0.45) + '" rx="' + w * 0.6 + '" ry="' + w * 0.6 + '" fill="#c8303c"/>'; }
  return s;
}
function bodyF(t, o) {
  var s = "", b = 6 * Math.sin(t * 1.6), L = o.l || [[-318, 760], [-296, 1090 + b]], Rr = o.r || [[318, 760], [296, 1090 + b]];
  s += shoeF(-1, o.heel || 0) + shoeF(1, o.heel || 0);
  s += fs("M-226 860 C-256 1040 -262 1240 -250 1420 L-226 2570 H-26 L-8 1300 H8 L26 2570 H226 L250 1420 C262 1240 256 1040 226 860 Z", "url(#bTr)", 2.4, "#6b5836") + P_("M0 900 V1290 M-140 1300 L-128 2540 M140 1300 L128 2540 M-216 960 q40 60 10 130 M216 960 q-40 60 -10 130", "#a18a60", 2.2);
  var up = function (a) { return o.hold || a[1][1] < 700; };
  var low = (up(L) ? "" : armF(-1, L[0], L[1])) + (up(Rr) ? "" : armF(1, Rr[0], Rr[1])), hi = (up(L) ? armF(-1, L[0], L[1]) : "") + (up(Rr) ? armF(1, Rr[0], Rr[1]) : "");
  var h = bustB(t, o);
  if (o.worry) h = h.replace(/<path d="M-38 -45 /g, '<path transform="rotate(' + f(15 * o.worry) + ' 10 -46)" d="M-38 -45 ');
  return s + low + h + (o.hold ? "%%B%%" : "") + hi;
}
function GB(x, y, s, inner) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + s.toFixed(4) + ')">' + inner + '</g>'; }   // G بيقرّب المقاس لرقم عشري واحد

// الست رقم ٢ واقفة من الأمام. (x,y) بين العينين. o.hold = رسمة البيبي بإحداثيات جسمها
function momF(x, y, s, t, o) { var pt = 8 * Math.sin(t * 5); if (o.hold) { o.l = [[-335, 860], [-110, 1235]]; o.r = [[335, 830], [150, 1010 + pt]]; } return GB(x, y, s, lwk(bodyF(t, o), Math.pow(1 / s, .72) * 1.15).replace("%%B%%", function () { return o.hold; })); }
function babyIn(t, m) { return topB(40, 850, 1.75, t, { m: m || "calm", tilt: 3 * Math.sin(t * 2) }); }
