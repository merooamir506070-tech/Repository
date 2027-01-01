// الست رقم ٢ من قدام (من فيديو فيلر الشفايف)
var HR3 = "#2b1d16", HR3D = "#4a3226", HR3L = "#6a4a38", SW3 = "#cf7f86", SW3D = "#ad6068", GEL = "#a9dde6", GELD = "#3f93a8", WAT = "#6db4dd", LIPC = "#cf6a6c", LIPD = "#a8434c", GLOVE = "#7fa9cf", MUSM = "#c8695a", ENZ = "#7ea04a";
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
