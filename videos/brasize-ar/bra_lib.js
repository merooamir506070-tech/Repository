// ══════ مقاس الحمالة بالعربي: رسومات جديدة (غير الفيديو الإنجليزي) ══════
var PL = "#8fb3b5", PLD = "#6c9294", TANK = "#d98a5f", TANKD = "#b56a42", BR = "#8e4a63", BRD = "#6f3349", TP = "#fbf4df", CRM = "#f8f2e4", COP = "#9a4f2c", COPD = "#6e3519", PLUM = "#8e4a63", PLUMD = "#6f3349", OLT = "#7d8a55", OLTD = "#626e40", GOLD = "#e0b04a", PINK = "#e59aa8", CLB = "#dfe8e4";
function sg(u, a, b) { return ease((u - a) / (b - a)); }
function both(s) { return s + '<g transform="scale(-1 1)">' + s + '</g>'; }
function wall(col, y) { y = y || 860; return paper() + '<rect x="-600" y="-600" width="1840" height="' + (600 + y) + '" fill="' + (col || CLB) + '" opacity=".75"/><rect x="-600" y="' + y + '" width="1840" height="900" fill="#cdb48c"/><rect x="-600" y="' + y + '" width="1840" height="900" fill="url(#hatch)"/>' + line(-600, y, 1240, y, INK, 4) + R(-600, y - 26, 1840, 24, "#f3ead6", 2.4); }
function LT(txt, x, y, sz, col, w) { return '<text x="' + f(x) + '" y="' + f(y) + '" direction="ltr" text-anchor="middle" style="font:' + (w || 900) + ' ' + sz + 'px Noto Sans Arabic;fill:' + (col || INK) + '">' + txt + '</text>'; }
function lbox(txt, x, y, k, sz, col) { k = pop(k); if (k <= 0) return ""; var w = String(txt).length * sz * 0.6 + 44; return G(x, y, k, card(-w / 2, -sz * 0.75, w, sz * 1.5, CRM) + LT(txt, 0, sz * 0.36, sz, col || INK)); }
function step(n, txt, k) { k = pop(k); if (k <= 0) return ""; return G(320, 82, k, card(-200, -44, 400, 88, CRM) + circle(150, 0, 30, ORANGE, false, 3) + LT(n, 150, 14, 40, "#fff") + T(txt, -30, 14, 38, INK, 900)); }

// ── المانيكان البلاستيك من الجنب (وشه لليمين). (0,0) = خط تحت الصدر ──
var FRONT = "C24 -272 34 -250 52 -232 C74 -205 96 -170 118 -128 C136 -96 126 -62 100 -42 C84 -28 74 -14 72 0 C68 40 66 70 68 100 C72 150 90 190 88 270";
var SIDE = "M-24 -300 L22 -300 " + FRONT + " L-100 270 C-128 220 -118 170 -84 120 C-66 92 -62 60 -70 0 C-78 -50 -98 -80 -98 -130 C-98 -190 -76 -240 -40 -262 C-28 -272 -24 -285 -24 -300 Z";
function smann(x, y, s, o) {
  o = o || {}; var g = "";
  if (!o.noStand) g += R(-14, 262, 20, 210, "#a9adb0", 3, 4) + E(-4, 476, 130, 22, "#8d9194", 3.4) + E(-4, 468, 130, 20, "#c3c7c9", 3.4);
  g += (o.behind || "") + shape(SIDE, PL, true, 4) + P_("M-76 -200 C-88 -150 -76 -90 -62 -40", "#c4dadb", 9, ' opacity=".7"');
  if (o.tank) g += clipD(SIDE, shape("M-120 -190 C-90 -196 -70 -236 -52 -262 L-16 -262 C10 -240 40 -200 90 -196 L160 -190 V300 H-150 V-190 Z", TANK, true, 3) + P_("M-150 20 C-60 40 40 40 110 14", TANKD, 2.4, ' opacity=".5"')) + '<path d="' + SIDE + '" fill="none" stroke="' + INK + '" stroke-width="4"/>';
  g += shape("M-46 -196 A32 40 0 1 1 18 -196 A32 40 0 1 1 -46 -196 Z", PLD, true, 3) + circle(-14, -196, 9, "#d9dcdd", false, 2.4);
  g += R(-26, -318, 50, 22, "#d9dcdd", 3, 5);
  return G(x, y, s, g + (o.on || ""));
}
// شريط قياس من الجنب: من الضهر (xb,yb) لقدام (xf,yf)
function stape(xb, yb, xf, yf, sag, k, w) {
  if (k <= 0.01) return ""; w = w || 26; var P = [], s = "", i, q = function (p) { return [lerp(xb, xf, p), lerp(yb, yf, p) + 4 * sag * p * (1 - p)]; };
  for (i = 0; i <= 30; i++) if (i / 30 <= k + 0.001) P.push(q(i / 30)); if (P.length < 2) return "";
  var d = poly(P), e = ' style="stroke-linecap:butt"'; s = P_(d, INK, w + 7, e) + P_(d, TP, w, e);
  for (i = 1; i < 22; i++) if (i / 22 < k) { var a = q(i / 22), l = i % 5 ? 0.35 : 0.65; s += line(a[0], a[1] - w / 2 + 2, a[0], a[1] - w / 2 + w * l, i % 5 ? INK : ORANGE, i % 5 ? 1.6 : 3); }
  return s;
}
function band0(k, tilt) { return stape(-74, tilt || 0, 77, 0, 9, k); }
function bust0(k) { return stape(-94, -90, 131, -94, 12, k); }
// ميزان مية
function level(x, y, w, tilt, t) { return G(x, y, 1, R(-w / 2, -24, w, 48, GOLD, 3.4, 8) + R(-60, -15, 120, 30, "#cfe6b0", 2.8, 15) + E(tilt * -40 + Math.sin(t * 3) * 2, 0, 15, 10, "#f4fbe6", 2.2) + line(-20, -15, -20, 15, INK, 2.4) + line(20, -15, 20, 15, INK, 2.4), tilt * 7); }

