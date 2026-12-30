// ══ رسومات «حلق المناخير»: مناخير من قدام noseB()، إيد بالجوانتي والإبرة needleH()، الحلق studS()، قطاع جدار المناخير secW() ══
function bgC(c) { return bgCol(c); }
var GLOVE = "#7fa8cf", GLOVED = "#5c86b0", STL = "#c3ccd4", STLD = "#8b97a3", EPI = "#f0bd98", EPID = "#c98a66", DERM = "#eb9d92", LIN = "#f7cfc0", LIND = "#cc8272", ART = "#d23a35", VEI = "#7d6bb0", GOLDN = "#ffc93a", TXT_ = "#2a2622";
var RDEFS = '<defs><linearGradient id="rod" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8b97a3"/><stop offset=".3" stop-color="#f4f8fa"/><stop offset=".6" stop-color="#aab5bf"/><stop offset="1" stop-color="#6b7681"/></linearGradient>'
  + '<radialGradient id="ballM" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".4" stop-color="#cdd6dd"/><stop offset="1" stop-color="#66727e"/></radialGradient>'
  + '<radialGradient id="nTip" cx=".45" cy=".4" r=".62"><stop offset="0" stop-color="#fde6d2"/><stop offset=".6" stop-color="#f5caab" stop-opacity=".9"/><stop offset="1" stop-color="#f0bd98" stop-opacity="0"/></radialGradient>'
  + '<linearGradient id="nSk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e2a582"/><stop offset=".3" stop-color="#f4c8a8"/><stop offset=".62" stop-color="#f8d4b8"/><stop offset="1" stop-color="#e6ac88"/></linearGradient>'
  + '<radialGradient id="nSh"><stop offset="0" stop-color="#b0664a" stop-opacity=".6"/><stop offset="1" stop-color="#b0664a" stop-opacity="0"/></radialGradient>'
  + '<radialGradient id="nHo" cx=".5" cy=".75" r=".8"><stop offset="0" stop-color="#2a0d10"/><stop offset="1" stop-color="#7a3630"/></radialGradient>'
  + '<linearGradient id="inG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#a8474b"/><stop offset="1" stop-color="#6b2329"/></linearGradient>'
  + '<linearGradient id="muc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef0b4" stop-opacity=".9"/><stop offset="1" stop-color="#c3c860" stop-opacity=".9"/></linearGradient></defs>';
