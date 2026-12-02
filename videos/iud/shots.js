// إزاي اللولب بيمنع الحمل؟ مشهد لكل سطر (0 لـ19)، بستايل السكتش (ورق كريمي، خط غامق، تظليل، ألوان هادية)
// العالم 640×1045، والكاميرا [x, y, zoom] والنص هو (320, 522). معظم المشاهد على رسمة واحدة: قطاع في الرحم.
var STILL = {};
var MUSCLE = "#e2a596", MUSCLED = "#c98674", CAV = "#f7e6dc", LINING = "#c0605a", CU = "#c27a3a", CUL = "#e0a060", HORM = "#9dbbd3", SILVER = "#b9bec4", NIGHT = "#2c3442", CELL = "#eef0f4", MUCUS = "#e9d27a", EGG = "#f6e7c8";
function ar(n) { return String(n).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }); }
function G(x, y, s, inner, rot) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : "") + ' scale(' + f(s) + ')">' + inner + '</g>'; }
function op(o, inner) { return o <= 0 ? "" : '<g opacity="' + f(clamp(o)) + '">' + inner + '</g>'; }
function line(x1, y1, x2, y2, col, w, ex) { return '<path d="M' + f(x1) + ' ' + f(y1) + ' L' + f(x2) + ' ' + f(y2) + '" stroke="' + (col || INK) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"' + (ex || "") + '/>'; }
function wrap(v, a, b) { var w = b - a; return a + (((v - a) % w) + w) % w; }
function bubble(x, y, k, inner) { k = pop(k); return k <= 0 ? "" : G(x, y, k * (1 + 0.04 * Math.sin(x + y)), inner); }
function qMark(x, y, k) { return bubble(x, y, k, circle(0, 0, 62, BONE, false, 3) + T("؟", 0, 34, 100, ORANGE, 900)); }
function clipD(d, inner) { var id = "cd" + (++CLIPN); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function nb(text, x, y, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = (sz || 22) * 1.45; var w = text.length * sz * 0.56 + 28; return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')"><rect x="' + f(-w / 2) + '" y="' + f(-sz * 0.95) + '" width="' + f(w) + '" height="' + f(sz * 1.6) + '" rx="5" fill="' + INK + '"/><text x="0" y="' + f(sz * 0.32) + '" text-anchor="middle" style="font:800 ' + sz + 'px Noto Sans Arabic;fill:#fff;direction:rtl">' + text + '</text></g>'; }
function dim(x1, y1, x2, y2, k) { if (k <= 0) return ""; var mx = (x1 + x2) / 2, my = (y1 + y2) / 2; return arrow(mx, my, lerp(mx, x1, k), lerp(my, y1, k), INK, 2.4, 1) + arrow(mx, my, lerp(mx, x2, k), lerp(my, y2, k), INK, 2.4, 1); }
function check(x, y, k) { return bubble(x, y, k, circle(0, 0, 46, OLIVE, false, 3) + '<path d="M-20 2 L-6 16 L22 -14" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'); }
// نقطة (هرمون أو دم)
function dropS(x, y, s, col) { return G(x, y, s || 1, shape("M0 -34 C14 -12 22 0 22 12 A22 22 0 0 1 -22 12 C-22 0 -14 -12 0 -34 Z", col || HORM, false, 2.4) + '<path d="M-10 8 a10 10 0 0 0 8 12" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>'); }

// ── الرحم (قطاع من قدّام) ──
var UT = "M190 330 C185 250 455 250 450 330 C455 440 395 560 372 620 L370 740 Q370 770 345 772 L295 772 Q270 770 270 740 L268 620 C245 560 185 440 190 330 Z";
var CAVD = "M238 335 Q320 318 402 335 Q372 470 331 590 L329 772 L311 772 L309 590 Q268 470 238 335 Z";
function tubeSide(m) {   // m = 1 يمين، -1 شمال
  function X(x) { return m > 0 ? 640 - x : x; }
  var s = '<path d="M' + X(205) + ' 318 C' + X(150) + ' 285 ' + X(110) + ' 268 ' + X(72) + ' 296" stroke="' + INK + '" stroke-width="17" fill="none" stroke-linecap="round"/>'
        + '<path d="M' + X(205) + ' 318 C' + X(150) + ' 285 ' + X(110) + ' 268 ' + X(72) + ' 296" stroke="' + MUSCLE + '" stroke-width="12" fill="none" stroke-linecap="round"/>';
  for (var i = 0; i < 5; i++) { var a = (-40 + i * 25) * Math.PI / 180; s += '<path d="M' + X(74) + ' 298 L' + f(X(74 - Math.cos(a) * 26)) + ' ' + f(298 + Math.sin(a) * 26) + '" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/><path d="M' + X(74) + ' 298 L' + f(X(74 - Math.cos(a) * 26)) + ' ' + f(298 + Math.sin(a) * 26) + '" stroke="' + MUSCLE + '" stroke-width="3.6" stroke-linecap="round"/>'; }
  s += '<ellipse cx="' + X(110) + '" cy="362" rx="38" ry="24" fill="#ecc7b4" stroke="' + INK + '" stroke-width="2.4"/><ellipse cx="' + X(110) + '" cy="362" rx="38" ry="24" fill="url(#hatch)"/>' + circle(X(100), 356, 6, BONE, false, 1.4) + circle(X(122), 368, 4, BONE, false, 1.2);
  s += line(X(148), 362, X(205), 345, INK, 3);
  return s;
}
// o: lw سُمك البطانة، inner = حاجات جوه التجويف (متقصوصة عليه)
function uterus(t, o) {
  o = o || {};
  var lw = o.lw == null ? 20 : o.lw, s = "";
  // المهبل
  s += shape("M286 770 L262 980 L378 980 L354 770 Z", "#efcdbf", false, 2.4) + shape("M302 772 L292 980 L348 980 L338 772 Z", "#f7e3d8", false, 0);
  s += tubeSide(-1) + tubeSide(1);
  s += shape(UT, MUSCLE, true, 3);
  s += '<path d="' + CAVD + '" fill="' + CAV + '" stroke="' + LINING + '" stroke-width="' + f(lw) + '" stroke-linejoin="round" opacity=".9"/>';
  s += '<path d="' + CAVD + '" fill="none" stroke="' + INK + '" stroke-width="2"/>';
  if (o.glow) s += op(o.glow, '<ellipse cx="320" cy="430" rx="170" ry="190" fill="url(#glowW)"/>');
  if (o.inner) s += clipD(CAVD, o.inner);
  return s;
}

// ── اللولب (شكل حقيقي): الرأس عند 0,0 والساق نازلة لحد 190 ──
// type: "cu" نحاسي (Copper T: سلك نحاس ملفوف على الساق + جلبتين نحاس على الدراعات)، "h" هرموني (خزان أبيض أسطواني على الساق)
// open: 0 مضموم لفوق، 1 مفرود
function iud(x, y, s, type, open, t, rot) {
  var a = lerp(-82, 0, clamp(open == null ? 1 : open)), g = "", sh = 0.5 + 0.5 * Math.sin(t * 1.6);
  // الدراعات: بلاستيك أبيض رفيع مقوّس شوية لتحت، وفي آخره كورة صغيرة
  [1, -1].forEach(function (m) {
    var arm = '<path d="M0 0 Q44 -1 84 9" stroke="' + INK + '" stroke-width="10.5" fill="none" stroke-linecap="round"/><path d="M0 0 Q44 -1 84 9" stroke="#f7f5ef" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M4 -2 Q44 -3 80 6" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" opacity=".9"/>' + circle(86, 10, 8.5, "#f7f5ef", false, 2);
    if (type === "cu") arm += '<g transform="translate(56 4) rotate(8)"><rect x="-15" y="-7.5" width="30" height="15" rx="3" fill="url(#cuV)" stroke="' + INK + '" stroke-width="1.8"/><path d="M-15 -2 H15" stroke="#fff" stroke-width="1.4" opacity=".55"/></g>';
    g += '<g transform="scale(' + m + ' 1) rotate(' + f(a) + ')">' + arm + '</g>';
  });
  // الساق
  g += R(-5, -2, 10, 192, "url(#plH)", 2, 4);
  if (type === "cu") {
    g += R(-9.5, 26, 19, 152, "url(#cuH)", 2, 3);
    for (var yy = 28; yy < 176; yy += 3.4) g += '<path d="M-9 ' + f(yy) + ' L9 ' + f(yy + 1.6) + '" stroke="#6a3110" stroke-width=".9" opacity=".55"/>';
    g += '<rect x="-3" y="26" width="3" height="152" fill="#fff" opacity="' + f(0.25 + 0.3 * sh) + '"/>';
  }
  if (type === "h") {
    g += R(-11, 30, 22, 112, "url(#resH)", 2, 10) + '<rect x="-13" y="27" width="26" height="118" rx="12" fill="none" stroke="#9aa3a8" stroke-width="1.2" opacity=".8"/>';
    g += '<rect x="-5" y="36" width="3" height="100" rx="1.5" fill="#fff" opacity=".9"/>';
    for (var i = 0; i < 5; i++) g += circle(lerp(-5, 5, hash(i)), 48 + i * 20 + Math.sin(t * 2 + i) * 3, 2.2, HORM, false, 0);
  }
  g += circle(0, 192, 6.5, "#f7f5ef", false, 2) + circle(0, 0, 7, "#f7f5ef", false, 2);
  return G(x, y, s, g, rot);
}
// الخيطين من تحت الساق (خيط نايلون)
function strings(x, y, len, t, p, col) {
  var s = "", L_ = len * clamp(p == null ? 1 : p);
  if (L_ < 2) return "";
  [-1, 1].forEach(function (m, k) { var sw = Math.sin(t * 1.8 + k) * 8, d = 'M' + f(x + m * 1.5) + ' ' + f(y) + ' Q' + f(x + m * 4 + sw) + ' ' + f(y + L_ * 0.55) + ' ' + f(x + m * 7 + sw * 1.6) + ' ' + f(y + L_); s += '<path d="' + d + '" stroke="' + INK + '" stroke-width="3.4" fill="none"/><path d="' + d + '" stroke="' + (col || "#5d7fa3") + '" stroke-width="1.8" fill="none"/>'; });
  return s;
}
// حيوان منوي: الراس عند x,y وبيبص ناحية ang (بالدرجات)، wig = قوة هزة الديل
function sperm(x, y, ang, t, wig, col, s) {
  var d = "M-8 0", n = 10;
  for (var i = 1; i <= n; i++) { var xx = -8 - i * 5.2, yy = Math.sin(t * 14 - i * 0.9) * 5 * wig * (i / n); d += " L" + f(xx) + " " + f(yy); }
  return G(x, y, s || 1, '<path d="' + d + '" stroke="' + INK + '" stroke-width="2.2" fill="none" stroke-linecap="round"/><ellipse cx="0" cy="0" rx="10" ry="6.5" fill="' + (col || BONE) + '" stroke="' + INK + '" stroke-width="2"/><ellipse cx="3" cy="-1" rx="4" ry="2.6" fill="#fff" opacity=".7"/>', ang);
}
// خلية مناعة: شكل لين بيتنفس، وجواها نواة مفصّصة
function cell(x, y, r, t, k) {
  k = pop(k == null ? 1 : k); if (k <= 0) return "";
  var d = "", n = 14;
  for (var i = 0; i <= n; i++) { var a = i / n * Math.PI * 2, rr = r * (1 + 0.1 * Math.sin(a * 3 + t * 3 + x) + 0.06 * Math.sin(a * 5 - t * 2)); d += (i ? " L" : "M") + f(Math.cos(a) * rr) + " " + f(Math.sin(a) * rr); }
  return G(x, y, k, '<path d="' + d + ' Z" fill="' + CELL + '" stroke="' + INK + '" stroke-width="2.2"/>' + circle(-r * 0.25, -r * 0.1, r * 0.28, "#8d7aa8", false, 1.6) + circle(r * 0.2, r * 0.15, r * 0.24, "#8d7aa8", false, 1.6) + circle(-r * 0.05, r * 0.32, r * 0.18, "#8d7aa8", false, 1.6));
}
// أيونات النحاس بتنتشر من السلك جوه التجويف
function ions(t, n, k) {
  var s = ""; if (k <= 0) return s;
  for (var i = 0; i < n; i++) { var p = wrap(hash(i) + t * 0.18, 0, 1), side = hash(i + 3) > 0.5 ? 1 : -1, y0 = 380 + hash(i + 7) * 150, x = 320 + side * (12 + p * (60 + 50 * hash(i + 11)) * (1 - (y0 - 380) / 260)), y = y0 + (hash(i + 5) - 0.5) * 60 * p; s += op(k * Math.sin(p * Math.PI) * 1.3, circle(x, y, 5.5, CUL, false, 1.4)); }
  return s;
}
// نقط الهرمون الزرقا بتطلع من الخزان
function hdrops(t, n, k) {
  var s = ""; if (k <= 0) return s;
  for (var i = 0; i < n; i++) { var p = wrap(hash(i + 2) + t * 0.22, 0, 1), side = hash(i + 4) > 0.5 ? 1 : -1, x = 320 + side * (16 + p * 70), y = 400 + hash(i + 9) * 120 + p * 60 * (hash(i) - 0.3); s += op(k * Math.sin(p * Math.PI) * 1.2, circle(x, y, 4.5, HORM, false, 1.3)); }
  return s;
}
// صباع (عقلة الصباع) طالع من تحت
function finger(x, y, t, sc) {
  var g = R(-50, 0, 100, 700, SKIN, 3, 50) + '<rect x="-50" y="0" width="100" height="700" rx="50" fill="url(#hatch)"/>';
  g += R(-30, 10, 60, 70, "#f1d3c3", 2.2, 26) + '<path d="M-22 22 Q0 14 22 22" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>';
  g += '<path d="M-38 175 Q0 186 38 175 M-30 188 Q0 196 30 188" stroke="' + INK + '" stroke-width="2" fill="none"/>';
  return G(x, y, sc || 1, g, Math.sin(t * 0.8) * 1.2);
}
// ورقة نتيجة بتتقلب برقم
function calPage(x, y, txt, flip) {
  var g = R(-80, -70, 160, 150, BONE, 3, 8) + R(-80, -70, 160, 40, ORANGE, 3, 8) + circle(-40, -70, 6, INK, false, 0) + circle(40, -70, 6, INK, false, 0) + T(txt, 0, 50, 54, INK, 900);
  return G(x, y, 1, '<g transform="scale(1 ' + f(1 - 0.9 * Math.sin(clamp(flip) * Math.PI)) + ')">' + g + '</g>');
}
function counter(u, d0, d1, a, b) { return Math.round(lerp(a, b, ease((u - d0) / (d1 - d0)))); }
// أيقونة ست صغيرة
function woman(x, y, col) { return circle(x, y - 14, 7, col, false, 1.4) + shape("M" + f(x) + " " + f(y - 6) + " L" + f(x + 11) + " " + f(y + 16) + " L" + f(x - 11) + " " + f(y + 16) + " Z", col, false, 1.4); }
// حلقة Gräfenberg: حلقة من سلك ملفوف
function oldRing(x, y, r, t, cu) {
  var s = '<circle cx="0" cy="0" r="' + r + '" fill="none" stroke="' + INK + '" stroke-width="16"/><circle cx="0" cy="0" r="' + r + '" fill="none" stroke="' + SILVER + '" stroke-width="11"/>', n = 48;
  for (var i = 0; i < n; i++) { var a = i / n * Math.PI * 2, c = Math.cos(a), sn = Math.sin(a), isCu = cu > 0 && hash(i + 1) < 0.35; s += '<path d="M' + f(c * (r - 7)) + ' ' + f(sn * (r - 7)) + ' L' + f(c * (r + 7) + sn * 4) + ' ' + f(sn * (r + 7) - c * 4) + '" stroke="' + (isCu ? (cu > 0.5 ? CUL : CU) : "#8e949b") + '" stroke-width="' + (isCu ? 3.4 * Math.max(0.6, cu) : 2.4) + '" stroke-linecap="round"' + (isCu ? ' opacity="' + f(clamp(cu)) + '"' : "") + '/>'; }
  return G(x, y, 1, s, t * 6);
}

// 0: حتة بلاستيك قد عقلة الصباع… بتمنع الحمل سنين
shot(0, camMove([320, 420, 1.45], [320, 440, 1.2]), function (u, d, t) {
  var s = paper();
  // الصباع واللولب جنب بعض بنفس الطول: من راس الصباع لأول تنية = طول اللولب
  s += finger(440, 205, t, 1.09);
  s += bubble(240, 300, (u - 0.3) / 0.5, iud(0, -95, 1, "cu", 1, t, Math.sin(t * 1.2) * 3));
  s += op((u - 1.0) / 0.4, line(110, 205, 520, 205, GREY, 2, ' stroke-dasharray="8 8"') + line(110, 397, 520, 397, GREY, 2, ' stroke-dasharray="8 8"'));
  s += dim(352, 205, 352, 397, ease((u - 1.2) / 0.6));
  s += op((u - 1.4) / 0.4, T("≈ عقلة صباع", 235, 470, 26, INK, 800));
  // سنين بتعدّي
  var yr = counter(u, 3.2, 6.0, 1, 10);
  if (u > 2.9) s += bubble(230, 620, (u - 2.9) / 0.4, calPage(0, 0, ar(yr), wrap(u * 1.6, 0, 1) < 0.25 && u < 6 ? wrap(u * 1.6, 0, 1) * 4 : 0)) + op((u - 3.2) / 0.4, T("سنين", 230, 745, 30, ORANGE, 900));
  return s;
});
// 1: طب حاجة صغيرة كده بتعمل ده إزاي؟
shot(1, camPush(320, 520, 1.0, 1.12), function (u, d, t) {
  return paper() + dots(t, 120, 260, 400, 520, 14, PUTTY, 0.5) + iud(300, 330, 1.15, "cu", 1, t, Math.sin(t * 1.5) * 8) + qMark(470, 300, (u - 0.6) / 0.5);
});
// 2: شكله زي حرف T، وطوله حوالي ٣٫٥ سم
shot(2, camPush(320, 520, 1.0, 1.08), function (u, d, t) {
  var s = paper(), k = ease(u / 0.9);
  s += op(1 - k * 0.85, '<text x="320" y="700" text-anchor="middle" style="font:900 520px Noto Sans Arabic, sans-serif;fill:' + PUTTY + '">T</text>');
  s += op(k, iud(320, 300, 1.6, "cu", 1, t));
  s += op((u - 1.3) / 0.3, line(470, 290, 500, 290, INK, 2) + line(470, 610, 500, 610, INK, 2)) + dim(485, 290, 485, 610, ease((u - 1.4) / 0.6));
  s += nb(ar(3) + "٫" + ar(5) + " سم", 485, 700, (u - 1.9) / 0.4, 22);
  s += op((u - 0.6) / 0.4, pill("حرف T", 170, 700, false, 22));
  return s;
});
// 3: الدكتورة بتدخّله جوه الرحم في دقايق، ودراعاته بتتفرد
shot(3, camMove([320, 560, 1.15], [320, 500, 1.3]), function (u, d, t) {
  var up = ease((u - 0.9) / 1.6), y = lerp(860, 352, up), open = ease((u - 2.7) / 0.7), tube = 1 - ease((u - 3.3) / 0.6);
  var inner = iud(320, y, 1, "cu", open, t) + op(tube, R(310, y + 40, 20, 600, "#f1efe6", 2, 8)) + op(tube, R(310, y - 8, 20, 60, "#f1efe6", 2, 8) + '<rect x="310" y="' + f(y - 8) + '" width="20" height="60" fill="url(#glass)" opacity=".5"/>');
  var s = paper() + op(ease(u / 0.5), uterus(t, { inner: inner }));
  // الجزء اللي تحت التجويف (جوه القناة والمهبل) باين برا القص
  if (y > 600) s += iud(320, y, 1, "cu", 0, t);
  s += op(tube, R(310, Math.max(y + 40, 772), 20, 300, "#f1efe6", 2, 8));
  s += label(440, 400, 450, 230, "الرحم", OLIVE, ease((u - 0.5) / 0.8));
  // ساعة: دقايق
  var c = bubble(175, 175, (u - 1.8) / 0.4, circle(0, 0, 46, BONE, false, 3) + line(0, 0, Math.sin(t * 4) * 32, -Math.cos(t * 4) * 32, ORANGE, 4) + line(0, 0, 0, -22, INK, 4) + circle(0, 0, 4, INK, false, 0));
  s += c + op((u - 2.0) / 0.4, T("دقايق", 265, 185, 26, INK, 800));
  return s;
});
// 4: خيطين رفيعين لتحت
shot(4, camMove([320, 520, 1.25], [320, 720, 1.7]), function (u, d, t) {
  var s = paper() + uterus(t, { inner: iud(320, 352, 1, "cu", 1, t) }) + strings(320, 546, 330, t, ease(u / 1.2));
  s += label(328, 840, 410, 930, "خيطين", OLIVE, ease((u - 1.0) / 0.8));
  s += bubble(170, 880, (u - 2.6) / 0.4, circle(0, 0, 40, BONE, false, 3) + '<path d="M-16 0 L-4 12 L18 -12" stroke="' + OLIVE + '" stroke-width="7" fill="none" stroke-linecap="round"/>');
  return s;
});
// 5: نوعين: نحاسي وهرموني
shot(5, camPush(320, 520, 1.05, 1.0), function (u, d, t) {
  var s = paper() + line(320, 200, 320, 850, PUTTY, 3, ' stroke-dasharray="10 10"');
  s += bubble(180, 330, (u - 0.6) / 0.5, iud(0, -110, 1.15, "cu", 1, t)) + op((u - 0.9) / 0.4, pill("نحاسي", 180, 620, true, 22));
  s += bubble(460, 330, (u - 2.3) / 0.5, iud(0, -110, 1.15, "h", 1, t)) + op((u - 2.6) / 0.4, pill("هرموني", 460, 620, true, 22));
  s += op((u - 1.2) / 0.4, '<circle cx="180" cy="' + f(330 + Math.sin(t * 2) * 40) + '" r="26" fill="url(#glowO)"/>');
  return s;
});
// 6: النحاسي بيطلّع جزيئات نحاس جوه الرحم
shot(6, camMove([320, 480, 1.25], [320, 440, 1.4]), function (u, d, t) {
  var k = ease((u - 0.5) / 1.2);
  var s = paper() + uterus(t, { inner: iud(320, 352, 1, "cu", 1, t) + ions(t, 46, k) });
  var inn = R(-40, -200, 80, 400, BONE, 2.4, 0), j;
  for (j = 0; j < 9; j++) inn += '<path d="M-60 ' + f(-150 + j * 36) + ' L60 ' + f(-130 + j * 36) + '" stroke="' + INK + '" stroke-width="20" stroke-linecap="round"/><path d="M-60 ' + f(-150 + j * 36) + ' L60 ' + f(-130 + j * 36) + '" stroke="' + CU + '" stroke-width="15" stroke-linecap="round"/>';
  for (j = 0; j < 7; j++) { var p = wrap(hash(j) + t * 0.35, 0, 1), xx = 50 + p * 70, yy = -80 + j * 28; inn += op(Math.sin(p * Math.PI) * 1.4, circle(xx, yy, 11, CUL, false, 1.8) + T("Cu", xx, yy + 4, 10, INK, 800)); }
  s += inset(445, 185, 95, inn, (u - 1.6) / 0.5) + op((u - 1.7) / 0.4, line(400, 270, 335, 420, INK, 2, ' stroke-dasharray="6 6"'));
  s += label(290, 450, 320, 670, "جزيئات نحاس", ORANGE, ease((u - 1.0) / 0.8));
  return s;
});
// حيوانات منوية طالعة من القناة وبتبطّأ قرب النحاس (stop = نسبة الوقوف)
function spermSwarm(u, t, n, slow) {
  var s = "", out = [];
  for (var i = 0; i < n; i++) {
    var del = hash(i + 20) * 1.2, v = Math.max(0, u - del), yStop = 470 + hash(i + 31) * 110, dist = slow ? (1 - Math.exp(-v * 0.9)) : clamp(v / 3), y = lerp(800, yStop, dist), x = 320 + (hash(i + 40) - 0.5) * 150 * clamp((800 - y) / 260) + Math.sin(t * 2 + i) * 3 * (1 - dist);
    var wig = slow ? Math.max(0.05, Math.exp(-v * 0.7)) : 1, col = slow && v > 1.5 ? "#cfcabe" : BONE;
    if (v > 0) { s += sperm(x, y, -90 + (hash(i + 50) - 0.5) * 40, t + i, wig, col, 0.85); out.push([x, y]); }
  }
  return { svg: s, pts: out };
}
// 7: النحاس سام للحيوانات المنوية، بيبطّأ حركتها لحد ما توقف
shot(7, camMove([320, 560, 1.6], [320, 540, 1.85]), function (u, d, t) {
  var sw = spermSwarm(u, t, 9, true);
  var s = paper() + uterus(t, { inner: iud(320, 352, 1, "cu", 1, t) + ions(t, 46, 1) }) + clipD("M200 300 L440 300 L440 790 L200 790 Z", sw.svg);
  s += bubble(410, 300, (u - 1.0) / 0.4, circle(0, 0, 44, BONE, false, 3) + '<path d="M-22 -6 h44 M-14 10 h28" stroke="' + ORANGE + '" stroke-width="6" stroke-linecap="round"/>' + T("سام", 0, 74, 24, ORANGE, 900));
  s += op((u - 2.8) / 0.5, nb("وقفت", 400, 720, 1, 18));
  return s;
});
// 8: الرحم بيعتبر اللولب جسم غريب… خلايا مناعة تحاصر
shot(8, camMove([320, 520, 1.8], [320, 480, 1.5]), function (u, d, t) {
  var sw = spermSwarm(9, t, 9, true), cells = "";
  var homes = [[262, 380], [380, 380], [255, 470], [390, 460], [300, 560], [345, 560], [280, 520], [365, 520]];
  sw.pts.forEach(function (p, i) { var h = homes[i % homes.length], k = ease((u - 1.4 - i * 0.12) / 1.2); cells += cell(lerp(h[0] + (h[0] < 320 ? -60 : 60), p[0] + (i % 2 ? 16 : -16), k), lerp(h[1], p[1] + 8, k), 20, t, (u - 1.2 - i * 0.12) / 0.4); });
  var s = paper() + uterus(t, { inner: iud(320, 352, 1, "cu", 1, t) + ions(t, 30, 0.7) + sw.svg + cells });
  s += ring(320, 450, 130, t, ease((u - 0.3) / 1.0)) + op((u - 0.5) / 0.4, T("جسم غريب!", 320, 225, 28, ORANGE, 900));
  s += label(262, 470, 350, 720, "خلايا مناعة", BLUE, ease((u - 2.2) / 0.8));
  return s;
});
// 9: الحيوان المنوي ما بيوصلش للبويضة، ومفيش تلقيح
shot(9, camMove([320, 500, 1.3], [470, 400, 1.6]), function (u, d, t) {
  var sw = spermSwarm(9, t, 9, true);
  var s = paper() + uterus(t, { inner: iud(320, 352, 1, "cu", 1, t) + ions(t, 30, 0.6) + sw.svg });
  // البويضة في الأنبوبة
  var ex = 548, ey = 290;
  s += '<circle cx="' + ex + '" cy="' + ey + '" r="' + f(46 + Math.sin(t * 2.4) * 4) + '" fill="url(#glowW)"/>' + circle(ex, ey, 24, "#fbf3df", false, 2) + circle(ex, ey, 17, EGG, true, 2) + circle(ex - 4, ey - 2, 6, "#e0b26a", false, 1.4);
  s += label(ex, ey - 24, 470, 160, "البويضة", OLIVE, ease((u - 0.4) / 0.8));
  s += op((u - 0.8) / 0.4, '<path d="M330 520 C360 420 430 340 520 300" stroke="' + INK + '" stroke-width="3" fill="none" stroke-dasharray="10 9"/>');
  s += crossMark(430, 375, 1.0, ease((u - 1.8) / 0.5));
  return s;
});
// 10: النحاسي ممكن يفضل شغال لحد عشر سنين
shot(10, camPush(320, 520, 1.0, 1.06), function (u, d, t) {
  var n = counter(u, 0.4, 2.2, 1, 10), s = paper() + op(0.5, uterus(t, { inner: iud(320, 352, 1, "cu", 1, t) + ions(t, 30, 0.6) }));
  s += calPage(320, 190, ar(n), wrap(u * 5, 0, 1) < 0.3 && u < 2.2 ? wrap(u * 5, 0, 1) * 3.3 : 0);
  for (var i = 0; i < 10; i++) s += circle(158 + i * 36, 880, 13, i < n ? CU : BONE, false, 2);
  s += nb("لحد " + ar(10) + " سنين", 320, 960, (u - 2.1) / 0.4, 22);
  return s;
});
// 11: الهرموني بيطلّع كل يوم كمية صغيرة من levonorgestrel
shot(11, camMove([320, 460, 1.25], [320, 440, 1.4]), function (u, d, t) {
  var s = paper() + uterus(t, { inner: iud(320, 352, 1, "h", 1, t) + hdrops(t, 30, ease((u - 0.4) / 1.0)) });
  // شمس وقمر: كل يوم
  var day = wrap(t * 0.6, 0, 1), cx = 320, cy = 140;
  s += circle(cx, cy, 62, BONE, false, 3) + G(cx + Math.cos(day * 6.283) * 36, cy + Math.sin(day * 6.283) * 36, 0.45, day < 0.5 ? sunS(0, 0, 40, t) : circle(0, 0, 34, "#e8e1c4", false, 3)) + T("كل يوم", cx + 120, cy + 10, 26, INK, 800);
  s += label(334, 440, 470, 640, "levonorgestrel", BLUE, ease((u - 1.8) / 0.8), 22);
  return s;
});
// إفرازات عنق الرحم زي الجيلي (جوه دايرة التكبير)
function mucusIn(t, k, stuck) {
  var s = '<rect x="-200" y="-200" width="400" height="400" fill="#f3e3d6"/>';
  s += op(k, '<rect x="-200" y="-200" width="400" height="400" fill="' + MUCUS + '" opacity=".55"/>');
  for (var i = 0; i < 16; i++) { var y0 = -170 + i * 22, w = 6 * Math.sin(t * 2 + i); s += op(k, '<path d="M-200 ' + f(y0) + ' C-80 ' + f(y0 + 30 + w) + ' 60 ' + f(y0 - 30 - w) + ' 200 ' + f(y0 + 10) + '" stroke="#c9a94a" stroke-width="3.4" fill="none" opacity=".85"/><path d="M' + f(-180 + i * 24) + ' -200 C' + f(-150 + i * 24 + w) + ' -60 ' + f(-200 + i * 24 - w) + ' 60 ' + f(-170 + i * 24) + ' 200" stroke="#c9a94a" stroke-width="2.4" fill="none" opacity=".6"/>'); }
  if (stuck) for (var j = 0; j < 5; j++) { var px = -110 + j * 55, py = 90 - hash(j) * 140 + Math.sin(t * 3 + j) * 4; s += sperm(px, py, -90 + (hash(j + 2) - 0.5) * 50, t + j, 0.5, BONE, 1.4); }
  return s;
}
// 12: الهرمون بيخلّي إفرازات عنق الرحم تقيلة زي الجيلي
shot(12, camMove([320, 560, 1.15], [320, 600, 1.3]), function (u, d, t) {
  var k = ease((u - 0.4) / 1.6);
  var s = paper() + uterus(t, { inner: iud(320, 352, 1, "h", 1, t) + hdrops(t, 24, 0.8) + op(k, R(300, 600, 40, 180, MUCUS, 0, 6)) });
  s += op(k, '<ellipse cx="320" cy="776" rx="30" ry="14" fill="' + MUCUS + '" stroke="' + INK + '" stroke-width="2"/>');
  s += inset(320, 400, 140, mucusIn(t, k, false), (u - 1.2) / 0.5) + op((u - 1.3) / 0.4, line(320, 545, 320, 700, INK, 2, ' stroke-dasharray="6 6"'));
  s += label(335, 720, 420, 860, "عنق الرحم", OLIVE, ease((u - 0.4) / 0.8));
  s += op((u - 2.2) / 0.4, pill("زي الجيلي", 320, 150, true, 22));
  return s;
});
// 13: الحيوانات المنوية بتتزنق فيها
shot(13, camMove([320, 600, 1.3], [320, 540, 1.4]), function (u, d, t) {
  var s = paper() + uterus(t, { inner: iud(320, 352, 1, "h", 1, t) + R(300, 600, 40, 180, MUCUS, 0, 6) }) + '<ellipse cx="320" cy="776" rx="30" ry="14" fill="' + MUCUS + '" stroke="' + INK + '" stroke-width="2"/>';
  s += inset(320, 480, 175, mucusIn(t, 1, true), 1);
  s += crossMark(320, 300, 0.9, ease((u - 1.3) / 0.5));
  return s;
});
// 14: بطانة الرحم أرق، فالدورة أخف
shot(14, camMove([320, 480, 1.2], [320, 560, 1.2]), function (u, d, t) {
  var k = ease((u - 0.4) / 1.8), lw = lerp(30, 8, k);
  var s = paper() + uterus(t, { lw: lw, inner: iud(320, 352, 1, "h", 1, t) + hdrops(t, 20, 0.6) });
  s += label(245, 380, 330, 225, "بطانة الرحم", LINING, ease((u - 0.2) / 0.8));
  s += arrow(470, 360, 410, 380, ORANGE, 3, ease((u - 0.6) / 0.5)) + arrow(170, 360, 230, 380, ORANGE, 3, ease((u - 0.6) / 0.5));
  // الدورة: ٣ نقط بتبقى واحدة
  for (var i = 0; i < 3; i++) s += op(i === 1 ? 1 : 1 - ease((u - 2.6 - i * 0.2) / 0.6), bubble(220 + i * 100, 905, (u - 1.8 - i * 0.15) / 0.4, dropS(0, 0, 0.9, LINING)));
  s += op((u - 3.2) / 0.4, T("أخف", 320, 990, 28, ORANGE, 900));
  return s;
});
// 15: الهرموني بيفضل شغال من ٣ لـ٨ سنين
shot(15, camPush(320, 520, 1.0, 1.06), function (u, d, t) {
  var n = counter(u, 0.5, 2.3, 3, 8), s = paper() + op(0.5, uterus(t, { inner: iud(320, 352, 1, "h", 1, t) + hdrops(t, 20, 0.5) }));
  s += calPage(320, 190, ar(n), wrap(u * 4, 0, 1) < 0.3 && u < 2.3 ? wrap(u * 4, 0, 1) * 3.3 : 0);
  for (var i = 0; i < 8; i++) s += circle(194 + i * 36, 880, 13, i < 3 ? BLUE : i < n ? HORM : BONE, false, 2);
  s += nb("من " + ar(3) + " لـ" + ar(8) + " سنين", 320, 960, (u - 2.2) / 0.4, 22);
  return s;
});
// 16: نسبة النجاح أكتر من ٩٩٪
shot(16, camPush(320, 520, 1.05, 1.0), function (u, d, t) {
  var k = ease((u - 0.4) / 2.0), cx = 320, cy = 430, r = 170, a1 = -Math.PI / 2 + Math.PI * 2 * 0.99 * k, s = paper();
  s += circle(cx, cy, r, BONE, false, 3);
  if (k > 0.01) s += '<path d="M' + cx + ' ' + cy + ' L' + cx + ' ' + (cy - r) + ' A' + r + ' ' + r + ' 0 ' + (k * 0.99 > 0.5 ? 1 : 0) + ' 1 ' + f(cx + Math.cos(a1) * r) + ' ' + f(cy + Math.sin(a1) * r) + ' Z" fill="' + OLIVE + '" stroke="' + INK + '" stroke-width="2.4"/><path d="M' + cx + ' ' + cy + ' L' + cx + ' ' + (cy - r) + ' A' + r + ' ' + r + ' 0 ' + (k * 0.99 > 0.5 ? 1 : 0) + ' 1 ' + f(cx + Math.cos(a1) * r) + ' ' + f(cy + Math.sin(a1) * r) + ' Z" fill="url(#hatch)"/>';
  s += circle(cx, cy, 92, BONE, false, 3) + T(ar(Math.round(99 * k)) + "٪", cx, cy + 22, 60, INK, 900) + op((u - 2.4) / 0.3, T("+", cx + 92 - 16, cy - 30, 40, ORANGE, 900));
  s += iud(200, 720, 0.7, "cu", 1, t, Math.sin(t * 1.4) * 5) + iud(440, 720, 0.7, "h", 1, t, -Math.sin(t * 1.4) * 5);
  return s;
});
// 17: من كل ١٠٠ ست، أقل من واحدة ممكن تحمل
shot(17, camPush(320, 520, 1.0, 1.08), function (u, d, t) {
  var s = paper(), shown = Math.floor(clamp((u - 0.2) / 1.6) * 100);
  for (var i = 0; i < 100; i++) { var x = 113 + (i % 10) * 46, y = 250 + Math.floor(i / 10) * 58; if (i < shown) s += woman(x, y, i === 54 && u > 2.4 ? (Math.sin(t * 6) > 0 ? ORANGE : OLIVE) : OLIVE); }
  s += op((u - 2.4) / 0.3, '<circle cx="297" cy="' + f(250 + 5 * 58) + '" r="30" fill="none" stroke="' + ORANGE + '" stroke-width="4"/>');
  s += nb(ar(100) + " ست", 320, 160, (u - 0.3) / 0.4, 22) + nb("أقل من " + ar(1), 320, 880, (u - 2.7) / 0.4, 22) + op((u - 2.9) / 0.4, T("في السنة", 320, 950, 26, INK, 800));
  return s;
});
// 18: أول ما يتشال، الجسم بيرجع لطبيعته
shot(18, camMove([320, 600, 1.25], [320, 560, 1.15]), function (u, d, t) {
  var k = ease((u - 0.3) / 1.6), y = lerp(352, 1000, k), open = 1 - ease((u - 0.3) / 0.5);
  var s = paper() + uterus(t, { glow: ease((u - 2.2) / 0.8), inner: iud(320, y, 1, "cu", open, t) });
  if (y > 560) s += iud(320, y, 1, "cu", 0, t);
  s += strings(320, y + 194, 300, t, 1) + op(1 - k, arrow(420, 700, 420, 900, ORANGE, 4, 1));
  s += check(500, 210, (u - 2.6) / 0.4);
  s += op((u - 2.8) / 0.4, '<circle cx="548" cy="290" r="' + f(40 + Math.sin(t * 2.4) * 4) + '" fill="url(#glowW)"/>' + circle(548, 290, 17, EGG, true, 2));
  return s;
});
// 19: أوائل اللوالب في العشرينات: حلقة من سلك فضة… واتضح إن النحاس اللي فيها كان ليه دور
shot(19, camMove([320, 500, 1.05], [320, 470, 1.25]), function (u, d, t) {
  var s = dark(NIGHT) + '<rect x="-400" y="-400" width="1440" height="1845" fill="' + NIGHT + '"/>', cu = ease((u - 4.4) / 1.4);
  s += R(110, 230, 420, 420, "#efe2c2", 4, 6) + '<rect x="110" y="230" width="420" height="420" fill="url(#hatch)"/>' + R(130, 250, 380, 380, "none", 2, 4);
  s += op(cu, '<circle cx="320" cy="440" r="190" fill="url(#glowO)"/>');
  s += bubble(320, 440, (u - 0.4) / 0.6, oldRing(0, 0, 120, t, cu));
  s += pill("العشرينات", 320, 170, false, 24);
  s += op((u - 1.4) / 0.5, T("سلك فضة", 320, 740, 30, "#e7e3d8", 900));
  s += op(cu, T("+ نحاس", 320, 810, 34, CUL, 900));
  s += bubble(500, 610, (u - 5.0) / 0.4, circle(0, 0, 40, CU, false, 3) + T("Cu", 0, 10, 28, "#fff", 900));
  return s;
});