// ── الحمالة من الجنب على المانيكان: ride = الحزام بيطلع من ورا، cup: ok/small/big، dig = الحمالة غارزة ──
function sbra(o) {
  o = o || {}; var r = o.ride || 0, c = o.cup || "ok", g = "", dg = o.dig || 0;
  var strap = "M" + (c === "small" ? "56 -136" : "66 -188") + " C52 -226 34 " + (-250 + dg) + " 2 " + (-254 + dg) + " C-40 " + (-250 + dg) + " -78 -200 " + f(-86 - r * 0.12) + " " + f(-26 - r);
  g += P_(strap, INK, 19) + P_(strap, BR, 12);
  g += shape("M" + f(-73 - r * 0.22) + " " + f(-30 - r) + " C-40 " + f(-16 - r * 0.5) + " 0 -22 34 -34 L74 4 C40 20 -10 " + f(24 - r * 0.35) + " " + f(-70 - r * 0.12) + " " + f(16 - r) + " Z", BR, true, 3.4) + P_("M" + f(-70 - r * 0.15) + " " + f(6 - r) + " C-20 " + f(14 - r * 0.4) + " 30 12 70 -4", PINK, 3, ' stroke-dasharray="7 6"');
  if (c === "small") g += shape("M44 -132 C48 -190 88 -200 116 -172 C142 -150 146 -122 128 -108 C100 -112 66 -118 44 -132 Z", PL, true, 3.4) + shape("M20 -20 C14 -64 24 -104 44 -134 C74 -114 104 -110 133 -112 C136 -84 122 -60 100 -42 C84 -28 76 -14 73 4 C50 8 30 0 20 -20 Z", BR, true, 3.6) + P_("M44 -134 C74 -114 104 -110 133 -112", PINK, 5);
  else if (c === "big") g += shape("M20 -20 C10 -70 34 -130 66 -190 C96 -186 104 -172 128 -160 C164 -140 142 -116 160 -92 C150 -58 122 -46 108 -30 C94 -14 84 -8 73 4 C50 8 30 0 20 -20 Z", BR, true, 3.6) + P_("M66 -190 C96 -186 104 -172 128 -160", PINK, 5) + P_("M146 -128 C120 -122 108 -112 88 -116 M152 -96 C126 -84 110 -88 90 -78 M132 -58 C112 -58 102 -50 86 -52 M106 -160 C98 -148 92 -146 78 -148", PINK, 4);
  else g += shape("M20 -20 C10 -70 34 -130 66 -190 C92 -170 106 -150 119 -128 C137 -96 127 -62 101 -42 C85 -28 77 -14 73 4 C50 8 30 0 20 -20 Z", BR, true, 3.6) + P_("M66 -190 C92 -170 106 -150 119 -128", PINK, 5) + P_("M26 -70 C56 -60 96 -72 126 -86", BRD, 2.6);
  return g;
}
// الحمالة مفرودة على ترابيزة (من قدام)
function fbra(x, y, s, col, cold, sc, rot) {
  var cup = "M10 -30 C4 -96 40 -140 92 -150 C116 -122 138 -92 142 -40 C112 6 34 12 10 -30 Z", c = sc || 1;
  var g = both(P_("M94 -148 C100 -210 150 -232 176 -190 C196 -150 206 -90 212 -36", INK, 14) + P_("M94 -148 C100 -210 150 -232 176 -190 C196 -150 206 -90 212 -36", col, 8) + shape("M4 -26 C50 10 100 0 142 -44 L238 -34 L234 8 C150 28 60 26 4 14 Z", col, true, 3.4) + P_("M10 6 C80 20 160 14 230 0", PINK, 3, ' stroke-dasharray="7 6"'));
  g += both('<g transform="translate(76 -30) scale(' + c + ') translate(-76 30)">' + shape(cup, col, true, 3.4) + P_("M10 -34 C44 -58 100 -70 141 -46", cold, 3) + P_("M92 -150 C50 -140 16 -100 10 -34", PINK, 4) + '</g>') + circle(0, -14, 9, GOLD, false, 2.4);
  return G(x, y, s, g, rot || 0);
}