function el2(x, y, a, b, id, o) { return '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(a) + '" ry="' + f(b) + '" fill="url(#' + id + ')" opacity="' + (o == null ? 1 : (+o).toFixed(3)) + '"/>'; }
// فص الحلق من قدام
function gem(x, y, r, t) {
  var s = "", i, a, b, p = [], q = []; for (i = 0; i < 8; i++) { a = i / 8 * 6.283 + 0.39; p.push([Math.cos(a) * r, Math.sin(a) * r]); q.push([Math.cos(a) * r * 0.55, Math.sin(a) * r * 0.55]); }
  s += circle(0, 0, r * 1.2, "#d9a93a", false, 2.6);
  for (i = 0; i < 8; i++) { a = p[i]; b = p[(i + 1) % 8]; var c = q[(i + 1) % 8], d = q[i], k = 0.5 + 0.5 * Math.sin(t * 2.4 + i * 1.7); s += '<path d="M' + a.map(f).join(" ") + ' L' + b.map(f).join(" ") + ' L' + c.map(f).join(" ") + ' L' + d.map(f).join(" ") + ' Z" fill="' + ["#bfe3ee", "#e9f7fb", "#9fcfe0", "#d5eef5"][i % 4] + '" stroke="' + INK + '" stroke-width="1.2"/>' + '<path d="M' + a.map(f).join(" ") + ' L' + b.map(f).join(" ") + ' L' + c.map(f).join(" ") + ' L' + d.map(f).join(" ") + ' Z" fill="#fff" opacity="' + f(k * 0.7) + '"/>'; }
  s += '<path d="M' + q.map(function (z) { return z.map(f).join(" "); }).join(" L") + ' Z" fill="#f6fdff" stroke="' + INK + '" stroke-width="1.2"/>';
  for (i = 0; i < 4; i++) { a = i / 4 * 6.283 + 0.785; s += circle(Math.cos(a) * r * 1.12, Math.sin(a) * r * 1.12, r * 0.16, "#f3cf6a", false, 1.8); }
  return G(x, y, 1, s);
}
function glint(x, y, r, k) { return k <= 0 ? "" : G(x, y, k, '<path d="M0 ' + -r + ' Q' + f(r * .12) + ' ' + f(-r * .12) + ' ' + r + ' 0 Q' + f(r * .12) + ' ' + f(r * .12) + ' 0 ' + r + ' Q' + f(-r * .12) + ' ' + f(r * .12) + ' ' + -r + ' 0 Q' + f(-r * .12) + ' ' + f(-r * .12) + ' 0 ' + -r + ' Z" fill="#fff" stroke="#e7b93c" stroke-width="1.6"/>', 0); }
// إيد بجوانتي ماسكة إبرة: السن عند (0,0) والإيد ناحية +x
function lim(d, w, c) { return P_(d, INK, w + 6) + P_(d, c, w); }
function needleH(x, y, s, rot, cut) {   // cut: طول الجزء المستخبي جوه الجلد
  var g = shape("M330 30 C350 130 430 170 540 150 L1000 190 L1000 -110 L560 -110 C450 -130 360 -90 330 30 Z", GLOVED, true, 3.2);
  g += lim("M480 120 C420 150 380 140 360 110", 58, GLOVED) + lim("M470 90 C400 130 330 118 300 74", 56, GLOVE);
  g += lim("M440 40 C370 74 300 62 236 24", 52, GLOVE);
  g += '<path d="M' + f(cut || 0) + ' 0 L' + f((cut || 0) + (cut ? 0 : 34)) + ' -6 H330 V7 H' + f(cut || 14) + ' Z" fill="url(#rod)" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>';
  g += lim("M480 -50 C390 -84 310 -74 232 -20", 54, GLOVE) + P_("M262 -52 q22 -14 48 -14 M380 -88 q14 14 10 34", GLOVED, 4) + P_("M244 -30 q14 -12 30 -14", "#b7d2ea", 7);
  return G(x, y, s, g, rot);
}
// ══ المناخير من قدام عن قرب. الحلق على الجنب اليمين عند (NX,NY) ══
var NX = 452, NY = 560;
function noseB(t, o) {
  o = o || {}; var sw = o.swell || 0, r = o.red || 0, s = RDEFS + BDEFS + glowDefs(), w = 26 * sw;
  s += '<rect x="-500" y="-500" width="1640" height="2200" fill="url(#nSk)"/>';
  s += el2(40, 640, 210, 170, "bCheek", 0.75) + el2(620, 640, 210, 170, "bCheek", 0.75);
  // جنبين القصبة + العين باينة من فوق
  s += el2(204, 230, 66, 330, "nSh", 0.75) + el2(436, 230, 66, 330, "nSh", 0.75) + el2(320, 250, 44, 330, "bLight", 0.75);
  s += P_("M232 60 C246 200 236 330 214 420 M408 60 C394 200 404 330 426 420", "#c98d6b", 3);
  s += el2(320, 712, 190, 50, "nSh", 0.8);
  // جناحين الأنف
  var wl = "M232 430 C170 452 128 520 136 592 C142 650 190 676 236 660 C262 650 270 620 266 560 Z", wr = "M408 430 C" + f(470 + w) + " " + f(452 - w * .4) + " " + f(512 + w * 1.4) + " 520 " + f(504 + w * 1.4) + " 592 C" + f(498 + w) + " " + f(650 + w * .5) + " 450 676 404 660 C378 650 370 620 374 560 Z";
  s += '<path d="' + wl + '" fill="#f6cdb8"/><path d="' + wr + '" fill="#f7d1bd"/>';
  s += '<ellipse cx="320" cy="560" rx="112" ry="106" fill="url(#nTip)"/>';
  // الفتحتين
  s += '<path d="M170 640 C184 606 236 600 272 634 C276 660 250 680 216 676 C190 674 170 662 170 640 Z" fill="url(#nHo)" stroke="' + INK + '" stroke-width="3.2"/><path d="M470 640 C456 606 404 600 368 634 C364 660 390 680 424 676 C450 674 470 662 470 640 Z" fill="url(#nHo)" stroke="' + INK + '" stroke-width="3.2"/>';
  // الأرنبة
  s += P_("M262 640 C284 694 300 700 320 700 C340 700 356 694 378 640", "#8a5136", 4) + el2(312, 520, 40, 26, "bLight", 0.95);
  s += P_("M222 436 C166 460 130 520 136 592 C140 634 162 656 176 660 M418 436 C" + f(474 + w) + " " + f(460 - w * .4) + " " + f(510 + w * 1.4) + " 520 " + f(504 + w * 1.4) + " 592 C" + f(500 + w) + " 634 478 656 464 660", "#8a5136", 4.4);
  s += P_("M236 548 C226 580 236 606 256 622 M404 548 C414 580 404 606 384 622", "#c98d6b", 3);
  // تحت: الفلتروم والشفة
  s += el2(320, 780, 26, 70, "nSh", 0.5) + P_("M292 724 q-10 50 -20 96 M348 724 q10 50 20 96", "#cf9573", 3);
  s += '<path d="M60 960 C130 900 220 830 282 830 C300 830 310 842 320 842 C330 842 340 830 358 830 C420 830 510 900 580 960 C500 944 400 950 320 958 C240 950 140 944 60 960 Z" fill="url(#bLipU)" stroke="#7d2f38" stroke-width="3"/><path d="M60 960 C140 944 240 950 320 958 C400 950 500 944 580 960 C520 1060 430 1110 320 1110 C210 1110 120 1060 60 960 Z" fill="url(#bLipL)" stroke="#7d2f38" stroke-width="3"/>' + el2(300, 1012, 90, 20, "bLight", 0.8);
  s += freck(16, 90, 560, 190, 150, 4.6) + freck(14, 575, 560, 130, 150, 4.6) + freck(8, 320, 380, 70, 170, 3.6);
  if (r > 0) s += glowC(NX + 6, NY, 190 + 8 * Math.sin(t * 6), "gR", r * 0.62) + el2(NX + 20 + w, NY - 40, 26, 14, "bLight", r * 0.6);
  if (o.stud) s += '<ellipse cx="' + (NX + 4) + '" cy="' + (NY + 9) + '" rx="' + f(31) + '" ry="29" fill="#9a4a35" opacity=".45"/>' + gem(NX + w * 0.5, NY, 23, t);
  if (o.dot) s += circle(NX, NY, 5, "#8a2a24", false, 2);
  return s + '<rect x="-500" y="-500" width="1640" height="2200" fill="url(#hatch)" opacity=".28"/>';
}
// ══ قطاع جدار المناخير. برّه شمال، جوه المناخير يمين، والنفق أفقي عند SY ══
// o: stud (0 برّه .. 1 مكانه)، raw جرح، red، sw ورم، vw توسيع الأوعية، grow بطانة 0..1، mat نضج، push محاولة القفل، close قفل النفق، cells كرات الدم
var SY = 540, X0 = 168, X1 = 472, GAP = 24;
function sedge(y, sd, sw, t) { var b = Math.exp(-Math.pow((y - SY) / 150, 2)); return sd < 0 ? X0 - 46 * sw * b + 5 * Math.sin(y / 46) : X1 + 34 * sw * b + 5 * Math.sin(y / 38 + 1); }
function gapAt(x, o, t) { var m = (x - 320) / 152, c = o.close || 0, g = GAP - (o.push || 0) * 8 * Math.exp(-m * m * 3); if (c > 0) g = g * (1 - clamp(c * 1.9 * Math.exp(-m * m * 1.1 * (1.6 - c)))); return g; }
function halfW(z, t, o) {   // z=-1 فوق، 1 تحت
  var sw = o.sw || 0, id = "hw" + (z < 0 ? "u" : "d"), far = SY + z * 760, i, y, x, s = "", raw = o.raw || 0, gr = o.grow || 0, L_ = [], R_ = [], M_ = [];
  for (y = far; z * (y - SY) > GAP; y -= z * 20) { L_.push([sedge(y, -1, sw, t), y]); R_.push([sedge(y, 1, sw, t), y]); }
  var xl = sedge(SY + z * GAP, -1, sw, t), xr = sedge(SY + z * GAP, 1, sw, t);
  for (i = 0; i <= 30; i++) { x = lerp(xl, xr, i / 30); var jag = raw * (1 - gr) * 4 * Math.sin(i * 2.3) * (i > 0 && i < 30 ? 1 : 0), e = Math.min(i, 30 - i), rd = e < 2 ? (2 - e) * 7 : 0; M_.push([x, SY + z * (gapAt(x, o, t) + jag + rd)]); }
  var P = L_.concat(M_, R_.slice().reverse()), D = "M" + P.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + " Z", ln = function (A) { return "M" + A.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L"); };
  var g = '<rect x="0" y="-300" width="640" height="1700" fill="' + DERM + '"/>';
  // ألياف
  for (i = 0; i < 24; i++) { var fx = 196 + i * 11.2, ph = i * 1.7; var d = ""; for (y = 0; y <= 760; y += 40) d += (y ? " L" : "M") + f(fx + 9 * Math.sin(y / 60 + ph) + 2 * Math.sin(t * 1.3 + i + y / 90)) + " " + f(SY + z * (GAP + 14 + y)); g += P_(d, i % 3 ? "#f6bdb0" : "#d9796f", i % 3 ? 4 : 2.6, ' opacity=".75"'); }
  if (o.red) g += glowC(320, SY, 330, "gR", o.red * (0.62 + 0.1 * Math.sin(t * 6)));
  // الأوعية
  var vw = 1 + (o.vw || 0), A = [], V = [], C = []; for (y = 720; y >= 62; y -= 30) { A.push([262 + 10 * Math.sin(y / 80), SY + z * y]); V.push([382 + 10 * Math.sin(y / 70 + 2), SY + z * y]); }
  for (i = 0; i <= 8; i++) { var q = i / 8; C.push([lerp(262 + 7, 382 + 9, q), SY + z * (62 - 18 * Math.sin(q * 3.14) - 0)]); }
  g += P_(ln(V), INK, 19 * vw + 5) + P_(ln(A), INK, 17 * vw + 5) + P_(ln(C), INK, 8 * vw + 4) + P_(ln(V), VEI, 19 * vw) + P_(ln(C), "#b34a6c", 8 * vw) + P_(ln(A), ART, 17 * vw) + P_(ln(A), "#f08a80", 4 * vw) + P_(ln(V), "#b3a5da", 4 * vw);
  var all = A.concat(C, V.slice().reverse()), n = Math.round(9 + 9 * (o.vw || 0)); for (i = 0; i < n; i++) { var p = along(all, wrap(t * (0.10 + 0.12 * (o.vw || 0)) + i / n, 0, 1)); g += E(p[0], p[1], 5.4 * Math.sqrt(vw), 4 * Math.sqrt(vw), "#8f1d1f", 1.4); }
  // طبقة الجلد برّه والبطانة جوه
  var El = L_.concat([[xl, SY + z * GAP]]), Er = R_.concat([[xr, SY + z * GAP]]);
  g += P_(ln(El), INK, 66) + P_(ln(El), EPI, 61) + P_(ln(Er), INK, 54) + P_(ln(Er), LIN, 49);
  for (i = 0, y = GAP + 12; y < 740; y += 23, i++) { [8, 21].forEach(function (dx, j) { g += E(sedge(SY + z * y, -1, sw, t) + dx, SY + z * (y + j * 11), 5.6, 8, "#f8d6bb", 1.2) + circle(sedge(SY + z * y, -1, sw, t) + dx, SY + z * (y + j * 11), 2, "#a5603f", false, 0); }); g += E(sedge(SY + z * y, 1, sw, t) - 12, SY + z * y, 8, 9, "#fbe3da", 1.2) + circle(sedge(SY + z * y, 1, sw, t) - 11, SY + z * y, 2.6, "#a8505a", false, 0); }
  // حافة الجرح
  if (raw > 0) g += P_(ln(M_), "#7e1417", 26, ' opacity="' + f(raw * (1 - gr)) + '"') + P_(ln(M_), "#d8322c", 15, ' opacity="' + f(raw * (1 - gr)) + '"');
  // البطانة الجديدة من الناحيتين
  if (gr > 0) { var N = M_.length, h = gr * 0.5, col = mix("#ffb7a6", EPI, o.mat || 0), a1 = [], a2 = [], m; for (i = 0; i < N; i++) { m = i / (N - 1); var pt = [M_[i][0], M_[i][1] + z * 11]; if (m <= h + 0.001) a1.push(pt); if (m >= 1 - h - 0.001) a2.push(pt); }
    [a1, a2].forEach(function (a) { if (a.length < 2) return; g += P_(ln(a), INK, 31) + P_(ln(a), col, 26); });
    for (i = 0; i < 17; i++) { m = (i + 0.5) / 17; var near = Math.min(m, 1 - m), k = pop((gr * 0.6 - near) * 9); if (k <= 0) continue; var px = lerp(xl, xr, m), py = SY + z * (gapAt(px, o, t) + 11), edge = clamp(1 - (h - near) * 9); g += G(px, py, k, E(0, 0, 8.4, 10, "#ffe6d8", 1.8) + circle(0, 0, 3.4, "#b2553f", false, 0)) + ""; } }
  s += clipD(D, g + '<rect x="0" y="-300" width="640" height="1700" fill="url(#hatch)" opacity=".5"/>') + '<path d="' + D + '" fill="none" stroke="' + INK + '" stroke-width="3.6" stroke-linejoin="round"/>';
  return s;
}
function studS(dx, t, fr) {   // الحلق في القطاع: dx إزاحة لبرّه
  var s = '<path d="M112 ' + (SY - 15) + ' H520 V' + (SY + 15) + ' H112 Z" fill="url(#rod)" stroke="' + INK + '" stroke-width="3"/><circle cx="536" cy="' + SY + '" r="31" fill="url(#ballM)" stroke="' + INK + '" stroke-width="3.2"/>';
  s += shape("M116 " + (SY - 42) + " L96 " + (SY - 50) + " V" + (SY + 50) + " L116 " + (SY + 42) + " Z", "#e2b23f", false, 3) + shape("M96 " + (SY - 40) + " L62 " + (SY - 24) + " V" + (SY + 24) + " L96 " + (SY + 40) + " Z", "#cdebf4", false, 3) + P_("M96 " + (SY - 14) + " L62 " + (SY - 8) + " M96 " + (SY + 14) + " L62 " + (SY + 8), INK, 1.6) + P_("M72 " + (SY - 16) + " L88 " + (SY - 24), "#fff", 5);
  return G(-dx, 0, 1, s);
}
function mucus(t, k, noStud) {   // طبقة مخاط على البطانة من جوه
  var a = "M" + f(X1 + 4) + " -300", b = "", y; for (y = -300; y <= 1400; y += 30) { a += " L" + f(sedge(y, 1, k || 0, t)) + " " + y; b = " L" + f(sedge(y, 1, k || 0, t) + 17 + 5 * Math.sin(y / 34 + t * 1.6)) + " " + y + b; }
  return '<path d="' + a + b + ' Z" fill="url(#muc)" stroke="' + MUCD + '" stroke-width="2.4" opacity=".85"/>' + P_("M" + (X1 + 14) + " 210 v60 M" + (X1 + 16) + " 820 v80", "#fbfbdc", 5);
}
function secW(t, o) {
  var s = RDEFS + BDEFS + glowDefs() + bgCol("#dbe7e6") + '<rect x="-900" y="-900" width="2440" height="2900" fill="url(#grid)" opacity=".6"/><rect x="330" y="-900" width="1200" height="2900" fill="url(#inG)"/><rect x="330" y="-900" width="1200" height="2900" fill="url(#hatchD)" opacity=".5"/>';
  if (o.stud == null || o.stud < 1) s += '<path d="M' + (X0 + 2) + ' ' + (SY - 50) + ' H' + (X1 - 2) + ' V' + (SY + 50) + ' H' + (X0 + 2) + ' Z" fill="#9c3f3d"/>';
  else s += '<path d="M' + (X0 + 2) + ' ' + (SY - 50) + ' H' + (X1 - 2) + ' V' + (SY + 50) + ' H' + (X0 + 2) + ' Z" fill="#7e1f22"/>';
  s += mucus(t, o.sw) + halfW(-1, t, o) + halfW(1, t, o);
  if (o.stud > 0 || o.stud === 0) s += o.off < 700 || o.off == null ? studS(o.off || 0, t) : "";
  if (o.side !== 0) s += op(o.side == null ? 1 : o.side, G(112, 300, 1, T("OUTSIDE", 0, 0, 30, TXT_, 900), -90) + G(542, 300, 1, T("INSIDE NOSE", 0, 0, 28, "#ffe9df", 900), -90));
  return s;
}
function wbc(x, y, s, t, i) { var d = "", j, a, r; for (j = 0; j <= 10; j++) { a = j / 10 * 6.283; r = 24 + 4 * Math.sin(a * 3 + t * 3 + i); d += (j ? " L" : "M") + f(Math.cos(a) * r) + " " + f(Math.sin(a) * r); } return G(x, y, s, shape(d + " Z", "#fbf6ea", false, 2.6) + E(-5, -4, 8, 7, "#a78fc6", 1.8) + E(7, 4, 8, 7, "#a78fc6", 1.8)); }
function cal(x, y, s, rot, top, mid, col) { return G(x, y, s, R(-62, -62, 124, 136, INK, 0, 10) + R(-68, -70, 124, 136, "#fbf6ea", 3, 10) + '<path d="M-68 -34 V-60 Q-68 -70 -58 -70 H46 Q56 -70 56 -60 V-34 Z" fill="' + col + '" stroke="' + INK + '" stroke-width="3"/>' + T(top, -6, -44, 20, "#fff", 900) + T(mid, -6, 34, 58, INK, 900), rot); }
// اسم جزء في برواز بخط إشارة
function tagL(px, py, x, y, text, col, k, sz) { k = clamp(k); if (k <= 0) return ""; sz = sz || 28; var w = text.length * sz * 0.6 + 36, h = sz * 1.7, a = clamp(k * 2); return P_("M" + f(px) + " " + f(py) + " L" + f(lerp(px, x, a)) + " " + f(lerp(py, y, a)), INK, 3.4) + circle(px, py, 7, col, false, 2.4) + (k > 0.45 ? G(x, y, ease((k - 0.45) / 0.5), R(-w / 2 + 5, -h / 2 + 6, w, h, INK, 0, 10) + R(-w / 2, -h / 2, w, h, "#f8f2e4", 2.8, 10) + T(text, 0, sz * 0.36, sz, col, 900)) : ""); }
