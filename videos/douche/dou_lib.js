// ══ رسومات فيديو الدش المهبلي: القطاع المشترك orgS()، البكتيريا rg()/bd()، العبوة dou()، مقياس الحموضة phBar() ══
var GRN = "#7fae4e", GRND = "#4f7a2c", PUR = "#8f62ab", ACID = "#f3d048", WALLV = "#e58f92", LUM = "#fbe1dc", TIS = "#f6d9c6", WTR = "#7cc4e4", CY = 740;
// بكتيريا نافعة: عصاية خضرا بوش مبسوط. o.sad، o.sh درع
function rg(x, y, s, rot, o) {
  o = o || {}; var g = R(-34, -14, 68, 28, o.col || GRN, 3, 14) + P_("M-22 -7 H12", "#d9efb9", 4.5);
  g += circle(10, -1, 2.8, INK, false, 0) + circle(23, -1, 2.8, INK, false, 0) + P_(o.sad ? "M11 9 q6 -6 12 0" : "M11 5 q6 6 12 0", INK, 2.4);
  return GB(x, y, s, '<g transform="rotate(' + f(rot || 0) + ')">' + g + '</g>');
}
// بكتيريا ضارة: كورة بنفسجي بشوك
function bd(x, y, s, t, o) {
  o = o || {}; var g = "", i; for (i = 0; i < 9; i++) { var a = i * 0.698 + t * 0.4, r = 31 + 3 * Math.sin(t * 6 + i * 2); g += line(Math.cos(a) * 18, Math.sin(a) * 18, Math.cos(a) * r, Math.sin(a) * r, INK, 3.4) + dot(Math.cos(a) * r, Math.sin(a) * r, 3.4, INK); }
  g += circle(0, 0, 22, o.col || PUR, false, 3) + P_("M-13 -10 L-4 -5 M13 -10 L4 -5", INK, 3) + dot(-7, -1, 3.2, "#fff") + dot(7, -1, 3.2, "#fff") + dot(-7, -1, 1.6, INK) + dot(7, -1, 1.6, INK) + P_(o.sad ? "M-7 12 q7 -7 14 0" : "M-8 8 q8 7 16 0", INK, 2.6);
  return GB(x, y, s, g);
}
function hw(y) { return lerp(76, 48, ease(clamp((y - 830) / 130))) + 4.5 * Math.sin(y / 30 * 6.283); }
var LUMD = (function () { var a = [[276, 505]], b = [], y; for (y = 560; y <= 965; y += 6) { a.push([320 - hw(y), y]); b.unshift([320 + hw(y), y]); } b.push([364, 505]); return "M" + a.concat(b).map(function (q) { return f(q[0]) + " " + f(q[1]); }).join(" L") + " Z"; })();
var HIPS = "M112 60 C104 260 62 450 46 640 C36 780 60 1000 92 1400 L318 1400 L319 1010 L321 1010 L322 1400 L548 1400 C580 1000 604 780 594 640 C578 450 536 260 528 60 Z";
// القطاع: رحم وأنابيب ومبايض ومهبل بجدار متعرج. o.acid درجة الحمض 0..1، o.inf التهاب طالع 0..1، o.red احمرار الجدار، o.in رسم جوه القناة، o.body
function orgS(t, o) {
  o = o || {}; var s = "", UT = "#dd8f88", inf = o.inf || 0;
  s += '<defs><linearGradient id="oW" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c9696f"/><stop offset=".22" stop-color="#ea9da0"/><stop offset=".78" stop-color="#ea9da0"/><stop offset="1" stop-color="#c9696f"/></linearGradient><radialGradient id="oU" cx=".42" cy=".3" r=".8"><stop offset="0" stop-color="#f0b0a6"/><stop offset=".6" stop-color="#dd8f88"/><stop offset="1" stop-color="#b9625f"/></radialGradient><radialGradient id="oR"><stop offset="0" stop-color="#e02a1e" stop-opacity=".85"/><stop offset="1" stop-color="#e02a1e" stop-opacity="0"/></radialGradient></defs>';
  s += o.body ? fs(HIPS, TIS, 4) + fp(HIPS, "url(#hatch)", 0.2) : bgC(TIS) + '<rect x="-600" y="-600" width="1840" height="2300" fill="url(#hatch)" opacity=".16"/>';
  var side = P_("M396 288 C440 232 520 236 538 300 C546 334 530 356 516 366", INK, 30) + P_("M396 288 C440 232 520 236 538 300 C546 334 530 356 516 366", UT, 24) + P_("M396 288 C440 232 520 236 538 300 C546 334 530 356 516 366", "#a84a4c", 6) + P_("M516 362 l-22 12 M516 362 l-8 24 M518 362 l12 22", INK, 11) + P_("M516 362 l-22 12 M516 362 l-8 24 M518 362 l12 22", UT, 6) + E(474, 404, 34, 23, "#f3d3a6", 3) + dot(464, 400, 6, "#d9a968") + dot(482, 408, 7, "#d9a968");
  s += side + flip(320, side);
  s += fs("M262 470 C222 500 204 560 206 640 C206 760 212 870 236 965 L404 965 C428 870 434 760 434 640 C436 560 418 500 378 470 Z", "url(#oW)", 3.4);
  if (o.red) s += op(o.red, fp("M262 470 C222 500 204 560 206 640 C206 760 212 870 236 965 L404 965 C428 870 434 760 434 640 C436 560 418 500 378 470 Z", "#d8261c", 0.5));
  s += fs(LUMD, LUM, 2.6, "#a84a4c") + clipD(LUMD, '<rect x="200" y="490" width="240" height="490" fill="' + ACID + '" opacity="' + f(0.42 * (o.acid || 0)) + '"/>' + (o.red ? '<rect x="200" y="490" width="240" height="490" fill="#e02a1e" opacity="' + f(0.22 * o.red) + '"/>' : ""));
  s += fs("M320 236 C424 230 448 300 416 366 C392 420 372 450 368 510 C366 552 274 552 272 510 C268 450 248 420 224 366 C192 300 216 230 320 236 Z", "url(#oU)", 3.4) + fs("M320 326 C350 318 376 290 388 298 C378 350 336 420 328 540 L312 540 C304 420 262 350 252 298 C264 290 290 318 320 326 Z", "#a84a4c", 2);
  if (inf > 0) { var P = [[320, 930], [320, 760], [320, 600], [320, 430], [320, 345]], Q = [[330, 335], [388, 298], [440, 246], [520, 256], [536, 330]], a = clamp(inf / 0.55), b = clamp((inf - 0.55) / 0.45), i, q; for (i = 0; i <= 14 * a; i++) { q = along(P, Math.min(0.999, i / 14)); s += el(q[0], q[1], 62, 48, "oR", 0.6 + 0.2 * Math.sin(t * 6 + i)); } for (i = 0; i <= 9 * b; i++) { q = along(Q, Math.min(0.999, i / 9)); [q[0], 640 - q[0]].forEach(function (x) { s += el(x, q[1], 44, 38, "oR", 0.65 + 0.2 * Math.sin(t * 6 + i)); }); } }
  return s + (o.in ? clipD(LUMD, o.in) : "") + (o.top || "");
}
function zoomO(t, o, c) { c = c || [320, CY, 2.3]; return camG(c, 320, 560, orgS(t, o)); }
// مكان بكتيريا نافعة رقم i على الجدار
function gp(i, n, t) { var y = 562 + (i + 0.5) / n * 385, d = i % 2 ? 1 : -1; return [320 + d * (hw(y) - 15 - 34 * hash(i + 4)) + 2 * Math.sin(t * 1.6 + i), y + 2 * Math.cos(t * 1.3 + i), 80 * hash(i + 7) - 40 + 6 * Math.sin(t * 2 + i)]; }
function goods(t, n, k, o) { var s = "", i, p; for (i = 0; i < n; i++) { p = gp(i, n, t); var q = pop(k * 1.6 - i / n * 0.8); if (q > 0) s += rg(p[0], p[1], 0.34 * q, p[2], o); } return s; }
// عبوة الغسول: بلاستيك وردي ببوز رفيع ووردة
function flw(x, y, s, c) { var g = "", i; for (i = 0; i < 6; i++) { var a = i * 1.047; g += circle(Math.cos(a) * 13, Math.sin(a) * 13, 9.5, c || "#f7a8c4", false, 2.2); } return G(x, y, s, g + circle(0, 0, 8, "#f2c14e", false, 2)); }
function dou(x, y, s, rot, o) {
  o = o || {}; var c = o.c || "#ef8fb0", c2 = o.c2 || "#c95f86";
  return GB(x, y, s, '<g transform="rotate(' + f(rot || 0) + ')">' + fs("M-9 -96 L-6 -186 Q0 -196 6 -186 L9 -96 Z", "#fbf6ec", 3.4) + R(-24, -104, 48, 26, c2, 3.4, 6) + fs("M-26 -78 H26 C52 -66 60 -44 60 -14 V84 Q60 108 36 108 H-36 Q-60 108 -60 84 V-14 C-60 -44 -52 -66 -26 -78 Z", c, 3.6) + P_("M-44 -20 V74", "#fff", 7, ' opacity=".55"') + R(-34, -22, 76, 100, "#fff8f0", 2.6, 12) + flw(4, 6, 1.1) + T("غسول", 4, 60, 26, INK, 900) + '</g>');
}
function smk(x, y, t, k, s) { var g = "", i; for (i = 0; i < 4; i++) { var q = wrap(t * 0.45 + i / 4, 0, 1); g += op(k * Math.sin(q * 3.14), G(x + (i - 1.5) * 34 * (s || 1) + 8 * Math.sin(t * 2 + i), y - 90 * q * (s || 1), s || 1, P_("M0 0 q-16 -20 0 -40 t0 -40", "#7d9a35", 10))); } return g; }
function fire(x, y, s, t) { var w = 5 * Math.sin(t * 9); return G(x, y, s, fs("M0 44 C-44 32 -38 -10 -15 -32 C-12 -15 -3 -15 " + f(w) + " -62 C24 -32 42 0 32 24 C26 38 12 44 0 44 Z", "#ef6a2c", 3.4) + fs("M0 42 C-20 32 -15 6 " + f(w * 0.5) + " -12 C15 6 20 30 0 42 Z", "#f6d36a", 2)); }
function fishS(x, y, s, t) { var w = 8 * Math.sin(t * 5); return G(x, y, s, fs("M56 0 L" + f(100) + " " + f(-32 + w) + " L88 " + f(w / 2) + " L100 " + f(32 + w) + " Z", "#7f9db0", 3.2) + fs("M-80 0 C-46 -46 26 -44 66 0 C26 44 -46 46 -80 0 Z", "#a9c3d1", 3.4) + P_("M-42 -26 q16 26 0 52 M-14 -14 q10 14 0 28 M12 -13 q10 13 0 26", INK, 2.6) + circle(-58, -7, 5, INK, false, 0)); }
function itchS(x, y, s, t) { var g = ""; for (var i = 0; i < 3; i++) g += P_("M" + f(-30 + i * 30 + 4 * Math.sin(t * 13 + i)) + " -36 l12 16 l-17 14 l12 18 l-14 16", HOTM, 9); return G(x, y, s, g); }
function bub(x, y, r, k, inner, col) { return pbub(x, y, k, circle(5, 7, r, INK, false, 0) + circle(0, 0, r, col || "#f8f2e4", false, 4) + inner); }
// مقياس الحموضة من ٠ لـ١٤، v القيمة
function phBar(x, y, v, t) {
  var C = ["#d8382c", "#e2582c", "#ea7f2e", "#f0a431", "#f3c43c", "#dccb48", "#a9bf4b", "#6ea84f", "#4a9a72", "#418f98", "#3f7ba8", "#4365a6", "#4d549c", "#5b468f"], s = R(-251, -36, 502, 72, INK, 0, 12), i;
  for (i = 0; i < 14; i++) s += R(-245 + i * 35, -30, 35, 60, C[i], 0); s += R(-245, -30, 490, 60, "none", 3.4, 8);
  [0, 4, 7, 14].forEach(function (n) { s += line(-245 + n * 35, 30, -245 + n * 35, 46, INK, 4) + T(ar(n), -245 + n * 35, 82, 34, INK, 900); });
  var px = -245 + v * 35 + 2 * Math.sin(t * 7); s += fs("M" + f(px) + " -38 L" + f(px - 24) + " -80 H" + f(px + 24) + " Z", INK, 3) + circle(px, -104, 36, "#f8f2e4", false, 4) + T("pH", px, -94, 29, INK, 900);
  return G(x, y, 1, s);
}
function juice(x, y, s, t) { var w = 3 * Math.sin(t * 3); return G(x, y, s, P_("M30 -150 L8 90", INK, 15) + P_("M30 -150 L8 90", "#f8f2e4", 9) + '<path d="M-70 -90 L-54 110 H54 L70 -90 Z" fill="#eef7fa" fill-opacity=".5"/>' + fs("M-66 " + f(-48 + w) + " Q0 " + f(-60 - w) + " 66 " + f(-48 - w) + " L54 110 H-54 Z", "#d9402c", 3) + fs("M-70 -90 L-54 110 H54 L70 -90 Z", "none", 4) + P_("M-46 -30 L-38 80", "#fff", 7, ' opacity=".5"')); }
function tomato(x, y, s) { return G(x, y, s, fs("M0 -36 C52 -56 74 -4 58 30 C44 60 -44 60 -58 30 C-74 -4 -52 -56 0 -36 Z", "#e0452f", 3.6) + fs("M0 -34 L-30 -44 L-12 -26 L-22 -8 L0 -22 L22 -8 L12 -26 L30 -44 Z", "#5f8a3a", 2.6) + P_("M0 -34 q2 -16 12 -22", "#4a6e2c", 7) + P_("M-40 4 q-2 18 12 28", "#fff", 6, ' opacity=".6"')); }
function shieldS(x, y, s, k, cr) { return G(x, y, s, fs("M0 -72 C24 -54 46 -50 64 -50 C68 16 44 62 0 86 C-44 62 -68 16 -64 -50 C-46 -50 -24 -54 0 -72 Z", mix("#b9b2a4", "#7fae4e", k), 4.4) + (cr > 0 ? op(cr, P_("M-8 -66 L10 -30 L-14 0 L12 30 L-4 78 M10 -30 L42 -40 M-14 0 L-50 12 M12 30 L40 38", INK, 6)) : P_("M-24 2 L-6 22 L28 -18", "#fff", 12))); }
function bigDrop(x, y, s, c, t) { return G(x, y, s, fs("M0 -84 C36 -34 56 -2 56 26 A56 56 0 0 1 -56 26 C-56 -2 -36 -34 0 -84 Z", c, 4) + P_("M-32 22 a34 34 0 0 0 24 34", "#fff", 8) + dot(20, 0, 6, "#fff"), 4 * Math.sin(t * 2)); }
function noS(x, y, r, k) { return pbub(x, y, k, circle(0, 0, r, "none", false, 0).replace(/stroke-width="[^"]*"/, 'stroke-width="13"').replace(/stroke="[^"]*"/, 'stroke="' + HOTM + '"') + P_("M" + f(-r * 0.7) + " " + f(-r * 0.7) + " L" + f(r * 0.7) + " " + f(r * 0.7), HOTM, 13)); }
function lys(x, y, s, rot, o) { return GB(x, y, s, '<g transform="rotate(' + f(rot || 0) + ')">' + R(-20, -150, 40, 30, "#2a2018", 3.4, 5) + fs("M-18 -120 H18 V-86 C54 -76 60 -56 60 -30 V104 Q60 116 48 116 H-48 Q-60 116 -60 104 V-30 C-60 -56 -54 -76 -18 -86 Z", "#7a4622", 3.8) + P_("M-46 -24 V94", "#c98a52", 6, ' opacity=".8"') + R(-46, -26, 96, 104, "#f1e2be", 3, 4) + '<text x="2" y="20" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="32" fill="' + INK + '">Lysol</text>' + P_("M-30 36 H34 M-30 50 H34 M-20 64 H24", "#8a6a48", 3.4) + '</g>'); }
function skullS(x, y, s) { return G(x, y, s, P_("M-52 34 L52 78 M52 34 L-52 78", INK, 20) + P_("M-52 34 L52 78 M52 34 L-52 78", "#f8f2e4", 13) + fs("M0 -62 C46 -62 58 -28 50 4 C46 18 32 20 30 38 H-30 C-32 20 -46 18 -50 4 C-58 -28 -46 -62 0 -62 Z", "#f8f2e4", 4) + E(-20, -8, 14, 16, INK, 0) + E(20, -8, 14, 16, INK, 0) + fp("M0 8 L-7 22 H7 Z", INK) + P_("M-14 28 V38 M0 28 V38 M14 28 V38", INK, 3.4)); }
