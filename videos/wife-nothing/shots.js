// «مالك؟ مفيش»: مشهد لكل سطر (0 لـ19)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص هو (320, 522).
// زيزو (قميص أزرق، شعر غامق قصير) والزوجة (شعر مرفوع، فستان مسطردة بأكمام زرقا، حلق برتقالي) في الصالة.
var STILL = {};
var WALLC = "#e8dcc2", FLOORC = "#d3c3a0", SOFA = "#7f9070", SOFAD = "#66765a", WOOD = "#a8743f", HAIRC = "#2b211c", TROU = "#3d4a5c", SHIRTC = "#4f7aa0", DRESS = "#d4a23a", RED = "#c23b2a", CLOUD = "#8e9196";
function ar(n) { return String(n).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }); }
function G(x, y, s, inner, rot) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : "") + ' scale(' + f(s) + ')">' + inner + '</g>'; }
function op(o, inner) { return o <= 0 ? "" : '<g opacity="' + f(clamp(o)) + '">' + inner + '</g>'; }
function line(x1, y1, x2, y2, col, w, ex) { return '<path d="M' + f(x1) + ' ' + f(y1) + ' L' + f(x2) + ' ' + f(y2) + '" stroke="' + (col || INK) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"' + (ex || "") + '/>'; }
function card(x, y, w, h) { return R(x + 5, y + 6, w, h, INK, 0, 14) + R(x, y, w, h, "#f8f2e4", 2.6, 14); }
function tag(text, x, y, k, col, sz) { k = pop(k); if (k <= 0) return ""; sz = sz || 30; var w = text.length * sz * 0.56 + 34; return G(x, y, k, card(-w / 2, -sz * 0.9, w, sz * 1.8) + T(text, 0, sz * 0.38, sz, col || INK, 800)); }
function check(x, y, k, s) { k = pop(k); return k <= 0 ? "" : G(x, y, k * (s || 1), circle(0, 0, 30, BONE, false, 2.6) + '<path d="M-15 1 L-4 12 L17 -12" stroke="' + OLIVE + '" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'); }
function qMark(x, y, k, t, s) { k = pop(k); return k <= 0 ? "" : G(x, y, k * (s || 1), circle(0, 0, 44, BONE, false, 3) + T("؟", 0, 26, 76, ORANGE, 900), Math.sin((t || 0) * 3) * 8); }
// ثانية الكلمة w في السطر i (من أول المشهد)، بنفس حساب الترجمة
function wt(i, w) { var l = LN[i], ws = l.text.split(" "), tot = ws.join("").length, acc = 0; for (var k = 0; k < ws.length; k++) { if (ws[k].indexOf(w) >= 0) return (l.end - l.start) * acc / tot; acc += ws[k].length; } return 0; }
// رقم سبب: دايرة برتقالي كبيرة
function reason(n, x, y, k) { k = pop(k); return k <= 0 ? "" : G(x, y, k, circle(4, 5, 40, INK, false, 0) + circle(0, 0, 40, ORANGE, false, 3) + T(ar(n), 0, 18, 50, BONE, 900)); }

// ── فقاعة كلام: tail = "l" أو "r" أو "b" (الديل ناحية مين) ──
function bubble(text, x, y, k, tail, sz, col, think) {
  k = pop(k); if (k <= 0) return ""; sz = sz || 32; var w = Math.max(text.length * sz * 0.56 + 40, 90), h = sz * 1.9, s = "";
  var tx = tail === "l" ? -w / 2 + 26 : tail === "r" ? w / 2 - 26 : 0;
  if (think) s += circle(tx * 0.9 + (tail === "l" ? -14 : 14), h / 2 + 18, 9, "#f8f2e4", false, 2.2) + circle(tx * 0.9 + (tail === "l" ? -26 : 26), h / 2 + 36, 5, "#f8f2e4", false, 2);
  else s += shape("M" + f(tx - 12) + " " + f(h / 2 - 2) + " L" + f(tx + (tail === "l" ? -22 : tail === "r" ? 22 : 0)) + " " + f(h / 2 + 30) + " L" + f(tx + 14) + " " + f(h / 2 - 2) + " Z", "#f8f2e4", false, 2.6);
  s += R(-w / 2 + 5, -h / 2 + 6, w, h, INK, 0, h / 2) + R(-w / 2, -h / 2, w, h, "#f8f2e4", 2.6, h / 2);
  s += '<path d="M' + f(tx - 10) + ' ' + f(h / 2 - 1.3) + ' H' + f(tx + 12) + '" stroke="#f8f2e4" stroke-width="3"/>';
  return G(x, y, k, s + T(text, 0, sz * 0.36, sz, col || INK, 800));
}

// ── سحابة زعل رمادي فوق الراس، بتلف وبتنقط. k الحجم ──
function cloud(x, y, s, t, k, rain) {
  k = clamp(k); if (k <= 0.02) return ""; var b = Math.sin(t * 2) * 4, g = "";
  var P = [[-46, 6, 30], [-14, -14, 38], [26, -6, 34], [50, 10, 24], [4, 14, 30], [-30, 18, 22]];
  P.forEach(function (p) { g += circle(p[0], p[1] + b, p[2], CLOUD, false, 2.4); });
  P.forEach(function (p) { g += '<circle cx="' + f(p[0]) + '" cy="' + f(p[1] + b) + '" r="' + f(p[2] - 2.4) + '" fill="' + CLOUD + '"/>'; });
  g += '<path d="M-60 26 H64" stroke="' + INK + '" stroke-width="0" />' + '<ellipse cx="0" cy="' + f(12 + b) + '" rx="60" ry="16" fill="url(#hatch)"/>';
  if (rain !== false) for (var i = 0; i < 6; i++) { var ph = (t * 1.3 + hash(i) ) % 1, rx = -40 + i * 16; g += op(1 - ph, '<path d="M' + f(rx) + ' ' + f(40 + ph * 50) + ' l-3 12" stroke="' + BLUE + '" stroke-width="3" stroke-linecap="round"/>'); }
  return G(x, y, s * k, g);
}

// ── شخص من قدام: kind "m" زيزو أو "w" الزوجة. (x,y) = الرجلين على الأرض، أو الكرسي لو o.sit ──
// o.mood: smile | sad | flat | worry | calm ، o.arms: down | cross | mouth | chin | scratch | phone | open | ear ، o.look: -1..1 العين يمين/شمال ، o.talk: بيتكلم
function person(x, y, s, t, o) {
  o = o || {}; var w = o.kind === "w", sk = SKIN, g = "", br = Math.sin(t * 1.7 + x) * 1.2, up = o.sit ? 86 : 0;
  var top = w ? DRESS : SHIRTC, sl = SHIRTC, legC = w ? sk : TROU;
  // الرجلين
  if (o.sit) {
    if (w) { g += line(-9, 18, -9, 80, INK, 9) + line(9, 18, 9, 80, INK, 9) + line(-9, 18, -9, 80, sk, 6) + line(9, 18, 9, 80, sk, 6); g += shape("M-24 -4 L24 -4 L27 26 Q0 32 -27 26 Z", DRESS, true, 1.8); }
    else { g += R(-21, -6, 19, 26, TROU, 1.8, 6) + R(2, -6, 19, 26, TROU, 1.8, 6) + R(-17, 16, 13, 66, TROU, 1.8, 3) + R(4, 16, 13, 66, TROU, 1.8, 3); }
    g += '<ellipse cx="-11" cy="84" rx="10" ry="5" fill="#1f1c1a"/><ellipse cx="11" cy="84" rx="10" ry="5" fill="#1f1c1a"/>';
  } else {
    if (w) g += line(-7, -46, -7, -6, INK, 8) + line(7, -46, 7, -6, INK, 8) + line(-7, -46, -7, -6, sk, 5.4) + line(7, -46, 7, -6, sk, 5.4);
    else g += R(-15, -88, 14, 84, TROU, 1.8, 3) + R(1, -88, 14, 84, TROU, 1.8, 3);
    g += '<ellipse cx="-9" cy="-3" rx="10" ry="5" fill="#1f1c1a"/><ellipse cx="9" cy="-3" rx="10" ry="5" fill="#1f1c1a"/>';
  }
  // الجزء اللي فوق (بنرسمه على مقاس الواقف وبننزله لو قاعد)
  var u = "";
  if (w) u += shape("M-20 -150 C-24 -120 -22 -100 -16 -92 L" + (o.sit ? "-22 -86 L22 -86" : "-26 -44 L26 -44") + " L16 -92 C22 -100 24 -120 20 -150 C8 -156 -8 -156 -20 -150 Z", DRESS, true, 1.8);
  else u += shape("M-22 -150 C-24 -120 -20 -100 -17 -86 L17 -86 C20 -100 24 -120 22 -150 C8 -156 -8 -156 -22 -150 Z", SHIRTC, true, 1.8) + R(-17, -90, 34, 5, "#2a2622", 0, 1) + '<path d="M-7 -153 L0 -142 L7 -153" stroke="' + INK + '" stroke-width="1.6" fill="#f1ece0"/>' + line(0, -142, 0, -96, INK, 1, ' opacity=".5"');
  // الدراعين: كل دراع مسار من الكتف للإيد
  var arm = function (d, hx, hy) { return '<path d="' + d + '" stroke="' + INK + '" stroke-width="12.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" stroke="' + sl + '" stroke-width="9.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' + circle(hx, hy, 5.6, sk, false, 1.8); };
  var A = o.arms || "down", sw = Math.sin(t * 1.6 + x) * 2;
  var armL = "", armR = "";   // L = شمال الصورة، R = يمين الصورة
  if (A === "cross") { armL = arm("M-21 -148 Q-30 -128 -22 -114 L10 -120", 10, -120); armR = arm("M21 -148 Q30 -128 22 -112 L-10 -114", -10, -114); }
  else if (A === "mouth") { armL = arm("M-21 -148 Q-30 -120 -27 -" + f(92 - sw * 0.4), -27, -92 + sw * 0.4); armR = arm("M21 -148 Q34 -130 18 -150 L4 -162", 4, -162); }
  else if (A === "chin") { armL = arm("M-21 -148 Q-30 -120 -27 -92", -27, -92); armR = arm("M21 -148 Q30 -126 14 -138 L6 -156", 6, -156); }
  else if (A === "scratch") { var sc = Math.sin(t * 16) * 2; armL = arm("M-21 -148 Q-30 -120 -27 -92", -27, -92); armR = arm("M21 -148 Q44 -170 " + f(22 + sc) + " -188", 22 + sc, -188); }
  else if (A === "phone") { armL = arm("M-21 -148 Q-28 -124 -8 -116", -8, -116); armR = arm("M21 -148 Q28 -124 8 -116", 8, -116); }
  else if (A === "open") { var oa = Math.sin(t * 3) * 3; armL = arm("M-21 -148 Q-36 -126 -46 " + f(-118 + oa), -46, -118 + oa); armR = arm("M21 -148 Q36 -126 46 " + f(-118 - oa), 46, -118 - oa); }
  else if (A === "ear") { armL = arm("M-21 -148 Q-30 -120 -27 -92", -27, -92); armR = arm("M21 -148 Q36 -150 18 -172", 18, -172); }
  else if (A === "reach") { armL = arm("M-21 -148 Q-30 -120 -27 -92", -27, -92); armR = arm("M21 -148 Q40 -134 " + f(56 + sw) + " -128", 56 + sw, -128); }
  else if (A === "reachL") { armR = arm("M21 -148 Q30 -120 27 -92", 27, -92); armL = arm("M-21 -148 Q-40 -134 " + f(-56 - sw) + " -128", -56 - sw, -128); }
  else { armL = arm("M-21 -148 Q-30 -120 " + f(-27 - Math.abs(sw) * 0.3) + " " + f(-92 - sw * 0.4), -27, -92 - sw * 0.4); armR = arm("M21 -148 Q30 -120 " + f(27 + Math.abs(sw) * 0.3) + " " + f(-92 + sw * 0.4), 27, -92 + sw * 0.4); }
  var cross = A === "cross";
  if (!cross) u += armL;
  // الرقبة والراس
  var lk = (o.look || 0) * 4, hd = (o.headTilt || 0), hy = -174 + br * 0.5;
  var h = R(-5, -160, 10, 10, sk, 1.4);
  h += '<ellipse cx="0" cy="' + f(hy) + '" rx="13" ry="15" fill="' + sk + '" stroke="' + INK + '" stroke-width="1.6"/>';
  h += '<ellipse cx="-13" cy="' + f(hy + 1) + '" rx="3" ry="4.5" fill="' + sk + '" stroke="' + INK + '" stroke-width="1.2"/><ellipse cx="13" cy="' + f(hy + 1) + '" rx="3" ry="4.5" fill="' + sk + '" stroke="' + INK + '" stroke-width="1.2"/>';
  if (w) h += circle(0, hy - 20, 7, HAIRC, false, 1.2) + '<path d="M-13.5 ' + f(hy + 2) + ' C-16 ' + f(hy - 20) + ' 16 ' + f(hy - 20) + ' 13.5 ' + f(hy + 2) + ' C9 ' + f(hy - 10) + ' -9 ' + f(hy - 10) + ' -13.5 ' + f(hy + 2) + ' Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="1.2"/>';
  else h += '<path d="M-13.5 ' + f(hy - 2) + ' C-15 ' + f(hy - 18) + ' 15 ' + f(hy - 20) + ' 13.5 ' + f(hy - 2) + ' C10 ' + f(hy - 10) + ' -6 ' + f(hy - 12) + ' -13.5 ' + f(hy - 2) + ' Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="1.2"/>';
  // الوش: الحواجب والعين والبق حسب المزاج
  var m = o.mood || "flat", blink = (t * 0.7 + hash(x)) % 3 < 0.08, ey = hy - 1;
  if (m === "sad" || m === "worry") h += line(-9 + lk, ey - 5, -3 + lk, ey - 8, INK, 1.5) + line(3 + lk, ey - 8, 9 + lk, ey - 5, INK, 1.5);
  else if (m === "angry") h += line(-9 + lk, ey - 8, -3 + lk, ey - 5, INK, 1.7) + line(3 + lk, ey - 5, 9 + lk, ey - 8, INK, 1.7);
  else h += line(-8 + lk, ey - 6, -3 + lk, ey - 7, INK, 1.4) + line(3 + lk, ey - 7, 8 + lk, ey - 6, INK, 1.4);
  if (m === "calm" || blink) h += '<path d="M' + f(-7.5 + lk) + ' ' + f(ey) + ' q2 2 4 0 M' + f(3.5 + lk) + ' ' + f(ey) + ' q2 2 4 0" stroke="' + INK + '" stroke-width="1.4" fill="none"/>';
  else h += circle(-5.5 + lk, ey, 1.8, INK, false, 0) + circle(5.5 + lk, ey, 1.8, INK, false, 0);
  h += '<path d="M' + f(lk * 0.6) + ' ' + f(hy + 1) + ' l-1.5 5 l2.5 0" stroke="' + INK + '" stroke-width="1.1" fill="none"/>';
  var my = hy + 11, mx = lk * 0.5;
  if (o.talk && Math.sin(t * 15) > -0.2) h += '<ellipse cx="' + f(mx) + '" cy="' + f(my) + '" rx="3.6" ry="' + f(1.5 + Math.abs(Math.sin(t * 15)) * 2.2) + '" fill="#6a2a22" stroke="' + INK + '" stroke-width="1"/>';
  else if (m === "smile" || m === "calm") h += '<path d="M' + f(mx - 5) + ' ' + f(my - 1) + ' Q' + f(mx) + ' ' + f(my + 4) + ' ' + f(mx + 5) + ' ' + f(my - 1) + '" stroke="' + INK + '" stroke-width="1.5" fill="none"/>';
  else if (m === "sad" || m === "angry") h += '<path d="M' + f(mx - 5) + ' ' + f(my + 2) + ' Q' + f(mx) + ' ' + f(my - 3) + ' ' + f(mx + 5) + ' ' + f(my + 2) + '" stroke="' + INK + '" stroke-width="1.5" fill="none"/>';
  else if (m === "worry") h += '<path d="M' + f(mx - 4) + ' ' + f(my + 1) + ' q2 -2 4 0 q2 2 4 0" stroke="' + INK + '" stroke-width="1.4" fill="none"/>';
  else h += line(mx - 4, my, mx + 4, my, INK, 1.4);
  if (m === "smile" || m === "calm") h += '<ellipse cx="-8" cy="' + f(hy + 5) + '" rx="3" ry="2" fill="' + ORANGE + '" opacity=".35"/><ellipse cx="8" cy="' + f(hy + 5) + '" rx="3" ry="2" fill="' + ORANGE + '" opacity=".35"/>';
  if (w) h += circle(-13, hy + 8, 2, ORANGE, false, 0.8) + circle(13, hy + 8, 2, ORANGE, false, 0.8);
  u += '<g transform="rotate(' + f(hd) + ' 0 -158)">' + h + '</g>';
  if (A === "phone") u += G(0, -122, 1, R(-9, -14, 18, 28, INK, 1.2, 3) + '<rect x="-6.5" y="-11" width="13" height="22" rx="2" fill="#9fc7e0" opacity="' + f(0.7 + 0.3 * Math.sin(t * 6)) + '"/>');
  if (cross) u += armR + armL; else u += armR;
  g += '<g transform="translate(0 ' + up + ')">' + u + '</g>';
  return G(x, y, s, (o.sit ? "" : '<ellipse cx="0" cy="2" rx="30" ry="5" fill="' + INK + '" opacity=".14"/>') + g);
}
function zizo(x, y, s, t, o) { o = o || {}; o.kind = "m"; return person(x, y, s, t, o); }
function wife(x, y, s, t, o) { o = o || {}; o.kind = "w"; return person(x, y, s, t, o); }
// مكان الراس (عشان السحابة والفقاعات): فوق الراس بـ
function headY(y, s, sit) { return y + (sit ? 86 - 174 : -174) * s; }

// ── الصالة: حيطة، شباك بستارة بتتهز، برواز، أباجورة نورها بينبض، أرضية خشب ──
var FLOOR_Y = 880;
function room(t, o) {
  o = o || {}; var s = paper();
  s += R(-600, -600, 1840, FLOOR_Y + 600, WALLC, 0) + '<rect x="-600" y="-600" width="1840" height="' + (FLOOR_Y + 600) + '" fill="url(#hatch)" opacity=".35"/>';
  s += R(-600, FLOOR_Y, 1840, 900, FLOORC, 2.4);
  for (var i = 0; i < 9; i++) s += line(-600, FLOOR_Y + 30 + i * 34, 1240, FLOOR_Y + 30 + i * 34, "#b8a580", 1.4);
  s += R(-600, FLOOR_Y - 18, 1840, 18, "#c9b48c", 2);
  // شباك
  var cs = Math.sin(t * 1.3) * 6;
  s += R(-40, 160, 200, 250, "#bcd3df", 2.4, 4) + line(60, 160, 60, 410, INK, 3) + line(-40, 285, 160, 285, INK, 3);
  s += circle(10 + (t * 6) % 40, 210, 14, "#f3f6f2", false, 0) + circle(26 + (t * 6) % 40, 214, 12, "#f3f6f2", false, 0);
  s += shape("M-60 140 H10 Q" + f(0 + cs) + " 300 " + f(-10 + cs) + " 440 H-60 Z", ORANGE, true, 2) + shape("M110 140 H180 V440 H" + f(130 - cs) + " Q" + f(120 - cs) + " 300 110 140 Z", ORANGE, true, 2) + R(-70, 130, 260, 14, WOOD, 2, 3);
  // برواز
  s += R(440, 200, 140, 110, WOOD, 2.4, 3) + R(452, 212, 116, 86, "#e9e2cf", 1.6) + '<path d="M458 292 L494 250 L516 272 L534 252 L562 292 Z" fill="' + OLIVE + '" stroke="' + INK + '" stroke-width="1.4"/>' + circle(540, 234, 9, ORANGE, false, 1.4);
  // أباجورة
  var gl = 0.55 + 0.15 * Math.sin(t * 2.2);
  s += '<circle cx="610" cy="560" r="110" fill="url(#glowW)" opacity="' + f(gl) + '"/>' + line(610, 600, 610, FLOOR_Y - 4, INK, 4) + R(586, FLOOR_Y - 12, 48, 10, INK, 0, 3) + shape("M578 600 L642 600 L626 540 L594 540 Z", "#efe1b8", true, 2);
  return s;
}
// كنبة: x النص، y = سطح القعدة، w العرض
function sofa(x, y, w) {
  var s = R(x - w / 2, y - 150, w, 150, SOFA, 2.4, 22) + '<rect x="' + f(x - w / 2) + '" y="' + f(y - 150) + '" width="' + f(w) + '" height="150" rx="22" fill="url(#hatch)"/>';
  s += R(x - w / 2 + 10, y - 22, w - 20, 44, SOFAD, 2.4, 14) + line(x, y - 20, x, y + 20, INK, 1.6, ' opacity=".5"');
  s += R(x - w / 2 - 26, y - 70, 44, 130, SOFA, 2.4, 16) + R(x + w / 2 - 18, y - 70, 44, 130, SOFA, 2.4, 16);
  s += R(x - w / 2 - 6, y + 22, w + 12, 40, SOFAD, 2.4, 6) + '<rect x="' + f(x - w / 2 - 6) + '" y="' + f(y + 22) + '" width="' + f(w + 12) + '" height="40" fill="url(#hatch)"/>';
  s += R(x - w / 2 + 6, y + 62, 14, 22, WOOD, 1.8, 2) + R(x + w / 2 - 20, y + 62, 14, 22, WOOD, 1.8, 2);
  return s;
}
// السيت الأساسي: الكنبة في النص، الزوجة قاعدة عليها. SEAT = سطح القعدة
var SEAT = 760, SX = 400, PS = 1.85;
function couch(t, wo, zo) {
  var s = room(t) + sofa(SX, SEAT, 300);
  if (zo && zo.sit) s += zizo(zo.x, SEAT - 4, PS, t, zo);
  s += wife(wo.x || 460, SEAT - 4, PS, t, Object.assign({ sit: true }, wo));
  if (zo && !zo.sit) s += zizo(zo.x, FLOOR_Y + 50, PS * 1.08, t, zo);
  return s;
}
function wHead(x) { return [x, headY(SEAT - 4, PS, true)]; }   // راس الزوجة وهي قاعدة

// قلب
function heartS(x, y, s, col, rot) { return G(x, y, s, '<path d="M0 14 C-26 -4 -22 -26 -8 -26 C-2 -26 0 -20 0 -16 C0 -20 2 -26 8 -26 C22 -26 26 -4 0 14 Z" fill="' + (col || ORANGE) + '" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>', rot); }
// عدسة مكبرة
function magnifier(x, y, s, rot) { return G(x, y, s, '<path d="M24 24 L60 60" stroke="' + INK + '" stroke-width="16" stroke-linecap="round"/><path d="M24 24 L60 60" stroke="' + WOOD + '" stroke-width="11" stroke-linecap="round"/>' + circle(0, 0, 34, "#cfe2ea", false, 5) + '<path d="M-16 -14 Q-8 -24 4 -24" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>', rot); }
// ميزان بكفتين: lean موجب = الشمال (الصورة) تقيل
function scales(x, y, s, lean, left, right) {
  var a = lean * 14, c = Math.cos(a / 57.3), sn = Math.sin(a / 57.3), L0 = 150, g = "";
  g += R(-10, 0, 20, 230, WOOD, 2.4, 3) + R(-70, 222, 140, 22, WOOD, 2.4, 6) + circle(0, 0, 12, BONE, false, 2.4);
  var lx = -L0 * c, ly = -L0 * sn * -1, rx = L0 * c, ry = -ly;
  ly = L0 * sn; ry = -L0 * sn;
  g += line(lx, ly, rx, ry, INK, 10) + line(lx, ly, rx, ry, WOOD, 6);
  [[lx, ly, left], [rx, ry, right]].forEach(function (p) { g += line(p[0], p[1], p[0] - 50, p[1] + 90, INK, 1.8) + line(p[0], p[1], p[0] + 50, p[1] + 90, INK, 1.8) + shape("M" + f(p[0] - 64) + " " + f(p[1] + 90) + " Q" + f(p[0]) + " " + f(p[1] + 130) + " " + f(p[0] + 64) + " " + f(p[1] + 90) + " Z", "#c9cdd1", true, 2.2) + G(p[0], p[1] + 70, 1, p[2]); });
  return G(x, y, s, g);
}
// خيوط متلخبطة (k=1) بتتفك لخط مستقيم (k=0)
function tangle(x, y, r, t, k) {
  var d = "", n = 90;
  for (var i = 0; i <= n; i++) { var q = i / n, a = q * 26 + t * 1.5, rr = r * (0.35 + 0.65 * Math.abs(Math.sin(q * 7.3 + 1))), sx = x + Math.cos(a) * rr * Math.sin(q * 3 + 0.4), sy = y + Math.sin(a * 1.3) * rr * 0.8; var lx = x - r * 1.6 + q * r * 3.2, ly = y + Math.sin(q * 12 + t * 3) * 6; d += (i ? " L" : "M") + f(lerp(lx, sx, k)) + " " + f(lerp(ly, sy, k)); }
  return '<path d="' + d + '" stroke="' + INK + '" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" stroke="' + ORANGE + '" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
}
// قنبلة بفتيل: burn 0..1 الفتيل بيولّع، out = اتطفى
function bomb(x, y, s, t, burn, out) {
  var g = circle(0, 0, 60, "#3a3a3e", false, 3) + '<ellipse cx="-20" cy="-22" rx="14" ry="8" fill="#fff" opacity=".25" transform="rotate(-35 -20 -22)"/>' + R(-16, -76, 32, 22, "#6b6b70", 2.4, 4);
  var fl = 1 - burn * 0.6, ex = 20 + 40 * fl, ey = -70 - 50 * fl;
  g += '<path d="M0 -76 Q10 -110 ' + f(ex) + ' ' + f(ey) + '" stroke="' + INK + '" stroke-width="5" fill="none"/><path d="M0 -76 Q10 -110 ' + f(ex) + ' ' + f(ey) + '" stroke="#d8c08a" stroke-width="2.6" fill="none"/>';
  if (!out) { for (var i = 0; i < 8; i++) { var a = hash(i + Math.floor(t * 18) * 7) * 6.28, L0 = 10 + hash(i * 5 + Math.floor(t * 18)) * 18; g += line(ex, ey, ex + Math.cos(a) * L0, ey + Math.sin(a) * L0, i % 2 ? "#f0a23a" : "#ffd36a", 3); } g += '<circle cx="' + f(ex) + '" cy="' + f(ey) + '" r="16" fill="url(#glowO)"/>'; }
  else for (var k = 0; k < 3; k++) { var ph = (t * 0.8 + k / 3) % 1; g += op((1 - ph) * 0.7, circle(ex + Math.sin(ph * 6 + k) * 10, ey - ph * 90, 8 + ph * 14, "#b9b6ae", false, 1.4)); }
  return G(x, y, s, g);
}
// بطارية: lvl 0..1
function battery(x, y, s, lvl, t) { var col = lvl < 0.3 ? ORANGE : OLIVE, g = R(-50, -26, 100, 52, BONE, 3, 8) + R(50, -10, 10, 20, INK, 0, 3); g += R(-42, -18, 84 * lvl, 36, col, 0, 4); if (lvl < 0.3 && Math.sin(t * 8) > 0) g += R(-42, -18, 84 * lvl, 36, "#fff", 0, 4) .replace('fill="#fff"', 'fill="#fff" opacity=".4"'); return G(x, y, s, g); }
// ودن كبيرة بتنبض
function bigEar(x, y, s, t) { var k = 1 + 0.05 * Math.sin(t * 5); var g = shape("M0 -70 C46 -70 60 -30 52 0 C46 24 28 30 24 50 C20 70 -6 78 -18 62 C-26 50 -20 40 -14 30", SKIN, false, 3) + '<path d="M-14 30 C-30 10 -36 -20 -26 -44 C-18 -62 -8 -70 0 -70" fill="' + SKIN + '" stroke="' + INK + '" stroke-width="3"/>' + '<path d="M10 -40 C34 -40 38 -10 26 6 C18 16 6 14 8 0 C10 -12 22 -14 18 -26" stroke="' + INK + '" stroke-width="2.6" fill="none"/>'; for (var i = 0; i < 3; i++) { var ph = (t * 0.9 + i / 3) % 1; g += op(1 - ph, '<path d="M' + f(-60 - ph * 60) + ' -30 Q' + f(-80 - ph * 60) + ' 0 ' + f(-60 - ph * 60) + ' 30" stroke="' + BLUE + '" stroke-width="4" fill="none" stroke-linecap="round"/>'); } return G(x, y, s * k, g); }
// مخ في راس بروفايل: hot 0..1 (اللوزة حمرا)
function headBrain(x, y, s, t, hot) {
  var g = shape("M-150 140 C-170 60 -180 -40 -130 -120 C-80 -190 40 -200 110 -150 C160 -110 175 -40 160 20 C170 40 190 60 186 76 C182 86 168 84 164 92 C170 100 166 108 158 110 C164 122 154 132 140 132 C140 150 120 170 80 166 L60 240 L-120 240 Z", SKIN, false, 3);
  // المخ
  var bp = "M-120 -30 C-130 -110 -40 -170 40 -150 C110 -136 140 -80 132 -20 C126 20 90 44 40 44 C10 60 -40 56 -70 40 C-104 30 -118 10 -120 -30 Z";
  g += shape(bp, "#e9b7b0", false, 2.6);
  var gy = ["M-100 -60 Q-70 -90 -40 -70 Q-10 -110 20 -90", "M-60 -120 Q-30 -100 0 -128 Q40 -110 70 -130", "M30 -60 Q60 -90 100 -70", "M-110 0 Q-80 -30 -50 -10 Q-20 -40 10 -20 Q40 -50 80 -24 Q100 -40 124 -30", "M-70 30 Q-40 10 -10 30 Q20 10 50 30"];
  gy.forEach(function (d) { g += '<path d="' + d + '" stroke="#b9837a" stroke-width="3" fill="none" stroke-linecap="round"/>'; });
  g += shape("M-10 40 C0 70 -6 100 -20 130 L10 130 C24 100 30 70 34 44 Z", "#e2a9a1", false, 2.2);   // جذع المخ
  var col = hot > 0.5 ? RED : BLUE, mix = hot, ax = 6, ay = 10, pr = (t * (0.6 + hot * 2.2)) % 1;
  for (var i = 0; i < 2; i++) { var ph = (pr + i * 0.5) % 1; g += op((1 - ph) * (0.3 + 0.6 * hot + 0.2), circle(ax, ay, 18 + ph * (40 + 50 * hot), "none", false, 0).replace('stroke="' + INK + '" stroke-width="0"', 'stroke="' + col + '" stroke-width="' + f(3 + 3 * hot) + '"')); }
  g += '<ellipse cx="' + ax + '" cy="' + ay + '" rx="' + f(16 + 3 * hot * Math.sin(t * 12)) + '" ry="11" fill="' + (hot > 0.5 ? RED : "#6f97bd") + '" stroke="' + INK + '" stroke-width="2.4" transform="rotate(-20 ' + ax + ' ' + ay + ')"/>';
  if (hot > 0.5) g += '<circle cx="' + ax + '" cy="' + ay + '" r="40" fill="url(#glowO)" opacity="' + f(hot * 0.8) + '"/>';
  // عين وبق
  g += circle(122, -6, 5, INK, false, 0) + '<path d="M110 -24 Q122 -30 134 -24" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round"/>' + '<path d="M150 112 Q160 116 168 110" stroke="' + INK + '" stroke-width="2.6" fill="none"/>';
  return G(x, y, s, g);
}
// خلية "أنا كويس" صغيرة
function fineChip(x, y, k, state, t) { k = pop(k) * 1.45; if (k <= 0) return ""; var g = R(-58 + 3, -20 + 4, 116, 40, INK, 0, 20) + R(-58, -20, 116, 40, state === 2 ? "#e4efd2" : "#f8f2e4", 2.2, 20) + T("أنا كويس", 0, 9, 22, state === 1 ? GREY : INK, 800); if (state === 1) g += line(-50, 0, 50, 0, ORANGE, 5); return G(x, y, k, g); }

// ════════════════ المشاهد ════════════════
// 0: «مالك؟» «مفيش»
shot(0, camMove([330, 670, 1.3], [350, 660, 1.45]), function (u, d, t) {
  var h = wHead(470);
  return couch(t, { x: 470, mood: "sad", arms: "cross", look: -0.2 }, { x: 195, mood: "worry", talk: u < wt(0, "تقولك"), look: 1 })
    + cloud(h[0], h[1] - 100, 1, t, ease(u / 0.8))
    + bubble("مالك؟", 225, 470, (u - 0.25) / 0.35, "l", 34)
    + bubble("مفيش", 520, 430, (u - wt(0, "مفيش")) / 0.35, "b", 34, ORANGE);
});
// 1: باين إن فيه
shot(1, camMove([430, 650, 1.75], [430, 660, 1.9]), function (u, d, t) {
  var h = wHead(450);
  return couch(t, { x: 450, mood: "sad", arms: "cross", look: -0.4 }, { x: 170, mood: "worry", look: 1 })
    + cloud(h[0], h[1] - 100, 1, t, 1)
    + tag("بُق مقلوب", 335, 560, (u - 0.3) / 0.35, ORANGE, 24)
    + tag("دراعات متكتفة", 480, 880, (u - 0.8) / 0.35, ORANGE, 22)
    + qMark(370, 470, (u - 1.4) / 0.4, t, 0.6);
});
// 2: السبب الأول: عايزاك تاخد بالك
shot(2, camMove([330, 650, 1.35], [330, 660, 1.45]), function (u, d, t) {
  var h = wHead(470), side = Math.sin(t * 1.5) > 0 ? -1 : -0.6;
  return couch(t, { x: 470, mood: "sad", arms: "cross", look: side }, { x: 170, mood: "flat", arms: "phone", look: 0, headTilt: 10 })
    + cloud(h[0], h[1] - 100, 0.8, t, 1)
    + heartS(330, 520, 1.4 + 0.12 * Math.sin(t * 6), ORANGE)
    + '<path d="M450 ' + f(h[1]) + ' Q340 360 220 ' + f(headY(FLOOR_Y + 50, PS * 1.08)) + '" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="8 8" fill="none" stroke-dashoffset="' + f(-t * 30) + '"/>'
    + reason(1, 150, 340, u / 0.35) + tag("تاخد بالك", 330, 340, (u - 0.8) / 0.35, ORANGE, 30);
});
// 3: اللي بيحب بيلاحظ، والملاحظة أهم من الكلام
shot(3, camMove([320, 560, 1.15], [320, 540, 1.25]), function (u, d, t) {
  var s = paper(), b = wt(3, "والملاحظة"), k = ease((u - b) / 0.6);
  // قبل: زيزو بالعدسة بيلاحظ (مشهد صغير فوق)
  s += op(1 - k, zizo(200, 860, 2.2, t, { mood: "smile", arms: "reach" }) + magnifier(380 + Math.sin(t * 2) * 20, 470, 1.6, -20) + heartS(460, 330, 1.2 + 0.1 * Math.sin(t * 6)) + T("بيلاحظ", 420, 640, 40, ORANGE, 900));
  var lean = lerp(0, 1, ease((u - b - 0.6) / 0.8)) + 0.03 * Math.sin(t * 3);
  s += op(k, scales(320, 330, 1.2, lean, magnifier(0, -20, 0.9, -20) + T("الملاحظة", 0, 60, 26, ORANGE, 900), bubble("كلام", 0, -20, 1, "b", 26) + T("الكلام", 0, 60, 26, INK, 800)));
  return s;
});
// 4: ديبورا تانن: الكلام عشان يقرّبوا، مش ينقلوا معلومة
shot(4, camMove([320, 560, 1.2], [320, 600, 1.28]), function (u, d, t) {
  var s = paper(), b1 = wt(4, "الستات"), b2 = wt(4, "ينقلوا");
  // الكتاب
  var kb = pop(u / 0.4) * (1 - ease((u - b1 + 0.3) / 0.5) * 0.45), by = lerp(500, 250, ease((u - b1 + 0.3) / 0.5));
  s += G(320, by, kb, R(-110 + 6, -140 + 7, 220, 280, INK, 0, 6) + R(-110, -140, 220, 280, BLUE, 3, 6) + '<rect x="-110" y="-140" width="220" height="280" fill="url(#hatch)"/>' + R(-110, -140, 22, 280, "#35506b", 2, 4) + '<text x="10" y="-60" text-anchor="middle" style="font:900 24px Noto Sans Arabic;fill:#fff;direction:ltr">You Just</text><text x="10" y="-30" text-anchor="middle" style="font:900 24px Noto Sans Arabic;fill:#fff;direction:ltr">Don\'t Understand</text><text x="10" y="50" text-anchor="middle" style="font:700 20px Noto Sans Arabic;fill:#f4efe0;direction:ltr">Deborah Tannen</text><text x="10" y="100" text-anchor="middle" style="font:800 22px Noto Sans Arabic;fill:#ffd36a;direction:ltr">1990</text>');
  // يمين: كلام بيقرّب (فقاعتين بيقربوا ويعملوا قلب)
  var k1 = ease((u - b1) / 1.4), k2 = ease((u - b2) / 0.8);
  if (u > b1 - 0.1) {
    s += wife(150, 900, 1.5, t, { mood: "smile", arms: "open", talk: true }) + wife(470, 900, 1.5, t, { mood: "smile", arms: "open", talk: true }).replace(DRESS, "#c97a8a");
    s += bubble("…", lerp(200, 290, k1), lerp(560, 580, k1), (u - b1) / 0.3, "l", 28) + bubble("…", lerp(420, 350, k1), lerp(560, 580, k1), (u - b1 - 0.2) / 0.3, "r", 28);
    s += heartS(320, 520, pop((u - b1 - 1.3) / 0.4) * (1.3 + 0.1 * Math.sin(t * 6)));
    s += tag("عشان يقرّبوا", 320, 450, (u - b1 - 1.0) / 0.35, OLIVE, 28);
  }
  if (u > b2) s += G(320, 680, 1, R(-46, -28, 92, 56, BONE, 2.4, 4) + '<path d="M-46 -28 L0 6 L46 -28" stroke="' + INK + '" stroke-width="2.4" fill="none"/>') + crossMark(320, 680, 0.8, (u - b2 - 0.5) / 0.3) + label(366, 680, 470, 760, "معلومة وبس", GREY, k2, 17);
  return s;
});
// 5: «مفيش» = قرّب واسأل تاني
shot(5, camMove([340, 660, 1.35], [340, 660, 1.45]), function (u, d, t) {
  var b = wt(5, "قرّب"), k = ease((u - b) / 1.2), zx = lerp(150, 260, k), h = wHead(470);
  return couch(t, { x: 470, mood: k > 0.8 ? "flat" : "sad", arms: "cross", look: -0.8 }, { x: zx, mood: "worry", look: 1 })
    + cloud(h[0], h[1] - 100, 0.8, t, 1 - 0.3 * k)
    + bubble("مفيش", 390, 470, u / 0.3, "r", 30, ORANGE)
    + op(ease((u - 0.6) / 0.4), arrow(330, 500, lerp(210, 290, k), 540, ORANGE, 5, ease((u - 0.6) / 0.5)))
    + tag("قرّب واسأل تاني", 340, 340, (u - b) / 0.35, OLIVE, 30);
});
// 6: السبب التاني: مش فاهمة زعلانة من إيه
shot(6, camMove([320, 600, 1.2], [320, 580, 1.3]), function (u, d, t) {
  var s = paper() + G(0, 0, 1, '<circle cx="320" cy="470" r="190" fill="#e9dcc0" stroke="' + INK + '" stroke-width="2.4"/>') + tangle(320, 470, 150, t, 1) + wife(320, 1000, 1.6, t, { mood: "worry", arms: "chin", look: Math.sin(t * 2) });
  return s + reason(2, 120, 290, u / 0.35) + qMark(520, 300, (u - wt(6, "إيه")) / 0.4, t, 0.8);
});
// 7: المشاعر متلخبطة ومحتاجة وقت تتحول لكلام
shot(7, camMove([320, 560, 1.3], [320, 580, 1.2]), function (u, d, t) {
  var b = wt(7, "ومحتاجة"), k = 1 - ease((u - b) / 1.4), s = paper();
  s += '<circle cx="320" cy="470" r="190" fill="#e9dcc0" stroke="' + INK + '" stroke-width="2.4"/>' + tangle(320, 470, 150, t, k);
  s += label(250, 420, 120, 290, "مشاعر متلخبطة", ORANGE, ease((u - 0.3) / 0.5) * (k > 0.3 ? 1 : 0), 18);
  // ساعة رملية
  var hg = pop((u - b) / 0.4); if (hg > 0) s += G(510, 740, hg, R(-40, -70, 80, 10, WOOD, 2, 2) + R(-40, 60, 80, 10, WOOD, 2, 2) + shape("M-30 -60 L30 -60 L4 0 L30 60 L-30 60 L-4 0 Z", "#cfe2ea", false, 2.4) + shape("M" + f(-22 * k) + " " + f(-60 + 52 * (1 - k)) + " L" + f(22 * k) + " " + f(-60 + 52 * (1 - k)) + " L0 -4 Z", "#d9b36a", false, 1.2) + shape("M-26 58 L26 58 L" + f(16 * (1 - k)) + " " + f(58 - 40 * (1 - k)) + " L" + f(-16 * (1 - k)) + " " + f(58 - 40 * (1 - k)) + " Z", "#d9b36a", false, 1.2), Math.sin(t * 2) * 4);
  s += bubble("أنا زعلانة لأن…", 300, 760, (u - b - 1.3) / 0.4, "b", 30);
  return s;
});
// 8: السبب التالت: خايفة الكلام يقلب خناقة
shot(8, camMove([330, 650, 1.35], [330, 650, 1.45]), function (u, d, t) {
  var h = wHead(470);
  return couch(t, { x: 470, mood: "worry", arms: "cross", look: -0.6 }, { x: 170, mood: "flat", look: 1 })
    + bomb(320, 500, 0.9 + 0.03 * Math.sin(t * 9), t, ease(u / d), false)
    + reason(3, 150, 340, u / 0.35) + tag("خناقة", 470, 370, (u - wt(8, "خناقة")) / 0.35, ORANGE, 30);
});
// 9: بتسكت بدل ما تبدأ معركة وهي تعبانة
shot(9, camMove([400, 640, 1.45], [410, 640, 1.55]), function (u, d, t) {
  var h = wHead(470);
  return couch(t, { x: 470, mood: "sad", arms: "mouth", look: -0.3 }, { x: 170, mood: "flat", look: 1 })
    + bomb(290, 520, 0.8, t, 1, true) + bubble("شششش", 555, 470, (u - 0.2) / 0.3, "l", 28, BLUE)
    + battery(470, 420, 0.9, 0.18, t) + label(470, 445, 360, 400, "تعبانة", ORANGE, ease((u - wt(9, "تعبانة")) / 0.4), 17);
});
// 10: السبب الرابع: اتكلمت قبل كده ومحدش سمعها (فلاش باك)
shot(10, camMove([330, 650, 1.35], [330, 650, 1.45]), function (u, d, t) {
  var s = couch(t, { x: 470, mood: "worry", arms: "open", talk: true, look: -1 }, { x: 170, mood: "flat", arms: "phone", headTilt: 10 });
  for (var i = 0; i < 3; i++) { var ph = ((u * 0.6 + i / 3) % 1), bx = lerp(420, 220, ph), by = 480 - Math.sin(ph * 3.14) * 60; if (u > 0.4) s += op(ph < 0.8 ? 1 : (1 - ph) * 5, bubble("…", bx, by, 1, "r", 22)); }
  s += '<rect x="-600" y="-600" width="1840" height="2200" fill="#8a6a3a" opacity=".16"/>';
  return s + reason(4, 150, 340, u / 0.35) + tag("قبل كده", 320, 340, (u - 0.6) / 0.35, GREY, 26) + crossMark(220, 500, 0.7, (u - wt(10, "ومحدش")) / 0.3);
});
// 11: ليه أتعب نفسي تاني؟
shot(11, camMove([420, 620, 1.55], [420, 630, 1.7]), function (u, d, t) {
  var h = wHead(470), k = ease((u - 0.8) / 1.0);
  var s = couch(t, { x: 470, mood: "sad", arms: "cross", look: 0.6 }, { x: 170, mood: "flat", arms: "phone" });
  s += bubble("ليه أتعب نفسي تاني؟", 420, 440, (u - 0.2) / 0.4, "b", 24, INK, true);
  // باب صغير بيتقفل على القلب
  s += G(340, 560, 0.8, heartS(0, 0, 2.4) + R(-18, -32, 36, 50, WOOD, 2.4, 3).replace('width="36"', 'width="' + f(36 * (1 - k) + 4) + '"') + circle(-18 + 36 * (1 - k), -6, 3, INK, false, 0));
  return s;
});
// 12: طب تعمل إيه؟
shot(12, camMove([200, 680, 1.55], [200, 690, 1.7]), function (u, d, t) {
  return couch(t, { x: 470, mood: "sad", arms: "cross" }, { x: 170, mood: "worry", arms: "scratch", look: 0.5 })
    + lamp(300, 480, t, Math.sin(t * 10) > 0, 1.6) + qMark(90, 470, u / 0.3, t, 0.7);
});
// 13: ما تقولش «طيب» وتمشي
shot(13, camMove([320, 660, 1.3], [320, 660, 1.38]), function (u, d, t) {
  var b = wt(13, "وتمشي"), walk = ease((u - b) / 0.7), back = ease((u - b - 1.1) / 0.6), zx = 170 - walk * 260 + back * 260;
  var s = couch(t, { x: 470, mood: "sad", arms: "cross", look: -1 }, { x: zx, mood: "flat", look: walk > 0.1 && back < 0.5 ? -1 : 1 });
  s += bubble("طيب", 170, 450, (u - wt(13, "«طيب»")) / 0.3, "b", 32) ;
  return s + crossMark(170, 640, 1.4, (u - b - 0.6) / 0.3);
});
// 14: «أنا شايف إنك مضايقة، وأنا جنبك»
shot(14, camMove([390, 660, 1.45], [395, 660, 1.55]), function (u, d, t) {
  var h = wHead(470), k = ease((u - wt(14, "جنبك")) / 1.2);
  return room(t) + sofa(SX, SEAT, 300) + zizo(320, SEAT - 4, PS, t, { sit: true, mood: "calm", talk: u < d - 0.4, look: 1, arms: "reach" }) + wife(470, SEAT - 4, PS, t, { sit: true, mood: k > 0.6 ? "flat" : "sad", arms: "cross", look: -0.6 })
    + cloud(h[0], h[1] - 100, 0.9, t, 1 - 0.65 * k)
    + bubble("أنا جنبك", 270, 450, (u - 0.4) / 0.35, "r", 30, OLIVE);
});
// 15: اسمع من غير ما تقاطع ولا تدافع
shot(15, camMove([390, 640, 1.42], [390, 640, 1.5]), function (u, d, t) {
  var s = room(t) + sofa(SX, SEAT, 300) + zizo(320, SEAT - 4, PS, t, { sit: true, mood: "calm", arms: "ear", look: 1 }) + wife(470, SEAT - 4, PS, t, { sit: true, mood: "worry", arms: "open", talk: true, look: -1 });
  s += bigEar(265, 470, 0.7, t);
  s += tag("تقاطع", 320, 400, (u - wt(15, "تقاطع")) / 0.3, INK, 26) + crossMark(320, 400, 0.6, (u - wt(15, "تقاطع") - 0.2) / 0.3);
  s += tag("تدافع", 500, 400, (u - wt(15, "تدافع")) / 0.3, INK, 26) + crossMark(500, 400, 0.6, (u - wt(15, "تدافع") - 0.2) / 0.3);
  return s;
});
// 16: تسمية الإحساس بتهدّي اللوزة
shot(16, camMove([320, 560, 1.2], [310, 570, 1.32]), function (u, d, t) {
  var b = wt(16, "بالكلام"), cool = ease((u - b - 0.2) / 1.2), hot = 1 - cool, s = paper();
  s += headBrain(300, 560, 1.4, t, hot);
  s += tag("UCLA", 160, 200, u / 0.35, BLUE, 30);
  s += label(310, 574, 520, 840, "اللوزة", hot > 0.5 ? RED : BLUE, ease((u - wt(16, "اللوزة")) / 0.4) + (u > b ? 1 : 0) * 0, 18);
  s += label(310, 574, 140, 860, "Amygdala", GREY, ease((u - wt(16, "اللوزة") - 0.3) / 0.4), 14);
  s += bubble("أنا زعلانة", 430, 250, (u - wt(16, "يسمّي")) / 0.35, "b", 30, ORANGE);
  return s;
});
// 17: بتهدّي مخها حرفيًا
shot(17, camMove([320, 560, 1.32], [400, 650, 1.45]), function (u, d, t) {
  var h = wHead(470), k = ease(u / 1.5);
  var s = room(t) + sofa(SX, SEAT, 300) + zizo(320, SEAT - 4, PS, t, { sit: true, mood: "smile", look: 1 }) + wife(470, SEAT - 4, PS, t, { sit: true, mood: "smile", arms: "down", look: -0.8 });
  s += op(1 - k, '<rect x="-600" y="-600" width="1840" height="2200" fill="' + PAPER + '"/>' + headBrain(300, 560, 1.4, t, 0));
  for (var i = 0; i < 4; i++) { var ph = (t * 0.5 + i / 4) % 1; s += op(k * (1 - ph), heartS(400 + (i - 1.5) * 30, 380 - ph * 140, 0.7)); }
  return s + tag("بتهدّي مخها", 400, 360, (u - wt(17, "بتهدّي")) / 0.35, BLUE, 30);
});
// 18: «مفيش» مش حاجة ستات بس
shot(18, camMove([380, 660, 1.45], [380, 660, 1.55]), function (u, d, t) {
  var zh = headY(SEAT - 4, PS, true);
  return room(t) + sofa(SX, SEAT, 300) + zizo(320, SEAT - 4, PS, t, { sit: true, mood: "sad", arms: "cross", look: 0.5 }) + wife(470, SEAT - 4, PS, t, { sit: true, mood: "worry", look: -1 })
    + cloud(320, zh - 100, 0.7, t, ease(u / 0.6))
    + bubble("مفيش", 245, 470, (u - wt(18, "«مفيش»")) / 0.3, "r", 28, ORANGE)
    + bubble("مالك؟", 530, 440, (u - 0.1) / 0.3, "l", 28);
});
// 19: «أنا كويس» ١٤ مرة في الأسبوع، وواحدة بس من كل خمسة بجد
shot(19, camMove([320, 560, 1.12], [320, 560, 1.16]), function (u, d, t) {
  var s = paper(), b = wt(19, "أربعتاشر"), b2 = wt(19, "وواحدة"), n = Math.min(14, Math.floor(clamp((u - 0.4) / Math.max(0.5, b + 0.6 - 0.4)) * 14));
  s += T("في الأسبوع", 320, 160, 40, INK, 900);
  for (var i = 0; i < 14; i++) { var c = i % 2, r = Math.floor(i / 2), x = 180 + c * 280, y = 240 + r * 86; var real = i === 2 || i === 7 || i === 12; var st = u > b2 + 0.4 ? (real ? 2 : 1) : 0; s += fineChip(x, y, (u - 0.4 - i * (b + 0.2) / 14) / 0.25, st, t); if (st === 2) s += check(x + 110, y, (u - b2 - 0.6) / 0.3, 0.6); }
  s += numBox(ar(Math.max(0, Math.min(14, Math.floor(clamp((u - 0.4) / (b + 0.2)) * 14)))) + " مرة", 320, 880, u / 0.3, 30);
  s += tag("١ بس من كل ٥ بجد!", 320, 975, (u - b2 - 0.8) / 0.4, ORANGE, 30);
  return s;
});