// ── مكنة المقاسات: عجلة أرقام وعجلة حروف ──
var NUMS = ["70", "75", "80", "85", "90"], LETS = ["A", "B", "C", "D"];
function reel(x, y, w, h, list, pos, col) {
  var g = R(-w / 2, -h / 2, w, h, "#fffaf0", 0), i0 = Math.floor(pos), n = list.length;
  for (var i = i0 - 1; i <= i0 + 2; i++) { var d = i - pos, a = clamp(1 - Math.abs(d) * 0.45); g += op(a, LT(list[((i % n) + n) % n], 0, d * h * 0.72 + h * 0.17, h * 0.5, col)); }
  g += '<rect x="' + (-w / 2) + '" y="' + (-h / 2) + '" width="' + w + '" height="' + h * 0.2 + '" fill="#2a2622" opacity=".18"/><rect x="' + (-w / 2) + '" y="' + h * 0.3 + '" width="' + w + '" height="' + h * 0.2 + '" fill="#2a2622" opacity=".18"/>';
  return G(x, y, 1, clipD("M" + (-w / 2) + " " + (-h / 2) + " h" + w + " v" + h + " h" + (-w) + " Z", g) + '<rect x="' + (-w / 2) + '" y="' + (-h / 2) + '" width="' + w + '" height="' + h + '" rx="8" fill="none" stroke="' + INK + '" stroke-width="4"/>');
}
function machine(x, y, s, t, np, lp_, st, lev) {   // st: 0 بتلف، 1 صح، -1 غلط
  var g = "", c = st > 0 ? "#8fbf5a" : st < 0 ? ORANGE : GOLD;
  g += line(172, 40, 214, 40, INK, 14) + G(214, 40, 1, line(0, 0, 0, -130, INK, 16) + line(0, 0, 0, -130, "#b9bcc0", 9) + circle(0, -138, 24, ORANGE, true, 3.4), lerp(0, 60, lev || 0));
  g += shape("M-150 -170 C-140 -260 140 -260 150 -170 Z", BR, true, 4) + T("مقاسك", 0, -186, 44, "#fff", 900);
  g += R(-172, -170, 344, 370, "#c96f5a", 4, 24) + '<rect x="-172" y="-170" width="344" height="370" rx="24" fill="url(#hatch)"/>' + R(-150, -138, 300, 200, INK, 3, 14);
  g += reel(-62, -38, 136, 172, NUMS, np, BLUE) + reel(78, -38, 112, 172, LETS, lp_, ORANGE);
  for (var i = 0; i < 7; i++) { var on = Math.sin(t * 9 + i * 1.9) > 0 || st; g += circle(-132 + i * 44, 96, 12, on ? c : "#efe3c8", false, 2.4); }
  g += R(-96, 130, 192, 38, "#5a2f2a", 3, 8) + R(-190, 196, 380, 30, PLUMD, 3.4, 8);
  return G(x, y, s, (st > 0 ? '<circle r="330" fill="url(#glowW)"/>' : "") + g);
}

