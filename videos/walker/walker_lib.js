// ══ رسومات فيديو «المشاية»: المشاية walkerP()/babyW()، وقدم كبيرة footBig()، وسلم، وعلم كندا ══
var WKC = "#5fa79b", WKD = "#437f75", POLE = "#efe6d2", AMB = "#f08a2a";
function footB(ft, t) {   // عضم القدم جوه الطفل الشفاف
  var c = ft ? mix(BONEX, ft[0], ft[1] * 0.9) : BONEX, g = ft ? op(ft[1] * (0.8 + 0.2 * Math.sin(t * 6)), '<ellipse cx="8" cy="2" rx="30" ry="18" fill="' + ft[0] + '" opacity=".4"/>') : "";
  return g + P_("M-5 1 L8 -1 M8 -1 L24 0 M8 0 L23 4 M7 2 L20 7", INK, 5) + P_("M-5 1 L8 -1 M8 -1 L24 0 M8 0 L23 4 M7 2 L20 7", c, 3);
}
// نص المشاية الوراني والقدامي. الصفر على الأرض تحت الطفل، بوحدات الطفل
function walkerP(t, roll, o) {
  o = o || {}; var TY = -166, BR = 122, BY_ = -22, TR = 98, b = "", fr = "";
  var wh = function (x, y) { return circle(x, y, 10, "#4a4a4e", false, 2.4) + circle(x, y, 3.6, "#cfc8b6", false, 1.2) + line(x, y, x + Math.cos(roll + x) * 8, y + Math.sin(roll + x) * 8, "#cfc8b6", 2) + R(x - 5, y - 20, 10, 10, WKD, 1.8, 2); };
  var pole = function (x1, y1, x2, y2) { return '<path d="' + taperPath([x1, y1], [x2, y2], 11, 11) + '" fill="' + POLE + '" stroke="' + INK + '" stroke-width="2.2"/>'; };
  b += wh(-66, -24) + wh(66, -24) + '<path d="M' + -BR + ' ' + BY_ + ' A' + BR + ' 20 0 0 1 ' + BR + ' ' + BY_ + '" stroke="' + INK + '" stroke-width="16" fill="none"/><path d="M' + -BR + ' ' + BY_ + ' A' + BR + ' 20 0 0 1 ' + BR + ' ' + BY_ + '" stroke="' + WKD + '" stroke-width="11.5" fill="none"/>';
  b += pole(-58, TY, -70, -38) + pole(58, TY, 70, -38) + E(0, TY, TR, 17, WKC, 2.6) + E(0, TY - 1, 54, 10, "#6d5a45", 2);
  fr += '<path d="M-52 ' + (TY + 4) + ' C-46 -128 -30 -104 -6 -100 C20 -100 42 -126 52 ' + (TY + 4) + ' Z" fill="#e2b23c" opacity="' + (o.seat == null ? 0.55 : o.seat) + '" stroke="' + INK + '" stroke-width="2.4"/>';
  fr += '<path d="M' + -TR + ' ' + TY + ' A' + TR + ' 17 0 0 0 ' + TR + ' ' + TY + ' L54 ' + TY + ' A54 10 0 0 1 -54 ' + TY + ' Z" fill="' + WKC + '" stroke="' + INK + '" stroke-width="2.2"/><path d="M' + -TR + ' ' + TY + ' A' + TR + ' 17 0 0 0 ' + TR + ' ' + TY + ' V' + (TY + 13) + ' A' + TR + ' 17 0 0 1 ' + -TR + ' ' + (TY + 13) + ' Z" fill="' + WKD + '" stroke="' + INK + '" stroke-width="2.4"/>';
  fr += R(60, TY - 15, 26, 15, "#e2705e", 2, 4) + circle(67, TY - 18, 4.5, "#f2cf5a", false, 1.6) + circle(79, TY - 18, 4.5, "#7fb0c9", false, 1.6);
  fr += pole(-88, TY + 14, -112, -18) + pole(88, TY + 14, 112, -18);
  fr += '<path d="M' + -BR + ' ' + BY_ + ' A' + BR + ' 20 0 0 0 ' + BR + ' ' + BY_ + '" stroke="' + INK + '" stroke-width="17" fill="none" stroke-linecap="round"/><path d="M' + -BR + ' ' + BY_ + ' A' + BR + ' 20 0 0 0 ' + BR + ' ' + BY_ + '" stroke="' + WKC + '" stroke-width="12.5" fill="none" stroke-linecap="round"/>' + wh(-108, -7) + wh(108, -7) + wh(-34, 6) + wh(34, 6);
  return [b, fr];
}
// الطفل جوه المشاية. o.roll لفة العجل، o.rot ميل المشاية كلها، باقي الاختيارات بتروح لـtod
function babyW(x, FL, s, t, o) {
  o = Object.assign({ tip: 1, w: 13, lean: 5, mood: "smile" }, o || {}); var W = walkerP(t, o.roll == null ? t * 3 : o.roll, o), rot = o.rot || 0, w = function (g) { return G(x, FL, s, g); };
  if (!o.h1) { o.h1 = [x + 70 * s, FL - 188 * s + 5 * s * Math.sin(t * 5)]; o.h2 = [x + 52 * s, FL - 186 * s - 5 * s * Math.sin(t * 5)]; } delete o.rot;
  var g = w(E(4, 6, 132, 14, "#a98d62", 0, ' opacity=".45"') + W[0]) + stT(x - 2 * s, FL - 2, s, t, o) + w(W[1]);
  return rot ? '<g transform="rotate(' + f(rot) + ' ' + f(x + 108 * s) + ' ' + f(FL) + ')">' + g + '</g>' : g;
}
function emptyW(x, FL, s, t, rot) { var W = walkerP(t, t * 3, { seat: 1 }); return G(x, FL, s, E(4, 6, 132, 14, "#a98d62", 0, ' opacity=".45"') + W[0] + W[1], rot); }
// رجل كبيرة لحد الركبة. tip 0 مفرودة على الأرض، 1 على الصوابع
function footBig(x, FL, s, tip, col, t) {
  var a = 48 * tip, an = [0, -34 - 62 * tip], kn = [34 + 16 * tip, an[1] - 250], fa = '<path d="M-34 -30 C-20 -44 26 -40 62 -14 C92 -6 118 2 122 18 C122 32 92 34 60 33 L-22 34 C-46 32 -48 -10 -34 -30 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="3.4"/>', g = "";
  g += '<path d="' + taperPath(kn, an, 112, 66) + '" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="3.4"/>';
  fa += '<ellipse cx="' + (tip ? 86 : 34) + '" cy="12" rx="' + (tip ? 56 : 92) + '" ry="34" fill="' + col + '" opacity="' + f(0.3 + 0.12 * Math.sin(t * 6)) + '"/>';
  var c = mix(BONEX, col, 0.75); fa += shape("M-34 4 C-36 -14 -12 -20 4 -12 C12 0 6 20 -12 22 C-28 22 -34 16 -34 4 Z", c, false, 2.6) + E(20, -10, 13, 11, c, 2.4) + E(26, 10, 12, 9, c, 2.4);
  [[36, -10, 74, 2], [38, 0, 76, 10], [38, 10, 72, 18]].forEach(function (q) { fa += bpath([[q[0], q[1]], [q[2], q[3]]], c, 7) + bpath([[q[2] + 10, q[3] + 2], [q[2] + 22, q[3] + 5]], c, 6) + bpath([[q[2] + 30, q[3] + 7], [q[2] + 34, q[3] + 8]], c, 5); });
  fa += P_("M100 16 q4 6 0 14 M112 16 q3 6 0 12", INK, 2);
  var r = rotP([92, 30], a); g += G(an[0], an[1], 1, fa, a) + bpath([kn, [an[0] + 2, an[1] - 16]], BONEX, 20) + bpath([[kn[0] - 24, kn[1]], [an[0] - 16, an[1] - 14]], BONEX, 9) + E(0, an[1] - 4, 22, 13, c, 2.6);
  return G(x, FL - (tip ? r[1] + an[1] + 6 : 0) * s * (tip ? 1 : 0), s, g);
}
function stairs(x, y) { var s = "", d = "M" + x + " " + y; for (var i = 0; i < 6; i++) d += " h74 v62"; s = '<path d="M-700 ' + y + ' H' + x + ' v62' + " h74 v62".repeat(6) + ' h900 V1900 H-700 Z" fill="#cfa97a" stroke="' + INK + '" stroke-width="4"/><path d="M-700 ' + y + ' H' + x + ' v62' + " h74 v62".repeat(6) + ' h900 V1900 H-700 Z" fill="url(#hatch)" opacity=".5"/>'; for (i = 0; i < 6; i++) s += R(x - 10 + i * 74, y - 6 + i * 62 , 0, 0, "#a8794a", 0); return s + R(-700, y - 8, 700 + x + 10, 18, "#a8794a", 3, 4) + [0, 1, 2, 3, 4, 5].map(function (i) { return R(x - 2 + i * 74, y + 56 + i * 62, 86, 14, "#a8794a", 3, 4); }).join(""); }
function flagCA(x, y, s, t) {
  var L = "M0 -74 L14 -48 L32 -58 L26 -22 L44 -40 L50 -28 L72 -32 L64 -10 L74 -4 L40 24 L44 38 L5 32 V66 H-5 V32 L-44 38 L-40 24 L-74 -4 L-64 -10 L-72 -32 L-50 -28 L-44 -40 L-26 -22 L-32 -58 L-14 -48 Z";
  return G(x, y, s, R(-206, -120, 14, 420, WOOD3, 3, 6) + G(0, 0, 1, card(-190, -110, 380, 220, "#fbf8ee") + R(-190, -110, 95, 220, "#d8433a", 2.6, 10) + R(95, -110, 95, 220, "#d8433a", 2.6, 10) + '<path d="' + L + '" fill="#d8433a" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>', 1.4 * Math.sin(t * 2)));
}
function pie(x, y, r, k) { var a = clamp(k) * 6.2829 - 1.5708; return circle(x, y, r, "#f8f2e4", false, 4) + (k <= 0 ? "" : k >= 1 ? '<circle cx="' + x + '" cy="' + y + '" r="' + (r - 6) + '" fill="#f0b04a"/>' : '<path d="M' + x + ' ' + y + ' V' + (y - r + 6) + ' A' + (r - 6) + ' ' + (r - 6) + ' 0 ' + (k > 0.5 ? 1 : 0) + ' 1 ' + f(x + Math.cos(a) * (r - 6)) + ' ' + f(y + Math.sin(a) * (r - 6)) + ' Z" fill="#f0b04a"/>') + line(x, y, x + Math.cos(a) * r * 0.72, y + Math.sin(a) * r * 0.72, INK, 6) + circle(x, y, 7, INK, false, 0); }
function banRing(x, y, r, k) { return pbub(x, y, k, '<circle r="' + r + '" fill="none" stroke="' + INK + '" stroke-width="28"/><circle r="' + r + '" fill="none" stroke="' + RED + '" stroke-width="22"/>' + line(-r * 0.7, -r * 0.7, r * 0.7, r * 0.7, INK, 28) + line(-r * 0.7, -r * 0.7, r * 0.7, r * 0.7, RED, 22)); }
