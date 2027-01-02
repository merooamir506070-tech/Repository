// ══ رسومات «شعر المناخير»: وش من الجنب prof()، نفق المناخير tunnel()، قطاع الراس sec()، المخاط والأهداب epi()، قطاع الجلد skinS()، الوش من قدام manF() ══
var HK = "#2a211d", HKL = "#51423a", TEE = "#6b8a5a", TEED = "#4f6a42", MUC = "#d8d98a", MUCD = "#b3b45a", TILEB = "#cfe0dc", MUCO = "#e39a90", MUCOD = "#c9746a", AIRL = "#fdf3e2", BONEC = "#f3e7c8", NOSEH = "#5a3a28";
function glowDefs() { return '<defs><radialGradient id="gR"><stop offset="0" stop-color="#ff2a1a" stop-opacity=".95"/><stop offset=".5" stop-color="#ff3b28" stop-opacity=".5"/><stop offset="1" stop-color="#ff3b28" stop-opacity="0"/></radialGradient><radialGradient id="gB"><stop offset="0" stop-color="#4aa3e8" stop-opacity=".9"/><stop offset=".5" stop-color="#5fb0ee" stop-opacity=".45"/><stop offset="1" stop-color="#5fb0ee" stop-opacity="0"/></radialGradient><radialGradient id="hole"><stop offset="0" stop-color="#2a0d10"/><stop offset=".62" stop-color="#4a171b"/><stop offset="1" stop-color="#8a3f42"/></radialGradient></defs>'; }
function glowC(x, y, r, id, k) { return k <= 0 ? "" : '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="url(#' + id + ')" opacity="' + f(clamp(k)) + '"/>'; }
function bgCol(c) { return '<rect x="-900" y="-900" width="2440" height="2900" fill="' + c + '"/>'; }
function tiles(t, c) { var s = glowDefs() + bgCol(c || TILEB), i; for (i = -8; i < 18; i++) s += line(i * 92, -900, i * 92, 2000, "#a9c6c0", 3) + line(-900, i * 92 + 30, 1540, i * 92 + 30, "#a9c6c0", 3); for (i = 0; i < 7; i++) s += P_("M" + (30 + i * 184) + " " + (60 + (i * 276) % 900) + " l26 -26 M" + (44 + i * 184) + " " + (66 + (i * 276) % 900) + " l16 -16", "#f4fbf9", 5); return s + '<rect x="-900" y="-900" width="2440" height="2900" fill="url(#hatch)" opacity=".25"/>'; }
function noX(x, y, r, k) { return pbub(x, y, k, '<circle r="' + r + '" fill="none" stroke="' + INK + '" stroke-width="22"/>' + line(-r * 0.7, -r * 0.7, r * 0.7, r * 0.7, INK, 22) + '<circle r="' + r + '" fill="none" stroke="' + RED_ + '" stroke-width="15"/>' + line(-r * 0.7, -r * 0.7, r * 0.7, r * 0.7, RED_, 15)); }
var RED_ = "#d8392e";
// ── الجسيمات ──
function dustP(x, y, s, r, i) { var a = [], n = 7, j; for (j = 0; j < n; j++) { var A = j / n * 6.283, q = 20 + 9 * hash((i || 0) * 7 + j); a.push(f(Math.cos(A) * q) + " " + f(Math.sin(A) * q)); } return G(x, y, s, shape("M" + a.join(" L") + " Z", "#a8957c", true, 2.6) + E(-6, -6, 5, 4, "#c9b9a2", 0) + E(7, 5, 3.4, 3, "#7f6f5a", 0), r); }
function pollen(x, y, s, r) { var d = "", j; for (j = 0; j < 24; j++) { var A = j / 24 * 6.283, q = j % 2 ? 19 : 27; d += (j ? " L" : "M") + f(Math.cos(A) * q) + " " + f(Math.sin(A) * q); } return G(x, y, s, shape(d + " Z", "#f0b429", false, 2.6) + circle(0, 0, 13, "#f7d06a", false, 1.6) + circle(-4, -4, 3.4, "#fff4cf", false, 0), r); }
function germ(x, y, s, r, dead) { var c = dead ? "#a9b19c" : "#6aa84a"; return G(x, y, s, P_("M-26 0 q-10 -7 -18 0 q-8 7 -16 0", INK, 2.6) + R(-26, -13, 52, 26, c, 2.8, 13) + E(-8, -5, 11, 3, "#fff", 0, ' opacity=".5"') + (dead ? P_("M-12 -4 l8 8 M-4 -4 l-8 8 M6 -4 l8 8 M14 -4 l-8 8", INK, 2.4) : circle(-8, 2, 2.6, "#33591f", false, 0) + circle(4, -4, 2.6, "#33591f", false, 0) + circle(13, 3, 2.6, "#33591f", false, 0)), r); }
function smokeP(x, y, s, r) { return G(x, y, s, circle(-11, 4, 13, "#8b8a88", false, 2.2) + circle(11, 5, 12, "#8b8a88", false, 2.2) + circle(0, -8, 15, "#9d9c99", false, 2.2) + circle(0, 4, 13, "#9d9c99", false, 0), r); }
function part(i, x, y, s, r) { return [dustP, pollen, germ, smokeP][i % 4](x, y, s, r, i % 4 === 0 ? i : 0); }
// ── أدوات ──
function tweezB(x, y, s, rot, open) {   // الطرف عند (0,0) والجسم على +x
  var a = open || 0, arm = function (z, c, c2) { return shape("M0 " + f(z * a) + " L46 " + f(z * (a + 13)) + " C150 " + f(z * 46) + " 210 " + f(z * 44) + " 560 " + f(z * 10) + " L560 " + f(-z * 4) + " C230 " + f(z * 22) + " 150 " + f(z * 24) + " 0 " + f(z * (a - 3) + z) + " Z", c, false, 3.4) + P_("M70 " + f(z * (a + 15)) + " C150 " + f(z * 38) + " 220 " + f(z * 36) + " 400 " + f(z * 20), c2, 5); };
  return G(x, y, s, arm(-1, "#8f99a6", "#c9d2da") + arm(1, "#aab4c0", "#eef3f6"), rot);
}
function hairB(x, y, L, bend, rot, s) {   // شعرة منتوفة: ممسوكة من فوق (0,0) وبصيلتها تحت
  return G(x, y, s || 1, P_("M0 0 C" + f(bend) + " " + f(L * 0.3) + " " + f(bend * 1.2) + " " + f(L * 0.65) + " " + f(bend * 0.6) + " " + L, INK, 11) + P_("M0 0 C" + f(bend) + " " + f(L * 0.3) + " " + f(bend * 1.2) + " " + f(L * 0.65) + " " + f(bend * 0.6) + " " + L, NOSEH, 6) + E(bend * 0.55, L + 16, 13, 22, "#fbf3e4", 3) + E(bend * 0.52, L + 32, 8, 7, "#d8392e", 2.4), rot);
}
function scis(x, y, s, rot, op_) {   // مقص طرفه مدوّر، الطرف على اليسار
  var b = function (z) { return '<g transform="rotate(' + f(z * op_ * 15) + ')">' + shape("M6 " + f(-z * 10) + " L-178 " + f(-z * 9) + " A11 11 0 0 " + (z > 0 ? 0 : 1) + " -178 " + f(z * 9) + " L20 " + f(z * 8) + " Z", z > 0 ? "#dfe6ea" : "#b7c1c9", false, 3) + shape("M0 " + f(-z * 9) + " L120 " + f(z * 24) + " L112 " + f(z * 42) + " L-6 " + f(z * 10) + " Z", z > 0 ? "#dfe6ea" : "#b7c1c9", false, 3) + '<ellipse cx="164" cy="' + f(z * 48) + '" rx="54" ry="34" fill="none" stroke="' + INK + '" stroke-width="22"/><ellipse cx="164" cy="' + f(z * 48) + '" rx="54" ry="34" fill="none" stroke="' + ORANGE + '" stroke-width="15"/></g>'; };
  return G(x, y, s, b(-1) + b(1) + circle(0, 0, 9, "#8f99a6", false, 2.6), rot);
}
function trimmer(x, y, s, rot, t) { var v = Math.sin(t * 70) * 1.6; return G(x + v, y, s, R(-6, -17, 60, 34, "#c3ccd3", 3, 8) + [0, 1, 2, 3].map(function (i) { return line(4 + i * 10, -13, 4 + i * 10, 13, INK, 3); }).join("") + shape("M54 -26 C90 -44 300 -44 330 -30 Q346 0 330 30 C300 44 90 44 54 26 Z", "#3f5570", true, 3.2) + R(130, -13, 60, 26, "#7ea04a", 2.6, 13) + circle(176, 0, 10, "#f8f2e4", false, 2), rot); }
// ══ وش من الجنب بيبص يمين. طرف المناخير (200,0)، الفتحة عند (122,26) ══
var PROF = "M-700 -700 L40 -700 C84 -600 92 -480 92 -400 C100 -350 104 -320 98 -292 C90 -262 84 -246 86 -226 C104 -180 156 -96 192 -34 C210 -6 208 22 186 38 C166 52 136 58 108 64 C98 78 98 100 104 118 C112 134 130 142 128 158 C126 168 116 172 110 176 C122 182 126 198 116 212 C104 226 88 232 86 250 C86 274 108 292 106 326 C104 368 66 398 20 402 C-20 406 -50 416 -60 450 C-70 540 -66 700 -60 1100 L-700 1100 Z";
var NHX = 122, NHY = 25;
// o: hair (0..1 طول)، gap (شعرة ناقصة وجرح)، shut، red، wide
function prof(x, y, s, t, o) {
  o = o || {}; var g = shape(PROF, SKINB, false, 3.4), i, L = o.hair == null ? 1 : o.hair;
  g += clipD(PROF, '<path d="M-60 460 C-40 400 60 420 120 330 L130 420 L-20 460 L-40 1100 L-120 1100 Z" fill="#dd9f7c" opacity=".65"/><path d="M34 26 C52 -26 110 -34 172 0 C196 12 190 36 160 46 L98 64 C62 62 30 52 34 26 Z" fill="#dd9f7c" opacity=".75"/><path d="M130 206 C90 240 60 226 86 262 L40 262 Z" fill="#dd9f7c" opacity=".7"/><path d="M-700 -700 H20 V1100 H-700 Z" fill="url(#hatch)" opacity=".5"/>');
  // شعر الراس، الودن، العين
  g += shape("M-700 -760 L60 -760 C70 -690 92 -600 80 -520 C40 -560 -30 -560 -70 -500 C-96 -440 -110 -330 -150 -260 L-176 -110 L-220 -120 C-240 -200 -300 -240 -320 -100 L-700 0 Z", HK, false, 3.4) + P_("M-40 -640 C-100 -600 -140 -480 -170 -360 M-120 -690 C-190 -620 -220 -500 -236 -380", HKL, 6);
  g += shape("M-300 -170 C-290 -250 -200 -250 -196 -170 C-194 -110 -230 -90 -236 -40 C-240 0 -290 0 -296 -50 Z", SKINB, false, 3.4) + P_("M-276 -160 C-262 -206 -222 -196 -224 -160 C-226 -130 -250 -120 -254 -84", INK, 3);
  g += shape("M-62 -334 C-10 -376 60 -372 90 -340 C92 -326 86 -322 78 -322 C40 -340 -10 -340 -58 -318 Z", HK, false, 2.4);
  if (o.shut) g += P_("M-26 -238 Q20 -214 60 -240", INK, 6) + P_("M-10 -226 l-8 14 M12 -220 l-2 15 M36 -224 l6 14", INK, 3.4) + P_("M-34 -262 q14 6 30 6 M-40 -216 q16 2 26 -6", INK, 3);
  else g += '<path d="M-30 -236 C0 -278 44 -276 62 -262 C66 -244 62 -226 56 -216 C24 -206 -6 -212 -30 -236 Z" fill="#fff" stroke="' + INK + '" stroke-width="3.4"/>' + E(44, -240, 13, 21, "#5a3a22", 2.4) + E(49, -240, 6, 11, "#1a1210", 0) + circle(51, -248, 3.6, "#fff", false, 0) + P_("M-30 -236 C0 -278 44 -278 66 -262", INK, 6) + P_("M50 -270 l14 -12 M34 -274 l10 -15", INK, 3.4);
  if (o.tear) for (i = 0; i < 2; i++) { var p = wrap(t * 0.8 + i / 2, 0, 1); g += op(Math.sin(p * 3.14) * 2, dropS(30 - p * 6, -190 + p * 170, 0.55, "#bfe0ef")); }
  g += P_("M112 176 C70 172 30 " + f(o.shut ? 190 : 162) + " -14 " + f(o.shut ? 206 : 160), INK, 4.4) + P_("M104 120 q-34 16 -70 30", "#c98a6a", 3) + '<path d="M128 158 C90 146 50 148 0 162 C50 168 90 174 112 176 Z" fill="#d98a7a" opacity=".8"/><path d="M110 176 C80 178 50 172 20 168 C50 196 90 214 116 208 Z" fill="#d98a7a" opacity=".8"/>';
  // الفتحة
  g += P_("M50 44 C34 20 44 -16 74 -30", INK, 3.4) + P_("M86 2 q36 -14 72 4", "#b9775a", 3);
  g += '<g transform="rotate(-3 ' + NHX + ' ' + NHY + ')">' + E(NHX, NHY, 50, 17, "#4a171b", 3.2) + '<path d="M76 20 q46 -16 92 2 q-46 -6 -92 -2 Z" fill="#7a2f33"/></g>';
  if (o.glow) g += glowC(NHX, NHY, 90 + 8 * Math.sin(t * 7), "gR", o.glow);
  g += nhairs(t, L, o.gap);
  if (o.gap) g += circle(134, 26, 7 + Math.sin(t * 7), "#d8392e", false, 2) + circle(132, 24, 2, "#fff", false, 0);
  return G(x, y, s, g);
}
function nhairs(t, L, gap) {
  var g = "", g2 = "", i; for (i = 0; i < 15; i++) { if (gap && i === 9) continue; var x0 = 80 + i * 6.1, y0 = 22 + 7 * Math.sin(i * 2.1) + 5 * hash(i), ln = (52 + 26 * hash(i + 5)) * lerp(0.2, 1, L), w = Math.sin(t * 2 + i) * 2.4, dx = (NHX + 8 - x0) * -0.15 + (hash(i + 3) - 0.5) * 26 * L + w, d = "M" + f(x0) + " " + f(y0) + " Q" + f(x0 + dx * 0.2 + (hash(i + 8) - 0.5) * 34 * L) + " " + f(y0 + ln * 0.55) + " " + f(x0 + dx + 6) + " " + f(y0 + ln); g += P_(d, INK, 5.4); g2 += P_(d, NOSEH, 2.8); }
  return g + g2;
}
function NH(x, y, s, dx, dy) { return [x + (NHX + (dx || 0)) * s, y + (NHY + (dy || 0)) * s]; }
// ══ النفق: بنبص من الفتحة لجوه. hk 0..1 كمية الشعر، fall الشعر بيقع، n عدد ══
var TX = 320, TY = 560, THS = [];
(function () { for (var i = 0; i < 74; i++) { var a = i * 2.39996, r = 150 + 520 * Math.pow(hash(i + 11), 0.8); THS.push([a, r, r * (0.42 + 0.26 * hash(i + 31)), (hash(i + 51) - 0.5) * 0.7, hash(i + 71)]); } THS.sort(function (p, q) { return p[1] - q[1]; }); })();
function tunnelBg(t) {
  var s = glowDefs() + bgCol("#d98b84"), i; [[640, "#d98b84"], [520, "#d2807a"], [420, "#c9746f"], [330, "#bd6663"], [250, "#ad5656"], [180, "#984748"], [120, "#7d3538"]].forEach(function (q, j) { var d = "", n = 26, k; for (k = 0; k <= n; k++) { var a = k / n * 6.283, r = q[0] * (1 + 0.05 * Math.sin(a * 5 + j * 1.3) + 0.012 * Math.sin(t * 1.4 + j)); d += (k ? " L" : "M") + f(TX + Math.cos(a) * r) + " " + f(TY + Math.sin(a) * r * 1.08); } s += '<path d="' + d + ' Z" fill="' + q[1] + '" stroke="#8a3f42" stroke-width="1.6" stroke-opacity=".35"/>'; });
  for (i = 0; i < 26; i++) { var a = i * 2.4, r = 190 + 380 * hash(i + 4); s += line(TX + Math.cos(a) * r, TY + Math.sin(a) * r, TX + Math.cos(a) * r * 1.16, TY + Math.sin(a) * r * 1.16, "#f0b3aa", 4, ' opacity=".6"'); }
  return s + '<ellipse cx="' + TX + '" cy="' + TY + '" rx="' + f(78 + 3 * Math.sin(t * 1.4)) + '" ry="' + f(86 + 3 * Math.sin(t * 1.4)) + '" fill="url(#hole)" stroke="' + INK + '" stroke-width="3"/>' + '<rect x="-900" y="-900" width="2440" height="2900" fill="url(#hatch)" opacity=".5"/>';
}
function tHairs(t, hk, fall) {
  var s = "", i, n = THS.length; hk = hk == null ? 1 : hk; fall = fall || 0;
  for (i = 0; i < n; i++) {
    var h = THS[i]; if (hash(i + 90) > hk) continue; var fl = clamp(fall * 1.8 - h[4] * 0.8); if (fl >= 1) continue;
    var a = h[0], w = Math.sin(t * 1.6 + i) * 0.03, r = h[1], r2 = r - h[2], x0 = TX + Math.cos(a) * r, y0 = TY + Math.sin(a) * r * 1.05, a2 = a + h[3] + w, x1 = TX + Math.cos(a2) * r2, y1 = TY + Math.sin(a2) * r2 * 1.05, am = a + h[3] * 0.1, rm = r - h[2] * 0.6, xm = TX + Math.cos(am) * rm * 1.02, ym = TY + Math.sin(am) * rm * 1.05, sw = 3 + r / 46, d = "M" + f(x0) + " " + f(y0) + " Q" + f(xm) + " " + f(ym) + " " + f(x1) + " " + f(y1), g = E(x0, y0, sw * 1.1, sw * 0.9, "#8a3f42", 0) + P_(d, INK, sw + 4) + P_(d, NOSEH, sw) + P_(d, "#8a6248", sw * 0.28);
    s += fl > 0 ? op(1 - fl, '<g transform="translate(' + f(Math.sin(i) * 60 * fl) + ' ' + f(520 * fl * fl) + ') rotate(' + f((hash(i) - 0.5) * 80 * fl) + ' ' + f(x0) + ' ' + f(y0) + ')">' + g + '</g>') : g;
  }
  return s;
}
function TP(a, r) { return [TX + Math.cos(a) * r, TY + Math.sin(a) * r * 1.05]; }
// ══ قطاع الراس من الجنب (نفس خطوط الوش) ══
var NPT = [[142, 70], [138, 26], [112, -14], [50, -34], [-30, -34], [-90, -10], [-112, 50], [-112, 150]];   // الأنف → الزور
var TRC = [[-112, 150], [-104, 260], [-74, 350], [-70, 480], [-70, 900]], ESP2 = [[-112, 150], [-118, 260], [-128, 360], [-132, 480], [-132, 900]];
var CAV = "M106 64 L172 46 C190 30 186 -2 170 -28 L98 -152 C66 -194 0 -200 -56 -178 C-116 -154 -142 -104 -144 -40 L-146 190 L-82 200 C-82 160 -84 130 -78 112 C-70 84 -50 66 -20 64 Z";
function sec(x, y, s, t, o) {
  o = o || {}; var g = shape(PROF, "#f3cdb0", false, 3.4), i; g += '<path d="' + PROF + '" fill="url(#hatch)" opacity=".4"/>';
  g += shape("M-700 -760 L60 -760 C70 -690 92 -600 80 -520 C40 -580 -60 -640 -160 -640 L-700 -640 Z", HK, false, 3.4);
  // جمجمة ومخ
  var B = "M56 -340 C70 -470 -20 -590 -200 -600 C-420 -600 -520 -440 -500 -280 C-480 -160 -380 -140 -300 -150 C-240 -160 -230 -210 -180 -226 C-100 -240 10 -250 56 -340 Z";
  g += '<path d="' + B + '" fill="none" stroke="' + INK + '" stroke-width="44"/><path d="' + B + '" fill="' + BONEC + '" stroke="' + BONEC + '" stroke-width="37"/>' + shape(B, "#efc2b8", true, 2.6);
  g += P_("M-10 -400 q-40 -40 -80 -6 q-30 26 -60 -8 M-40 -500 q-40 -30 -76 6 q-30 24 -60 -10 M-140 -330 q-30 -36 -66 -6 q-30 24 -60 -6 M-240 -520 q-40 -20 -66 14 q-24 26 -60 0 M-260 -420 q-36 -30 -70 4 q-26 22 -56 0 M-320 -300 q-30 -26 -60 0 M-30 -310 q-30 -20 -56 4", "#c5877b", 5);
  // العضم بتاع الوش والأنف
  g += shape("M94 -330 C104 -300 92 -250 90 -222 L106 -186 L84 -170 C40 -214 -60 -220 -120 -196 L-170 -150 L-190 -210 C-120 -240 0 -250 40 -300 Z", BONEC, true, 2.6);
  // جيوب: جبهي ووتدي
  var sk = o.sin || 0, pl = 0.5 + 0.5 * Math.sin(t * 5);
  g += shape("M70 -330 C88 -330 88 -290 78 -262 C70 -244 54 -254 54 -276 C52 -300 56 -326 70 -330 Z", mix("#e8b8a8", "#9fd4f0", sk), false, 2.6) + shape("M-118 -204 C-150 -214 -178 -200 -178 -178 C-176 -156 -140 -152 -122 -164 C-108 -174 -104 -196 -118 -204 Z", mix("#e8b8a8", "#9fd4f0", sk), false, 2.6);
  if (sk) g += glowC(70, -292, 50 + 10 * pl, "gB", sk) + glowC(-144, -182, 60 + 10 * pl, "gB", sk);
  // فقرات
  for (i = 0; i < 12; i++) g += R(-262 + Math.min(i, 5) * 5, -100 + i * 72, 66, 58, BONEC, 2.6, 12) + E(-280 + Math.min(i, 5) * 5, -70 + i * 72, 12, 20, BONEC, 2);
  // قصبة ومريء
  g += tube(ESP2.slice(1), 26, "#e2a497") + tube(TRC, 44, AIRL); for (i = 0; i < 9; i++) g += P_("M" + (-92 + (i ? 0 : -4)) + " " + (400 + i * 54) + " q22 9 44 0", "#c9b08a", 6);
  // لسان وفك وحنك
  g += shape("M100 172 C60 118 0 104 -50 126 C-84 146 -88 200 -74 262 L20 300 C70 280 100 230 100 172 Z", "#d97f7c", true, 2.8) + shape("M100 190 C112 250 92 300 50 330 L10 318 C50 296 72 250 78 192 Z", BONEC, true, 2.6) + R(84, 150, 17, 34, "#fff", 2.4, 5);
  // تجويف الأنف
  g += shape(CAV, MUCO, true, 3) + '<g transform="translate(6 -6) scale(.93 .95)">' + '<path d="' + CAV + '" fill="' + AIRL + '"/></g>';
  if (o.warm) { var id = "wg" + (++CLIPN); g += '<linearGradient id="' + id + '" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#7fb6e6"/><stop offset=".5" stop-color="#f0c9a0"/><stop offset="1" stop-color="#ee8a4a"/></linearGradient><g transform="translate(6 -6) scale(.93 .95)" opacity="' + f(0.75 * o.warm) + '"><path d="' + CAV + '" fill="url(#' + id + ')"/></g>'; }
  [["M96 -112 C40 -140 -30 -134 -76 -112 C-60 -92 40 -92 88 -100 Z"], ["M126 -72 C60 -100 -40 -96 -92 -66 C-70 -46 60 -44 116 -56 Z"], ["M116 20 C60 -12 -40 -12 -92 22 C-70 46 60 48 106 38 Z"]].forEach(function (q, j) { g += shape(q[0], "#dd8b80", true, 2.6) + P_(["M70 -114 C20 -126 -20 -122 -50 -112", "M96 -72 C40 -86 -20 -82 -60 -68", "M84 14 C40 0 -20 0 -60 18"][j], "#f3b9ae", 5); });
  g += shape("M106 62 L-20 62 C-56 64 -74 84 -82 112 C-90 140 -92 160 -84 166 C-70 150 -56 104 -20 92 L96 90 Z", BONEC, true, 2.8) + shape("M-20 62 C-56 64 -74 84 -82 112 C-90 140 -92 160 -84 166 C-70 150 -56 104 -20 92 Z", "#dd8b80", true, 2.6) + R(84, 90, 17, 34, "#fff", 2.4, 5);
  if (o.muc) g += P_("M112 58 L-20 58 C-60 60 -78 82 -88 116 M88 -150 C40 -186 -30 -186 -80 -160 C-124 -130 -134 -80 -136 -20 L-138 150", INK, 13) + P_("M112 58 L-20 58 C-60 60 -78 82 -88 116 M88 -150 C40 -186 -30 -186 -80 -160 C-124 -130 -134 -80 -136 -20 L-138 150", MUC, 9);
  // الشعر عند الباب
  for (i = 0; i < 11; i++) { var u = i / 10, w = Math.sin(t * 2 + i) * 2, l = i % 2; var ax = l ? 174 - u * 4 : 108 + u * 10, ay = l ? 44 - u * 60 : 58 - u * 66, bx = ax + (l ? -30 : 30); if (o.hair !== 0) g += P_("M" + f(ax) + " " + f(ay) + " Q" + f((ax + bx) / 2) + " " + f(ay + 2) + " " + f(bx) + " " + f(ay + 16 + w), INK, 4) + P_("M" + f(ax) + " " + f(ay) + " Q" + f((ax + bx) / 2) + " " + f(ay + 2) + " " + f(bx) + " " + f(ay + 16 + w), NOSEH, 2); }
  g += o.over || "";
  return G(x, y, s, g);
}
function chev(P, t, n, sp, col, k, wd) { var r = "", i; for (i = 0; i < n; i++) { var p = wrap(t * sp + i / n, 0, 1), A = along(P, p), B = along(P, Math.min(1, p + 0.012)), A0 = p > 0.985 ? along(P, p - 0.012) : A, B0 = p > 0.985 ? A : B, h = Math.atan2(B0[1] - A0[1], B0[0] - A0[0]) * 57.3; r += op((k == null ? 1 : k) * Math.min(1, Math.sin(p * 3.14) * 2.6), G(A[0], A[1], 1, P_("M-16 0 H4 M-4 -9 L8 0 L-4 9", typeof col === "function" ? col(p) : col, wd || 6), h)); } return r; }
// ══ بطانة الأنف من قريب: خلايا، أهداب، مخاط ══
function epi(t, o) {
  o = o || {}; var s = glowDefs() + bgCol("#f7e6d6") + '<rect x="-900" y="-900" width="2440" height="2900" fill="url(#hatch)" opacity=".25"/>', i, sp = o.sp || 0, my = 610, j;
  for (i = 0; i < 6; i++) s += P_("M" + f(wrap(60 + i * 150 - t * 60, -100, 740)) + " " + (300 + (i * 67) % 230) + " q-26 -14 -52 0 t-52 0", "#a9c3d6", 5);
  // الخلايا
  for (i = -4; i < 12; i++) { var cx = i * 76 + 10; s += shape("M" + cx + " 760 Q" + (cx + 38) + " 748 " + (cx + 76) + " 760 L" + (cx + 74) + " 1000 Q" + (cx + 38) + " 1016 " + (cx + 2) + " 1000 Z", i % 4 === 2 ? "#e9c98a" : "#eba79c", true, 2.8) + (i % 4 === 2 ? [[24, 800], [50, 812], [32, 838], [54, 856]].map(function (q) { return circle(cx + q[0], q[1], 13, MUC, false, 2); }).join("") : "") + E(cx + 38, 930, 17, 23, "#b85f5a", 2.4); }
  s += R(-900, 1004, 2440, 900, "#d98b84", 3) + P_("M-300 1040 q80 -20 160 0 t160 0 t160 0 t160 0 t160 0 t160 0 t160 0", "#d8483c", 12);
  // المخاط
  var top = "M-300 1000", d = "M-300 " + my, x; for (x = -300; x <= 940; x += 20) d += " L" + x + " " + f(my + 9 * Math.sin(x / 60 + t * 2.4) + 5 * Math.sin(x / 23 + t * 3.3));
  s += '<path d="' + d + ' L940 716 L-300 716 Z" fill="' + MUC + '" stroke="' + INK + '" stroke-width="3" opacity=".96"/><path d="' + d + '" stroke="#f3f3c4" stroke-width="7" fill="none" transform="translate(0 13)"/>';
  for (i = 0; i < 14; i++) s += E(wrap(i * 74 - t * 60 * sp, -100, 740), 650 + (i * 37) % 52, 11 + 7 * hash(i), 5, "#eeefb4", 0);
  // الأهداب
  for (i = -4; i < 12; i++) if (((i % 4) + 4) % 4 !== 2) for (j = 0; j < 7; j++) { x = i * 76 + 18 + j * 10; var a = Math.sin(t * 7 * (sp ? 1 : 0.35) + x / 46) * 20 - 6 * sp; s += P_("M" + x + " 757 Q" + f(x + a * 0.2) + " 730 " + f(x + a) + " 704", INK, 6) + P_("M" + x + " 757 Q" + f(x + a * 0.2) + " 730 " + f(x + a) + " 704", "#f6c7bb", 3.2); }
  return s;
}
// ══ قطاع الجلد جوه المناخير: pull 0..1 شعرة رقم 3 بتطلع ══
var SKY = 520;
function skinS(t, o) {
  o = o || {}; var s = glowDefs() + bgCol("#dbe7ee"), i, sw = o.swell || 0, PX = 318, top = "M-300 " + SKY + " C100 " + (SKY - 6) + " 180 " + SKY + " 220 " + f(SKY - 6 * sw) + " C260 " + f(SKY - 30 * sw) + " 280 " + f(SKY - 120 * sw) + " " + (PX + 10) + " " + f(SKY - 122 * sw) + " C380 " + f(SKY - 120 * sw) + " 400 " + f(SKY - 30 * sw) + " 440 " + f(SKY - 6 * sw) + " C500 " + SKY + " 700 " + (SKY + 4) + " 940 " + SKY;
  s += '<rect x="-900" y="-900" width="2440" height="1500" fill="url(#hatch)" opacity=".25"/>';
  s += shape(top + " V1300 H-300 Z", "#e9a79c", true, 3) + P_(top, INK, 30) + P_(top, "#f3c9a8", 25);
  s += R(-300, 860, 1240, 700, "#efd28c", 3); for (i = 0; i < 46; i++) s += circle(-60 + (i * 97) % 780, 892 + Math.floor(i / 8) * 40 + 14 * hash(i), 18 + 10 * hash(i + 3), "#f7e2a8", false, 2);
  s += P_("M-300 690 C-100 640 60 740 220 690 S520 640 940 700", INK, 17) + P_("M-300 690 C-100 640 60 740 220 690 S520 640 940 700", "#c9453c", 12) + P_("M-300 830 C-60 800 120 850 320 822 S640 800 940 834", INK, 17) + P_("M-300 830 C-60 800 120 850 320 822 S640 800 940 834", "#5f7fae", 12);
  if (sw) s += glowC(PX - 10, 600, 230 + 12 * Math.sin(t * 6), "gR", sw * 0.75);
  for (i = 0; i < 9; i++) {
    var x0 = -122 + i * 110, me = i === 4, bx = x0 - 46, by = 770, hy = SKY - 150 - 30 * hash(i + 2), tx = x0 + 44 + 10 * Math.sin(t * 1.6 + i), pk = me ? (o.pull || 0) : 0, col = me && pk > 0.05 ? mix("#f6d9bd", "#b3241c", clamp(pk * 2)) : "#f6d9bd", yo = me ? -122 * sw : 0;
    s += shape("M" + (x0 - 17) + " " + f(SKY - 8 + yo) + " L" + (bx - 20) + " " + (by - 14) + " C" + (bx - 28) + " " + (by + 30) + " " + (bx + 24) + " " + (by + 32) + " " + (bx + 18) + " " + (by - 10) + " L" + (x0 + 17) + " " + f(SKY - 8 + yo) + " Z", col, false, 2.8);
    if (pk >= 1) { s += circle(bx, by + 4, 12, "#7a1410", false, 2); continue; }
    var dx = 330 * pk * 0.42, dy = -620 * pk; s += G(dx, dy, 1, P_("M" + bx + " " + by + " L" + x0 + " " + (SKY - 8) + " Q" + (x0 + 18) + " " + (SKY - 80) + " " + f(tx) + " " + f(hy), INK, 13) + P_("M" + bx + " " + by + " L" + x0 + " " + (SKY - 8) + " Q" + (x0 + 18) + " " + (SKY - 80) + " " + f(tx) + " " + f(hy), NOSEH, 8) + E(bx - 1, by + 4, 14, 20, "#fbf3e4", 2.8) + E(bx - 3, by + 18, 8, 7, "#d8392e", 2)); if (me && o.tw) s += tweezB(tx + dx, hy + dy + 10, 1.15, -62, 0);
  }
  if (sw) s += E(PX + 10, SKY - 112 * sw, 34 * sw, 24 * sw, "#f6e9a8", 2.6);
  return s;
}
// ══ الوش من قدام ══
// o: mood (calm|wince|smile|worry)، hair (شعر باين من الفتحة 0..1)، look
function manF(x, y, s, t, o) {
  o = o || {}; var md = o.mood || "calm", g = "", bl = wrap(t, 0, 3.1) < 0.12;
  g += shape("M-62 176 C-130 236 -300 246 -340 420 L-360 900 L360 900 L340 420 C300 246 130 236 62 176 Z", TEE, true, 3.4) + shape("M-66 150 L-70 228 C-50 290 50 290 70 228 L66 150 Z", SKINB, false, 3.2) + '<path d="M-66 178 C-30 226 40 226 66 178 L68 214 C30 250 -40 246 -68 214 Z" fill="#dd9f7c" opacity=".75"/>' + P_("M-86 222 C-54 306 54 306 86 222", INK, 13) + P_("M-86 222 C-54 306 54 306 86 222", TEED, 9);
  [-1, 1].forEach(function (z) { g += shape("M" + z * 144 + " -40 C" + z * 182 + " -66 " + z * 188 + " -10 " + z * 170 + " 30 C" + z * 162 + " 52 " + z * 146 + " 46 " + z * 142 + " 30 Z", SKINB, false, 3.2) + P_("M" + z * 154 + " -28 q" + z * 18 + " 10 " + z * 6 + " 40", INK, 2.6); });
  g += shape("M0 -210 C100 -210 156 -140 152 -30 C150 50 132 116 92 164 C64 196 30 206 0 206 C-30 206 -64 196 -92 164 C-132 116 -150 50 -152 -30 C-156 -140 -100 -210 0 -210 Z", SKINB, false, 3.4);
  g += '<path d="M152 -40 C150 50 132 116 92 164 C64 196 30 206 0 206 C70 180 116 100 118 -20 Z" fill="#dd9f7c" opacity=".55"/><path d="M-96 120 C-60 176 60 176 96 120 C84 176 50 204 0 204 C-50 204 -84 176 -96 120 Z" fill="' + HK + '" opacity=".13"/>';
  // شعر الراس
  g += shape("M-156 -30 C-176 -120 -164 -220 -90 -256 C-20 -296 110 -290 146 -220 C172 -170 166 -90 156 -30 C146 -60 144 -110 126 -140 C70 -128 0 -150 -40 -172 C-70 -150 -120 -140 -134 -108 C-144 -84 -148 -50 -156 -30 Z", HK, false, 3.4) + P_("M-110 -210 C-60 -254 20 -262 80 -240 M-60 -206 C0 -236 60 -230 110 -196 M-130 -160 C-120 -180 -110 -190 -96 -198", HKL, 6);
  [-1, 1].forEach(function (z) {
    var L_ = o.look || [Math.sin(t * 1.1) * 3, 0];
    if (md === "wince" && z > 0 || bl) g += P_("M" + (z * 64 - 26) + " -14 q26 " + (md === "wince" ? -14 : 14) + " 52 0", INK, 6) + (md === "wince" ? P_("M" + z * 96 + " -30 l14 -8 M" + z * 98 + " -14 l16 0 M" + z * 96 + " 0 l14 8", INK, 3) : "");
    else if (md === "wince") g += P_("M" + (z * 64 - 26) + " -14 q26 -14 52 0", INK, 6) + P_("M" + z * 96 + " -30 l-14 -8 M" + z * 98 + " -14 l-16 0", INK, 3);
    else g += '<path d="M' + (z * 64 - 31) + ' -12 Q' + z * 64 + ' -46 ' + (z * 64 + 31) + ' -12 Q' + z * 64 + ' 12 ' + (z * 64 - 31) + ' -12 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + circle(z * 64 + L_[0], -15 + L_[1], 13, "#5a3a22", false, 2) + circle(z * 64 + L_[0], -15 + L_[1], 6, "#1a1210", false, 0) + circle(z * 64 + L_[0] + 4, -20 + L_[1], 3.4, "#fff", false, 0) + P_("M" + (z * 64 - 31) + " -12 Q" + z * 64 + " -48 " + (z * 64 + 31) + " -12", INK, 5);
    var up = md === "worry" ? 10 : 0, dn = md === "wince" ? 12 : 0;
    g += shape("M" + z * 30 + " " + (-54 - up + dn) + " Q" + z * 70 + " " + (-82 + dn * 0.5) + " " + z * 106 + " " + (-50 + up * 0.6) + " Q" + z * 70 + " " + (-66 + dn * 0.5) + " " + z * 32 + " " + (-40 - up + dn) + " Z", HK, false, 2);
  });
  // الأنف
  g += P_("M-16 -24 C-20 10 -26 34 -36 48 C-44 66 -28 78 -16 72 Q0 84 16 72 C28 78 44 66 36 48", INK, 3.4) + '<path d="M14 -20 C18 14 30 34 36 50 C40 66 26 74 14 70 C22 50 14 10 14 -20 Z" fill="#dd9f7c" opacity=".6"/>' + E(-18, 66, 11, 7, "#4a171b", 2.4) + E(18, 66, 11, 7, "#4a171b", 2.4);
  if (o.hair) [-1, 1].forEach(function (z) { for (var i = 0; i < 5; i++) { if (o.gone && z > 0 && i === 2) continue; g += P_("M" + (z * 18 - 8 + i * 4) + " 66 q" + (i - 2) * 1.6 + " 9 " + f((i - 2) * 2.6 + Math.sin(t * 3 + i)) + " " + f((13 + 6 * hash(i + z)) * o.hair), NOSEH, 2.6); } });
  if (md === "wince") g += shape("M-44 118 Q0 104 44 118 Q46 142 0 140 Q-46 142 -44 118 Z", "#fff", false, 3) + P_("M-22 114 V138 M0 110 V140 M22 114 V138 M-44 128 H44", INK, 2.4);
  else if (md === "smile") g += shape("M-48 112 Q0 128 48 112 Q34 152 0 152 Q-34 152 -48 112 Z", "#8a3b3b", false, 3) + shape("M-40 115 Q0 129 40 115 L36 126 Q0 138 -36 126 Z", "#fff", false, 0);
  else g += P_(md === "worry" ? "M-34 132 Q0 118 34 132" : "M-36 124 Q0 134 36 124", INK, 5) + P_("M-16 146 q16 6 32 0", "#c98a6a", 3);
  return G(x, y, s, g + (o.over || ""));
}
// ══ رئتين ══
function lungs(x, y, s, t, o) {
  o = o || {}; var b = 1 + 0.03 * Math.sin(t * 2.4), g = "", c = o.sick ? "#e08a84" : "#f1b3ab", i;
  var L = "M-24 -60 C-60 -120 -120 -70 -140 10 C-160 90 -160 160 -130 170 C-90 180 -40 150 -30 110 C-24 70 -20 0 -24 -60 Z";
  [1, -1].forEach(function (z) { g += '<g transform="scale(' + f(z * b) + ' ' + f(b) + ')">' + shape(L, c, true, 3) + P_("M-6 -60 C-30 -40 -50 -20 -70 20 M-46 -16 C-60 0 -90 0 -106 20 M-66 16 C-66 60 -80 90 -100 116 M-68 50 C-60 80 -54 90 -50 112", INK, o.sick ? 10 : 13) + P_("M-6 -60 C-30 -40 -50 -20 -70 20 M-46 -16 C-60 0 -90 0 -106 20 M-66 16 C-66 60 -80 90 -100 116 M-68 50 C-60 80 -54 90 -50 112", o.sick ? "#d8392e" : "#f8e6d8", o.sick ? 5 : 8) + '</g>'; });
  g += tube([[0, -170], [0, -62]], 24, AIRL); for (i = 0; i < 4; i++) g += P_("M-12 " + (-156 + i * 24) + " q12 6 24 0", "#c9b08a", 5);
  for (i = 0; i < (o.n || 0); i++) { var p = wrap(t * 0.24 + i / o.n, 0, 1), z = i % 2 ? 1 : -1, q = along([[0, -180], [0, -70], [z * 60, 10], [z * (70 + 40 * hash(i)), 60 + 70 * hash(i + 4)]], p); g += part(i, q[0], q[1], 0.5, t * 60 + i * 40); }
  return G(x, y, s, g);
}
// بانيو أيزومتري مليان هوا
function tub(x, y, s, t, i) { return G(x, y, s, shape("M-92 -8 L10 -54 L96 -14 L-6 34 Z", "#f8f6ee", false, 3) + shape("M-92 -8 L-6 34 L-6 82 L-84 42 Z", "#cfd6da", true, 3) + shape("M96 -14 L-6 34 L-6 82 L90 32 Z", "#e6ebec", false, 3) + shape("M-72 -8 L10 -44 L78 -13 L-6 24 Z", "#a9d3ea", false, 2.4) + P_("M-34 -8 q14 -12 28 -4 t28 -4 M-14 8 q14 -10 26 -3", "#fff", 4.4) + G(0, -34 - 8 * Math.abs(Math.sin(t * 2 + i)), 1, op(0.8, P_("M-20 0 q10 -10 20 0 t20 0", "#6fa9c9", 4)))); }