// ── الست رقم ٣ من قدام: شعر نحاسي مموج، بلوفر برقوقي، بنطلون زيتي. (0,0) = الأرض ──
function w3(x, y, s, t, o) {
  o = o || {}; var b = Math.sin(t * 2.2) * 1.6, tilt = Math.sin(t * 1.2) * 2.6 + (o.tilt || 0), bl = (t % 3.3) < 0.12 ? 0.12 : 1, L = o.look == null ? Math.sin(t * 1.1) * 3 : o.look, g = "", u = "", h = "";
  var limb = function (P, c, w) { var d = smooth(P); return P_(d, INK, w + 6) + P_(d, c, w); }, FC = "#efc3a2";
  g += E(-40, -8, 32, 13, "#f4efe0", 3) + E(40, -8, 32, 13, "#f4efe0", 3) + line(-58, -3, -20, -3, ORANGE, 3) + line(20, -3, 58, -3, ORANGE, 3);
  g += shape("M-52 -270 H52 C62 -190 74 -90 78 -18 H10 L0 -196 L-10 -18 H-78 C-74 -90 -62 -190 -52 -270 Z", OLT, true, 3) + P_("M-44 -220 C-48 -150 -50 -80 -50 -30 M44 -220 C48 -150 50 -80 50 -30", OLTD, 2.4);
  u += '<path d="M-52 -560 C-92 -520 -66 -480 -84 -446 C-92 -420 -60 -396 -36 -410 H36 C60 -396 92 -420 84 -446 C66 -480 92 -520 52 -560 Z" fill="' + COPD + '" stroke="' + INK + '" stroke-width="3"/>';
  var pr = o.preg || 0;
  u += shape("M-30 -432 C-62 -424 -76 -410 -78 -386 C-66 -350 -60 -310 -58 -252 Q0 -238 58 -252 C60 -310 66 -350 78 -386 C76 -410 62 -424 30 -432 Z", PLUM, true, 3);
  if (pr) u += shape("M-52 -330 C-66 -290 -60 -244 0 -240 C60 -244 66 -290 52 -330", PLUM, true, 3) + P_("M-34 -262 Q0 -250 34 -262", PLUMD, 2.4);
  u += P_("M-56 -262 Q0 -248 56 -262", PLUMD, 2.6) + R(-24, -462, 48, 42, PLUM, 3, 10) + line(-22, -446, 22, -446, PLUMD, 2.2);
  h += circle(-46, 6, 9, FC, false, 2.2) + circle(46, 6, 9, FC, false, 2.2) + '<circle cx="-48" cy="24" r="9" fill="none" stroke="#d9a53a" stroke-width="3.4"/><circle cx="48" cy="24" r="9" fill="none" stroke="#d9a53a" stroke-width="3.4"/>';
  h += shape("M-46 -16 C-48 32 -24 62 0 62 C24 62 48 32 46 -16 C42 -58 -42 -58 -46 -16 Z", FC, false, 3);
  h += '<ellipse cx="-28" cy="26" rx="10" ry="6" fill="#ee9f8a" opacity=".65"/><ellipse cx="28" cy="26" rx="10" ry="6" fill="#ee9f8a" opacity=".65"/>';
  [-19, 19].forEach(function (e) { if (o.shut) h += P_("M" + (e - 10) + " 4 q10 9 20 0", INK, 3); else { h += E(e, 4, 10.5, 9 * bl, "#fff", 2); if (bl === 1) h += circle(e + L, 4, 5.2, "#4b5c2c", false, 0) + circle(e + L + 1.6, 2, 1.7, "#fff", false, 0); h += P_("M" + (e - 11) + " 0 q11 -10 22 0", INK, 3); } });
  var m = o.mood || "calm";
  h += m === "sad" ? line(-32, -10, -12, -19, COPD, 4) + line(32, -10, 12, -19, COPD, 4) : P_("M-32 -14 q10 -9 21 -3 M32 -14 q-10 -9 -21 -3", COPD, 4);
  h += P_("M-1 10 q-6 12 3 14", "#cf8f6c", 2.6) + (m === "smile" ? shape("M-15 34 Q0 40 15 34 Q10 50 0 50 Q-10 50 -15 34 Z", "#fff", false, 2.6) : m === "blow" ? E(0, 40, 6, 7, "#8c3a3a", 2.6) : P_(m === "sad" ? "M-11 44 q11 -9 22 0" : "M-10 39 q10 6 20 0", "#a8434f", 4));
  h += '<path d="M6 -66 C-50 -72 -70 -34 -58 4 C-52 26 -70 40 -58 66 C-52 74 -40 70 -42 58 C-50 34 -36 14 -40 -6 C-32 -26 -8 -30 8 -46 C22 -32 40 -28 42 -4 C38 16 52 36 44 58 C42 70 54 74 60 64 C70 40 52 26 60 2 C70 -36 50 -68 6 -66 Z" fill="' + COP + '" stroke="' + INK + '" stroke-width="2.8"/>' + P_("M6 -58 C-26 -54 -48 -38 -50 -8 M14 -56 C38 -48 52 -30 51 -6 M-52 30 q-8 12 -2 26 M52 30 q8 12 2 26", "#c97a4e", 3);
  var A = o.l || [[-96, -350], [-84, -272]], B = o.r || [[96, -350], [84, -272]], arm = function (sx, P) { return limb([[sx, -402], P[0], P[1]], PLUM, 27) + circle(P[1][0], P[1][1], 15, FC, false, 2.8); };
  u += (o.front || "") + arm(-64, A) + arm(64, B) + G(0, -522, 1, h, tilt);
  return G(x, y, s, g + '<g transform="translate(0 ' + f(b) + ')">' + u + '</g>');
}
// بنوتة أيقونة صغيرة للعينة
function icon(x, y, s, c) { return G(x, y, s, shape("M-16 -10 C-22 14 -30 28 -34 46 H34 C30 28 22 14 16 -10 Z", c, true, 2.6) + circle(0, -28, 17, "#efc3a2", false, 2.6) + shape("M-19 -22 C-24 -54 24 -54 19 -22 C10 -34 -6 -36 -19 -22 Z", COP, false, 2.4)); }
// ليبل قماش متخيّط
function label75(x, y, s, a, b, k, o) {
  o = o || {}; var g = R(-190, -96, 380, 192, INK, 0, 6, ' opacity=".35" transform="translate(8 10)"') + R(-190, -96, 380, 192, CRM, 3.6, 6), n = Math.floor(52 * clamp(k)), i;
  var P = [[-176, -82], [176, -82], [176, 82], [-176, 82], [-176, -82]]; for (i = 0; i < n; i++) { var q = along(P, i / 52), r = along(P, (i + 0.55) / 52); g += line(q[0], q[1], r[0], r[1], ORANGE, 4); }
  g += op(o.ka == null ? 1 : o.ka, LT(a, -48 - (o.gap || 0), 50, 142, BLUE)) + op(o.kb == null ? 1 : o.kb, LT(b, 100 + (o.gap || 0), 50, 142, ORANGE));
  if (k > 0 && k < 1) { var z = along(P, k); g += G(z[0], z[1], 1, line(0, 0, 46, -60, INK, 8) + line(0, 0, 46, -60, "#c7ccd2", 4) + circle(43, -56, 3, INK, false, 0), Math.sin(o.t * 14) * 10); }
  return G(x, y, s, g, o.rot || 0);
}
function cloth(col) { return '<rect x="-600" y="-600" width="1840" height="2300" fill="' + col + '"/><rect x="-600" y="-600" width="1840" height="2300" fill="url(#hatchD)" opacity=".6"/>' + P_("M-100 180 C120 230 420 120 740 190 M-100 820 C160 770 420 890 740 810", INK, 3, ' opacity=".22"'); }
// كوباية المقاس على سلمة
function cupT(x, y, s, col, lit) { return G(x, y, s, (lit ? '<circle cy="-40" r="120" fill="url(#glowO)" opacity=".9"/>' : "") + P_("M52 -66 C92 -72 92 -18 46 -20", INK, 17) + P_("M52 -66 C92 -72 92 -18 46 -20", col, 9) + shape("M-58 -86 H58 C58 -30 40 -2 0 0 C-40 -2 -58 -30 -58 -86 Z", col, true, 3.4) + E(0, -86, 58, 11, "#fffaf0", 3)); }
function coin(x, y, r, t) { return G(x, y, 1, E(0, 0, r * Math.max(0.25, Math.abs(Math.cos(t))), r, GOLD, 3) + (Math.abs(Math.cos(t)) > 0.5 ? LT("$", 0, r * 0.38, r * 1.1, "#7a5a1a") : "")); }
